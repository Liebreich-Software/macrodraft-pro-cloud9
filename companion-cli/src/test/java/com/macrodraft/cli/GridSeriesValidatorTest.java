package com.macrodraft.cli;

import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.*;

class GridSeriesValidatorTest {

    @Test
    void validatesStandaloneSampleGridSeriesFile() throws Exception {
        Path samplePath = Path.of("..", "samples", "sample_grid_series_state.json");
        assertTrue(Files.exists(samplePath), "Expected samples/sample_grid_series_state.json to exist");

        String json = Files.readString(samplePath, StandardCharsets.UTF_8);
        GridSeriesValidator.ValidationReport report = GridSeriesValidator.validateJson(json);

        assertTrue(report.valid(), "Sample GRID JSON must pass validation");
        assertEquals("sample-grid-2601", report.seriesId());
        assertEquals(3, report.gameCount());
        assertEquals(60, report.draftActionCount());
        assertEquals("synthetic-sample", report.dataOrigin());
    }

    @Test
    void rejectsEmptyInput() {
        GridSeriesValidator.ValidationReport report = GridSeriesValidator.validateJson("   ");
        assertFalse(report.valid());
        assertFalse(report.errors().isEmpty());
    }

    @Test
    void rejectsMalformedNonJsonRoot() {
        GridSeriesValidator.ValidationReport report = GridSeriesValidator.validateJson("not valid json");
        assertFalse(report.valid());
        assertTrue(report.errors().get(0).contains("JSON root"));
    }

    @Test
    void rejectsPayloadMissingGridSchemaFields() {
        GridSeriesValidator.ValidationReport report = GridSeriesValidator.validateJson("{\"id\":\"abc\",\"foo\":123}");
        assertFalse(report.valid());
        assertTrue(report.errors().size() >= 3);
        assertTrue(report.errors().stream().anyMatch(e -> e.contains("games")));
        assertTrue(report.errors().stream().anyMatch(e -> e.contains("teams")));
        assertTrue(report.errors().stream().anyMatch(e -> e.contains("players")));
    }

    @Test
    void acceptsMinimalGridSeriesStateWithoutOriginTag() {
        String minimal = """
                {
                  "data": {
                    "seriesState": {
                      "id": "live-2629390",
                      "games": [
                        {
                          "sequenceNumber": 1,
                          "teams": [
                            { "id": "t1", "name": "Cloud9", "players": [{ "id": "p1", "name": "Blaber" }] }
                          ]
                        }
                      ]
                    }
                  }
                }
                """;
        GridSeriesValidator.ValidationReport report = GridSeriesValidator.validateJson(minimal);
        assertTrue(report.valid());
        assertEquals("live-2629390", report.seriesId());
        assertEquals(1, report.gameCount());
        assertEquals("grid-json-upload", report.dataOrigin());
    }
}
