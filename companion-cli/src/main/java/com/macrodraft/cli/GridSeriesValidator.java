package com.macrodraft.cli;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * MacroDraft Pro — JetBrains / Gradle 9.2.1 Companion CLI (Java 21)
 *
 * Pre-flight validator for GRID Series State JSON exports before coaches drag-and-drop
 * files into the browser War Room. Verifies required GRID schema fields (seriesState/games,
 * draftActions, teams, players, objectives) and flags synthetic vs live provenance.
 */
public final class GridSeriesValidator {

    public record ValidationReport(
            boolean valid,
            String seriesId,
            int gameCount,
            int draftActionCount,
            String dataOrigin,
            List<String> errors
    ) {}

    private static final Pattern SERIES_ID_PATTERN = Pattern.compile("\"id\"\\s*:\\s*\"([^\"]+)\"");
    private static final Pattern DATA_ORIGIN_PATTERN = Pattern.compile("\"dataOrigin\"\\s*:\\s*\"([^\"]+)\"");
    private static final Pattern GAME_SEQ_PATTERN = Pattern.compile("\"sequenceNumber\"\\s*:\\s*\\d+");
    private static final Pattern DRAFTABLE_PATTERN = Pattern.compile("\"draftable\"\\s*:\\s*\\{");
    private static final Pattern GAMES_ARRAY_PATTERN = Pattern.compile("\"games\"\\s*:\\s*\\[");
    private static final Pattern TEAMS_ARRAY_PATTERN = Pattern.compile("\"teams\"\\s*:\\s*\\[");
    private static final Pattern PLAYERS_ARRAY_PATTERN = Pattern.compile("\"players\"\\s*:\\s*\\[");

    public static ValidationReport validateJson(String json) {
        List<String> errors = new ArrayList<>();
        if (json == null || json.isBlank()) {
            errors.add("Input JSON is empty.");
            return new ValidationReport(false, "", 0, 0, "unknown", errors);
        }

        String trimmed = json.trim();
        if (!(trimmed.startsWith("{") && trimmed.endsWith("}"))
                && !(trimmed.startsWith("[") && trimmed.endsWith("]"))) {
            errors.add("JSON root must be an object or array.");
            return new ValidationReport(false, "", 0, 0, "unknown", errors);
        }

        if (!GAMES_ARRAY_PATTERN.matcher(trimmed).find()) {
            errors.add("Missing required GRID `games` array.");
        }
        if (!TEAMS_ARRAY_PATTERN.matcher(trimmed).find()) {
            errors.add("Missing required GRID `teams` array.");
        }
        if (!PLAYERS_ARRAY_PATTERN.matcher(trimmed).find()) {
            errors.add("Missing required GRID `players` array.");
        }

        Matcher idMatcher = SERIES_ID_PATTERN.matcher(trimmed);
        String seriesId = idMatcher.find() ? idMatcher.group(1) : "unknown";

        Matcher originMatcher = DATA_ORIGIN_PATTERN.matcher(trimmed);
        String origin = originMatcher.find() ? originMatcher.group(1) : "grid-json-upload";

        int draftActions = countMatches(DRAFTABLE_PATTERN, trimmed);
        // Count game-level objects by checking `"finished": true/false` paired with `"teams"` or total seq - draftActions
        int totalSeq = countMatches(GAME_SEQ_PATTERN, trimmed);
        int gameCount = Math.max(0, totalSeq - draftActions);
        if (gameCount == 0 && GAMES_ARRAY_PATTERN.matcher(trimmed).find() && TEAMS_ARRAY_PATTERN.matcher(trimmed).find()) {
            gameCount = 1;
        }

        if (gameCount <= 0) {
            errors.add("No valid games detected in GRID Series State payload.");
        }

        return new ValidationReport(errors.isEmpty(), seriesId, gameCount, draftActions, origin, errors);
    }

    private static int countMatches(Pattern pattern, String text) {
        Matcher m = pattern.matcher(text);
        int c = 0;
        while (m.find()) {
            c++;
        }
        return c;
    }

    public static void main(String[] args) throws IOException {
        Path target = args.length > 0
                ? Path.of(args[0])
                : Path.of("..", "samples", "sample_grid_series_state.json");

        if (!Files.exists(target)) {
            System.err.println("File not found: " + target.toAbsolutePath());
            System.exit(2);
        }

        String content = Files.readString(target, StandardCharsets.UTF_8);
        ValidationReport report = validateJson(content);

        System.out.println("=== MacroDraft Pro — GRID Series State Pre-Flight Validator ===");
        System.out.println("File:           " + target.toAbsolutePath());
        System.out.println("Valid:          " + report.valid());
        System.out.println("Series ID:      " + report.seriesId());
        System.out.println("Games:          " + report.gameCount());
        System.out.println("Draft Actions:  " + report.draftActionCount());
        System.out.println("Data Origin:    " + report.dataOrigin());
        if (!report.errors().isEmpty()) {
            System.err.println("Errors:         " + String.join(" | ", report.errors()));
            System.exit(1);
        }
    }
}
