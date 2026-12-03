// src/data/champions.ts
var CHAMPIONS = [
  // ================= TOP =================
  {
    name: "K'Sante",
    roles: ["TOP"],
    damageType: "TANK",
    apRatio: 0.1,
    adRatio: 0.9,
    engage: 7,
    frontline: 10,
    waveclear: 6,
    peel: 8,
    early: 6,
    mid: 8,
    late: 8,
    archetypes: ["Front-to-Back", "Protect-the-Carry"],
    counters: ["Rumble", "Jax", "Renekton", "Ambessa"],
    synergies: ["Azir", "Orianna", "Jinx", "Varus", "Sejuani"],
    metaTier: "S+"
  },
  {
    name: "Rumble",
    roles: ["TOP", "MID"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 7,
    frontline: 4,
    waveclear: 9,
    peel: 3,
    early: 9,
    mid: 9,
    late: 6,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Renekton", "Gnar", "Ornn", "Sion"],
    synergies: ["Jarvan IV", "Vi", "Wukong", "Maokai", "Jhin"],
    metaTier: "S+"
  },
  {
    name: "Ambessa",
    roles: ["TOP", "JGL"],
    damageType: "AD",
    apRatio: 0.05,
    adRatio: 0.95,
    engage: 8,
    frontline: 6,
    waveclear: 7,
    peel: 3,
    early: 7,
    mid: 9,
    late: 8,
    archetypes: ["Dive / Pick", "Split-Push 1-3-1"],
    counters: ["Gnar", "Jayce", "Rumble", "Aatrox"],
    synergies: ["Orianna", "Ahri", "Sejuani", "Kai'Sa", "Rakan"],
    metaTier: "S+"
  },
  {
    name: "Jax",
    roles: ["TOP", "JGL"],
    damageType: "HYBRID",
    apRatio: 0.35,
    adRatio: 0.65,
    engage: 7,
    frontline: 6,
    waveclear: 6,
    peel: 4,
    early: 6,
    mid: 8,
    late: 10,
    archetypes: ["Split-Push 1-3-1", "Dive / Pick"],
    counters: ["Camille", "Gnar", "Aatrox", "Renekton"],
    synergies: ["Orianna", "Galio", "Lulu", "Sejuani", "Rell"],
    metaTier: "S"
  },
  {
    name: "Renekton",
    roles: ["TOP"],
    damageType: "AD",
    apRatio: 0.15,
    adRatio: 0.85,
    engage: 7,
    frontline: 7,
    waveclear: 7,
    peel: 4,
    early: 9,
    mid: 8,
    late: 5,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Ambessa", "Jax", "Camille", "Yone"],
    synergies: ["Nidalee", "Taliyah", "Sejuani", "Zyra", "Elise"],
    metaTier: "S"
  },
  {
    name: "Gnar",
    roles: ["TOP"],
    damageType: "AD",
    apRatio: 0.15,
    adRatio: 0.85,
    engage: 8,
    frontline: 7,
    waveclear: 7,
    peel: 6,
    early: 7,
    mid: 8,
    late: 8,
    archetypes: ["Front-to-Back", "Split-Push 1-3-1"],
    counters: ["K'Sante", "Ornn", "Sion", "Renekton"],
    synergies: ["Azir", "Orianna", "Jinx", "Nautilus", "Maokai"],
    metaTier: "S"
  },
  {
    name: "Jayce",
    roles: ["TOP", "MID"],
    damageType: "AD",
    apRatio: 0.15,
    adRatio: 0.85,
    engage: 3,
    frontline: 2,
    waveclear: 8,
    peel: 4,
    early: 9,
    mid: 9,
    late: 6,
    archetypes: ["Poke / Siege", "Split-Push 1-3-1"],
    counters: ["Gnar", "Rumble", "K'Sante", "Sion"],
    synergies: ["Maokai", "Nidalee", "Varus", "Ezreal", "Karma"],
    metaTier: "S"
  },
  {
    name: "Ornn",
    roles: ["TOP"],
    damageType: "TANK",
    apRatio: 0.55,
    adRatio: 0.45,
    engage: 9,
    frontline: 10,
    waveclear: 7,
    peel: 7,
    early: 5,
    mid: 8,
    late: 10,
    archetypes: ["Front-to-Back", "Protect-the-Carry"],
    counters: ["Jayce", "Renekton", "Gragas"],
    synergies: ["Azir", "Jinx", "Aphelios", "Orianna", "Viktor"],
    metaTier: "A"
  },
  {
    name: "Gragas",
    roles: ["TOP", "JGL", "MID"],
    damageType: "AP",
    apRatio: 0.9,
    adRatio: 0.1,
    engage: 8,
    frontline: 7,
    waveclear: 7,
    peel: 9,
    early: 6,
    mid: 8,
    late: 8,
    archetypes: ["Front-to-Back", "Poke / Siege"],
    counters: ["Jax", "Ambessa", "Renekton", "Camille"],
    synergies: ["Yasuo", "Jinx", "Varus", "Tristana", "Corki"],
    metaTier: "A"
  },
  {
    name: "Aatrox",
    roles: ["TOP"],
    damageType: "AD",
    apRatio: 0.05,
    adRatio: 0.95,
    engage: 6,
    frontline: 7,
    waveclear: 7,
    peel: 4,
    early: 7,
    mid: 9,
    late: 7,
    archetypes: ["Front-to-Back", "Dive / Pick"],
    counters: ["Rumble", "Sion", "Ornn"],
    synergies: ["Orianna", "Sejuani", "Nautilus", "Jhin", "Senna"],
    metaTier: "A"
  },
  {
    name: "Camille",
    roles: ["TOP", "SUP"],
    damageType: "AD",
    apRatio: 0.05,
    adRatio: 0.95,
    engage: 9,
    frontline: 5,
    waveclear: 5,
    peel: 3,
    early: 6,
    mid: 9,
    late: 9,
    archetypes: ["Dive / Pick", "Split-Push 1-3-1"],
    counters: ["Jayce", "Gnar", "Sion"],
    synergies: ["Galio", "Twisted Fate", "Ahri", "Kai'Sa", "Rakan"],
    metaTier: "A"
  },
  {
    name: "Sion",
    roles: ["TOP"],
    damageType: "TANK",
    apRatio: 0.2,
    adRatio: 0.8,
    engage: 8,
    frontline: 10,
    waveclear: 8,
    peel: 7,
    early: 5,
    mid: 8,
    late: 9,
    archetypes: ["Front-to-Back", "Protect-the-Carry"],
    counters: ["Jayce", "Rumble"],
    synergies: ["Jinx", "Zeri", "Azir", "Viktor", "Senna"],
    metaTier: "A"
  },
  // ================= JUNGLE =================
  {
    name: "Skarner",
    roles: ["JGL", "TOP"],
    damageType: "TANK",
    apRatio: 0.3,
    adRatio: 0.7,
    engage: 9,
    frontline: 10,
    waveclear: 6,
    peel: 8,
    early: 7,
    mid: 9,
    late: 8,
    archetypes: ["Front-to-Back", "Dive / Pick"],
    counters: ["Vi", "Viego", "Nidalee", "Zyra"],
    synergies: ["Orianna", "Azir", "Varus", "Corki", "Jinx"],
    metaTier: "S+"
  },
  {
    name: "Vi",
    roles: ["JGL"],
    damageType: "AD",
    apRatio: 0.05,
    adRatio: 0.95,
    engage: 10,
    frontline: 7,
    waveclear: 6,
    peel: 5,
    early: 7,
    mid: 9,
    late: 7,
    archetypes: ["Dive / Pick"],
    counters: ["Zeri", "Jinx", "Smolder", "Ahri", "Corki"],
    synergies: ["Ahri", "Orianna", "Aurora", "Kai'Sa", "Rumble"],
    metaTier: "S+"
  },
  {
    name: "Sejuani",
    roles: ["JGL", "TOP"],
    damageType: "TANK",
    apRatio: 0.65,
    adRatio: 0.35,
    engage: 9,
    frontline: 10,
    waveclear: 6,
    peel: 8,
    early: 7,
    mid: 9,
    late: 8,
    archetypes: ["Front-to-Back", "Dive / Pick"],
    counters: ["Xin Zhao", "Lee Sin", "Nidalee"],
    synergies: ["Yone", "Jax", "Renekton", "Sylas", "Ambessa"],
    metaTier: "S"
  },
  {
    name: "Maokai",
    roles: ["JGL", "SUP", "TOP"],
    damageType: "TANK",
    apRatio: 0.85,
    adRatio: 0.15,
    engage: 9,
    frontline: 9,
    waveclear: 6,
    peel: 8,
    early: 6,
    mid: 9,
    late: 9,
    archetypes: ["Poke / Siege", "Front-to-Back"],
    counters: ["Vi", "Lee Sin", "Jarvan IV"],
    synergies: ["Jayce", "Varus", "Ezreal", "Rumble", "Corki"],
    metaTier: "S"
  },
  {
    name: "Wukong",
    roles: ["JGL", "TOP"],
    damageType: "AD",
    apRatio: 0.1,
    adRatio: 0.9,
    engage: 9,
    frontline: 7,
    waveclear: 6,
    peel: 5,
    early: 6,
    mid: 9,
    late: 8,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Viego", "Xin Zhao", "Lee Sin"],
    synergies: ["Orianna", "Rumble", "Ahri", "Aurora", "Miss Fortune"],
    metaTier: "S"
  },
  {
    name: "Xin Zhao",
    roles: ["JGL"],
    damageType: "AD",
    apRatio: 0.1,
    adRatio: 0.9,
    engage: 8,
    frontline: 7,
    waveclear: 5,
    peel: 6,
    early: 9,
    mid: 8,
    late: 6,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Nidalee", "Zyra", "Viego", "Nocturne"],
    synergies: ["Orianna", "Ahri", "Taliyah", "Rell", "Kai'Sa"],
    metaTier: "S"
  },
  {
    name: "Viego",
    roles: ["JGL"],
    damageType: "AD",
    apRatio: 0.1,
    adRatio: 0.9,
    engage: 5,
    frontline: 4,
    waveclear: 6,
    peel: 3,
    early: 7,
    mid: 9,
    late: 8,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Sejuani", "Maokai", "Ivern"],
    synergies: ["Nautilus", "Rell", "Lissandra", "Galio", "Ornn"],
    metaTier: "S"
  },
  {
    name: "Poppy",
    roles: ["JGL", "SUP", "TOP"],
    damageType: "TANK",
    apRatio: 0.1,
    adRatio: 0.9,
    engage: 7,
    frontline: 9,
    waveclear: 5,
    peel: 10,
    early: 8,
    mid: 8,
    late: 7,
    archetypes: ["Front-to-Back", "Protect-the-Carry"],
    counters: ["Vi", "Ambessa", "Rakan", "Lee Sin", "Wukong", "Jax"],
    synergies: ["Jinx", "Aphelios", "Varus", "Orianna", "Azir"],
    metaTier: "S"
  },
  {
    name: "Zyra",
    roles: ["JGL", "SUP"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 6,
    frontline: 2,
    waveclear: 9,
    peel: 7,
    early: 9,
    mid: 8,
    late: 7,
    archetypes: ["Poke / Siege", "Front-to-Back"],
    counters: ["Sejuani", "Maokai", "Skarner", "Poppy"],
    synergies: ["Jhin", "Varus", "Ashe", "Renekton", "Tristana"],
    metaTier: "A"
  },
  {
    name: "Nidalee",
    roles: ["JGL"],
    damageType: "AP",
    apRatio: 0.9,
    adRatio: 0.1,
    engage: 2,
    frontline: 1,
    waveclear: 6,
    peel: 4,
    early: 10,
    mid: 8,
    late: 5,
    archetypes: ["Poke / Siege", "Split-Push 1-3-1"],
    counters: ["Sejuani", "Ivern", "Maokai"],
    synergies: ["Renekton", "Jayce", "Twisted Fate", "Pantheon", "LeBlanc"],
    metaTier: "A"
  },
  {
    name: "Nocturne",
    roles: ["JGL"],
    damageType: "AD",
    apRatio: 0.05,
    adRatio: 0.95,
    engage: 9,
    frontline: 5,
    waveclear: 7,
    peel: 2,
    early: 7,
    mid: 9,
    late: 6,
    archetypes: ["Dive / Pick"],
    counters: ["Nidalee", "Zyra", "Jinx", "Ezreal"],
    synergies: ["Orianna", "Galio", "Twisted Fate", "Neeko", "Aurora"],
    metaTier: "A"
  },
  {
    name: "Lee Sin",
    roles: ["JGL"],
    damageType: "AD",
    apRatio: 0.1,
    adRatio: 0.9,
    engage: 8,
    frontline: 5,
    waveclear: 5,
    peel: 6,
    early: 9,
    mid: 8,
    late: 5,
    archetypes: ["Dive / Pick"],
    counters: ["Nidalee", "Viego", "Zyra"],
    synergies: ["Orianna", "Ahri", "LeBlanc", "Kai'Sa", "Rumble"],
    metaTier: "A"
  },
  {
    name: "Jarvan IV",
    roles: ["JGL"],
    damageType: "AD",
    apRatio: 0.1,
    adRatio: 0.9,
    engage: 10,
    frontline: 7,
    waveclear: 6,
    peel: 4,
    early: 8,
    mid: 8,
    late: 7,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Varus", "Jinx", "Viktor", "Zyra"],
    synergies: ["Orianna", "Rumble", "Galio", "Aurora", "Miss Fortune"],
    metaTier: "A"
  },
  {
    name: "Ivern",
    roles: ["JGL"],
    damageType: "AP",
    apRatio: 0.8,
    adRatio: 0.2,
    engage: 5,
    frontline: 4,
    waveclear: 5,
    peel: 10,
    early: 7,
    mid: 9,
    late: 8,
    archetypes: ["Protect-the-Carry"],
    counters: ["Skarner", "Maokai"],
    synergies: ["Tristana", "Corki", "Zeri", "Jinx", "Rengar"],
    metaTier: "B"
  },
  // ================= MID =================
  {
    name: "Aurora",
    roles: ["MID", "TOP"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 8,
    frontline: 3,
    waveclear: 8,
    peel: 4,
    early: 7,
    mid: 10,
    late: 8,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Orianna", "Viktor", "Azir", "Gnar"],
    synergies: ["Vi", "Jarvan IV", "Wukong", "Nocturne", "Rell"],
    metaTier: "S+"
  },
  {
    name: "Azir",
    roles: ["MID"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 8,
    frontline: 2,
    waveclear: 10,
    peel: 7,
    early: 6,
    mid: 8,
    late: 10,
    archetypes: ["Front-to-Back", "Protect-the-Carry"],
    counters: ["Sylas", "Ahri", "Galio", "Yone"],
    synergies: ["K'Sante", "Skarner", "Ornn", "Rell", "Gnar"],
    metaTier: "S+"
  },
  {
    name: "Orianna",
    roles: ["MID"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 7,
    frontline: 2,
    waveclear: 9,
    peel: 7,
    early: 7,
    mid: 9,
    late: 9,
    archetypes: ["Front-to-Back", "Dive / Pick"],
    counters: ["Ahri", "Taliyah", "Galio", "Sylas"],
    synergies: ["Vi", "Jarvan IV", "Nocturne", "Wukong", "Ambessa"],
    metaTier: "S+"
  },
  {
    name: "Yone",
    roles: ["MID", "TOP"],
    damageType: "HYBRID",
    apRatio: 0.3,
    adRatio: 0.7,
    engage: 8,
    frontline: 4,
    waveclear: 8,
    peel: 3,
    early: 6,
    mid: 9,
    late: 10,
    archetypes: ["Dive / Pick", "Split-Push 1-3-1"],
    counters: ["Viktor", "Corki", "Smolder", "Syndra"],
    synergies: ["Sejuani", "Maokai", "Rell", "Nautilus", "Alistar"],
    metaTier: "S+"
  },
  {
    name: "Ahri",
    roles: ["MID"],
    damageType: "AP",
    apRatio: 0.9,
    adRatio: 0.1,
    engage: 7,
    frontline: 2,
    waveclear: 8,
    peel: 5,
    early: 7,
    mid: 9,
    late: 7,
    archetypes: ["Dive / Pick"],
    counters: ["Sylas", "Taliyah", "LeBlanc", "Viktor"],
    synergies: ["Vi", "Wukong", "Xin Zhao", "Lee Sin", "Ambessa"],
    metaTier: "S"
  },
  {
    name: "Taliyah",
    roles: ["MID", "JGL"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 7,
    frontline: 2,
    waveclear: 9,
    peel: 7,
    early: 7,
    mid: 9,
    late: 8,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Sylas", "Ahri", "LeBlanc", "Vi", "Ambessa"],
    synergies: ["Renekton", "Xin Zhao", "Nautilus", "Rell", "Jhin"],
    metaTier: "S"
  },
  {
    name: "Corki",
    roles: ["MID", "BOT"],
    damageType: "AD",
    apRatio: 0.25,
    adRatio: 0.75,
    engage: 3,
    frontline: 2,
    waveclear: 9,
    peel: 3,
    early: 8,
    mid: 9,
    late: 8,
    archetypes: ["Poke / Siege", "Front-to-Back"],
    counters: ["Azir", "Orianna", "Galio"],
    synergies: ["Maokai", "Skarner", "Rumble", "Nautilus", "Braum"],
    metaTier: "S"
  },
  {
    name: "Sylas",
    roles: ["MID", "TOP"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 8,
    frontline: 5,
    waveclear: 6,
    peel: 3,
    early: 6,
    mid: 9,
    late: 8,
    archetypes: ["Dive / Pick"],
    counters: ["Alistar", "Maokai", "Ornn", "Gnar", "Rell"],
    synergies: ["Sejuani", "Vi", "Kai'Sa", "Rakan"],
    metaTier: "S"
  },
  {
    name: "Viktor",
    roles: ["MID"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 4,
    frontline: 2,
    waveclear: 10,
    peel: 6,
    early: 6,
    mid: 8,
    late: 10,
    archetypes: ["Front-to-Back", "Poke / Siege"],
    counters: ["Orianna", "Azir", "Galio", "Taliyah"],
    synergies: ["Ornn", "Skarner", "K'Sante", "Braum", "Poppy"],
    metaTier: "S"
  },
  {
    name: "Galio",
    roles: ["MID", "SUP"],
    damageType: "AP",
    apRatio: 0.9,
    adRatio: 0.1,
    engage: 9,
    frontline: 8,
    waveclear: 8,
    peel: 8,
    early: 6,
    mid: 9,
    late: 7,
    archetypes: ["Dive / Pick", "Protect-the-Carry"],
    counters: ["Aurora", "Ahri", "LeBlanc", "Rumble", "Sylas"],
    synergies: ["Camille", "Vi", "Jarvan IV", "Nocturne", "Jax"],
    metaTier: "A"
  },
  {
    name: "Tristana",
    roles: ["MID", "BOT"],
    damageType: "AD",
    apRatio: 0.1,
    adRatio: 0.9,
    engage: 4,
    frontline: 1,
    waveclear: 8,
    peel: 4,
    early: 8,
    mid: 8,
    late: 9,
    archetypes: ["Split-Push 1-3-1", "Front-to-Back"],
    counters: ["Azir", "Viktor", "Corki", "Smolder"],
    synergies: ["Sejuani", "Maokai", "Ivern", "Rell", "Rumble"],
    metaTier: "A"
  },
  {
    name: "Syndra",
    roles: ["MID"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 6,
    frontline: 1,
    waveclear: 9,
    peel: 6,
    early: 7,
    mid: 9,
    late: 9,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Azir", "Orianna", "Aurora", "Taliyah"],
    synergies: ["Xin Zhao", "Vi", "Nautilus", "Jhin", "Ashe"],
    metaTier: "A"
  },
  {
    name: "Smolder",
    roles: ["MID", "BOT"],
    damageType: "HYBRID",
    apRatio: 0.35,
    adRatio: 0.65,
    engage: 2,
    frontline: 1,
    waveclear: 9,
    peel: 3,
    early: 4,
    mid: 7,
    late: 10,
    archetypes: ["Protect-the-Carry", "Poke / Siege"],
    counters: ["Ornn", "Sion", "K'Sante", "Skarner"],
    synergies: ["Ornn", "Braum", "Poppy", "Maokai", "Lulu"],
    metaTier: "A"
  },
  {
    name: "LeBlanc",
    roles: ["MID"],
    damageType: "AP",
    apRatio: 0.9,
    adRatio: 0.1,
    engage: 6,
    frontline: 1,
    waveclear: 6,
    peel: 3,
    early: 9,
    mid: 9,
    late: 6,
    archetypes: ["Dive / Pick", "Split-Push 1-3-1"],
    counters: ["Syndra", "Viktor", "Smolder", "Jinx"],
    synergies: ["Nidalee", "Lee Sin", "Xin Zhao", "Nautilus", "Ashe"],
    metaTier: "A"
  },
  // ================= BOT (ADC) =================
  {
    name: "Varus",
    roles: ["BOT"],
    damageType: "HYBRID",
    apRatio: 0.35,
    adRatio: 0.65,
    engage: 7,
    frontline: 1,
    waveclear: 8,
    peel: 4,
    early: 9,
    mid: 8,
    late: 7,
    archetypes: ["Poke / Siege", "Front-to-Back"],
    counters: ["Kai'Sa", "Zeri", "Jinx", "Xayah"],
    synergies: ["Karma", "Renata Glasc", "Nautilus", "Maokai", "Jayce"],
    metaTier: "S+"
  },
  {
    name: "Kalista",
    roles: ["BOT"],
    damageType: "AD",
    apRatio: 0.05,
    adRatio: 0.95,
    engage: 7,
    frontline: 2,
    waveclear: 7,
    peel: 7,
    early: 10,
    mid: 8,
    late: 5,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Ezreal", "Jinx", "Kai'Sa", "Zeri"],
    synergies: ["Renata Glasc", "Nautilus", "Alistar", "Rell", "Neeko"],
    metaTier: "S+"
  },
  {
    name: "Kai'Sa",
    roles: ["BOT"],
    damageType: "HYBRID",
    apRatio: 0.4,
    adRatio: 0.6,
    engage: 5,
    frontline: 1,
    waveclear: 7,
    peel: 3,
    early: 6,
    mid: 9,
    late: 9,
    archetypes: ["Dive / Pick"],
    counters: ["Ezreal", "Jhin", "Ashe"],
    synergies: ["Nautilus", "Rell", "Rakan", "Vi", "Ambessa"],
    metaTier: "S+"
  },
  {
    name: "Ashe",
    roles: ["BOT", "SUP"],
    damageType: "AD",
    apRatio: 0.1,
    adRatio: 0.9,
    engage: 8,
    frontline: 1,
    waveclear: 7,
    peel: 6,
    early: 9,
    mid: 8,
    late: 7,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Kalista", "Kai'Sa", "Xayah"],
    synergies: ["Braum", "Zyra", "Rumble", "LeBlanc", "Taliyah"],
    metaTier: "S"
  },
  {
    name: "Ezreal",
    roles: ["BOT"],
    damageType: "HYBRID",
    apRatio: 0.25,
    adRatio: 0.75,
    engage: 2,
    frontline: 1,
    waveclear: 6,
    peel: 5,
    early: 8,
    mid: 9,
    late: 7,
    archetypes: ["Poke / Siege"],
    counters: ["Ashe", "Jhin", "Varus"],
    synergies: ["Karma", "Leona", "Maokai", "Jayce", "Braum"],
    metaTier: "S"
  },
  {
    name: "Jhin",
    roles: ["BOT"],
    damageType: "AD",
    apRatio: 0.1,
    adRatio: 0.9,
    engage: 7,
    frontline: 1,
    waveclear: 7,
    peel: 4,
    early: 8,
    mid: 8,
    late: 7,
    archetypes: ["Dive / Pick", "Poke / Siege"],
    counters: ["Miss Fortune", "Jinx", "Ashe"],
    synergies: ["Rumble", "Zyra", "Nautilus", "Taliyah", "Karma"],
    metaTier: "S"
  },
  {
    name: "Xayah",
    roles: ["BOT"],
    damageType: "AD",
    apRatio: 0.05,
    adRatio: 0.95,
    engage: 4,
    frontline: 2,
    waveclear: 8,
    peel: 7,
    early: 6,
    mid: 8,
    late: 9,
    archetypes: ["Front-to-Back", "Protect-the-Carry"],
    counters: ["Kai'Sa", "Vi", "Ambessa", "Rell", "Nautilus"],
    synergies: ["Rakan", "Braum", "Lulu", "Ornn", "K'Sante"],
    metaTier: "S"
  },
  {
    name: "Jinx",
    roles: ["BOT"],
    damageType: "AD",
    apRatio: 0.05,
    adRatio: 0.95,
    engage: 3,
    frontline: 1,
    waveclear: 9,
    peel: 4,
    early: 5,
    mid: 8,
    late: 10,
    archetypes: ["Protect-the-Carry", "Front-to-Back"],
    counters: ["Xayah", "Aphelios", "Sion"],
    synergies: ["Tahm Kench", "Lulu", "Braum", "Ornn", "K'Sante"],
    metaTier: "S"
  },
  {
    name: "Zeri",
    roles: ["BOT"],
    damageType: "HYBRID",
    apRatio: 0.25,
    adRatio: 0.75,
    engage: 3,
    frontline: 1,
    waveclear: 8,
    peel: 5,
    early: 5,
    mid: 8,
    late: 10,
    archetypes: ["Protect-the-Carry", "Front-to-Back"],
    counters: ["Ezreal", "Jhin", "Aphelios"],
    synergies: ["Lulu", "Rakan", "Yuumi", "Ivern", "Sion"],
    metaTier: "A"
  },
  {
    name: "Miss Fortune",
    roles: ["BOT"],
    damageType: "AD",
    apRatio: 0.15,
    adRatio: 0.85,
    engage: 5,
    frontline: 1,
    waveclear: 8,
    peel: 3,
    early: 8,
    mid: 9,
    late: 7,
    archetypes: ["Front-to-Back", "Dive / Pick"],
    counters: ["Varus", "Ashe", "Kalista"],
    synergies: ["Rell", "Leona", "Jarvan IV", "Wukong", "Amumu"],
    metaTier: "A"
  },
  {
    name: "Aphelios",
    roles: ["BOT"],
    damageType: "AD",
    apRatio: 0.05,
    adRatio: 0.95,
    engage: 4,
    frontline: 1,
    waveclear: 8,
    peel: 4,
    early: 5,
    mid: 8,
    late: 10,
    archetypes: ["Protect-the-Carry", "Front-to-Back"],
    counters: ["Xayah", "Kai'Sa"],
    synergies: ["Thresh", "Lulu", "Tahm Kench", "Ornn", "Poppy"],
    metaTier: "A"
  },
  // ================= SUPPORT =================
  {
    name: "Rell",
    roles: ["SUP"],
    damageType: "TANK",
    apRatio: 0.75,
    adRatio: 0.25,
    engage: 10,
    frontline: 9,
    waveclear: 3,
    peel: 7,
    early: 7,
    mid: 9,
    late: 8,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Nautilus", "Leona", "Tahm Kench"],
    synergies: ["Miss Fortune", "Kai'Sa", "Aurora", "Azir", "Yone"],
    metaTier: "S+"
  },
  {
    name: "Nautilus",
    roles: ["SUP"],
    damageType: "TANK",
    apRatio: 0.8,
    adRatio: 0.2,
    engage: 10,
    frontline: 8,
    waveclear: 4,
    peel: 7,
    early: 8,
    mid: 9,
    late: 6,
    archetypes: ["Dive / Pick"],
    counters: ["Lulu", "Karma", "Renata Glasc", "Jinx"],
    synergies: ["Kai'Sa", "Kalista", "Varus", "Jhin", "Taliyah"],
    metaTier: "S+"
  },
  {
    name: "Rakan",
    roles: ["SUP"],
    damageType: "TANK",
    apRatio: 0.85,
    adRatio: 0.15,
    engage: 10,
    frontline: 6,
    waveclear: 3,
    peel: 7,
    early: 6,
    mid: 9,
    late: 9,
    archetypes: ["Dive / Pick", "Front-to-Back"],
    counters: ["Karma", "Lulu", "Zyra"],
    synergies: ["Xayah", "Kai'Sa", "Zeri", "Ambessa", "Sylas"],
    metaTier: "S+"
  },
  {
    name: "Alistar",
    roles: ["SUP"],
    damageType: "TANK",
    apRatio: 0.8,
    adRatio: 0.2,
    engage: 9,
    frontline: 10,
    waveclear: 3,
    peel: 9,
    early: 6,
    mid: 9,
    late: 9,
    archetypes: ["Front-to-Back", "Dive / Pick"],
    counters: ["Rell", "Leona", "Nautilus", "Rakan"],
    synergies: ["Kalista", "Yone", "Orianna", "Jinx", "Kai'Sa"],
    metaTier: "S"
  },
  {
    name: "Renata Glasc",
    roles: ["SUP"],
    damageType: "AP",
    apRatio: 0.85,
    adRatio: 0.15,
    engage: 6,
    frontline: 2,
    waveclear: 4,
    peel: 10,
    early: 7,
    mid: 9,
    late: 9,
    archetypes: ["Protect-the-Carry", "Front-to-Back"],
    counters: ["Alistar", "Rell", "Vi", "Wukong", "Yone"],
    synergies: ["Kalista", "Varus", "Jinx", "Draven", "Aphelios"],
    metaTier: "S"
  },
  {
    name: "Braum",
    roles: ["SUP"],
    damageType: "TANK",
    apRatio: 0.5,
    adRatio: 0.5,
    engage: 6,
    frontline: 9,
    waveclear: 2,
    peel: 10,
    early: 6,
    mid: 8,
    late: 8,
    archetypes: ["Protect-the-Carry", "Front-to-Back"],
    counters: ["Nautilus", "Leona", "Ornn", "Miss Fortune", "Ezreal"],
    synergies: ["Ashe", "Lucian", "Corki", "Jinx", "Xayah"],
    metaTier: "S"
  },
  {
    name: "Leona",
    roles: ["SUP"],
    damageType: "TANK",
    apRatio: 0.75,
    adRatio: 0.25,
    engage: 10,
    frontline: 9,
    waveclear: 3,
    peel: 6,
    early: 8,
    mid: 9,
    late: 7,
    archetypes: ["Dive / Pick"],
    counters: ["Lulu", "Karma", "Zyra", "Jinx"],
    synergies: ["Miss Fortune", "Ezreal", "Kai'Sa", "Rumble", "Aurora"],
    metaTier: "S"
  },
  {
    name: "Karma",
    roles: ["SUP", "MID"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 4,
    frontline: 2,
    waveclear: 7,
    peel: 8,
    early: 10,
    mid: 8,
    late: 6,
    archetypes: ["Poke / Siege"],
    counters: ["Braum", "Tahm Kench", "Alistar", "Renata Glasc"],
    synergies: ["Ezreal", "Varus", "Jhin", "Jayce", "Caitlyn"],
    metaTier: "A"
  },
  {
    name: "Lulu",
    roles: ["SUP"],
    damageType: "AP",
    apRatio: 0.9,
    adRatio: 0.1,
    engage: 2,
    frontline: 1,
    waveclear: 4,
    peel: 10,
    early: 7,
    mid: 8,
    late: 9,
    archetypes: ["Protect-the-Carry"],
    counters: ["Vi", "Ambessa", "Rakan", "Yone"],
    synergies: ["Jinx", "Zeri", "Aphelios", "Xayah", "Jax"],
    metaTier: "A"
  },
  {
    name: "Neeko",
    roles: ["SUP", "MID"],
    damageType: "AP",
    apRatio: 0.95,
    adRatio: 0.05,
    engage: 9,
    frontline: 3,
    waveclear: 8,
    peel: 5,
    early: 9,
    mid: 9,
    late: 7,
    archetypes: ["Dive / Pick"],
    counters: ["Lulu", "Braum", "Renata Glasc"],
    synergies: ["Kalista", "Nocturne", "Rumble", "Jhin", "Varus"],
    metaTier: "A"
  },
  {
    name: "Tahm Kench",
    roles: ["SUP", "TOP"],
    damageType: "TANK",
    apRatio: 0.7,
    adRatio: 0.3,
    engage: 6,
    frontline: 10,
    waveclear: 4,
    peel: 10,
    early: 6,
    mid: 8,
    late: 8,
    archetypes: ["Protect-the-Carry"],
    counters: ["Nautilus", "Leona", "Vi", "Syndra"],
    synergies: ["Jinx", "Aphelios", "Senna", "Varus", "Viktor"],
    metaTier: "A"
  }
];
var CHAMPION_MAP = new Map(
  CHAMPIONS.map((c) => [c.name.toLowerCase(), c])
);
var ROLES = ["TOP", "JGL", "MID", "BOT", "SUP"];
function getChampion(name) {
  return CHAMPION_MAP.get(name.trim().toLowerCase());
}
function normalizeChampionName(raw) {
  const found = getChampion(raw);
  return found ? found.name : raw.trim();
}

// src/data/sampleGridCorpus.ts
var SAMPLE_ROSTERS = {
  "Cloud9 Kia": {
    teamId: "grid-team-c9",
    teamName: "Cloud9 Kia",
    players: {
      TOP: { id: "p-c9-top", name: "Thanatos" },
      JGL: { id: "p-c9-jgl", name: "Blaber" },
      MID: { id: "p-c9-mid", name: "Loki" },
      BOT: { id: "p-c9-bot", name: "Zven" },
      SUP: { id: "p-c9-sup", name: "Vulcan" }
    }
  },
  "Team Liquid Honda": {
    teamId: "grid-team-tl",
    teamName: "Team Liquid Honda",
    players: {
      TOP: { id: "p-tl-top", name: "Impact" },
      JGL: { id: "p-tl-jgl", name: "UmTi" },
      MID: { id: "p-tl-mid", name: "APA" },
      BOT: { id: "p-tl-bot", name: "Yeon" },
      SUP: { id: "p-tl-sup", name: "CoreJJ" }
    }
  },
  "FlyQuest": {
    teamId: "grid-team-fly",
    teamName: "FlyQuest",
    players: {
      TOP: { id: "p-fly-top", name: "Bwipo" },
      JGL: { id: "p-fly-jgl", name: "Inspired" },
      MID: { id: "p-fly-mid", name: "Quad" },
      BOT: { id: "p-fly-bot", name: "Massu" },
      SUP: { id: "p-fly-sup", name: "Busio" }
    }
  },
  "100 Thieves": {
    teamId: "grid-team-100t",
    teamName: "100 Thieves",
    players: {
      TOP: { id: "p-100t-top", name: "Sniper" },
      JGL: { id: "p-100t-jgl", name: "River" },
      MID: { id: "p-100t-mid", name: "Quid" },
      BOT: { id: "p-100t-bot", name: "FBI" },
      SUP: { id: "p-100t-sup", name: "Eyla" }
    }
  },
  "Shopify Rebellion": {
    teamId: "grid-team-sr",
    teamName: "Shopify Rebellion",
    players: {
      TOP: { id: "p-sr-top", name: "Fudge" },
      JGL: { id: "p-sr-jgl", name: "Contractz" },
      MID: { id: "p-sr-mid", name: "Palafox" },
      BOT: { id: "p-sr-bot", name: "Bvoy" },
      SUP: { id: "p-sr-sup", name: "Ceos" }
    }
  }
};
var ROLE_ORDER = ["TOP", "JGL", "MID", "BOT", "SUP"];
function buildGame(seriesId, spec) {
  const blueRoster = SAMPLE_ROSTERS[spec.blueTeam];
  const redRoster = SAMPLE_ROSTERS[spec.redTeam];
  const actions = [
    { type: "ban", teamId: blueRoster.teamId, champ: spec.blueBans[0] },
    { type: "ban", teamId: redRoster.teamId, champ: spec.redBans[0] },
    { type: "ban", teamId: blueRoster.teamId, champ: spec.blueBans[1] },
    { type: "ban", teamId: redRoster.teamId, champ: spec.redBans[1] },
    { type: "ban", teamId: blueRoster.teamId, champ: spec.blueBans[2] },
    { type: "ban", teamId: redRoster.teamId, champ: spec.redBans[2] },
    { type: "pick", teamId: blueRoster.teamId, champ: spec.bluePicks.JGL },
    { type: "pick", teamId: redRoster.teamId, champ: spec.redPicks.BOT },
    { type: "pick", teamId: redRoster.teamId, champ: spec.redPicks.SUP },
    { type: "pick", teamId: blueRoster.teamId, champ: spec.bluePicks.BOT },
    { type: "pick", teamId: blueRoster.teamId, champ: spec.bluePicks.SUP },
    { type: "pick", teamId: redRoster.teamId, champ: spec.redPicks.JGL },
    { type: "ban", teamId: redRoster.teamId, champ: spec.redBans[3] },
    { type: "ban", teamId: blueRoster.teamId, champ: spec.blueBans[3] },
    { type: "ban", teamId: redRoster.teamId, champ: spec.redBans[4] },
    { type: "ban", teamId: blueRoster.teamId, champ: spec.blueBans[4] },
    { type: "pick", teamId: redRoster.teamId, champ: spec.redPicks.MID },
    { type: "pick", teamId: blueRoster.teamId, champ: spec.bluePicks.MID },
    { type: "pick", teamId: blueRoster.teamId, champ: spec.bluePicks.TOP },
    { type: "pick", teamId: redRoster.teamId, champ: spec.redPicks.TOP }
  ];
  const makePlayers = (roster, picks, teamKills, teamDeaths, teamGold, won) => {
    const killWeights = { TOP: 0.18, JGL: 0.21, MID: 0.26, BOT: 0.29, SUP: 0.06 };
    const deathWeights = { TOP: 0.22, JGL: 0.21, MID: 0.17, BOT: 0.15, SUP: 0.25 };
    const goldWeights = { TOP: 0.21, JGL: 0.18, MID: 0.23, BOT: 0.26, SUP: 0.12 };
    const csPerMin = { TOP: 8.4, JGL: 6.5, MID: 8.9, BOT: 9.4, SUP: 1.3 };
    const visBase = { TOP: 28, JGL: 46, MID: 34, BOT: 32, SUP: 92 };
    return ROLE_ORDER.map((role, idx) => {
      const p = roster.players[role];
      const k = Math.max(0, Math.round(teamKills * killWeights[role] + (won && idx === 3 ? 1 : 0)));
      const d = Math.max(0, Math.round(teamDeaths * deathWeights[role]));
      const a = Math.max(1, Math.round(teamKills * (role === "SUP" ? 0.78 : role === "JGL" ? 0.62 : 0.45)));
      const nw = Math.round(teamGold * goldWeights[role]);
      const cs = Math.round(csPerMin[role] * spec.durationMin);
      const vis = Math.round(visBase[role] * (spec.durationMin / 30));
      return {
        id: p.id,
        name: p.name,
        role,
        character: { id: `champ-${picks[role].toLowerCase().replace(/[^a-z0-9]/g, "")}`, name: picks[role] },
        kills: k,
        deaths: d,
        killAssistsGiven: a,
        netWorth: nw,
        money: Math.round(nw * 0.12),
        unitKills: [{ unitName: "minion", count: cs }],
        creepScore: cs,
        visionScore: vis
      };
    });
  };
  return {
    id: `${seriesId}-g${spec.seq}`,
    sequenceNumber: spec.seq,
    finished: true,
    draftActions: actions.map((a, idx) => ({
      id: `${seriesId}-g${spec.seq}-da-${idx + 1}`,
      type: a.type,
      sequenceNumber: idx + 1,
      drafter: { id: a.teamId, type: "team" },
      draftable: { id: `champ-${a.champ.toLowerCase().replace(/[^a-z0-9]/g, "")}`, type: "character", name: a.champ }
    })),
    teams: [
      {
        id: blueRoster.teamId,
        name: blueRoster.teamName,
        side: "blue",
        won: spec.winner === "blue",
        score: spec.winner === "blue" ? 1 : 0,
        kills: spec.blueKills,
        deaths: spec.redKills,
        netWorth: spec.blueGold,
        structuresDestroyed: { turrets: spec.blueTowers, inhibitors: spec.winner === "blue" ? 2 : 0 },
        objectives: [
          { type: "slayDragon", completionCount: spec.blueDragons },
          { type: "slayVoidgrub", completionCount: spec.blueGrubs },
          { type: "slayRiftHerald", completionCount: spec.blueHeralds },
          { type: "slayBaron", completionCount: spec.blueBarons },
          { type: "destroyTower", completionCount: spec.blueTowers }
        ],
        players: makePlayers(blueRoster, spec.bluePicks, spec.blueKills, spec.redKills, spec.blueGold, spec.winner === "blue")
      },
      {
        id: redRoster.teamId,
        name: redRoster.teamName,
        side: "red",
        won: spec.winner === "red",
        score: spec.winner === "red" ? 1 : 0,
        kills: spec.redKills,
        deaths: spec.blueKills,
        netWorth: spec.redGold,
        structuresDestroyed: { turrets: spec.redTowers, inhibitors: spec.winner === "red" ? 2 : 0 },
        objectives: [
          { type: "slayDragon", completionCount: spec.redDragons },
          { type: "slayVoidgrub", completionCount: spec.redGrubs },
          { type: "slayRiftHerald", completionCount: spec.redHeralds },
          { type: "slayBaron", completionCount: spec.redBarons },
          { type: "destroyTower", completionCount: spec.redTowers }
        ],
        players: makePlayers(redRoster, spec.redPicks, spec.redKills, spec.blueKills, spec.redGold, spec.winner === "red")
      }
    ],
    macroTelemetry: {
      durationMinutes: spec.durationMin,
      blueGoldDiffAt10: spec.blueGoldDiff[0],
      blueGoldDiffAt15: spec.blueGoldDiff[1],
      blueGoldDiffAt20: spec.blueGoldDiff[2],
      blueGoldDiffEnd: spec.blueGoldDiff[3],
      firstBloodSide: spec.firstBloodSide,
      firstTowerSide: spec.firstTowerSide,
      firstDragonSide: spec.firstDragonSide,
      dragonSoulSide: spec.dragonSoulSide,
      objectiveSetupLeadSec: { blue: spec.setupLeadSec[0], red: spec.setupLeadSec[1] },
      visionScorePerMin: { blue: spec.visionPerMin[0], red: spec.visionPerMin[1] },
      jungleProximity: { blue: spec.blueProx, red: spec.redProx }
    }
  };
}
var PROX_TOP_GRUB = { topLane: 78, midLane: 66, botLane: 42, grubRiver: 89, drakeRiver: 51, enemyJungle: 68 };
var PROX_BOT_DRAKE = { topLane: 38, midLane: 60, botLane: 84, grubRiver: 46, drakeRiver: 88, enemyJungle: 48 };
var PROX_INVADE_FLEX = { topLane: 64, midLane: 74, botLane: 62, grubRiver: 76, drakeRiver: 71, enemyJungle: 86 };
var PROX_EARLY_HERALD = { topLane: 82, midLane: 71, botLane: 45, grubRiver: 81, drakeRiver: 44, enemyJungle: 62 };
var PROX_BALANCED = { topLane: 62, midLane: 68, botLane: 65, grubRiver: 68, drakeRiver: 67, enemyJungle: 61 };
function makeSeries(id, format, tournamentName, playedAt, teamA, teamB, gameSpecs) {
  const rA = SAMPLE_ROSTERS[teamA];
  const rB = SAMPLE_ROSTERS[teamB];
  const games = gameSpecs.map((g) => buildGame(id, g));
  let scoreA = 0;
  let scoreB = 0;
  for (const g of gameSpecs) {
    const winnerName = g.winner === "blue" ? g.blueTeam : g.redTeam;
    if (winnerName === teamA) scoreA++;
    else scoreB++;
  }
  return {
    id,
    started: true,
    finished: true,
    format,
    tournamentName,
    patch: "25.S2.1",
    playedAt,
    dataOrigin: "synthetic-sample",
    teams: [
      { id: rA.teamId, name: rA.teamName, score: scoreA, won: scoreA > scoreB },
      { id: rB.teamId, name: rB.teamName, score: scoreB, won: scoreB > scoreA }
    ],
    games
  };
}
var SAMPLE_GRID_CORPUS = [
  // =========================================================================
  // TEAM LIQUID HONDA — 3 Series (8 Games): Strong Blue-Side (+35% delta),
  // Dominant Voidgrubs/Top-River tempo, APA Ziggs/Tristana/Corki/Azir pressure,
  // 54s objective setups, disciplined mid-game snowballs.
  // =========================================================================
  makeSeries("sample-grid-2601", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-09-12T20:00:00Z", "Team Liquid Honda", "Cloud9 Kia", [
    {
      seq: 1,
      blueTeam: "Team Liquid Honda",
      redTeam: "Cloud9 Kia",
      winner: "blue",
      durationMin: 30,
      blueBans: ["Aurora", "Vi", "Kalista", "Rakan", "Yone"],
      redBans: ["Skarner", "Rumble", "Tristana", "K'Sante", "Rell"],
      bluePicks: { TOP: "Renekton", JGL: "Sejuani", MID: "Corki", BOT: "Varus", SUP: "Nautilus" },
      redPicks: { TOP: "Gnar", JGL: "Wukong", MID: "Orianna", BOT: "Kai'Sa", SUP: "Alistar" },
      blueKills: 16,
      redKills: 8,
      blueGold: 61400,
      redGold: 53200,
      blueTowers: 9,
      redTowers: 3,
      blueDragons: 3,
      redDragons: 1,
      blueGrubs: 5,
      redGrubs: 1,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [1250, 2900, 4800, 8200],
      setupLeadSec: [56, 41],
      visionPerMin: [4.1, 3.6],
      blueProx: PROX_TOP_GRUB,
      redProx: PROX_BALANCED
    },
    {
      seq: 2,
      blueTeam: "Cloud9 Kia",
      redTeam: "Team Liquid Honda",
      winner: "blue",
      durationMin: 33,
      blueBans: ["Skarner", "Corki", "Tristana", "Rumble", "Maokai"],
      redBans: ["Aurora", "Kalista", "Vi", "Azir", "Poppy"],
      bluePicks: { TOP: "K'Sante", JGL: "Xin Zhao", MID: "Ahri", BOT: "Ashe", SUP: "Braum" },
      redPicks: { TOP: "Ornn", JGL: "Viego", MID: "Taliyah", BOT: "Ezreal", SUP: "Karma" },
      blueKills: 15,
      redKills: 11,
      blueGold: 66200,
      redGold: 60100,
      blueTowers: 9,
      redTowers: 4,
      blueDragons: 4,
      redDragons: 1,
      blueGrubs: 3,
      redGrubs: 3,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "blue",
      blueGoldDiff: [600, 1450, 3100, 6100],
      setupLeadSec: [48, 51],
      visionPerMin: [3.9, 3.8],
      blueProx: PROX_BALANCED,
      redProx: PROX_TOP_GRUB
    },
    {
      seq: 3,
      blueTeam: "Team Liquid Honda",
      redTeam: "Cloud9 Kia",
      winner: "blue",
      durationMin: 29,
      blueBans: ["Aurora", "Kalista", "K'Sante", "Xin Zhao", "Xayah"],
      redBans: ["Skarner", "Rumble", "Tristana", "Maokai", "Rell"],
      bluePicks: { TOP: "Jax", JGL: "Poppy", MID: "Azir", BOT: "Jhin", SUP: "Leona" },
      redPicks: { TOP: "Ambessa", JGL: "Jarvan IV", MID: "Sylas", BOT: "Jinx", SUP: "Renata Glasc" },
      blueKills: 18,
      redKills: 9,
      blueGold: 60500,
      redGold: 52100,
      blueTowers: 10,
      redTowers: 2,
      blueDragons: 3,
      redDragons: 1,
      blueGrubs: 6,
      redGrubs: 0,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [1480, 3200, 5600, 8400],
      setupLeadSec: [58, 39],
      visionPerMin: [4.2, 3.5],
      blueProx: PROX_TOP_GRUB,
      redProx: PROX_BALANCED
    }
  ]),
  makeSeries("sample-grid-2602", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-09-19T21:00:00Z", "Team Liquid Honda", "100 Thieves", [
    {
      seq: 1,
      blueTeam: "Team Liquid Honda",
      redTeam: "100 Thieves",
      winner: "blue",
      durationMin: 28,
      blueBans: ["Vi", "Yone", "Aurora", "Rakan", "Ahri"],
      redBans: ["Skarner", "Tristana", "Corki", "Rumble", "Nautilus"],
      bluePicks: { TOP: "K'Sante", JGL: "Maokai", MID: "Azir", BOT: "Varus", SUP: "Rell" },
      redPicks: { TOP: "Ambessa", JGL: "Viego", MID: "Orianna", BOT: "Jinx", SUP: "Lulu" },
      blueKills: 17,
      redKills: 6,
      blueGold: 58900,
      redGold: 49200,
      blueTowers: 9,
      redTowers: 1,
      blueDragons: 2,
      redDragons: 2,
      blueGrubs: 6,
      redGrubs: 0,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "red",
      dragonSoulSide: "none",
      blueGoldDiff: [1650, 3700, 6200, 9700],
      setupLeadSec: [55, 37],
      visionPerMin: [4.3, 3.4],
      blueProx: PROX_TOP_GRUB,
      redProx: PROX_BOT_DRAKE
    },
    {
      seq: 2,
      blueTeam: "100 Thieves",
      redTeam: "Team Liquid Honda",
      winner: "blue",
      durationMin: 36,
      blueBans: ["Skarner", "Tristana", "Maokai", "Rumble", "Varus"],
      redBans: ["Vi", "Aurora", "Yone", "Kai'Sa", "Rakan"],
      bluePicks: { TOP: "Gnar", JGL: "Sejuani", MID: "Syndra", BOT: "Aphelios", SUP: "Thresh".replace("Thresh", "Braum") },
      redPicks: { TOP: "Renekton", JGL: "Xin Zhao", MID: "Corki", BOT: "Kalista", SUP: "Renata Glasc" },
      blueKills: 16,
      redKills: 12,
      blueGold: 71800,
      redGold: 66900,
      blueTowers: 8,
      redTowers: 5,
      blueDragons: 4,
      redDragons: 1,
      blueGrubs: 2,
      redGrubs: 4,
      blueHeralds: 0,
      redHeralds: 1,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "red",
      firstTowerSide: "red",
      firstDragonSide: "blue",
      dragonSoulSide: "blue",
      blueGoldDiff: [-900, -450, 1200, 4900],
      setupLeadSec: [46, 52],
      visionPerMin: [3.7, 3.9],
      blueProx: PROX_BOT_DRAKE,
      redProx: PROX_TOP_GRUB
    },
    {
      seq: 3,
      blueTeam: "Team Liquid Honda",
      redTeam: "100 Thieves",
      winner: "blue",
      durationMin: 31,
      blueBans: ["Yone", "Aurora", "Vi", "Aphelios", "Jinx"],
      redBans: ["Skarner", "Tristana", "Corki", "Azir", "Rell"],
      bluePicks: { TOP: "Rumble", JGL: "Skarner".replace("Skarner", "Wukong"), MID: "Taliyah", BOT: "Ashe", SUP: "Alistar" },
      redPicks: { TOP: "Ornn", JGL: "Lee Sin", MID: "Viktor", BOT: "Xayah", SUP: "Rakan" },
      blueKills: 15,
      redKills: 7,
      blueGold: 63200,
      redGold: 55100,
      blueTowers: 9,
      redTowers: 3,
      blueDragons: 3,
      redDragons: 1,
      blueGrubs: 5,
      redGrubs: 1,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [1100, 2600, 4900, 8100],
      setupLeadSec: [57, 40],
      visionPerMin: [4, 3.5],
      blueProx: PROX_TOP_GRUB,
      redProx: PROX_BOT_DRAKE
    }
  ]),
  makeSeries("sample-grid-2603", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-09-26T20:00:00Z", "FlyQuest", "Team Liquid Honda", [
    {
      seq: 1,
      blueTeam: "Team Liquid Honda",
      redTeam: "FlyQuest",
      winner: "red",
      durationMin: 34,
      blueBans: ["Nidalee", "Zyra", "Aurora", "Rakan", "Yone"],
      redBans: ["Skarner", "Tristana", "Rumble", "Varus", "Maokai"],
      bluePicks: { TOP: "K'Sante", JGL: "Sejuani", MID: "Azir", BOT: "Ashe", SUP: "Braum" },
      redPicks: { TOP: "Jayce", JGL: "Ivern", MID: "Corki", BOT: "Kai'Sa", SUP: "Rell" },
      blueKills: 10,
      redKills: 16,
      blueGold: 63100,
      redGold: 68900,
      blueTowers: 4,
      redTowers: 9,
      blueDragons: 2,
      redDragons: 3,
      blueGrubs: 4,
      redGrubs: 2,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "red",
      firstTowerSide: "blue",
      firstDragonSide: "red",
      dragonSoulSide: "none",
      blueGoldDiff: [700, 500, -1400, -5800],
      setupLeadSec: [53, 52],
      visionPerMin: [4, 4.1],
      blueProx: PROX_TOP_GRUB,
      redProx: PROX_INVADE_FLEX
    },
    {
      seq: 2,
      blueTeam: "FlyQuest",
      redTeam: "Team Liquid Honda",
      winner: "blue",
      durationMin: 31,
      blueBans: ["Skarner", "Tristana", "Rumble", "Corki", "Nautilus"],
      redBans: ["Aurora", "Nidalee", "Zyra", "Vi", "Jayce"],
      bluePicks: { TOP: "Gragas", JGL: "Viego", MID: "Orianna", BOT: "Varus", SUP: "Poppy" },
      redPicks: { TOP: "Renekton", JGL: "Maokai", MID: "Taliyah", BOT: "Jhin", SUP: "Leona" },
      blueKills: 18,
      redKills: 9,
      blueGold: 64100,
      redGold: 55800,
      blueTowers: 9,
      redTowers: 2,
      blueDragons: 3,
      redDragons: 1,
      blueGrubs: 4,
      redGrubs: 2,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [1100, 2800, 4900, 8300],
      setupLeadSec: [54, 49],
      visionPerMin: [4.2, 3.8],
      blueProx: PROX_INVADE_FLEX,
      redProx: PROX_TOP_GRUB
    }
  ]),
  // =========================================================================
  // FLYQUEST — 3 Additional Series (7 Games total w/ above = 9 Games):
  // Red-Side Counter-Pick Masters, Deep Flex Drafts (Bwipo Gragas/Urgot/Jayce,
  // Inspired Zyra/Nidalee/Viego/Skarner), High Enemy-Jungle Invade Proximity,
  // Elite Mid-Game Skirmish Turnarounds!
  // =========================================================================
  makeSeries("sample-grid-2604", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-10-03T20:00:00Z", "FlyQuest", "Cloud9 Kia", [
    {
      seq: 1,
      blueTeam: "Cloud9 Kia",
      redTeam: "FlyQuest",
      winner: "red",
      durationMin: 32,
      blueBans: ["Zyra", "Aurora", "Skarner", "Poppy", "Rakan"],
      redBans: ["Kalista", "Vi", "Rumble", "K'Sante", "Azir"],
      bluePicks: { TOP: "Renekton", JGL: "Sejuani", MID: "Orianna", BOT: "Varus", SUP: "Nautilus" },
      redPicks: { TOP: "Gragas", JGL: "Nidalee", MID: "Yone", BOT: "Kai'Sa", SUP: "Rell" },
      blueKills: 11,
      redKills: 18,
      blueGold: 59800,
      redGold: 66200,
      blueTowers: 4,
      redTowers: 9,
      blueDragons: 2,
      redDragons: 3,
      blueGrubs: 2,
      redGrubs: 4,
      blueHeralds: 0,
      redHeralds: 1,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "red",
      firstTowerSide: "red",
      firstDragonSide: "red",
      dragonSoulSide: "none",
      blueGoldDiff: [-750, -1900, -3600, -6400],
      setupLeadSec: [44, 53],
      visionPerMin: [3.7, 4.1],
      blueProx: PROX_BALANCED,
      redProx: PROX_INVADE_FLEX
    },
    {
      seq: 2,
      blueTeam: "FlyQuest",
      redTeam: "Cloud9 Kia",
      winner: "red",
      durationMin: 35,
      blueBans: ["Kalista", "Vi", "Aurora", "Azir", "Xayah"],
      redBans: ["Zyra", "Nidalee", "Yone", "Skarner", "Poppy"],
      bluePicks: { TOP: "Jayce", JGL: "Wukong", MID: "Taliyah", BOT: "Ezreal", SUP: "Karma" },
      redPicks: { TOP: "K'Sante", JGL: "Xin Zhao", MID: "Ahri", BOT: "Jinx", SUP: "Braum" },
      blueKills: 13,
      redKills: 17,
      blueGold: 66400,
      redGold: 71900,
      blueTowers: 5,
      redTowers: 9,
      blueDragons: 2,
      redDragons: 4,
      blueGrubs: 4,
      redGrubs: 2,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 0,
      redBarons: 2,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "red",
      dragonSoulSide: "red",
      blueGoldDiff: [900, 1200, -1100, -5500],
      setupLeadSec: [50, 51],
      visionPerMin: [4, 4],
      blueProx: PROX_INVADE_FLEX,
      redProx: PROX_BALANCED
    },
    {
      seq: 3,
      blueTeam: "Cloud9 Kia",
      redTeam: "FlyQuest",
      winner: "red",
      durationMin: 30,
      blueBans: ["Zyra", "Yone", "Aurora", "Nidalee", "Gragas"],
      redBans: ["Kalista", "Vi", "Rumble", "K'Sante", "Braum"],
      bluePicks: { TOP: "Gnar", JGL: "Maokai", MID: "Azir", BOT: "Ashe", SUP: "Alistar" },
      redPicks: { TOP: "Ambessa", JGL: "Skarner", MID: "Corki", BOT: "Xayah", SUP: "Rakan" },
      blueKills: 9,
      redKills: 16,
      blueGold: 55100,
      redGold: 62800,
      blueTowers: 3,
      redTowers: 10,
      blueDragons: 1,
      redDragons: 3,
      blueGrubs: 3,
      redGrubs: 3,
      blueHeralds: 0,
      redHeralds: 1,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "red",
      firstTowerSide: "red",
      firstDragonSide: "red",
      dragonSoulSide: "none",
      blueGoldDiff: [-600, -2100, -4500, -7700],
      setupLeadSec: [43, 55],
      visionPerMin: [3.6, 4.2],
      blueProx: PROX_BALANCED,
      redProx: PROX_INVADE_FLEX
    }
  ]),
  makeSeries("sample-grid-2605", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-10-10T20:00:00Z", "FlyQuest", "Shopify Rebellion", [
    {
      seq: 1,
      blueTeam: "Shopify Rebellion",
      redTeam: "FlyQuest",
      winner: "red",
      durationMin: 29,
      blueBans: ["Zyra", "Skarner", "Aurora", "Rakan", "Poppy"],
      redBans: ["Vi", "Renekton", "Kalista", "Rumble", "Nautilus"],
      bluePicks: { TOP: "Aatrox", JGL: "Lee Sin", MID: "Ahri", BOT: "Jhin", SUP: "Leona" },
      redPicks: { TOP: "Camille", JGL: "Sejuani", MID: "Galio", BOT: "Kai'Sa", SUP: "Rell" },
      blueKills: 10,
      redKills: 19,
      blueGold: 52300,
      redGold: 60400,
      blueTowers: 3,
      redTowers: 9,
      blueDragons: 1,
      redDragons: 3,
      blueGrubs: 4,
      redGrubs: 2,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "red",
      dragonSoulSide: "none",
      blueGoldDiff: [650, -800, -4100, -8100],
      setupLeadSec: [36, 54],
      visionPerMin: [3.2, 4.1],
      blueProx: PROX_EARLY_HERALD,
      redProx: PROX_INVADE_FLEX
    },
    {
      seq: 2,
      blueTeam: "FlyQuest",
      redTeam: "Shopify Rebellion",
      winner: "blue",
      durationMin: 27,
      blueBans: ["Vi", "Renekton", "Rumble", "Lee Sin", "Ahri"],
      redBans: ["Zyra", "Aurora", "Skarner", "Camille", "Galio"],
      bluePicks: { TOP: "Jax", JGL: "Viego", MID: "Orianna", BOT: "Varus", SUP: "Neeko" },
      redPicks: { TOP: "Gnar", JGL: "Xin Zhao", MID: "Taliyah", BOT: "Ashe", SUP: "Alistar" },
      blueKills: 20,
      redKills: 7,
      blueGold: 57600,
      redGold: 47900,
      blueTowers: 10,
      redTowers: 2,
      blueDragons: 3,
      redDragons: 1,
      blueGrubs: 5,
      redGrubs: 1,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [1500, 3900, 6800, 9700],
      setupLeadSec: [55, 35],
      visionPerMin: [4.3, 3.1],
      blueProx: PROX_INVADE_FLEX,
      redProx: PROX_EARLY_HERALD
    }
  ]),
  // =========================================================================
  // 100 THIEVES — 3 Additional Series (6 Games + 3 above = 9 Games):
  // Bot-Side Scaling & Dragon-Soul Priority, Weak @10 Gold Curve (-1000g),
  // VERY NARROW Jungle (River: Vi/Viego/Lee Sin) & Mid (Quid: Orianna/Yone/Syndra)
  // Fearless pools -> Prime target for Fearless Pool Pinch alerts!
  // =========================================================================
  makeSeries("sample-grid-2606", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-10-12T22:00:00Z", "100 Thieves", "Cloud9 Kia", [
    {
      seq: 1,
      blueTeam: "100 Thieves",
      redTeam: "Cloud9 Kia",
      winner: "blue",
      durationMin: 37,
      blueBans: ["Skarner", "Rumble", "Kalista", "Azir", "Poppy"],
      redBans: ["Vi", "Yone", "Aurora", "Jinx", "Rakan"],
      bluePicks: { TOP: "Ambessa", JGL: "Viego", MID: "Orianna", BOT: "Aphelios", SUP: "Lulu" },
      redPicks: { TOP: "Renekton", JGL: "Xin Zhao", MID: "Ahri", BOT: "Varus", SUP: "Nautilus" },
      blueKills: 15,
      redKills: 13,
      blueGold: 73100,
      redGold: 68200,
      blueTowers: 9,
      redTowers: 6,
      blueDragons: 4,
      redDragons: 1,
      blueGrubs: 1,
      redGrubs: 5,
      blueHeralds: 0,
      redHeralds: 1,
      blueBarons: 1,
      redBarons: 1,
      firstBloodSide: "red",
      firstTowerSide: "red",
      firstDragonSide: "blue",
      dragonSoulSide: "blue",
      blueGoldDiff: [-1300, -1600, 700, 4900],
      setupLeadSec: [45, 47],
      visionPerMin: [3.6, 3.8],
      blueProx: PROX_BOT_DRAKE,
      redProx: PROX_TOP_GRUB
    },
    {
      seq: 2,
      blueTeam: "Cloud9 Kia",
      redTeam: "100 Thieves",
      winner: "blue",
      durationMin: 28,
      blueBans: ["Vi", "Yone", "Orianna", "Aphelios", "Lulu"],
      redBans: ["Skarner", "Rumble", "Aurora", "Kalista", "Rell"],
      bluePicks: { TOP: "K'Sante", JGL: "Maokai", MID: "Corki", BOT: "Ashe", SUP: "Braum" },
      redPicks: { TOP: "Aatrox", JGL: "Lee Sin", MID: "Syndra", BOT: "Zeri", SUP: "Rakan" },
      blueKills: 17,
      redKills: 7,
      blueGold: 58400,
      redGold: 49300,
      blueTowers: 9,
      redTowers: 2,
      blueDragons: 2,
      redDragons: 2,
      blueGrubs: 6,
      redGrubs: 0,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "red",
      dragonSoulSide: "none",
      blueGoldDiff: [1450, 3400, 5900, 9100],
      setupLeadSec: [50, 38],
      visionPerMin: [4, 3.3],
      blueProx: PROX_TOP_GRUB,
      redProx: PROX_BOT_DRAKE
    },
    {
      seq: 3,
      blueTeam: "100 Thieves",
      redTeam: "Cloud9 Kia",
      winner: "red",
      durationMin: 31,
      blueBans: ["Skarner", "Rumble", "Corki", "Maokai", "Kalista"],
      redBans: ["Vi", "Yone", "Orianna", "Syndra", "Viego"],
      bluePicks: { TOP: "Jax", JGL: "Nocturne", MID: "Viktor", BOT: "Jinx", SUP: "Tahm Kench" },
      redPicks: { TOP: "Gnar", JGL: "Wukong", MID: "Aurora", BOT: "Kai'Sa", SUP: "Rell" },
      blueKills: 9,
      redKills: 18,
      blueGold: 55900,
      redGold: 64200,
      blueTowers: 3,
      redTowers: 10,
      blueDragons: 2,
      redDragons: 2,
      blueGrubs: 1,
      redGrubs: 5,
      blueHeralds: 0,
      redHeralds: 1,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "red",
      firstTowerSide: "red",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [-1550, -3100, -5400, -8300],
      setupLeadSec: [40, 51],
      visionPerMin: [3.4, 4],
      blueProx: PROX_BOT_DRAKE,
      redProx: PROX_BALANCED
    }
  ]),
  makeSeries("sample-grid-2607", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-10-17T21:00:00Z", "100 Thieves", "Shopify Rebellion", [
    {
      seq: 1,
      blueTeam: "100 Thieves",
      redTeam: "Shopify Rebellion",
      winner: "blue",
      durationMin: 38,
      blueBans: ["Renekton", "Rumble", "Skarner", "Ahri", "Leona"],
      redBans: ["Vi", "Yone", "Aurora", "Aphelios", "Rakan"],
      bluePicks: { TOP: "Ambessa", JGL: "Viego", MID: "Orianna", BOT: "Jinx", SUP: "Lulu" },
      redPicks: { TOP: "Gnar", JGL: "Lee Sin", MID: "Taliyah", BOT: "Varus", SUP: "Nautilus" },
      blueKills: 18,
      redKills: 14,
      blueGold: 75400,
      redGold: 69800,
      blueTowers: 9,
      redTowers: 5,
      blueDragons: 4,
      redDragons: 1,
      blueGrubs: 1,
      redGrubs: 5,
      blueHeralds: 0,
      redHeralds: 1,
      blueBarons: 2,
      redBarons: 0,
      firstBloodSide: "red",
      firstTowerSide: "red",
      firstDragonSide: "blue",
      dragonSoulSide: "blue",
      blueGoldDiff: [-1400, -1800, 900, 5600],
      setupLeadSec: [44, 38],
      visionPerMin: [3.7, 3.2],
      blueProx: PROX_BOT_DRAKE,
      redProx: PROX_EARLY_HERALD
    },
    {
      seq: 2,
      blueTeam: "Shopify Rebellion",
      redTeam: "100 Thieves",
      winner: "red",
      durationMin: 35,
      blueBans: ["Vi", "Yone", "Orianna", "Jinx", "Viego"],
      redBans: ["Renekton", "Rumble", "Skarner", "Kalista", "Rell"],
      bluePicks: { TOP: "Jayce", JGL: "Xin Zhao", MID: "LeBlanc", BOT: "Ashe", SUP: "Braum" },
      redPicks: { TOP: "Ornn", JGL: "Sejuani", MID: "Syndra", BOT: "Aphelios", SUP: "Renata Glasc" },
      blueKills: 14,
      redKills: 16,
      blueGold: 66200,
      redGold: 71100,
      blueTowers: 5,
      redTowers: 8,
      blueDragons: 1,
      redDragons: 4,
      blueGrubs: 5,
      redGrubs: 1,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "red",
      dragonSoulSide: "red",
      blueGoldDiff: [1350, 1750, -600, -4900],
      setupLeadSec: [37, 46],
      visionPerMin: [3.1, 3.6],
      blueProx: PROX_EARLY_HERALD,
      redProx: PROX_BOT_DRAKE
    }
  ]),
  // =========================================================================
  // SHOPIFY REBELLION — 3 Additional Series (6 Games + 4 above = 10 Games):
  // High Early-Game First Blood + First Tower + Herald aggression, strong @10
  // (+1050g avg), sharp mid/late collapse (-3200g end), low vision/min (3.15),
  // late objective setups (~36s vs 52s top teams).
  // =========================================================================
  makeSeries("sample-grid-2608", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-10-19T20:00:00Z", "Shopify Rebellion", "Cloud9 Kia", [
    {
      seq: 1,
      blueTeam: "Shopify Rebellion",
      redTeam: "Cloud9 Kia",
      winner: "blue",
      durationMin: 28,
      blueBans: ["Skarner", "Kalista", "Aurora", "Azir", "Braum"],
      redBans: ["Vi", "Rumble", "Renekton", "Ahri", "Nautilus"],
      bluePicks: { TOP: "Jayce", JGL: "Xin Zhao", MID: "LeBlanc", BOT: "Varus", SUP: "Karma" },
      redPicks: { TOP: "Ornn", JGL: "Maokai", MID: "Viktor", BOT: "Jinx", SUP: "Alistar" },
      blueKills: 19,
      redKills: 8,
      blueGold: 59100,
      redGold: 50400,
      blueTowers: 10,
      redTowers: 2,
      blueDragons: 3,
      redDragons: 1,
      blueGrubs: 5,
      redGrubs: 1,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [1850, 4100, 6200, 8700],
      setupLeadSec: [41, 45],
      visionPerMin: [3.4, 3.7],
      blueProx: PROX_EARLY_HERALD,
      redProx: PROX_BALANCED
    },
    {
      seq: 2,
      blueTeam: "Cloud9 Kia",
      redTeam: "Shopify Rebellion",
      winner: "blue",
      durationMin: 34,
      blueBans: ["Renekton", "LeBlanc", "Vi", "Jayce", "Rumble"],
      redBans: ["Skarner", "Aurora", "Kalista", "Azir", "Rell"],
      bluePicks: { TOP: "K'Sante", JGL: "Sejuani", MID: "Orianna", BOT: "Xayah", SUP: "Rakan" },
      redPicks: { TOP: "Aatrox", JGL: "Lee Sin", MID: "Ahri", BOT: "Jhin", SUP: "Leona" },
      blueKills: 17,
      redKills: 12,
      blueGold: 68900,
      redGold: 62100,
      blueTowers: 9,
      redTowers: 4,
      blueDragons: 4,
      redDragons: 1,
      blueGrubs: 2,
      redGrubs: 4,
      blueHeralds: 0,
      redHeralds: 1,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "red",
      firstTowerSide: "red",
      firstDragonSide: "blue",
      dragonSoulSide: "blue",
      blueGoldDiff: [-950, -400, 2100, 6800],
      setupLeadSec: [52, 35],
      visionPerMin: [4.1, 3.1],
      blueProx: PROX_BALANCED,
      redProx: PROX_EARLY_HERALD
    },
    {
      seq: 3,
      blueTeam: "Shopify Rebellion",
      redTeam: "Cloud9 Kia",
      winner: "red",
      durationMin: 33,
      blueBans: ["Skarner", "Aurora", "K'Sante", "Orianna", "Rakan"],
      redBans: ["Vi", "Renekton", "Jayce", "LeBlanc", "Rumble"],
      bluePicks: { TOP: "Gnar", JGL: "Jarvan IV", MID: "Taliyah", BOT: "Miss Fortune", SUP: "Nautilus" },
      redPicks: { TOP: "Jax", JGL: "Poppy", MID: "Azir", BOT: "Kai'Sa", SUP: "Rell" },
      blueKills: 11,
      redKills: 18,
      blueGold: 59400,
      redGold: 66800,
      blueTowers: 4,
      redTowers: 9,
      blueDragons: 1,
      redDragons: 3,
      blueGrubs: 4,
      redGrubs: 2,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "red",
      dragonSoulSide: "none",
      blueGoldDiff: [1100, 900, -2400, -7400],
      setupLeadSec: [34, 51],
      visionPerMin: [3.1, 4],
      blueProx: PROX_EARLY_HERALD,
      redProx: PROX_BALANCED
    }
  ]),
  // =========================================================================
  // PLAYOFFS Bo5 SERIES (Fearless Draft Showcase — 4 Games & 5 Games)
  // =========================================================================
  makeSeries("sample-grid-2609", "bo5", "LTA North Playoffs \u2014 Hard Fearless Bo5 (Synthetic Sample)", "2026-10-25T19:00:00Z", "Team Liquid Honda", "FlyQuest", [
    {
      seq: 1,
      blueTeam: "Team Liquid Honda",
      redTeam: "FlyQuest",
      winner: "blue",
      durationMin: 31,
      blueBans: ["Zyra", "Aurora", "Yone", "Nidalee", "Poppy"],
      redBans: ["Skarner", "Tristana", "Rumble", "Corki", "Rell"],
      bluePicks: { TOP: "K'Sante", JGL: "Sejuani", MID: "Azir", BOT: "Varus", SUP: "Nautilus" },
      redPicks: { TOP: "Gnar", JGL: "Vi", MID: "Orianna", BOT: "Kai'Sa", SUP: "Rakan" },
      blueKills: 15,
      redKills: 9,
      blueGold: 62800,
      redGold: 56200,
      blueTowers: 9,
      redTowers: 3,
      blueDragons: 3,
      redDragons: 1,
      blueGrubs: 5,
      redGrubs: 1,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [1150, 2600, 4200, 6600],
      setupLeadSec: [56, 51],
      visionPerMin: [4.2, 4],
      blueProx: PROX_TOP_GRUB,
      redProx: PROX_INVADE_FLEX
    },
    {
      seq: 2,
      blueTeam: "FlyQuest",
      redTeam: "Team Liquid Honda",
      winner: "blue",
      durationMin: 30,
      blueBans: ["Skarner", "Tristana", "Rumble", "Maokai", "Kalista"],
      redBans: ["Aurora", "Zyra", "Yone", "Nidalee", "Jayce"],
      bluePicks: { TOP: "Gragas", JGL: "Viego", MID: "Corki", BOT: "Ashe", SUP: "Poppy" },
      redPicks: { TOP: "Renekton", JGL: "Xin Zhao", MID: "Taliyah", BOT: "Ezreal", SUP: "Karma" },
      blueKills: 17,
      redKills: 10,
      blueGold: 62100,
      redGold: 54900,
      blueTowers: 9,
      redTowers: 2,
      blueDragons: 3,
      redDragons: 1,
      blueGrubs: 4,
      redGrubs: 2,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [950, 2400, 4600, 7200],
      setupLeadSec: [54, 49],
      visionPerMin: [4.2, 3.8],
      blueProx: PROX_INVADE_FLEX,
      redProx: PROX_TOP_GRUB
    },
    {
      seq: 3,
      blueTeam: "Team Liquid Honda",
      redTeam: "FlyQuest",
      winner: "red",
      durationMin: 34,
      blueBans: ["Aurora", "Zyra", "Yone", "Nidalee", "Camille"],
      redBans: ["Skarner", "Tristana", "Rumble", "Maokai", "Wukong"],
      bluePicks: { TOP: "Jax", JGL: "Jarvan IV", MID: "Ahri", BOT: "Jhin", SUP: "Leona" },
      redPicks: { TOP: "Ambessa", JGL: "Ivern", MID: "Galio", BOT: "Xayah", SUP: "Alistar" },
      blueKills: 12,
      redKills: 17,
      blueGold: 64100,
      redGold: 69900,
      blueTowers: 4,
      redTowers: 9,
      blueDragons: 2,
      redDragons: 3,
      blueGrubs: 4,
      redGrubs: 2,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "red",
      dragonSoulSide: "none",
      blueGoldDiff: [800, 900, -1800, -5800],
      setupLeadSec: [52, 55],
      visionPerMin: [3.9, 4.3],
      blueProx: PROX_TOP_GRUB,
      redProx: PROX_INVADE_FLEX
    },
    {
      seq: 4,
      blueTeam: "FlyQuest",
      redTeam: "Team Liquid Honda",
      winner: "blue",
      durationMin: 33,
      blueBans: ["Skarner", "Tristana", "Rumble", "Smolder", "Braum"],
      redBans: ["Aurora", "Zyra", "Yone", "Nidalee", "Syndra"],
      bluePicks: { TOP: "Jayce", JGL: "Nocturne", MID: "Viktor", BOT: "Jinx", SUP: "Renata Glasc" },
      redPicks: { TOP: "Ornn", JGL: "Lee Sin", MID: "Sylas", BOT: "Miss Fortune", SUP: "Rell" },
      blueKills: 18,
      redKills: 11,
      blueGold: 67900,
      redGold: 60200,
      blueTowers: 10,
      redTowers: 3,
      blueDragons: 4,
      redDragons: 1,
      blueGrubs: 3,
      redGrubs: 3,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "red",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "blue",
      blueGoldDiff: [400, 2100, 4800, 7700],
      setupLeadSec: [56, 48],
      visionPerMin: [4.2, 3.8],
      blueProx: PROX_INVADE_FLEX,
      redProx: PROX_TOP_GRUB
    }
  ]),
  // Extra series so all 4 rival teams + Cloud9 have rich multi-series sample depth (12 series total)
  makeSeries("sample-grid-2610", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-10-27T20:00:00Z", "Cloud9 Kia", "Shopify Rebellion", [
    {
      seq: 1,
      blueTeam: "Cloud9 Kia",
      redTeam: "Shopify Rebellion",
      winner: "blue",
      durationMin: 29,
      blueBans: ["Vi", "Renekton", "Jayce", "LeBlanc", "Rumble"],
      redBans: ["Skarner", "Aurora", "Kalista", "Azir", "Poppy"],
      bluePicks: { TOP: "K'Sante", JGL: "Wukong", MID: "Orianna", BOT: "Varus", SUP: "Rell" },
      redPicks: { TOP: "Aatrox", JGL: "Xin Zhao", MID: "Ahri", BOT: "Ashe", SUP: "Nautilus" },
      blueKills: 18,
      redKills: 9,
      blueGold: 61200,
      redGold: 52600,
      blueTowers: 9,
      redTowers: 3,
      blueDragons: 3,
      redDragons: 1,
      blueGrubs: 3,
      redGrubs: 3,
      blueHeralds: 0,
      redHeralds: 1,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "red",
      firstTowerSide: "red",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [-700, 1100, 4300, 8600],
      setupLeadSec: [50, 36],
      visionPerMin: [4, 3.1],
      blueProx: PROX_BALANCED,
      redProx: PROX_EARLY_HERALD
    },
    {
      seq: 2,
      blueTeam: "Shopify Rebellion",
      redTeam: "Cloud9 Kia",
      winner: "red",
      durationMin: 32,
      blueBans: ["Skarner", "Aurora", "Kalista", "Orianna", "Rell"],
      redBans: ["Vi", "Renekton", "Jayce", "LeBlanc", "Xin Zhao"],
      bluePicks: { TOP: "Gnar", JGL: "Lee Sin", MID: "Taliyah", BOT: "Jhin", SUP: "Leona" },
      redPicks: { TOP: "Rumble", JGL: "Maokai", MID: "Corki", BOT: "Kai'Sa", SUP: "Rakan" },
      blueKills: 11,
      redKills: 17,
      blueGold: 58300,
      redGold: 65100,
      blueTowers: 4,
      redTowers: 9,
      blueDragons: 1,
      redDragons: 3,
      blueGrubs: 5,
      redGrubs: 1,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "red",
      dragonSoulSide: "none",
      blueGoldDiff: [1250, 600, -2900, -6800],
      setupLeadSec: [35, 51],
      visionPerMin: [3, 4],
      blueProx: PROX_EARLY_HERALD,
      redProx: PROX_BALANCED
    }
  ]),
  makeSeries("sample-grid-2611", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-10-29T21:00:00Z", "Team Liquid Honda", "Shopify Rebellion", [
    {
      seq: 1,
      blueTeam: "Team Liquid Honda",
      redTeam: "Shopify Rebellion",
      winner: "blue",
      durationMin: 27,
      blueBans: ["Vi", "Renekton", "LeBlanc", "Jayce", "Rumble"],
      redBans: ["Skarner", "Tristana", "Corki", "Azir", "Maokai"],
      bluePicks: { TOP: "K'Sante", JGL: "Sejuani", MID: "Taliyah", BOT: "Varus", SUP: "Rell" },
      redPicks: { TOP: "Gnar", JGL: "Xin Zhao", MID: "Ahri", BOT: "Ashe", SUP: "Nautilus" },
      blueKills: 19,
      redKills: 7,
      blueGold: 58200,
      redGold: 47800,
      blueTowers: 10,
      redTowers: 1,
      blueDragons: 3,
      redDragons: 0,
      blueGrubs: 6,
      redGrubs: 0,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [1550, 3900, 7100, 10400],
      setupLeadSec: [58, 34],
      visionPerMin: [4.3, 3],
      blueProx: PROX_TOP_GRUB,
      redProx: PROX_EARLY_HERALD
    },
    {
      seq: 2,
      blueTeam: "Shopify Rebellion",
      redTeam: "Team Liquid Honda",
      winner: "red",
      durationMin: 31,
      blueBans: ["Skarner", "Tristana", "Rumble", "Varus", "Sejuani"],
      redBans: ["Vi", "Renekton", "LeBlanc", "Jayce", "Nautilus"],
      bluePicks: { TOP: "Aatrox", JGL: "Jarvan IV", MID: "Syndra", BOT: "Jhin", SUP: "Leona" },
      redPicks: { TOP: "Ornn", JGL: "Poppy", MID: "Corki", BOT: "Kalista", SUP: "Renata Glasc" },
      blueKills: 10,
      redKills: 16,
      blueGold: 56100,
      redGold: 62900,
      blueTowers: 3,
      redTowers: 9,
      blueDragons: 1,
      redDragons: 3,
      blueGrubs: 3,
      redGrubs: 3,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "red",
      dragonSoulSide: "none",
      blueGoldDiff: [900, 300, -2600, -6800],
      setupLeadSec: [36, 53],
      visionPerMin: [3.1, 4],
      blueProx: PROX_EARLY_HERALD,
      redProx: PROX_TOP_GRUB
    }
  ]),
  makeSeries("sample-grid-2612", "bo3", "LTA North Split 2 (Synthetic Sample)", "2026-11-01T21:00:00Z", "FlyQuest", "100 Thieves", [
    {
      seq: 1,
      blueTeam: "100 Thieves",
      redTeam: "FlyQuest",
      winner: "red",
      durationMin: 31,
      blueBans: ["Zyra", "Skarner", "Aurora", "Poppy", "Rakan"],
      redBans: ["Vi", "Yone", "Orianna", "Aphelios", "Lulu"],
      bluePicks: { TOP: "Ambessa", JGL: "Viego", MID: "Syndra", BOT: "Jinx", SUP: "Braum" },
      redPicks: { TOP: "Gragas", JGL: "Nidalee", MID: "Corki", BOT: "Varus", SUP: "Karma" },
      blueKills: 9,
      redKills: 17,
      blueGold: 55400,
      redGold: 63200,
      blueTowers: 3,
      redTowers: 9,
      blueDragons: 2,
      redDragons: 2,
      blueGrubs: 1,
      redGrubs: 5,
      blueHeralds: 0,
      redHeralds: 1,
      blueBarons: 0,
      redBarons: 1,
      firstBloodSide: "red",
      firstTowerSide: "red",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [-1400, -2900, -5100, -7800],
      setupLeadSec: [41, 55],
      visionPerMin: [3.5, 4.2],
      blueProx: PROX_BOT_DRAKE,
      redProx: PROX_INVADE_FLEX
    },
    {
      seq: 2,
      blueTeam: "FlyQuest",
      redTeam: "100 Thieves",
      winner: "blue",
      durationMin: 29,
      blueBans: ["Vi", "Yone", "Orianna", "Viego", "Jinx"],
      redBans: ["Zyra", "Aurora", "Skarner", "Nidalee", "Corki"],
      bluePicks: { TOP: "Jayce", JGL: "Wukong", MID: "Taliyah", BOT: "Kai'Sa", SUP: "Rell" },
      redPicks: { TOP: "Gnar", JGL: "Lee Sin", MID: "Viktor", BOT: "Aphelios", SUP: "Renata Glasc" },
      blueKills: 19,
      redKills: 8,
      blueGold: 61500,
      redGold: 52100,
      blueTowers: 10,
      redTowers: 2,
      blueDragons: 3,
      redDragons: 1,
      blueGrubs: 5,
      redGrubs: 1,
      blueHeralds: 1,
      redHeralds: 0,
      blueBarons: 1,
      redBarons: 0,
      firstBloodSide: "blue",
      firstTowerSide: "blue",
      firstDragonSide: "blue",
      dragonSoulSide: "none",
      blueGoldDiff: [1500, 3400, 6100, 9400],
      setupLeadSec: [54, 39],
      visionPerMin: [4.2, 3.4],
      blueProx: PROX_INVADE_FLEX,
      redProx: PROX_BOT_DRAKE
    }
  ])
];

// src/engine/draftEngine.ts
var DRAFT_SEQUENCE = [
  { index: 0, phase: "Ban Phase 1", side: "blue", action: "ban", slotLabel: "BB1" },
  { index: 1, phase: "Ban Phase 1", side: "red", action: "ban", slotLabel: "RB1" },
  { index: 2, phase: "Ban Phase 1", side: "blue", action: "ban", slotLabel: "BB2" },
  { index: 3, phase: "Ban Phase 1", side: "red", action: "ban", slotLabel: "RB2" },
  { index: 4, phase: "Ban Phase 1", side: "blue", action: "ban", slotLabel: "BB3" },
  { index: 5, phase: "Ban Phase 1", side: "red", action: "ban", slotLabel: "RB3" },
  { index: 6, phase: "Pick Phase 1", side: "blue", action: "pick", slotLabel: "B1" },
  { index: 7, phase: "Pick Phase 1", side: "red", action: "pick", slotLabel: "R1" },
  { index: 8, phase: "Pick Phase 1", side: "red", action: "pick", slotLabel: "R2" },
  { index: 9, phase: "Pick Phase 1", side: "blue", action: "pick", slotLabel: "B2" },
  { index: 10, phase: "Pick Phase 1", side: "blue", action: "pick", slotLabel: "B3" },
  { index: 11, phase: "Pick Phase 1", side: "red", action: "pick", slotLabel: "R3" },
  { index: 12, phase: "Ban Phase 2", side: "red", action: "ban", slotLabel: "RB4" },
  { index: 13, phase: "Ban Phase 2", side: "blue", action: "ban", slotLabel: "BB4" },
  { index: 14, phase: "Ban Phase 2", side: "red", action: "ban", slotLabel: "RB5" },
  { index: 15, phase: "Ban Phase 2", side: "blue", action: "ban", slotLabel: "BB5" },
  { index: 16, phase: "Pick Phase 2", side: "red", action: "pick", slotLabel: "R4" },
  { index: 17, phase: "Pick Phase 2", side: "blue", action: "pick", slotLabel: "B4" },
  { index: 18, phase: "Pick Phase 2", side: "blue", action: "pick", slotLabel: "B5" },
  { index: 19, phase: "Pick Phase 2", side: "red", action: "pick", slotLabel: "R5" }
];
function createInitialDraftState(opts) {
  return {
    ourTeamName: opts.ourTeamName ?? "Cloud9 Kia",
    opponentTeamName: opts.opponentTeamName,
    ourSide: opts.ourSide ?? "blue",
    fearlessMode: opts.fearlessMode ?? "hard",
    seriesFormat: opts.seriesFormat ?? "bo5",
    currentGameNumber: 1,
    currentTurnIndex: 0,
    blueBans: [],
    redBans: [],
    bluePicks: [],
    redPicks: [],
    history: [],
    previousGames: []
  };
}
function getCurrentTurn(state) {
  return DRAFT_SEQUENCE[state.currentTurnIndex] ?? null;
}
function getFearlessLockedChampions(state, forSide) {
  const locked = /* @__PURE__ */ new Set();
  if (state.fearlessMode === "standard") return locked;
  for (const prev of state.previousGames) {
    if (state.fearlessMode === "hard" || !forSide) {
      for (const c of prev.bluePicks) locked.add(c);
      for (const c of prev.redPicks) locked.add(c);
    } else if (state.fearlessMode === "soft") {
      const sidePicks = forSide === "blue" ? prev.bluePicks : prev.redPicks;
      for (const c of sidePicks) locked.add(c);
    }
  }
  return locked;
}
function getCurrentGameUnavailableChampions(state) {
  const used = /* @__PURE__ */ new Set();
  for (const c of state.blueBans) used.add(c);
  for (const c of state.redBans) used.add(c);
  for (const p of state.bluePicks) used.add(p.champion);
  for (const p of state.redPicks) used.add(p.champion);
  return used;
}
function isChampionSelectable(state, championName) {
  const turn = getCurrentTurn(state);
  if (!turn) return { ok: false, reason: "Draft is already complete (20/20 actions)." };
  const norm = normalizeChampionName(championName);
  const currentUsed = getCurrentGameUnavailableChampions(state);
  if (currentUsed.has(norm)) {
    return { ok: false, reason: `${norm} is already banned or picked in Game ${state.currentGameNumber}.` };
  }
  const lockedForSide = getFearlessLockedChampions(state, turn.side);
  if (turn.action === "pick" && lockedForSide.has(norm)) {
    return { ok: false, reason: `${norm} is locked out by ${state.fearlessMode.toUpperCase()} Fearless Draft from an earlier game.` };
  }
  if (turn.action === "ban" && state.fearlessMode === "hard" && lockedForSide.has(norm)) {
    return { ok: false, reason: `${norm} is already globally locked out by Hard Fearless \u2014 banning it would waste a ban.` };
  }
  return { ok: true };
}
function chooseBestOpenRole(champ, existingPicks) {
  const taken = new Set(existingPicks.map((p) => p.assignedRole));
  if (champ) {
    const preferred = champ.roles.find((r) => !taken.has(r));
    if (preferred) return preferred;
  }
  return ROLES.find((r) => !taken.has(r)) ?? "TOP";
}
function applyDraftAction(state, championName, explicitRole) {
  const check = isChampionSelectable(state, championName);
  if (!check.ok) {
    return { ok: false, state, error: check.reason };
  }
  const turn = getCurrentTurn(state);
  const norm = normalizeChampionName(championName);
  const profile = getChampion(norm);
  const next = {
    ...state,
    blueBans: [...state.blueBans],
    redBans: [...state.redBans],
    bluePicks: [...state.bluePicks],
    redPicks: [...state.redPicks],
    history: [...state.history],
    previousGames: [...state.previousGames],
    currentTurnIndex: state.currentTurnIndex + 1
  };
  if (turn.action === "ban") {
    if (turn.side === "blue") next.blueBans.push(norm);
    else next.redBans.push(norm);
    next.history.push({ turnIndex: turn.index, side: turn.side, action: "ban", champion: norm });
  } else {
    const picksArr = turn.side === "blue" ? next.bluePicks : next.redPicks;
    const assignedRole = explicitRole ?? chooseBestOpenRole(profile, picksArr);
    const takenAfter = /* @__PURE__ */ new Set([...picksArr.map((p) => p.assignedRole), assignedRole]);
    const remainingOpenFlexRoles = profile ? profile.roles.filter((r) => r === assignedRole || !takenAfter.has(r)) : [assignedRole];
    picksArr.push({
      champion: norm,
      assignedRole,
      slotLabel: turn.slotLabel,
      turnIndex: turn.index,
      isFlexAmbiguous: remainingOpenFlexRoles.length >= 2 && picksArr.length < 4
    });
    next.history.push({
      turnIndex: turn.index,
      side: turn.side,
      action: "pick",
      champion: norm,
      assignedRole
    });
  }
  return { ok: true, state: next };
}
function undoDraftAction(state) {
  if (state.history.length === 0) return state;
  const last = state.history[state.history.length - 1];
  const next = {
    ...state,
    blueBans: [...state.blueBans],
    redBans: [...state.redBans],
    bluePicks: [...state.bluePicks],
    redPicks: [...state.redPicks],
    history: state.history.slice(0, -1),
    previousGames: [...state.previousGames],
    currentTurnIndex: Math.max(0, state.currentTurnIndex - 1)
  };
  if (last.action === "ban") {
    if (last.side === "blue") next.blueBans.pop();
    else next.redBans.pop();
  } else {
    if (last.side === "blue") next.bluePicks.pop();
    else next.redPicks.pop();
  }
  return next;
}
function advanceToNextFearlessGame(state, winner = null, swapSides = true) {
  const maxGames = state.seriesFormat === "bo5" ? 5 : 3;
  if (state.currentGameNumber >= maxGames) {
    return { ok: false, state, error: `Series already at final game (Game ${maxGames} of ${state.seriesFormat.toUpperCase()}).` };
  }
  if (state.bluePicks.length === 0 && state.redPicks.length === 0) {
    return { ok: false, state, error: "Lock at least one pick before advancing to the next Fearless game." };
  }
  const archived = {
    gameNumber: state.currentGameNumber,
    winner,
    bluePicks: state.bluePicks.map((p) => p.champion),
    redPicks: state.redPicks.map((p) => p.champion),
    blueBans: [...state.blueBans],
    redBans: [...state.redBans]
  };
  return {
    ok: true,
    state: {
      ...state,
      ourSide: swapSides ? state.ourSide === "blue" ? "red" : "blue" : state.ourSide,
      currentGameNumber: state.currentGameNumber + 1,
      currentTurnIndex: 0,
      blueBans: [],
      redBans: [],
      bluePicks: [],
      redPicks: [],
      history: [],
      previousGames: [...state.previousGames, archived]
    }
  };
}
function evaluateTeamComp(picks) {
  if (picks.length === 0) {
    return {
      early: 0,
      mid: 0,
      late: 0,
      engage: 0,
      frontline: 0,
      waveclear: 0,
      apSharePct: 50,
      adSharePct: 50,
      primaryArchetype: "Front-to-Back",
      flexAmbiguityCount: 0,
      warnings: []
    };
  }
  const profiles = picks.map((p) => getChampion(p.champion)).filter((c) => Boolean(c));
  const n = Math.max(1, profiles.length);
  const scaleAvg = (fn) => Math.round(profiles.reduce((s, c) => s + fn(c), 0) / n * 10);
  const early = scaleAvg((c) => c.early);
  const mid = scaleAvg((c) => c.mid);
  const late = scaleAvg((c) => c.late);
  const engage = Math.min(100, Math.round(profiles.reduce((s, c) => s + c.engage, 0) / Math.min(5, n) * 11));
  const frontline = Math.min(100, Math.round(profiles.reduce((s, c) => s + c.frontline, 0) / Math.min(5, n) * 12));
  const waveclear = scaleAvg((c) => c.waveclear);
  const apRaw = profiles.reduce((s, c) => s + c.apRatio, 0);
  const adRaw = profiles.reduce((s, c) => s + c.adRatio, 0);
  const dmgTotal = Math.max(0.01, apRaw + adRaw);
  const apSharePct = Math.round(apRaw / dmgTotal * 100);
  const adSharePct = 100 - apSharePct;
  const archCounts = /* @__PURE__ */ new Map();
  for (const c of profiles) {
    for (const a of c.archetypes) {
      archCounts.set(a, (archCounts.get(a) ?? 0) + 1);
    }
  }
  const primaryArchetype = [...archCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Front-to-Back";
  const flexAmbiguityCount = picks.filter((p) => p.isFlexAmbiguous).length;
  const warnings = [];
  if (picks.length >= 3 && adSharePct >= 78) {
    warnings.push(`Heavy AD Damage Skew (${adSharePct}% AD) \u2014 enemy Steelcaps/Armor stacks hard.`);
  }
  if (picks.length >= 3 && apSharePct >= 78) {
    warnings.push(`Heavy AP Damage Skew (${apSharePct}% AP) \u2014 enemy Mercury's/Kaenic Rookern spikes hard.`);
  }
  if (picks.length >= 4 && engage < 55) {
    warnings.push("Low Hard Engage \u2014 hard to force neutral objective fights from behind.");
  }
  if (picks.length >= 4 && frontline < 45) {
    warnings.push("Thin Frontline \u2014 vulnerable to poke and dive burst without face-check tank.");
  }
  if (picks.length >= 4 && waveclear < 58) {
    warnings.push("Low Waveclear \u2014 weak Baron defense and slow mid-lane priority rotations.");
  }
  return {
    early,
    mid,
    late,
    engage,
    frontline,
    waveclear,
    apSharePct,
    adSharePct,
    primaryArchetype,
    flexAmbiguityCount,
    warnings
  };
}
function detectFearlessPinchAlerts(state, opponentReport) {
  const enemySide = state.ourSide === "blue" ? "red" : "blue";
  const enemyPicks = enemySide === "blue" ? state.bluePicks : state.redPicks;
  const enemyFilledRoles = new Set(enemyPicks.map((p) => p.assignedRole));
  const lockedFearless = getFearlessLockedChampions(state, enemySide);
  const currentUsed = getCurrentGameUnavailableChampions(state);
  const alerts = [];
  for (const player of opponentReport.players) {
    if (enemyFilledRoles.has(player.role)) continue;
    const proven = player.pool.map((e) => e.champion);
    const locked = proven.filter((c) => lockedFearless.has(c) || currentUsed.has(c));
    const remaining = proven.filter((c) => !lockedFearless.has(c) && !currentUsed.has(c));
    let severity = "safe";
    let summary = `${player.playerName} (${player.role}) still has ${remaining.length} proven stage picks open.`;
    if (remaining.length <= 1 && proven.length >= 2) {
      severity = "critical";
      summary = `PINCH CLIFF: ${player.playerName} (${player.role}) has only ${remaining.length === 0 ? "0" : remaining[0]} proven pick left! Ban/steal forces untested off-meta.`;
    } else if (remaining.length === 2) {
      severity = "watch";
      summary = `Pinch Watch: ${player.playerName} (${player.role}) down to 2 proven picks (${remaining.join(", ")}). Phase-2 bans can fully choke this role.`;
    }
    alerts.push({
      role: player.role,
      playerName: player.playerName,
      remainingProvenChampions: remaining,
      lockedChampions: locked,
      severity,
      summary
    });
  }
  const order = { critical: 0, watch: 1, safe: 2 };
  return alerts.sort((a, b) => order[a.severity] - order[b.severity]);
}
function buildBanRecommendations(state, activeSide, opponentReport, pinchAlerts) {
  const enemySide = activeSide === "blue" ? "red" : "blue";
  const enemyPicks = enemySide === "blue" ? state.bluePicks : state.redPicks;
  const ourPicks = activeSide === "blue" ? state.bluePicks : state.redPicks;
  const enemyFilledRoles = new Set(enemyPicks.map((p) => p.assignedRole));
  const threatMap = new Map(opponentReport.topBanTargets.map((t) => [t.champion, t]));
  const pinchChampMap = /* @__PURE__ */ new Map();
  for (const alert of pinchAlerts) {
    if (alert.severity === "critical" || alert.severity === "watch") {
      for (const c of alert.remainingProvenChampions) {
        pinchChampMap.set(c, alert);
      }
    }
  }
  const recs = [];
  for (const champ of CHAMPIONS) {
    const check = isChampionSelectable(state, champ.name);
    if (!check.ok) continue;
    const openEnemyRoles = champ.roles.filter((r) => !enemyFilledRoles.has(r));
    if (enemyPicks.length >= 3 && openEnemyRoles.length === 0) continue;
    const threat = threatMap.get(champ.name);
    const opponentThreat = threat ? Math.min(40, Math.round(threat.threatScore * 0.42)) : champ.metaTier === "S+" ? 22 : champ.metaTier === "S" ? 14 : 7;
    let counterMatches = 0;
    for (const ourPick of ourPicks) {
      if (champ.counters.includes(ourPick.champion)) counterMatches++;
    }
    const counterDelta = Math.min(25, counterMatches * 13);
    let synMatches = 0;
    for (const ep of enemyPicks) {
      if (champ.synergies.includes(ep.champion)) synMatches++;
    }
    const compSynergy = Math.min(18, synMatches * 9);
    const flexValue = champ.roles.length >= 2 && enemyPicks.length <= 2 ? 12 : champ.roles.length >= 2 ? 6 : 0;
    const pinch = pinchChampMap.get(champ.name);
    const fearlessPinch = pinch ? pinch.severity === "critical" ? 22 : 13 : 0;
    const balanceFill = champ.metaTier === "S+" ? 8 : champ.metaTier === "S" ? 4 : 0;
    const totalScore = Math.min(
      99,
      Math.round(opponentThreat + counterDelta + compSynergy + balanceFill + flexValue + fearlessPinch)
    );
    const tags = [];
    if (threat && threat.threatScore >= 60) tags.push(`Target Ban (${threat.threatScore})`);
    if (pinch) tags.push(`Fearless Pinch: ${pinch.role}`);
    if (counterMatches > 0) tags.push(`Protects Our Draft`);
    if (synMatches > 0) tags.push(`Breaks Enemy Combo`);
    if (champ.roles.length >= 2) tags.push(`${champ.roles.length}x Flex Deny`);
    const rationaleParts = [];
    if (threat) rationaleParts.push(`${opponentReport.teamName} priority (${threat.reason}).`);
    if (pinch) rationaleParts.push(`Chokes ${pinch.playerName}'s remaining ${pinch.role} pool.`);
    if (counterMatches > 0) rationaleParts.push(`Counters ${counterMatches} of our locked picks.`);
    if (synMatches > 0) rationaleParts.push(`High combo synergy with enemy picks.`);
    if (rationaleParts.length === 0) rationaleParts.push(`High-priority ${champ.metaTier}-tier meta ban.`);
    recs.push({
      champion: champ.name,
      suggestedRole: openEnemyRoles[0] ?? champ.roles[0],
      action: "ban",
      totalScore,
      breakdown: {
        opponentThreat,
        counterDelta,
        compSynergy,
        balanceFill,
        flexValue,
        fearlessPinch
      },
      tags: tags.slice(0, 3),
      rationale: rationaleParts.join(" ")
    });
  }
  return recs.sort((a, b) => b.totalScore - a.totalScore || a.champion.localeCompare(b.champion)).slice(0, 8);
}
function buildPickRecommendations(state, activeSide, opponentReport, pinchAlerts) {
  const ourPicks = activeSide === "blue" ? state.bluePicks : state.redPicks;
  const enemyPicks = activeSide === "blue" ? state.redPicks : state.bluePicks;
  const ourFilledRoles = new Set(ourPicks.map((p) => p.assignedRole));
  const ourMetrics = evaluateTeamComp(ourPicks);
  const threatMap = new Map(opponentReport.topBanTargets.map((t) => [t.champion, t]));
  const pinchChamps = new Set(
    pinchAlerts.filter((a) => a.severity !== "safe").flatMap((a) => a.remainingProvenChampions)
  );
  const recs = [];
  for (const champ of CHAMPIONS) {
    const check = isChampionSelectable(state, champ.name);
    if (!check.ok) continue;
    const openRoles = champ.roles.filter((r) => !ourFilledRoles.has(r));
    if (openRoles.length === 0) continue;
    const suggestedRole = openRoles[0];
    let countersEnemy = 0;
    let counteredByEnemy = 0;
    for (const ep of enemyPicks) {
      const epProfile = getChampion(ep.champion);
      if (champ.counters.includes(ep.champion)) countersEnemy++;
      if (epProfile?.counters.includes(champ.name)) counteredByEnemy++;
    }
    const counterDelta = Math.max(0, Math.min(28, 10 + countersEnemy * 11 - counteredByEnemy * 8));
    let synCount = 0;
    for (const op of ourPicks) {
      const opProfile = getChampion(op.champion);
      if (champ.synergies.includes(op.champion) || opProfile?.synergies.includes(champ.name)) {
        synCount++;
      }
    }
    const compSynergy = Math.min(26, synCount * 11 + (ourPicks.length === 0 ? 10 : 4));
    let balanceFill = 10;
    if (ourPicks.length >= 2) {
      if (ourMetrics.adSharePct >= 70 && champ.apRatio >= 0.7) balanceFill += 10;
      if (ourMetrics.apSharePct >= 70 && champ.adRatio >= 0.7) balanceFill += 10;
      if (ourMetrics.adSharePct >= 75 && champ.adRatio >= 0.8) balanceFill -= 7;
      if (ourMetrics.apSharePct >= 75 && champ.apRatio >= 0.8) balanceFill -= 7;
      if (ourMetrics.engage < 60 && champ.engage >= 8) balanceFill += 6;
      if (ourMetrics.frontline < 50 && champ.frontline >= 8) balanceFill += 6;
      if (ourMetrics.waveclear < 62 && champ.waveclear >= 8) balanceFill += 4;
    }
    if (opponentReport.goldCurve.at10 <= -400 && champ.early >= 8) balanceFill += 4;
    if (opponentReport.goldCurve.at10 >= 400 && opponentReport.goldCurve.end < 0 && champ.late >= 8) balanceFill += 4;
    balanceFill = Math.max(0, Math.min(26, balanceFill));
    const isEarlyRotation = ourPicks.length < 3;
    const flexValue = champ.roles.length >= 2 ? isEarlyRotation ? 14 : 6 : 0;
    const threat = threatMap.get(champ.name);
    const opponentThreat = threat ? Math.min(12, Math.round(threat.threatScore * 0.14)) : champ.metaTier === "S+" ? 8 : 4;
    const fearlessPinch = pinchChamps.has(champ.name) ? 10 : 0;
    const totalScore = Math.min(
      99,
      Math.round(counterDelta + compSynergy + balanceFill + flexValue + opponentThreat + fearlessPinch)
    );
    const tags = [suggestedRole];
    if (countersEnemy > 0) tags.push(`Counters ${countersEnemy} Enemy`);
    if (synCount > 0) tags.push(`Combo x${synCount}`);
    if (champ.roles.length >= 2 && isEarlyRotation) tags.push(`Flex (${champ.roles.join("/")})`);
    if (fearlessPinch > 0) tags.push("Fearless Steal");
    const reasons = [];
    if (countersEnemy > 0) {
      const victims = enemyPicks.filter((ep) => champ.counters.includes(ep.champion)).map((ep) => ep.champion);
      reasons.push(`Counters ${victims.join(", ")}.`);
    }
    if (synCount > 0) {
      const partners = ourPicks.filter((op) => champ.synergies.includes(op.champion) || getChampion(op.champion)?.synergies.includes(champ.name)).map((op) => op.champion);
      reasons.push(`Synergizes with ${partners.join(", ")}.`);
    }
    if (ourPicks.length >= 2 && ourMetrics.adSharePct >= 70 && champ.apRatio >= 0.7) {
      reasons.push("Balances heavy AD profile with magic damage.");
    } else if (ourPicks.length >= 2 && ourMetrics.apSharePct >= 70 && champ.adRatio >= 0.7) {
      reasons.push("Balances heavy AP profile with physical threat.");
    }
    if (champ.roles.length >= 2 && isEarlyRotation) {
      reasons.push(`Masks ${champ.roles.join("/")} flex assignment in Pick Phase 1.`);
    }
    if (reasons.length === 0) {
      reasons.push(`Strong ${champ.metaTier}-tier ${suggestedRole} anchor (${champ.archetypes[0]}).`);
    }
    recs.push({
      champion: champ.name,
      suggestedRole,
      action: "pick",
      totalScore,
      breakdown: {
        opponentThreat,
        counterDelta,
        compSynergy,
        balanceFill,
        flexValue,
        fearlessPinch
      },
      tags: tags.slice(0, 3),
      rationale: reasons.join(" ")
    });
  }
  return recs.sort((a, b) => b.totalScore - a.totalScore || a.champion.localeCompare(b.champion)).slice(0, 8);
}
function evaluateDraft(state, opponentReport) {
  const t0 = performance.now();
  const ourPicks = state.ourSide === "blue" ? state.bluePicks : state.redPicks;
  const enemyPicks = state.ourSide === "blue" ? state.redPicks : state.bluePicks;
  const ourMetrics = evaluateTeamComp(ourPicks);
  const enemyMetrics = evaluateTeamComp(enemyPicks);
  const fearlessPinchAlerts = detectFearlessPinchAlerts(state, opponentReport);
  const turn = getCurrentTurn(state);
  let recommendations = [];
  if (turn) {
    recommendations = turn.action === "ban" ? buildBanRecommendations(state, turn.side, opponentReport, fearlessPinchAlerts) : buildPickRecommendations(state, turn.side, opponentReport, fearlessPinchAlerts);
  }
  const winConditionBrief = [];
  if (ourPicks.length === 0) {
    winConditionBrief.push(
      `Pre-Draft Plan (${state.ourSide.toUpperCase()} Side vs ${opponentReport.teamName}): ${opponentReport.sideSelectionReason}`
    );
    if (opponentReport.topBanTargets[0]) {
      winConditionBrief.push(
        `Phase 1 Priority Deny: ${opponentReport.topBanTargets.slice(0, 3).map((b) => b.champion).join(", ")}.`
      );
    }
  } else {
    winConditionBrief.push(
      `Identity: ${ourMetrics.primaryArchetype} (${ourMetrics.apSharePct}% AP / ${ourMetrics.adSharePct}% AD) vs Enemy ${enemyMetrics.primaryArchetype}.`
    );
    if (ourMetrics.early >= enemyMetrics.early + 6) {
      winConditionBrief.push(
        `Early Spike Window (0\u201315m): Force 6:00 Voidgrubs & 14:00 Herald fights \u2014 our Early index (${ourMetrics.early}) out-tempos enemy (${enemyMetrics.early}).`
      );
    } else if (ourMetrics.late >= enemyMetrics.late + 6) {
      winConditionBrief.push(
        `Scaling Win-Con (25m+): Trade neutral objectives calmly pre-15m and play for 2\u20133 item Dragon Soul / Baron teamfights (Late ${ourMetrics.late} vs ${enemyMetrics.late}).`
      );
    } else {
      winConditionBrief.push(
        `Mid-Game Setup Window (15\u201325m): Arrive 50s+ before Dragon/Atakhan spawns to leverage Engage (${ourMetrics.engage}) and Waveclear (${ourMetrics.waveclear}).`
      );
    }
  }
  const criticalPinch = fearlessPinchAlerts.find((a) => a.severity === "critical");
  if (criticalPinch) {
    winConditionBrief.push(criticalPinch.summary);
  }
  if (opponentReport.coachExploits[0]) {
    winConditionBrief.push(`Opponent Macro Exploit: ${opponentReport.coachExploits[0]}`);
  }
  if (ourMetrics.warnings[0]) {
    winConditionBrief.push(`Draft Risk Guardrail: ${ourMetrics.warnings[0]}`);
  }
  const computationTimeMs = Math.max(0.1, Math.round((performance.now() - t0) * 100) / 100);
  return {
    ourMetrics,
    enemyMetrics,
    recommendations,
    fearlessPinchAlerts,
    winConditionBrief,
    computationTimeMs
  };
}

// src/engine/gridAdapter.ts
var GRID_OPEN_ACCESS_ENDPOINTS = {
  centralData: "https://api-op.grid.gg/central-data/graphql",
  seriesState: "https://api-op.grid.gg/live-data-feed/series-state/graphql",
  lolTitleId: "3"
};
var GRID_CENTRAL_DATA_RECENT_LOL_SERIES_QUERY = `
query RecentLoLSeries($first: Int!) {
  allSeries(
    first: $first
    filter: { titleId: 3, types: ESPORTS }
    orderBy: StartTimeScheduled
    orderDirection: DESC
  ) {
    edges {
      node {
        id
        startTimeScheduled
        format { nameShortened }
        tournament { id name }
        teams {
          baseInfo { id name }
        }
      }
    }
  }
}`.trim();
var GRID_SERIES_STATE_QUERY = `
query GetLoLSeriesState($seriesId: ID!) {
  seriesState(id: $seriesId) {
    id
    started
    finished
    format
    teams {
      id
      name
      won
      score
    }
    games {
      id
      sequenceNumber
      finished
      draftActions {
        id
        type
        sequenceNumber
        drafter { id type }
        draftable { id type name }
      }
      teams {
        id
        name
        side
        won
        kills
        deaths
        netWorth
        money
        structuresDestroyed
        objectives {
          id
          type
          completionCount
        }
        players {
          id
          name
          character { id name }
          kills
          deaths
          killAssistsGiven
          netWorth
          money
          unitKills { unitName count }
        }
      }
    }
  }
}`.trim();
var DEFAULT_ZONE_PROX = {
  topLane: 55,
  midLane: 62,
  botLane: 58,
  grubRiver: 56,
  drakeRiver: 56,
  enemyJungle: 50
};
function isObject(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function toFiniteNumber(v, fallback = 0) {
  const n = typeof v === "number" ? v : typeof v === "string" ? Number(v) : NaN;
  return Number.isFinite(n) ? n : fallback;
}
function getObjectiveCount(objectives, keywords) {
  if (!Array.isArray(objectives)) return 0;
  let total = 0;
  for (const obj of objectives) {
    if (!obj || typeof obj.type !== "string") continue;
    const t = obj.type.toLowerCase();
    if (keywords.some((kw) => t.includes(kw))) {
      total += toFiniteNumber(obj.completionCount, 0);
    }
  }
  return total;
}
function parseTowers(team) {
  if (typeof team.structuresDestroyed === "number" && Number.isFinite(team.structuresDestroyed)) {
    return Math.max(0, team.structuresDestroyed);
  }
  if (isObject(team.structuresDestroyed)) {
    const turrets = toFiniteNumber(team.structuresDestroyed.turrets, 0);
    if (turrets > 0) return turrets;
  }
  return getObjectiveCount(team.objectives, ["tower", "turret"]);
}
function inferPlayerRoles(players) {
  const usedRoles = /* @__PURE__ */ new Set();
  const resolved = players.map((p) => {
    const champRaw = p.character?.name ?? p.championName ?? "Unknown";
    const champion = normalizeChampionName(champRaw);
    const explicit = p.role && ROLES.includes(p.role) ? p.role : null;
    if (explicit && !usedRoles.has(explicit)) {
      usedRoles.add(explicit);
      return { raw: p, champion, role: explicit };
    }
    return { raw: p, champion, role: null };
  });
  for (const entry of resolved) {
    if (entry.role) continue;
    const profile = getChampion(entry.champion);
    if (profile) {
      const candidate = profile.roles.find((r) => !usedRoles.has(r));
      if (candidate) {
        entry.role = candidate;
        usedRoles.add(candidate);
      }
    }
  }
  for (const entry of resolved) {
    if (entry.role) continue;
    const fallback = ROLES.find((r) => !usedRoles.has(r)) ?? "TOP";
    entry.role = fallback;
    usedRoles.add(fallback);
  }
  return resolved.map(({ raw, champion, role }) => {
    const unitCs = Array.isArray(raw.unitKills) ? raw.unitKills.reduce((acc, u) => acc + toFiniteNumber(u?.count, 0), 0) : 0;
    const cs = toFiniteNumber(raw.creepScore, unitCs);
    const gold = toFiniteNumber(raw.netWorth ?? raw.money, 0);
    const assists = toFiniteNumber(raw.killAssistsGiven ?? raw.assists, 0);
    return {
      playerId: String(raw.id ?? raw.name ?? "unknown-player"),
      playerName: String(raw.name ?? "Unknown Player").trim(),
      role,
      champion,
      kills: Math.max(0, toFiniteNumber(raw.kills, 0)),
      deaths: Math.max(0, toFiniteNumber(raw.deaths, 0)),
      assists: Math.max(0, assists),
      gold: Math.max(0, gold),
      cs: Math.max(0, cs),
      visionScore: Math.max(0, toFiniteNumber(raw.visionScore, 0))
    };
  });
}
function normalizeTeamSide(team, index) {
  if (typeof team.side === "string") {
    const lower = team.side.toLowerCase();
    if (lower === "blue") return "blue";
    if (lower === "red") return "red";
  }
  return index === 0 ? "blue" : "red";
}
function normalizeGame(seriesId, patch, tournamentName, playedAt, dataOrigin, game, warnings) {
  if (!isObject(game) || !Array.isArray(game.teams) || game.teams.length < 2) {
    warnings.push(`Series ${seriesId}: skipped game ${String(game?.id ?? "?")} (requires 2 teams).`);
    return null;
  }
  const rawT0 = game.teams[0];
  const rawT1 = game.teams[1];
  const side0 = normalizeTeamSide(rawT0, 0);
  const rawBlue = side0 === "blue" ? rawT0 : rawT1;
  const rawRed = side0 === "blue" ? rawT1 : rawT0;
  if (!rawBlue.name || !rawRed.name) {
    warnings.push(`Series ${seriesId} game ${game.sequenceNumber}: missing team name.`);
    return null;
  }
  const telemetry = game.macroTelemetry;
  const durationMinutes = Math.max(15, toFiniteNumber(telemetry?.durationMinutes, 31));
  const buildTeam = (raw, side, oppRaw) => {
    const players = Array.isArray(raw.players) ? inferPlayerRoles(raw.players) : [];
    const playerKills = players.reduce((s, p) => s + p.kills, 0);
    const playerDeaths = players.reduce((s, p) => s + p.deaths, 0);
    const playerGold = players.reduce((s, p) => s + p.gold, 0);
    const kills = raw.kills !== void 0 ? Math.max(0, toFiniteNumber(raw.kills, playerKills)) : playerKills;
    const deaths = raw.deaths !== void 0 ? Math.max(0, toFiniteNumber(raw.deaths, playerDeaths)) : playerDeaths;
    const gold = raw.netWorth !== void 0 || raw.money !== void 0 ? Math.max(0, toFiniteNumber(raw.netWorth ?? raw.money, playerGold)) : playerGold;
    const oppGold = oppRaw.netWorth !== void 0 || oppRaw.money !== void 0 ? Math.max(0, toFiniteNumber(oppRaw.netWorth ?? oppRaw.money, 0)) : Array.isArray(oppRaw.players) ? oppRaw.players.reduce((s, p) => s + toFiniteNumber(p.netWorth ?? p.money, 0), 0) : 0;
    const won = typeof raw.won === "boolean" ? raw.won : typeof raw.score === "number" && typeof oppRaw.score === "number" ? raw.score > oppRaw.score : gold >= oppGold;
    const dragons = getObjectiveCount(raw.objectives, ["dragon", "drake"]);
    const voidgrubs = getObjectiveCount(raw.objectives, ["voidgrub", "grub"]);
    const heralds = getObjectiveCount(raw.objectives, ["herald"]);
    const barons = getObjectiveCount(raw.objectives, ["baron", "nashor"]);
    const towers = parseTowers(raw);
    const sign = side === "blue" ? 1 : -1;
    const endDiff = telemetry ? sign * toFiniteNumber(telemetry.blueGoldDiffEnd, gold - oppGold) : gold - oppGold;
    const goldDiffAt10 = telemetry ? sign * toFiniteNumber(telemetry.blueGoldDiffAt10, 0) : Math.round(endDiff * 0.22);
    const goldDiffAt15 = telemetry ? sign * toFiniteNumber(telemetry.blueGoldDiffAt15, 0) : Math.round(endDiff * 0.45);
    const goldDiffAt20 = telemetry ? sign * toFiniteNumber(telemetry.blueGoldDiffAt20, 0) : Math.round(endDiff * 0.72);
    const totalVision = players.reduce((s, p) => s + p.visionScore, 0);
    const visionPerMin = telemetry ? toFiniteNumber(telemetry.visionScorePerMin[side], 3.5) : totalVision > 0 ? Number((totalVision / durationMinutes / 2.2).toFixed(2)) : 3.6;
    return {
      teamId: String(raw.id ?? raw.name),
      teamName: raw.name.trim(),
      side,
      won,
      kills,
      deaths,
      gold,
      towers,
      dragons,
      barons,
      voidgrubs,
      heralds,
      firstBlood: telemetry ? telemetry.firstBloodSide === side : getObjectiveCount(raw.objectives, ["firstblood"]) > 0,
      firstTower: telemetry ? telemetry.firstTowerSide === side : getObjectiveCount(raw.objectives, ["firsttower"]) > 0,
      firstDragon: telemetry ? telemetry.firstDragonSide === side : dragons >= 1 && getObjectiveCount(oppRaw.objectives, ["dragon"]) === 0,
      dragonSoul: telemetry ? telemetry.dragonSoulSide === side : dragons >= 4,
      objectiveSetupLeadSec: telemetry ? toFiniteNumber(telemetry.objectiveSetupLeadSec[side], 45) : 45,
      visionScorePerMin: visionPerMin,
      goldDiffAt10,
      goldDiffAt15,
      goldDiffAt20,
      goldDiffEnd: endDiff,
      jungleProximity: telemetry ? telemetry.jungleProximity[side] : { ...DEFAULT_ZONE_PROX },
      players
    };
  };
  const blue = buildTeam(rawBlue, "blue", rawRed);
  const red = buildTeam(rawRed, "red", rawBlue);
  const draftActions = Array.isArray(game.draftActions) ? game.draftActions.filter((a) => isObject(a) && a.draftable && typeof a.draftable.name === "string").map((a, idx) => {
    const actionType = String(a.type ?? "").toLowerCase() === "ban" ? "ban" : "pick";
    const drafterId = String(a.drafter?.id ?? "");
    const side = drafterId === blue.teamId ? "blue" : drafterId === red.teamId ? "red" : idx % 2 === 0 ? "blue" : "red";
    return {
      sequenceNumber: toFiniteNumber(a.sequenceNumber, idx + 1),
      type: actionType,
      side,
      teamId: drafterId || (side === "blue" ? blue.teamId : red.teamId),
      champion: normalizeChampionName(a.draftable.name)
    };
  }).sort((a, b) => a.sequenceNumber - b.sequenceNumber) : [];
  return {
    gameId: String(game.id ?? `${seriesId}-g${game.sequenceNumber}`),
    seriesId,
    sequenceNumber: Math.max(1, toFiniteNumber(game.sequenceNumber, 1)),
    durationMinutes,
    patch,
    tournamentName,
    playedAt,
    dataOrigin,
    draftActions,
    blue,
    red
  };
}
function normalizeFormat(raw) {
  const s = String(raw ?? "bo3").toLowerCase();
  if (s.includes("5")) return "bo5";
  if (s.includes("1")) return "bo1";
  return "bo3";
}
function extractRawSeriesList(payload) {
  if (Array.isArray(payload)) {
    return payload.filter(isObject);
  }
  if (!isObject(payload)) return null;
  if (isObject(payload.data) && isObject(payload.data.seriesState)) {
    return [payload.data.seriesState];
  }
  if (isObject(payload.seriesState)) {
    return [payload.seriesState];
  }
  if (Array.isArray(payload.series)) {
    return payload.series.filter(isObject);
  }
  if (Array.isArray(payload.games)) {
    return [payload];
  }
  return null;
}
function parseGridPayload(input, defaultOrigin = "grid-json-upload") {
  const warnings = [];
  const errors = [];
  let parsed = input;
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (!trimmed) {
      return { ok: false, series: [], warnings, errors: ["Input JSON is empty."] };
    }
    try {
      parsed = JSON.parse(trimmed);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return { ok: false, series: [], warnings, errors: [`Invalid JSON syntax: ${msg}`] };
    }
  }
  if (isObject(parsed) && Array.isArray(parsed.errors)) {
    const gqlErrors = parsed.errors;
    if (gqlErrors.length > 0 && !parsed.data?.seriesState) {
      return {
        ok: false,
        series: [],
        warnings,
        errors: gqlErrors.map((e) => `GRID GraphQL error: ${e?.message ?? "Unknown error"}`)
      };
    }
  }
  const rawList = extractRawSeriesList(parsed);
  if (!rawList || rawList.length === 0) {
    return {
      ok: false,
      series: [],
      warnings,
      errors: [
        "Payload does not match GRID Series State schema (expected `data.seriesState`, `seriesState`, `{ games: [...] }`, or an array of series)."
      ]
    };
  }
  const normalizedSeries = [];
  for (let i = 0; i < rawList.length; i++) {
    const raw = rawList[i];
    const seriesId = String(raw.id ?? `imported-series-${i + 1}`);
    if (!Array.isArray(raw.games) || raw.games.length === 0) {
      errors.push(`Series "${seriesId}" has no games array.`);
      continue;
    }
    const origin = raw.dataOrigin ?? defaultOrigin;
    const patch = String(raw.patch ?? "Live GRID");
    const tournamentName = String(raw.tournamentName ?? "GRID Series Import");
    const playedAt = String(raw.playedAt ?? (/* @__PURE__ */ new Date()).toISOString());
    const games = [];
    for (const rawGame of raw.games) {
      const g = normalizeGame(seriesId, patch, tournamentName, playedAt, origin, rawGame, warnings);
      if (g) games.push(g);
    }
    if (games.length === 0) {
      errors.push(`Series "${seriesId}" had 0 valid games after validation.`);
      continue;
    }
    const first = games[0];
    const teams = Array.isArray(raw.teams) && raw.teams.length >= 2 && raw.teams[0]?.name && raw.teams[1]?.name ? [raw.teams[0].name.trim(), raw.teams[1].name.trim()] : [first.blue.teamName, first.red.teamName];
    normalizedSeries.push({
      seriesId,
      format: normalizeFormat(raw.format),
      tournamentName,
      patch,
      playedAt,
      dataOrigin: origin,
      teams,
      games
    });
  }
  return {
    ok: normalizedSeries.length > 0,
    series: normalizedSeries,
    warnings,
    errors
  };
}
async function fetchGridSeriesStateLive(seriesId, apiKey, endpoint = GRID_OPEN_ACCESS_ENDPOINTS.seriesState, fetchImpl = fetch) {
  const cleanId = seriesId.trim();
  const cleanKey = apiKey.trim();
  if (!cleanId) {
    return { ok: false, series: [], warnings: [], errors: ["Series ID is required."] };
  }
  if (!cleanKey) {
    return { ok: false, series: [], warnings: [], errors: ["GRID Open Access API key (`x-api-key`) is required."] };
  }
  try {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": cleanKey
      },
      body: JSON.stringify({
        query: GRID_SERIES_STATE_QUERY,
        variables: { seriesId: cleanId }
      })
    });
    if (!response.ok) {
      return {
        ok: false,
        series: [],
        warnings: [],
        errors: [`GRID API HTTP ${response.status} ${response.statusText}. Verify your x-api-key and seriesId.`]
      };
    }
    const json = await response.json();
    return parseGridPayload(json, "grid-live-api");
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      series: [],
      warnings: [],
      errors: [
        `Network/CORS error contacting GRID API (${msg}). Tip: Download the JSON via curl/Companion CLI and drop it into the JSON Importer.`
      ]
    };
  }
}

// src/engine/macroScouting.ts
function round1(n) {
  return Math.round(n * 10) / 10;
}
function pct(part, total) {
  if (total <= 0) return 0;
  return round1(part / total * 100);
}
function avg(values) {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}
function listTeams(seriesList) {
  const counts = /* @__PURE__ */ new Map();
  for (const s of seriesList) {
    for (const g of s.games) {
      counts.set(g.blue.teamName, (counts.get(g.blue.teamName) ?? 0) + 1);
      counts.set(g.red.teamName, (counts.get(g.red.teamName) ?? 0) + 1);
    }
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name]) => name);
}
function resolveDataOrigin(games) {
  if (games.some((g) => g.dataOrigin === "grid-live-api")) return "grid-live-api";
  if (games.some((g) => g.dataOrigin === "grid-json-upload")) return "grid-json-upload";
  return "synthetic-sample";
}
function generateOpponentMacroReport(seriesList, teamName) {
  const targetLower = teamName.trim().toLowerCase();
  const matchingSeriesIds = /* @__PURE__ */ new Set();
  const slices = [];
  for (const s of seriesList) {
    for (const g of s.games) {
      if (g.blue.teamName.toLowerCase() === targetLower) {
        matchingSeriesIds.add(s.seriesId);
        slices.push({ game: g, team: g.blue, opponent: g.red, side: "blue" });
      } else if (g.red.teamName.toLowerCase() === targetLower) {
        matchingSeriesIds.add(s.seriesId);
        slices.push({ game: g, team: g.red, opponent: g.blue, side: "red" });
      }
    }
  }
  const canonicalName = slices[0]?.team.teamName ?? teamName;
  const gamesPlayed = slices.length;
  const wins = slices.filter((s) => s.team.won).length;
  const blueSlices = slices.filter((s) => s.side === "blue");
  const redSlices = slices.filter((s) => s.side === "red");
  const blueWins = blueSlices.filter((s) => s.team.won).length;
  const redWins = redSlices.filter((s) => s.team.won).length;
  const blueWinRate = pct(blueWins, blueSlices.length);
  const redWinRate = pct(redWins, redSlices.length);
  const sideWinDelta = round1(blueWinRate - redWinRate);
  let recommendedSideForUs = "blue";
  let sideSelectionReason = "Balanced side split; Blue Side secures first-pick priority on S+ flex picks.";
  if (sideWinDelta >= 15) {
    recommendedSideForUs = "blue";
    sideSelectionReason = `Take BLUE SIDE to deny ${canonicalName}'s +${sideWinDelta}pp Blue-side comfort (${blueWinRate}% Blue vs ${redWinRate}% Red).`;
  } else if (sideWinDelta <= -15) {
    recommendedSideForUs = "red";
    sideSelectionReason = `Take RED SIDE to deny ${canonicalName}'s counter-pick leverage (${redWinRate}% Red vs ${blueWinRate}% Blue) and secure R5 last-pick.`;
  }
  const computeCurve = (list) => ({
    at10: Math.round(avg(list.map((s) => s.team.goldDiffAt10))),
    at15: Math.round(avg(list.map((s) => s.team.goldDiffAt15))),
    at20: Math.round(avg(list.map((s) => s.team.goldDiffAt20))),
    end: Math.round(avg(list.map((s) => s.team.goldDiffEnd)))
  });
  const goldCurve = computeCurve(slices);
  const blueGoldCurve = computeCurve(blueSlices);
  const redGoldCurve = computeCurve(redSlices);
  const jungleProximity = {
    topLane: Math.round(avg(slices.map((s) => s.team.jungleProximity.topLane))),
    midLane: Math.round(avg(slices.map((s) => s.team.jungleProximity.midLane))),
    botLane: Math.round(avg(slices.map((s) => s.team.jungleProximity.botLane))),
    grubRiver: Math.round(avg(slices.map((s) => s.team.jungleProximity.grubRiver))),
    drakeRiver: Math.round(avg(slices.map((s) => s.team.jungleProximity.drakeRiver))),
    enemyJungle: Math.round(avg(slices.map((s) => s.team.jungleProximity.enemyJungle)))
  };
  const bansAgainstTeam = /* @__PURE__ */ new Map();
  for (const sl of slices) {
    const oppSide = sl.side === "blue" ? "red" : "blue";
    for (const act of sl.game.draftActions) {
      if (act.type === "ban" && act.side === oppSide) {
        bansAgainstTeam.set(act.champion, (bansAgainstTeam.get(act.champion) ?? 0) + 1);
      }
    }
  }
  const roleBuckets = /* @__PURE__ */ new Map();
  for (const sl of slices) {
    const teamTotalGold = Math.max(1, sl.team.players.reduce((acc, p) => acc + p.gold, 0));
    for (const p of sl.team.players) {
      let bucket = roleBuckets.get(p.role);
      if (!bucket) {
        bucket = {
          playerName: p.playerName,
          games: 0,
          kills: 0,
          deaths: 0,
          assists: 0,
          csPerMinSum: 0,
          goldShareSum: 0,
          champs: /* @__PURE__ */ new Map()
        };
        roleBuckets.set(p.role, bucket);
      }
      bucket.playerName = p.playerName;
      bucket.games += 1;
      bucket.kills += p.kills;
      bucket.deaths += p.deaths;
      bucket.assists += p.assists;
      bucket.csPerMinSum += p.cs / Math.max(1, sl.game.durationMinutes);
      bucket.goldShareSum += p.gold / teamTotalGold * 100;
      const cStat = bucket.champs.get(p.champion) ?? { games: 0, wins: 0, k: 0, d: 0, a: 0, goldDiffSum: 0 };
      cStat.games += 1;
      if (sl.team.won) cStat.wins += 1;
      cStat.k += p.kills;
      cStat.d += p.deaths;
      cStat.a += p.assists;
      cStat.goldDiffSum += sl.team.goldDiffAt15;
      bucket.champs.set(p.champion, cStat);
    }
  }
  const players = [];
  const banCandidates = /* @__PURE__ */ new Map();
  for (const role of ROLES) {
    const b = roleBuckets.get(role);
    if (!b) continue;
    const pool = [...b.champs.entries()].map(([champion, st]) => {
      const banCountAgainst = bansAgainstTeam.get(champion) ?? 0;
      const winRate = pct(st.wins, st.games);
      const kda = round1((st.k + st.a) / Math.max(1, st.d));
      const presencePct = pct(st.games + banCountAgainst, Math.max(1, gamesPlayed));
      banCandidates.set(champion, {
        champion,
        role,
        games: (banCandidates.get(champion)?.games ?? 0) + st.games,
        wins: (banCandidates.get(champion)?.wins ?? 0) + st.wins,
        bannedAgainst: banCountAgainst
      });
      return {
        champion,
        games: st.games,
        wins: st.wins,
        winRate,
        kda,
        avgGoldDiffProxy: Math.round(st.goldDiffSum / st.games),
        banCountAgainst,
        presencePct
      };
    }).sort((a, bEntry) => bEntry.games - a.games || bEntry.winRate - a.winRate || bEntry.banCountAgainst - a.banCountAgainst);
    const uniqueChampions = pool.length;
    const diversityRatio = b.games > 0 ? uniqueChampions / Math.min(b.games, 8) : 0;
    const fearlessResilienceScore = Math.min(100, Math.round(diversityRatio * 75 + Math.min(25, uniqueChampions * 4)));
    let pinchAlert = null;
    if (b.games >= 4 && uniqueChampions <= 4) {
      pinchAlert = `Shallow Fearless Pool (${uniqueChampions} champs in ${b.games}G): 2 bans + Game 1\u20132 lockouts force off-comfort pick.`;
    } else if (pool[0] && pool[0].games / Math.max(1, b.games) >= 0.45) {
      pinchAlert = `High dependency on ${pool[0].champion} (${pool[0].games}/${b.games} games, ${pool[0].winRate}% WR).`;
    }
    players.push({
      playerName: b.playerName,
      role,
      gamesPlayed: b.games,
      uniqueChampions,
      kda: round1((b.kills + b.assists) / Math.max(1, b.deaths)),
      avgCsPerMin: round1(b.csPerMinSum / Math.max(1, b.games)),
      goldSharePct: round1(b.goldShareSum / Math.max(1, b.games)),
      pool,
      fearlessResilienceScore,
      pinchAlert
    });
  }
  for (const [champ, banCount] of bansAgainstTeam.entries()) {
    if (!banCandidates.has(champ) && banCount >= 2) {
      const profile = getChampion(champ);
      banCandidates.set(champ, {
        champion: champ,
        role: profile?.roles[0] ?? "MID",
        games: 0,
        wins: 0,
        bannedAgainst: banCount
      });
    }
  }
  const topBanTargets = [...banCandidates.values()].map((c) => {
    const profile = getChampion(c.champion);
    const flexCount = profile?.roles.length ?? 1;
    const winRate = c.games > 0 ? pct(c.wins, c.games) : 65;
    const banMagnetPct = pct(c.bannedAgainst, Math.max(1, gamesPlayed));
    const pickRatePct = pct(c.games, Math.max(1, gamesPlayed));
    const threatScore = Math.min(
      100,
      Math.round(
        banMagnetPct * 0.48 + pickRatePct * 0.34 + winRate / 100 * 26 + (flexCount > 1 ? 10 : 0) + (profile?.metaTier === "S+" ? 8 : profile?.metaTier === "S" ? 4 : 0)
      )
    );
    const reasons = [];
    if (c.bannedAgainst >= 2) reasons.push(`Banned vs them ${c.bannedAgainst}/${gamesPlayed}G`);
    if (c.games >= 2) reasons.push(`${c.wins}-${c.games - c.wins} (${winRate}% WR)`);
    if (flexCount > 1) reasons.push(`${flexCount}-role flex`);
    return {
      champion: c.champion,
      role: c.role,
      games: c.games,
      winRate,
      bannedAgainstCount: c.bannedAgainst,
      flexCount,
      threatScore,
      reason: reasons.join(" \xB7 ") || "High meta priority"
    };
  }).sort((a, b) => b.threatScore - a.threatScore || b.bannedAgainstCount - a.bannedAgainstCount).slice(0, 8);
  const firstBloodRate = pct(slices.filter((s) => s.team.firstBlood).length, gamesPlayed);
  const firstTowerRate = pct(slices.filter((s) => s.team.firstTower).length, gamesPlayed);
  const firstDragonRate = pct(slices.filter((s) => s.team.firstDragon).length, gamesPlayed);
  const dragonSoulRate = pct(slices.filter((s) => s.team.dragonSoul).length, gamesPlayed);
  const avgVoidgrubs = round1(avg(slices.map((s) => s.team.voidgrubs)));
  const grubMajorityRate = pct(slices.filter((s) => s.team.voidgrubs >= 4).length, gamesPlayed);
  const heraldRate = pct(slices.filter((s) => s.team.heralds >= 1).length, gamesPlayed);
  const avgBarons = round1(avg(slices.map((s) => s.team.barons)));
  const avgDurationMinutes = round1(avg(slices.map((s) => s.game.durationMinutes)));
  const avgObjectiveSetupLeadSec = Math.round(avg(slices.map((s) => s.team.objectiveSetupLeadSec)));
  const avgVisionScorePerMin = round1(avg(slices.map((s) => s.team.visionScorePerMin)));
  const macroIdentityTags = [];
  const coachExploits = [];
  if (avgVoidgrubs >= 3.8 || jungleProximity.grubRiver >= 75) {
    macroIdentityTags.push("Top-River & Voidgrubs Priority");
    coachExploits.push(
      `Contest 6:00 Voidgrubs with Top/Mid push priority \u2014 ${canonicalName} averages ${avgVoidgrubs} Grubs/G (${grubMajorityRate}% majority) and routes ${jungleProximity.grubRiver}/100 proximity top-river.`
    );
  }
  if (firstDragonRate >= 65 || jungleProximity.drakeRiver >= 75) {
    macroIdentityTags.push("Bot-Side Dragon Soul Scaling");
    coachExploits.push(
      `Punish bot-heavy pathing (${jungleProximity.botLane}/100 Bot proximity, ${dragonSoulRate}% Soul rate): trade cross-map Voidgrubs + Top plates @ 6\u201314m to break open early tower gold.`
    );
  }
  if (jungleProximity.enemyJungle >= 75) {
    macroIdentityTags.push("Aggressive Counter-Jungling & Flex");
    coachExploits.push(
      `Protect level-1/level-4 jungle entrances (Enemy Jungle Invade index ${jungleProximity.enemyJungle}/100) \u2014 draft strong 2v2 Mid/Jungle skirmishers instead of passive farm lanes.`
    );
  }
  if (goldCurve.at10 <= -400) {
    macroIdentityTags.push("Slow Early / Mid-Late Comback");
    coachExploits.push(
      `Accelerate pre-15 tempo: ${canonicalName} averages ${goldCurve.at10}g @10m. Draft early tower-siege & dive comps to close before their 25m+ scaling spike.`
    );
  } else if (goldCurve.at10 >= 400 && goldCurve.end < 0) {
    macroIdentityTags.push("Early Spike / Post-20m Falloff");
    coachExploits.push(
      `Absorb early aggression (+${goldCurve.at10}g @10m drops to ${goldCurve.end}g at End). Avoid coinflip skirmishes pre-14m and out-setup mid-game Baron/Dragon fights.`
    );
  }
  if (avgObjectiveSetupLeadSec <= 40 || avgVisionScorePerMin <= 3.35) {
    macroIdentityTags.push("Late Objective Setups / Vision Leak");
    coachExploits.push(
      `Arrive 50s+ before neutral spawns: ${canonicalName} averages only ${avgObjectiveSetupLeadSec}s setup lead (${avgVisionScorePerMin} vis/min) \u2014 force face-check traps in river chokes.`
    );
  }
  if (sideWinDelta >= 15) {
    macroIdentityTags.push(`Blue-Side Specialist (+${sideWinDelta}pp)`);
    coachExploits.push(sideSelectionReason);
  } else if (sideWinDelta <= -15) {
    macroIdentityTags.push(`Red-Side Counter Specialist (${Math.abs(sideWinDelta)}pp)`);
    coachExploits.push(sideSelectionReason);
  }
  const pinchedPlayers = players.filter((p) => p.pinchAlert);
  if (pinchedPlayers.length > 0) {
    coachExploits.push(
      `Fearless Pool Pinch Opportunity: ${pinchedPlayers.map((p) => `${p.playerName} (${p.role}, ${p.uniqueChampions} champs)`).join(", ")} \u2014 target-ban in Phase 2 of Games 2\u20135.`
    );
  }
  if (macroIdentityTags.length === 0) {
    macroIdentityTags.push("Balanced Tempo & Standard Macro");
  }
  return {
    teamName: canonicalName,
    dataOrigin: resolveDataOrigin(slices.map((s) => s.game)),
    seriesCount: matchingSeriesIds.size,
    gamesPlayed,
    wins,
    winRate: pct(wins, gamesPlayed),
    blueGames: blueSlices.length,
    blueWinRate,
    redGames: redSlices.length,
    redWinRate,
    sideWinDelta,
    recommendedSideForUs,
    sideSelectionReason,
    firstBloodRate,
    firstTowerRate,
    firstDragonRate,
    dragonSoulRate,
    avgVoidgrubs,
    grubMajorityRate,
    heraldRate,
    avgBarons,
    avgDurationMinutes,
    avgObjectiveSetupLeadSec,
    avgVisionScorePerMin,
    goldCurve,
    blueGoldCurve,
    redGoldCurve,
    jungleProximity,
    topBanTargets,
    players,
    macroIdentityTags,
    coachExploits
  };
}

// src/engine/reportExporter.ts
function escapeHtml(raw) {
  return raw.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function originLabel(origin) {
  if (origin === "grid-live-api") return "LIVE GRID OPEN ACCESS API";
  if (origin === "grid-json-upload") return "IMPORTED GRID SERIES STATE JSON";
  return "SYNTHETIC SAMPLE CORPUS (GRID Series State Schema Demo)";
}
function generateCoachMarkdownReport(report, draftState, evaluation) {
  const locked = [...getFearlessLockedChampions(draftState)];
  const lines = [
    `# MacroDraft Pro \u2014 Coach Match-Prep Dossier`,
    ``,
    `- **Matchup:** ${draftState.ourTeamName} (${draftState.ourSide.toUpperCase()}) vs **${report.teamName}**`,
    `- **Series Format:** ${draftState.seriesFormat.toUpperCase()} \xB7 **Fearless Mode:** ${draftState.fearlessMode.toUpperCase()} (Game ${draftState.currentGameNumber})`,
    `- **Data Provenance:** ${originLabel(report.dataOrigin)} (${report.seriesCount} series / ${report.gamesPlayed} games)`,
    `- **Generated:** ${(/* @__PURE__ */ new Date()).toISOString().slice(0, 16).replace("T", " ")} UTC`,
    ``,
    `## 1. Executive Macro Profile \u2014 ${report.teamName}`,
    ``,
    `| Metric | Value | Coaching Note |`,
    `|---|---|---|`,
    `| Overall Record | ${report.wins}W\u2013${report.gamesPlayed - report.wins}L (${report.winRate}%) | Avg duration ${report.avgDurationMinutes} min |`,
    `| Blue vs Red Winrate | ${report.blueWinRate}% Blue (${report.blueGames}G) vs ${report.redWinRate}% Red (${report.redGames}G) | Delta: ${report.sideWinDelta >= 0 ? "+" : ""}${report.sideWinDelta}pp |`,
    `| Recommended Side For Us | **${report.recommendedSideForUs.toUpperCase()} SIDE** | ${report.sideSelectionReason} |`,
    `| Gold Curve (@10 / @15 / @20 / End) | ${report.goldCurve.at10}g / ${report.goldCurve.at15}g / ${report.goldCurve.at20}g / ${report.goldCurve.end}g | Blue @15: ${report.blueGoldCurve.at15}g \xB7 Red @15: ${report.redGoldCurve.at15}g |`,
    `| Early Objectives | FB ${report.firstBloodRate}% \xB7 FT ${report.firstTowerRate}% \xB7 Herald ${report.heraldRate}% | Avg Voidgrubs: ${report.avgVoidgrubs} (${report.grubMajorityRate}% >=4) |`,
    `| Dragon & Baron Control | 1st Drake ${report.firstDragonRate}% \xB7 Soul ${report.dragonSoulRate}% \xB7 Barons ${report.avgBarons}/G | Setup lead: ${report.avgObjectiveSetupLeadSec}s \xB7 Vision: ${report.avgVisionScorePerMin}/m |`,
    ``,
    `### Key Macro Exploits`,
    ...report.coachExploits.map((e) => `- ${e}`),
    ``,
    `## 2. Priority Ban Targets & Champion Pool Threat Matrix`,
    ``,
    `| Rank | Champion | Role | Threat | Record | Banned vs Them | Flex | Notes |`,
    `|---|---|---|---|---|---|---|---|`,
    ...report.topBanTargets.map(
      (b, i) => `| ${i + 1} | **${b.champion}** | ${b.role} | ${b.threatScore}/100 | ${b.games > 0 ? `${b.winRate}% (${b.games}G)` : "Respect-Banned"} | ${b.bannedAgainstCount}/${report.gamesPlayed}G | ${b.flexCount}x | ${b.reason} |`
    ),
    ``,
    `## 3. Player Fearless Resilience & Pool Pinch Analysis`,
    ``,
    `| Role | Player | Unique Champs | KDA | CS/m | Fearless Score | Pinch Alert |`,
    `|---|---|---|---|---|---|---|`,
    ...report.players.map(
      (p) => `| ${p.role} | **${p.playerName}** | ${p.uniqueChampions} | ${p.kda} | ${p.avgCsPerMin} | ${p.fearlessResilienceScore}/100 | ${p.pinchAlert ?? "Deep pool"} |`
    ),
    ``,
    `## 4. Live Draft War Room State (Game ${draftState.currentGameNumber})`,
    ``,
    `- **Blue Bans:** ${draftState.blueBans.join(", ") || "None"}`,
    `- **Red Bans:** ${draftState.redBans.join(", ") || "None"}`,
    `- **Blue Picks:** ${draftState.bluePicks.map((p) => `${p.champion} (${p.assignedRole})`).join(", ") || "None"}`,
    `- **Red Picks:** ${draftState.redPicks.map((p) => `${p.champion} (${p.assignedRole})`).join(", ") || "None"}`,
    `- **Fearless Locked Champions (${locked.length}):** ${locked.join(", ") || "None (Game 1)"}`,
    ``,
    `### Stage Coach Win-Condition Briefing`,
    ...evaluation.winConditionBrief.map((w) => `- ${w}`),
    ``,
    `### Top Deterministic Engine Recommendations (${evaluation.computationTimeMs} ms)`,
    ...evaluation.recommendations.slice(0, 5).map(
      (r, idx) => `${idx + 1}. **${r.action.toUpperCase()} ${r.champion}** (${r.suggestedRole}) \u2014 Score **${r.totalScore}/100**: ${r.rationale}`
    ),
    ``,
    `---`,
    `*Generated deterministically by MacroDraft Pro (Cloud9 \xD7 JetBrains Hackathon 2026).*`
  ];
  return lines.join("\n");
}
function generateCoachHtmlReport(report, draftState, evaluation) {
  const locked = [...getFearlessLockedChampions(draftState)];
  const fmtGold = (n) => `${n >= 0 ? "+" : ""}${n}g`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MacroDraft Pro \u2014 Coach Briefing vs ${escapeHtml(report.teamName)}</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; color: #0f172a; background: #ffffff; margin: 0; padding: 28px; line-height: 1.5; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #00aeef; padding-bottom: 14px; margin-bottom: 20px; }
    .brand { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #0284c7; }
    h1 { margin: 4px 0 6px; font-size: 24px; }
    .badge { display: inline-block; padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: 700; background: #e0f2fe; color: #0369a1; }
    .badge.warn { background: #fef3c7; color: #92400e; }
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }
    .kpi { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; background: #f8fafc; }
    .kpi-label { font-size: 11px; text-transform: uppercase; color: #475569; font-weight: 600; }
    .kpi-val { font-size: 20px; font-weight: 800; margin-top: 4px; }
    h2 { font-size: 16px; margin: 22px 0 10px; border-left: 4px solid #00aeef; padding-left: 10px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 14px; }
    th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: left; }
    th { background: #f1f5f9; font-weight: 700; }
    ul { margin: 8px 0; padding-left: 20px; }
    li { margin-bottom: 5px; font-size: 13.5px; }
    .footer { margin-top: 28px; font-size: 11px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 10px; }
    @media print { body { padding: 12px; } .grid { break-inside: avoid; } }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">MacroDraft Pro \xB7 Cloud9 LoL Stage Briefing</div>
      <h1>${escapeHtml(draftState.ourTeamName)} (${escapeHtml(draftState.ourSide.toUpperCase())}) vs ${escapeHtml(report.teamName)}</h1>
      <div>
        <span class="badge">${escapeHtml(draftState.seriesFormat.toUpperCase())} \xB7 ${escapeHtml(draftState.fearlessMode.toUpperCase())} FEARLESS \xB7 GAME ${draftState.currentGameNumber}</span>
        <span class="badge warn">${escapeHtml(originLabel(report.dataOrigin))}</span>
      </div>
    </div>
    <div style="text-align:right;font-size:12px;color:#475569;">
      <div><strong>Sample Size:</strong> ${report.seriesCount} Series / ${report.gamesPlayed} Games</div>
      <div><strong>Side Call:</strong> ${escapeHtml(report.recommendedSideForUs.toUpperCase())} SIDE</div>
    </div>
  </div>

  <div class="grid">
    <div class="kpi"><div class="kpi-label">Opponent Winrate</div><div class="kpi-val">${report.winRate}%</div><div>Blue ${report.blueWinRate}% \xB7 Red ${report.redWinRate}%</div></div>
    <div class="kpi"><div class="kpi-label">Gold Diff @10 / @15 / @20</div><div class="kpi-val">${fmtGold(report.goldCurve.at15)}</div><div>@10 ${fmtGold(report.goldCurve.at10)} \xB7 @20 ${fmtGold(report.goldCurve.at20)}</div></div>
    <div class="kpi"><div class="kpi-label">Voidgrubs &amp; Herald</div><div class="kpi-val">${report.avgVoidgrubs} / G</div><div>Grub Maj ${report.grubMajorityRate}% \xB7 Herald ${report.heraldRate}%</div></div>
    <div class="kpi"><div class="kpi-label">Setup Lead &amp; Vision</div><div class="kpi-val">${report.avgObjectiveSetupLeadSec}s</div><div>Vision ${report.avgVisionScorePerMin}/m \xB7 Soul ${report.dragonSoulRate}%</div></div>
  </div>

  <h2>Actionable Macro Exploits</h2>
  <ul>
    ${report.coachExploits.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}
  </ul>

  <h2>Top Priority Ban Targets</h2>
  <table>
    <thead><tr><th>#</th><th>Champion</th><th>Role</th><th>Threat</th><th>Stage Record</th><th>Banned vs Them</th><th>Reason</th></tr></thead>
    <tbody>
      ${report.topBanTargets.slice(0, 6).map(
    (b, i) => `<tr><td>${i + 1}</td><td><strong>${escapeHtml(b.champion)}</strong></td><td>${escapeHtml(b.role)}</td><td>${b.threatScore}/100</td><td>${b.games > 0 ? `${b.winRate}% (${b.games}G)` : "Respect-Banned"}</td><td>${b.bannedAgainstCount}/${report.gamesPlayed}G</td><td>${escapeHtml(b.reason)}</td></tr>`
  ).join("")}
    </tbody>
  </table>

  <h2>Live Draft &amp; Stage Win-Condition Brief (Game ${draftState.currentGameNumber})</h2>
  <p style="font-size:13px;">
    <strong>Blue Picks:</strong> ${escapeHtml(draftState.bluePicks.map((p) => `${p.champion} (${p.assignedRole})`).join(", ") || "None")} &nbsp;|&nbsp;
    <strong>Red Picks:</strong> ${escapeHtml(draftState.redPicks.map((p) => `${p.champion} (${p.assignedRole})`).join(", ") || "None")}<br/>
    <strong>Fearless Locked (${locked.length}):</strong> ${escapeHtml(locked.join(", ") || "None")}
  </p>
  <ul>
    ${evaluation.winConditionBrief.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}
  </ul>

  <div class="footer">MacroDraft Pro \xB7 Deterministic Coaching Analytics Engine \xB7 Open-Source Apache-2.0</div>
</body>
</html>`;
}

// src/web/svgCharts.ts
function renderGoldCurveSvg(report) {
  const w = 520;
  const h = 220;
  const padL = 54;
  const padR = 24;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const series = [
    { label: "Overall", color: "#00AEEF", dash: "", pts: [report.goldCurve.at10, report.goldCurve.at15, report.goldCurve.at20, report.goldCurve.end] },
    { label: "Blue Side", color: "#38BDF8", dash: "5 4", pts: [report.blueGoldCurve.at10, report.blueGoldCurve.at15, report.blueGoldCurve.at20, report.blueGoldCurve.end] },
    { label: "Red Side", color: "#F43F5E", dash: "5 4", pts: [report.redGoldCurve.at10, report.redGoldCurve.at15, report.redGoldCurve.at20, report.redGoldCurve.end] }
  ];
  const allVals = series.flatMap((s) => s.pts);
  const maxAbs = Math.max(2500, ...allVals.map((v) => Math.abs(v)));
  const bound = Math.ceil(maxAbs / 1e3) * 1e3;
  const xLabels = ["@10m", "@15m", "@20m", "End"];
  const xPos = (i) => padL + i / 3 * plotW;
  const yPos = (val) => padT + (bound - val) / (2 * bound) * plotH;
  const zeroY = yPos(0);
  const gridLines = [-bound, -bound / 2, 0, bound / 2, bound].map((v) => {
    const y = yPos(v);
    const label = v === 0 ? "0g" : `${v > 0 ? "+" : ""}${(v / 1e3).toFixed(1)}k`;
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}"
        stroke="${v === 0 ? "#64748B" : "#1E293B"}" stroke-width="${v === 0 ? "1.5" : "1"}" />
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#94A3B8" font-size="11" font-family="ui-monospace, monospace">${label}</text>
    `;
  });
  const xTicks = xLabels.map((lbl, i) => `
    <text x="${xPos(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" fill="#CBD5E1" font-size="11" font-weight="600">${lbl}</text>
  `);
  const paths = series.map((s) => {
    const d = s.pts.map((v, i) => `${i === 0 ? "M" : "L"} ${xPos(i).toFixed(1)} ${yPos(v).toFixed(1)}`).join(" ");
    const dots = s.pts.map((v, i) => `
      <circle cx="${xPos(i).toFixed(1)}" cy="${yPos(v).toFixed(1)}" r="${s.label === "Overall" ? 4.5 : 3}" fill="${s.color}" stroke="#0B1220" stroke-width="1.5">
        <title>${escapeHtml(s.label)} ${xLabels[i]}: ${v >= 0 ? "+" : ""}${v}g</title>
      </circle>
    `).join("");
    return `
      <path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.label === "Overall" ? 3 : 1.8}" ${s.dash ? `stroke-dasharray="${s.dash}"` : ""} stroke-linecap="round" stroke-linejoin="round" />
      ${dots}
    `;
  });
  const overallLabels = series[0].pts.map((v, i) => {
    const y = yPos(v) + (v >= 0 ? -9 : 15);
    return `<text x="${xPos(i).toFixed(1)}" y="${Math.max(14, Math.min(h - 24, y)).toFixed(1)}" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-weight="700" font-family="ui-monospace, monospace">${v >= 0 ? "+" : ""}${(v / 1e3).toFixed(1)}k</text>`;
  });
  return `
  <svg viewBox="0 0 ${w} ${h}" class="chart-svg" role="img" aria-label="Gold differential progression curve at 10, 15, 20 minutes and game end">
    <rect x="0" y="0" width="${w}" height="${h}" rx="10" fill="#0B1324" />
    <rect x="${padL}" y="${padT}" width="${plotW}" height="${(zeroY - padT).toFixed(1)}" fill="rgba(0,174,239,0.04)" />
    <rect x="${padL}" y="${zeroY.toFixed(1)}" width="${plotW}" height="${(padT + plotH - zeroY).toFixed(1)}" fill="rgba(244,63,94,0.04)" />
    ${gridLines.join("")}
    ${xTicks.join("")}
    ${paths.join("")}
    ${overallLabels.join("")}
  </svg>`;
}
function renderRiftHeatmapSvg(prox, teamName) {
  const heatColor = (val) => {
    if (val >= 80) return { fill: "rgba(244, 63, 94, 0.58)", stroke: "#FB7185" };
    if (val >= 65) return { fill: "rgba(245, 158, 11, 0.50)", stroke: "#FBBF24" };
    return { fill: "rgba(0, 174, 239, 0.36)", stroke: "#38BDF8" };
  };
  const zones = [
    { key: "top", label: "TOP LANE", val: prox.topLane, cx: 74, cy: 62, r: 30 },
    { key: "grub", label: "GRUBS / BARON", val: prox.grubRiver, cx: 122, cy: 102, r: 32 },
    { key: "mid", label: "MID LANE", val: prox.midLane, cx: 162, cy: 150, r: 28 },
    { key: "invade", label: "ENEMY JGL", val: prox.enemyJungle, cx: 222, cy: 108, r: 30 },
    { key: "drake", label: "DRAKE RIVER", val: prox.drakeRiver, cx: 204, cy: 202, r: 32 },
    { key: "bot", label: "BOT LANE", val: prox.botLane, cx: 248, cy: 246, r: 30 }
  ];
  const zoneNodes = zones.map((z) => {
    const c = heatColor(z.val);
    const radius = Math.round(z.r * (0.72 + z.val / 100 * 0.42));
    return `
      <g>
        <circle cx="${z.cx}" cy="${z.cy}" r="${radius}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2" />
        <text x="${z.cx}" y="${z.cy - 2}" text-anchor="middle" fill="#F8FAFC" font-size="13" font-weight="800" font-family="ui-monospace, monospace">${z.val}</text>
        <text x="${z.cx}" y="${z.cy + 12}" text-anchor="middle" fill="#E2E8F0" font-size="8.5" font-weight="700">${z.label}</text>
      </g>
    `;
  });
  return `
  <svg viewBox="0 0 320 300" class="rift-svg" role="img" aria-label="Summoner's Rift jungle proximity and vision heatmap for ${escapeHtml(teamName)}">
    <rect x="0" y="0" width="320" height="300" rx="12" fill="#09111F" stroke="#1E293B" stroke-width="1.5" />
    <!-- Lanes -->
    <path d="M 38 260 L 38 38 L 282 38" fill="none" stroke="#1E293B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 38 260 L 282 260 L 282 38" fill="none" stroke="#1E293B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 46 252 L 274 46" fill="none" stroke="#1E293B" stroke-width="12" stroke-linecap="round" />
    <!-- River -->
    <path d="M 62 56 Q 160 150 258 244" fill="none" stroke="rgba(56,189,248,0.22)" stroke-width="18" stroke-linecap="round" />
    <!-- Blue & Red Bases -->
    <circle cx="38" cy="260" r="14" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" stroke-width="2" />
    <text x="38" y="264" text-anchor="middle" fill="#BAE6FD" font-size="9" font-weight="700">BLUE</text>
    <circle cx="282" cy="38" r="14" fill="rgba(244,63,94,0.28)" stroke="#F43F5E" stroke-width="2" />
    <text x="282" y="42" text-anchor="middle" fill="#FECDD3" font-size="9" font-weight="700">RED</text>
    ${zoneNodes.join("")}
  </svg>`;
}
function renderCompMetricsHtml(metrics, sideLabel) {
  const bar = (label, val, accent) => `
    <div class="metric-row">
      <span class="metric-label">${label}</span>
      <div class="metric-track"><div class="metric-fill" style="width:${Math.min(100, val)}%;background:${accent}"></div></div>
      <span class="metric-num">${val}</span>
    </div>`;
  const warningsHtml = metrics.warnings.length ? `<div class="comp-warnings">${metrics.warnings.map((w) => `<div class="warn-chip">! ${escapeHtml(w)}</div>`).join("")}</div>` : "";
  return `
    <div class="comp-card">
      <div class="comp-card-head">
        <span>${escapeHtml(sideLabel)} Comp Profile</span>
        <span class="archetype-pill">${escapeHtml(metrics.primaryArchetype)}</span>
      </div>
      <div class="dmg-split">
        <span class="ap-lbl">AP ${metrics.apSharePct}%</span>
        <div class="dmg-bar">
          <div class="dmg-ap" style="width:${metrics.apSharePct}%"></div>
          <div class="dmg-ad" style="width:${metrics.adSharePct}%"></div>
        </div>
        <span class="ad-lbl">AD ${metrics.adSharePct}%</span>
      </div>
      ${bar("Early (0-15m)", metrics.early, "#38BDF8")}
      ${bar("Mid (15-25m)", metrics.mid, "#00AEEF")}
      ${bar("Late (25m+)", metrics.late, "#A855F7")}
      ${bar("Hard Engage", metrics.engage, "#F59E0B")}
      ${bar("Frontline", metrics.frontline, "#10B981")}
      ${bar("Waveclear", metrics.waveclear, "#6366F1")}
      ${warningsHtml}
    </div>
  `;
}

// src/web/app.ts
function initStore() {
  const initialIngest = parseGridPayload(SAMPLE_GRID_CORPUS, "synthetic-sample");
  const series = initialIngest.series;
  const teams = listTeams(series).filter((t) => t !== "Cloud9 Kia");
  const selectedOpponent = teams[0] ?? "Team Liquid Honda";
  return {
    series,
    activeTab: "draft",
    selectedOpponent,
    draftState: createInitialDraftState({
      ourTeamName: "Cloud9 Kia",
      opponentTeamName: selectedOpponent,
      ourSide: "blue",
      fearlessMode: "hard",
      seriesFormat: "bo5"
    }),
    searchQuery: "",
    roleFilter: "ALL",
    gridStatusMsg: null
  };
}
var store = initStore();
function getReport() {
  return generateOpponentMacroReport(store.series, store.selectedOpponent);
}
function triggerDownload(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function renderTopBar(report) {
  const opponentSelect = document.getElementById("opponentSelect");
  const teams = listTeams(store.series).filter((t) => t !== "Cloud9 Kia");
  if (!teams.includes(store.selectedOpponent) && teams[0]) {
    store.selectedOpponent = teams[0];
  }
  opponentSelect.innerHTML = teams.map(
    (t) => `<option value="${escapeHtml(t)}" ${t === store.selectedOpponent ? "selected" : ""}>${escapeHtml(t)}</option>`
  ).join("");
  document.getElementById("ourSideSelect").value = store.draftState.ourSide;
  document.getElementById("fearlessModeSelect").value = store.draftState.fearlessMode;
  const pill = document.getElementById("dataOriginPill");
  const totalGames = store.series.reduce((s, sr) => s + sr.games.length, 0);
  if (report.dataOrigin === "grid-live-api") {
    pill.textContent = `LIVE GRID API (${store.series.length}S \xB7 ${totalGames}G)`;
    pill.className = "origin-pill live";
  } else if (report.dataOrigin === "grid-json-upload") {
    pill.textContent = `GRID JSON LOADED (${store.series.length}S \xB7 ${totalGames}G)`;
    pill.className = "origin-pill live";
  } else {
    pill.textContent = `SYNTHETIC SAMPLE CORPUS (${store.series.length}S \xB7 ${totalGames}G)`;
    pill.className = "origin-pill";
  }
}
function renderDraftTab(report) {
  const panel = document.getElementById("panel-draft");
  const evaluation = evaluateDraft(store.draftState, report);
  const turn = getCurrentTurn(store.draftState);
  const lockedAll = getFearlessLockedChampions(store.draftState);
  const lockedForActive = turn ? getFearlessLockedChampions(store.draftState, turn.side) : lockedAll;
  const currentUsed = getCurrentGameUnavailableChampions(store.draftState);
  const blueName = store.draftState.ourSide === "blue" ? store.draftState.ourTeamName : store.selectedOpponent;
  const redName = store.draftState.ourSide === "red" ? store.draftState.ourTeamName : store.selectedOpponent;
  const blueMetrics = store.draftState.ourSide === "blue" ? evaluation.ourMetrics : evaluation.enemyMetrics;
  const redMetrics = store.draftState.ourSide === "red" ? evaluation.ourMetrics : evaluation.enemyMetrics;
  const renderBanSlots = (side, bans) => {
    const labels = side === "blue" ? ["BB1", "BB2", "BB3", "BB4", "BB5"] : ["RB1", "RB2", "RB3", "RB4", "RB5"];
    return labels.map((lbl, idx) => {
      const champ = bans[idx];
      const isActive = turn?.side === side && turn.action === "ban" && bans.length === idx;
      return `<div class="ban-slot ${champ ? "filled" : ""} ${isActive ? "active-slot" : ""}" title="${escapeHtml(champ ?? lbl)}">${escapeHtml(champ ?? lbl)}</div>`;
    }).join("");
  };
  const renderPickSlots = (side, picks) => {
    const labels = side === "blue" ? ["B1", "B2", "B3", "B4", "B5"] : ["R1", "R2", "R3", "R4", "R5"];
    return labels.map((lbl, idx) => {
      const p = picks[idx];
      const isActive = turn?.side === side && turn.action === "pick" && picks.length === idx;
      if (!p) {
        return `
            <div class="pick-slot ${isActive ? "active-slot" : ""}">
              <div class="pick-main"><span class="slot-code">${lbl}</span><span style="color:var(--text-2);font-size:12.5px;">${isActive ? "Selecting now..." : "Open pick slot"}</span></div>
            </div>`;
      }
      return `
          <div class="pick-slot filled ${side}">
            <div class="pick-main">
              <span class="slot-code">${escapeHtml(p.slotLabel)}</span>
              <span class="pick-name">${escapeHtml(p.champion)}</span>
            </div>
            <div style="display:flex;gap:4px;align-items:center;">
              ${p.isFlexAmbiguous ? '<span class="flex-chip">FLEX</span>' : ""}
              <span class="role-chip">${escapeHtml(p.assignedRole)}</span>
            </div>
          </div>`;
    }).join("");
  };
  const filteredChampions = CHAMPIONS.filter((c) => {
    const matchesSearch = !store.searchQuery || c.name.toLowerCase().includes(store.searchQuery.toLowerCase());
    const matchesRole = store.roleFilter === "ALL" || c.roles.includes(store.roleFilter);
    return matchesSearch && matchesRole;
  });
  const turnBanner = turn ? `<span class="turn-badge ${turn.side}">${turn.side.toUpperCase()} ${turn.action.toUpperCase()} \xB7 ${turn.slotLabel}</span>
       <span style="font-weight:700;font-size:13.5px;">Game ${store.draftState.currentGameNumber}/${store.draftState.seriesFormat === "bo5" ? 5 : 3} \xB7 ${turn.phase} (Step ${turn.index + 1}/20)</span>
       <span style="font-size:12px;color:var(--text-2);">Fearless Locked: <strong>${lockedAll.size}</strong> champs</span>` : `<span class="turn-badge done">DRAFT COMPLETE (20/20)</span>
       <span style="font-weight:700;font-size:13.5px;">Game ${store.draftState.currentGameNumber} locked \u2014 ready for stage or Game ${store.draftState.currentGameNumber + 1} Fearless!</span>`;
  const criticalAndWatchPinches = evaluation.fearlessPinchAlerts.slice(0, 4);
  panel.innerHTML = `
    <div class="draft-banner">
      <div class="turn-indicator">${turnBanner}</div>
      <div style="display:flex;flex-wrap:wrap;gap:7px;">
        <button id="undoDraftBtn" class="btn btn-sm" type="button" ${store.draftState.history.length === 0 ? "disabled" : ""}>Undo</button>
        <button id="autoStepBtn" class="btn btn-sm" type="button" ${!turn ? "disabled" : ""}>Auto-Pick Top Rec</button>
        <button id="autoFinishBtn" class="btn btn-sm" type="button" ${!turn ? "disabled" : ""}>Simulate Full Draft</button>
        <button id="nextFearlessBtn" class="btn btn-sm btn-primary" type="button" ${store.draftState.bluePicks.length === 0 && store.draftState.redPicks.length === 0 ? "disabled" : ""}>
          Lock &amp; Advance to Game ${store.draftState.currentGameNumber + 1} (Fearless)
        </button>
        <button id="resetSeriesBtn" class="btn btn-sm btn-danger" type="button">Reset Series</button>
      </div>
    </div>

    <div class="draft-grid">
      <!-- BLUE SIDE -->
      <aside class="side-col blue">
        <div class="side-head">
          <h2>${escapeHtml(blueName)}</h2>
          <span class="side-tag blue">Blue \xB7 ${store.draftState.ourSide === "blue" ? "US" : "OPP"}</span>
        </div>
        <div class="bans-row">${renderBanSlots("blue", store.draftState.blueBans)}</div>
        <div class="picks-list">${renderPickSlots("blue", store.draftState.bluePicks)}</div>
        ${renderCompMetricsHtml(blueMetrics, "Blue")}
      </aside>

      <!-- CENTER COPILOT -->
      <div>
        <div class="panel-card">
          <div class="panel-head">
            <h3>${turn ? `Live Copilot Recommendations \u2014 ${turn.side.toUpperCase()} ${turn.action.toUpperCase()} (${turn.slotLabel})` : "Draft Complete \u2014 Final Evaluation"}</h3>
            <span class="latency-pill">Deterministic \xB7 ${evaluation.computationTimeMs} ms</span>
          </div>
          ${turn ? `<div class="rec-list">
                  ${evaluation.recommendations.slice(0, 5).map(
    (r) => `
                    <div class="rec-item">
                      <div class="rec-left">
                        <div class="rec-top">
                          <span class="rec-champ">${escapeHtml(r.champion)}</span>
                          <span class="rec-score">${r.totalScore}/100</span>
                          ${r.tags.map((t) => `<span class="rec-tag">${escapeHtml(t)}</span>`).join("")}
                        </div>
                        <div class="rec-rationale">${escapeHtml(r.rationale)}</div>
                      </div>
                      <button class="btn btn-sm btn-primary lock-rec-btn" data-champ="${escapeHtml(r.champion)}" data-role="${escapeHtml(r.suggestedRole)}" type="button">
                        ${r.action === "ban" ? "Ban" : "Pick"}
                      </button>
                    </div>`
  ).join("")}
                </div>` : `<div class="status-banner ok">All 20 draft actions locked. Click <strong>Lock &amp; Advance to Game ${store.draftState.currentGameNumber + 1}</strong> to carry Hard Fearless lockouts forward, or <strong>Export Dossier</strong> for stage printouts.</div>`}
        </div>

        <div class="panel-card">
          <div class="panel-head">
            <h3>Champion Pool (${filteredChampions.length}/${CHAMPIONS.length})</h3>
            <span style="font-size:11.5px;color:var(--text-2);">${store.draftState.fearlessMode.toUpperCase()} Fearless enforced</span>
          </div>
          <div class="picker-controls">
            <input id="champSearchInput" class="search-input" type="search" placeholder="Search champion (e.g. Skarner, Orianna, Varus)..." value="${escapeHtml(store.searchQuery)}" />
            <div class="role-filters">
              ${["ALL", ...ROLES].map(
    (r) => `<button class="role-filter-btn ${store.roleFilter === r ? "active" : ""}" data-role-filter="${r}" type="button">${r}</button>`
  ).join("")}
            </div>
          </div>
          <div class="champ-grid">
            ${filteredChampions.map((c) => {
    const check = isChampionSelectable(store.draftState, c.name);
    const isFearless = lockedForActive.has(c.name);
    const isUsed = currentUsed.has(c.name);
    let statusLbl = "";
    if (isFearless) statusLbl = "FEARLESS LOCKED";
    else if (isUsed) statusLbl = "TAKEN / BANNED";
    return `
                  <button class="champ-tile ${isFearless ? "fearless-locked" : ""}" data-champ-pick="${escapeHtml(c.name)}" type="button" ${!check.ok ? "disabled" : ""} title="${escapeHtml(check.reason ?? `Select ${c.name}`)}">
                    <span class="champ-tile-name">${escapeHtml(c.name)}</span>
                    <span class="champ-tile-meta">${c.roles.join("/")} \xB7 ${c.metaTier}</span>
                    ${statusLbl ? `<span class="champ-tile-status">${statusLbl}</span>` : ""}
                  </button>`;
  }).join("")}
          </div>
        </div>

        <div class="panel-card">
          <div class="panel-head">
            <h3>Stage Coach Win-Condition Briefing</h3>
          </div>
          <ul class="brief-list">
            ${evaluation.winConditionBrief.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </div>
      </div>

      <!-- RED SIDE -->
      <aside class="side-col red">
        <div class="side-head">
          <h2>${escapeHtml(redName)}</h2>
          <span class="side-tag red">Red \xB7 ${store.draftState.ourSide === "red" ? "US" : "OPP"}</span>
        </div>
        <div class="bans-row">${renderBanSlots("red", store.draftState.redBans)}</div>
        <div class="picks-list">${renderPickSlots("red", store.draftState.redPicks)}</div>
        ${renderCompMetricsHtml(redMetrics, "Red")}
        <div class="pinch-list">
          <div style="font-size:11.5px;font-weight:800;text-transform:uppercase;color:var(--text-2);margin-block-start:4px;">
            Opponent Fearless Pool Pinch Radar
          </div>
          ${criticalAndWatchPinches.map(
    (a) => `<div class="pinch-card ${a.severity}"><strong>${escapeHtml(a.role)} \xB7 ${escapeHtml(a.playerName)}:</strong> ${escapeHtml(a.summary)}</div>`
  ).join("")}
        </div>
      </aside>
    </div>
  `;
  panel.querySelector("#undoDraftBtn")?.addEventListener("click", () => {
    store.draftState = undoDraftAction(store.draftState);
    renderAll();
  });
  panel.querySelector("#autoStepBtn")?.addEventListener("click", () => {
    const top = evaluation.recommendations[0];
    if (!top) return;
    const res = applyDraftAction(store.draftState, top.champion, top.action === "pick" ? top.suggestedRole : void 0);
    if (res.ok) store.draftState = res.state;
    renderAll();
  });
  panel.querySelector("#autoFinishBtn")?.addEventListener("click", () => {
    let st = store.draftState;
    for (let guard = 0; guard < 20 && getCurrentTurn(st); guard++) {
      const ev = evaluateDraft(st, report);
      const top = ev.recommendations[0];
      if (!top) break;
      const res = applyDraftAction(st, top.champion, top.action === "pick" ? top.suggestedRole : void 0);
      if (!res.ok) break;
      st = res.state;
    }
    store.draftState = st;
    renderAll();
  });
  panel.querySelector("#nextFearlessBtn")?.addEventListener("click", () => {
    const res = advanceToNextFearlessGame(store.draftState, store.draftState.ourSide, true);
    if (res.ok) store.draftState = res.state;
    renderAll();
  });
  panel.querySelector("#resetSeriesBtn")?.addEventListener("click", () => {
    store.draftState = createInitialDraftState({
      ourTeamName: "Cloud9 Kia",
      opponentTeamName: store.selectedOpponent,
      ourSide: store.draftState.ourSide,
      fearlessMode: store.draftState.fearlessMode,
      seriesFormat: store.draftState.seriesFormat
    });
    renderAll();
  });
  panel.querySelectorAll(".lock-rec-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const champ = btn.dataset.champ;
      const role = btn.dataset.role;
      const currentTurn = getCurrentTurn(store.draftState);
      const res = applyDraftAction(
        store.draftState,
        champ,
        currentTurn?.action === "pick" ? role : void 0
      );
      if (res.ok) store.draftState = res.state;
      renderAll();
    });
  });
  panel.querySelectorAll("[data-champ-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const champ = btn.dataset.champPick;
      const res = applyDraftAction(store.draftState, champ);
      if (res.ok) store.draftState = res.state;
      renderAll();
    });
  });
  const searchInput = panel.querySelector("#champSearchInput");
  searchInput?.addEventListener("input", () => {
    store.searchQuery = searchInput.value;
    const pos = searchInput.selectionStart ?? searchInput.value.length;
    renderDraftTab(report);
    const reInput = document.querySelector("#champSearchInput");
    if (reInput) {
      reInput.focus();
      reInput.setSelectionRange(pos, pos);
    }
  });
  panel.querySelectorAll("[data-role-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      store.roleFilter = btn.dataset.roleFilter;
      renderDraftTab(report);
    });
  });
}
function renderScoutingTab(report) {
  const panel = document.getElementById("panel-scouting");
  const fmtGold = (v) => `${v >= 0 ? "+" : ""}${v}g`;
  panel.innerHTML = `
    <div class="tag-row">
      ${report.macroIdentityTags.map((t) => `<span class="identity-tag">${escapeHtml(t)}</span>`).join("")}
    </div>

    <div class="kpi-grid">
      <div class="kpi-card">
        <div class="kpi-label">Record &amp; Side Selection Delta</div>
        <div class="kpi-value">${report.winRate}% <span style="font-size:14px;color:var(--text-2);">(${report.wins}W\u2013${report.gamesPlayed - report.wins}L)</span></div>
        <div class="kpi-sub">Blue ${report.blueWinRate}% (${report.blueGames}G) \xB7 Red ${report.redWinRate}% (${report.redGames}G) \xB7 Delta <strong>${report.sideWinDelta >= 0 ? "+" : ""}${report.sideWinDelta}pp</strong></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Early &amp; Mid Gold Curve</div>
        <div class="kpi-value" style="color:${report.goldCurve.at15 >= 0 ? "#6ee7b7" : "#fda4af"}">${fmtGold(report.goldCurve.at15)} <span style="font-size:13px;color:var(--text-2);">@15m</span></div>
        <div class="kpi-sub">@10m ${fmtGold(report.goldCurve.at10)} \xB7 @20m ${fmtGold(report.goldCurve.at20)} \xB7 End ${fmtGold(report.goldCurve.end)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Voidgrubs \xB7 Herald \xB7 Early Tempo</div>
        <div class="kpi-value">${report.avgVoidgrubs} <span style="font-size:14px;color:var(--text-2);">Grubs/G</span></div>
        <div class="kpi-sub">Grub Majority ${report.grubMajorityRate}% \xB7 Herald ${report.heraldRate}% \xB7 FB ${report.firstBloodRate}% \xB7 FT ${report.firstTowerRate}%</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Objective Setup &amp; Vision Control</div>
        <div class="kpi-value">${report.avgObjectiveSetupLeadSec}s <span style="font-size:13px;color:var(--text-2);">lead</span></div>
        <div class="kpi-sub">Vision ${report.avgVisionScorePerMin}/min \xB7 1st Drake ${report.firstDragonRate}% \xB7 Soul ${report.dragonSoulRate}% \xB7 Barons ${report.avgBarons}/G</div>
      </div>
    </div>

    <div class="two-col">
      <div class="panel-card">
        <div class="panel-head">
          <h3>Gold-Diff Progression Curve (@10 / @15 / @20 / End)</h3>
          <span style="font-size:11.5px;color:var(--text-2);">Solid: Overall \xB7 Dashed Blue: Blue Side \xB7 Dashed Rose: Red Side</span>
        </div>
        ${renderGoldCurveSvg(report)}
        <div class="status-banner" style="margin-block-start:12px;">
          <strong>Side Selection Recommendation:</strong> ${escapeHtml(report.sideSelectionReason)}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head">
          <h3>Summoner's Rift Jungle Proximity &amp; Vision Zones</h3>
          <span style="font-size:11.5px;color:var(--text-2);">0\u2013100 intensity</span>
        </div>
        ${renderRiftHeatmapSvg(report.jungleProximity, report.teamName)}
      </div>
    </div>

    <div class="two-col">
      <div class="panel-card">
        <div class="panel-head"><h3>Priority Ban Targets vs ${escapeHtml(report.teamName)}</h3></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Champion</th><th>Role</th><th>Threat</th><th>Stage Record</th><th>Banned vs Them</th><th>Reason</th></tr>
            </thead>
            <tbody>
              ${report.topBanTargets.map(
    (b) => `
                <tr>
                  <td><strong>${escapeHtml(b.champion)}</strong></td>
                  <td><span class="role-chip">${escapeHtml(b.role)}</span></td>
                  <td><span class="rec-score">${b.threatScore}</span></td>
                  <td>${b.games > 0 ? `${b.winRate}% (${b.games}G)` : "Respect-Banned"}</td>
                  <td>${b.bannedAgainstCount}/${report.gamesPlayed}G</td>
                  <td style="color:var(--text-2);">${escapeHtml(b.reason)}</td>
                </tr>`
  ).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>Actionable Coach Exploits</h3></div>
        <ul class="brief-list">
          ${report.coachExploits.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="panel-card">
      <div class="panel-head"><h3>Player Champion Pools &amp; Fearless Resilience</h3></div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Role</th><th>Player</th><th>Unique Champs</th><th>KDA</th><th>CS/m</th><th>Gold Share</th><th>Fearless Score</th><th>Top Stage Pool</th></tr>
          </thead>
          <tbody>
            ${report.players.map(
    (p) => `
              <tr>
                <td><span class="role-chip">${escapeHtml(p.role)}</span></td>
                <td><strong>${escapeHtml(p.playerName)}</strong></td>
                <td>${p.uniqueChampions} (${p.gamesPlayed}G)</td>
                <td>${p.kda}</td>
                <td>${p.avgCsPerMin}</td>
                <td>${p.goldSharePct}%</td>
                <td><span class="rec-score">${p.fearlessResilienceScore}/100</span></td>
                <td>${p.pool.slice(0, 4).map((e) => `<span class="champ-pill">${escapeHtml(e.champion)} (${e.games}G \xB7 ${e.winRate}%)</span>`).join(" ")}</td>
              </tr>`
  ).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
function renderFearlessTab(report) {
  const panel = document.getElementById("panel-fearless");
  const locked = getFearlessLockedChampions(store.draftState);
  const evaluation = evaluateDraft(store.draftState, report);
  panel.innerHTML = `
    <div class="panel-card">
      <div class="panel-head">
        <h3>Bo5 Hard Fearless Series Tracker \u2014 ${escapeHtml(store.draftState.ourTeamName)} vs ${escapeHtml(report.teamName)}</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="loadGame3ScenarioBtn" class="btn btn-sm btn-primary" type="button">
            Load Game 3 Hard Fearless Demo (20 Locked)
          </button>
          <button id="jumpToDraftBtn" class="btn btn-sm" type="button">Open Live Draft War Room</button>
        </div>
      </div>
      <p style="margin-block-start:0;font-size:12.5px;color:var(--text-2);">
        In <strong>Hard Fearless Draft</strong>, every champion picked by either team in Games 1\u2013N is permanently removed for the remainder of the series. MacroDraft Pro cross-references locked champions against ${escapeHtml(report.teamName)}'s verified GRID stage pools to flag <strong>Pool Pinch Cliffs</strong> before Ban Phase 2.
      </p>

      <div class="series-games-grid">
        ${store.draftState.previousGames.length > 0 ? store.draftState.previousGames.map(
    (g) => `
              <div class="game-history-card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-block-end:6px;">
                  <strong>Game ${g.gameNumber} (Completed)</strong>
                  <span class="role-chip">${g.bluePicks.length + g.redPicks.length} Locked</span>
                </div>
                <div style="font-size:11px;color:var(--blue);font-weight:700;">Blue Picks:</div>
                <div class="pill-list">${g.bluePicks.map((c) => `<span class="champ-pill locked">${escapeHtml(c)}</span>`).join("")}</div>
                <div style="font-size:11px;color:var(--red);font-weight:700;margin-block-start:7px;">Red Picks:</div>
                <div class="pill-list">${g.redPicks.map((c) => `<span class="champ-pill locked">${escapeHtml(c)}</span>`).join("")}</div>
              </div>`
  ).join("") : `<div class="game-history-card"><strong>Game 1 Active</strong><p style="font-size:12px;color:var(--text-2);margin-block-end:0;">No champions globally locked yet. Complete Game 1 in the Draft War Room or click <em>Load Game 3 Hard Fearless Demo</em> above to inspect mid-series pool depletion.</p></div>`}
      </div>

      <div class="status-banner">
        <strong>Total Globally Locked Champions:</strong> ${locked.size} &nbsp;\xB7&nbsp;
        <strong>Active Mode:</strong> ${store.draftState.fearlessMode.toUpperCase()} FEARLESS &nbsp;\xB7&nbsp;
        <strong>Current Game:</strong> Game ${store.draftState.currentGameNumber}
      </div>
    </div>

    <div class="panel-card">
      <div class="panel-head"><h3>Opponent Role-by-Role Fearless Pool Depletion Matrix</h3></div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Role</th><th>Player</th><th>Pinch Status</th><th>Locked / Unavailable</th><th>Proven Stage Champions Still Open</th></tr>
          </thead>
          <tbody>
            ${evaluation.fearlessPinchAlerts.map(
    (a) => `
              <tr>
                <td><span class="role-chip">${escapeHtml(a.role)}</span></td>
                <td><strong>${escapeHtml(a.playerName)}</strong></td>
                <td><span class="turn-badge ${a.severity === "critical" ? "red" : a.severity === "watch" ? "blue" : "done"}">${a.severity.toUpperCase()}</span></td>
                <td>${a.lockedChampions.length ? a.lockedChampions.map((c) => `<span class="champ-pill locked">${escapeHtml(c)}</span>`).join(" ") : '<span style="color:var(--text-2);">None</span>'}</td>
                <td>${a.remainingProvenChampions.length ? a.remainingProvenChampions.map((c) => `<span class="champ-pill open">${escapeHtml(c)}</span>`).join(" ") : '<strong style="color:#fda4af;">0 PROVEN PICKS LEFT!</strong>'}</td>
              </tr>`
  ).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
  panel.querySelector("#loadGame3ScenarioBtn")?.addEventListener("click", () => {
    const g1Blue = ["K'Sante", "Sejuani", "Orianna", "Varus", "Nautilus"];
    const g1Red = ["Ambessa", "Viego", "Azir", "Jinx", "Lulu"];
    const g2Blue = ["Renekton", "Xin Zhao", "Syndra", "Aphelios", "Braum"];
    const g2Red = ["Gnar", "Lee Sin", "Corki", "Kai'Sa", "Rell"];
    store.draftState = {
      ...createInitialDraftState({
        ourTeamName: "Cloud9 Kia",
        opponentTeamName: store.selectedOpponent,
        ourSide: "blue",
        fearlessMode: "hard",
        seriesFormat: "bo5"
      }),
      currentGameNumber: 3,
      previousGames: [
        { gameNumber: 1, winner: "blue", bluePicks: g1Blue, redPicks: g1Red, blueBans: ["Vi", "Aurora", "Yone", "Rakan", "Rumble"], redBans: ["Skarner", "Kalista", "Tristana", "Maokai", "Poppy"] },
        { gameNumber: 2, winner: "red", bluePicks: g2Blue, redPicks: g2Red, blueBans: ["Vi", "Aurora", "Yone", "Taliyah", "Ashe"], redBans: ["Skarner", "Kalista", "Rumble", "Ahri", "Rakan"] }
      ]
    };
    renderAll();
  });
  panel.querySelector("#jumpToDraftBtn")?.addEventListener("click", () => {
    setActiveTab("draft");
  });
}
function renderGridTab() {
  const panel = document.getElementById("panel-grid");
  const statusBanner = store.gridStatusMsg ? `<div class="status-banner ${store.gridStatusMsg.kind}">${escapeHtml(store.gridStatusMsg.text)}</div>` : "";
  panel.innerHTML = `
    <div class="two-col">
      <div class="panel-card">
        <div class="panel-head">
          <h3>GRID Series State JSON Importer (Zero-Key Offline Ready)</h3>
        </div>
        <div id="gridDropzone" class="dropzone">
          <p style="margin-block-start:0;font-weight:700;">Drag &amp; drop a GRID Series State JSON file here</p>
          <p style="font-size:12px;color:var(--text-2);">
            Accepts official GRID GraphQL responses (<code>{ data: { seriesState } }</code>), GRID end-state JSON files, or multi-series batch arrays.
          </p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-block-start:12px;">
            <label class="btn btn-primary" style="cursor:pointer;">
              Choose JSON File
              <input id="gridFileInput" type="file" accept=".json,application/json" style="display:none;" />
            </label>
            <button id="loadDemoJsonBtn" class="btn" type="button">Inject Sample GRID JSON Series</button>
          </div>
        </div>
        ${statusBanner}
      </div>

      <div class="panel-card">
        <div class="panel-head">
          <h3>Optional Live GRID Open Access GraphQL Connector</h3>
        </div>
        <p style="margin-block-start:0;font-size:12px;color:var(--text-2);">
          Connects directly to Riot Games Open Access powered by GRID (<code>${GRID_OPEN_ACCESS_ENDPOINTS.seriesState}</code>) with your <code>x-api-key</code> header. Never stores keys server-side.
        </p>
        <div class="form-grid">
          <div class="field">
            <label for="gridSeriesIdInput">GRID Series ID</label>
            <input id="gridSeriesIdInput" type="text" placeholder="e.g. 2629390" />
          </div>
          <div class="field">
            <label for="gridApiKeyInput">x-api-key (GRID Open Access)</label>
            <input id="gridApiKeyInput" type="password" placeholder="Enter x-api-key..." autocomplete="off" />
          </div>
        </div>
        <button id="fetchLiveGridBtn" class="btn btn-primary" type="button">Fetch Series State via GraphQL</button>
        <details style="margin-block-start:12px;">
          <summary style="cursor:pointer;font-size:12px;font-weight:700;color:var(--c9-cyan);">Inspect Official GRID GraphQL Query</summary>
          <pre class="code-box" style="margin-block-start:8px;">${escapeHtml(GRID_SERIES_STATE_QUERY)}</pre>
        </details>
      </div>
    </div>

    <div class="panel-card">
      <div class="panel-head">
        <h3>Ingested Series Corpus (${store.series.length} Series)</h3>
        <button id="restoreSampleBtn" class="btn btn-sm" type="button">Reset to Built-In Sample Corpus</button>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>Series ID</th><th>Matchup</th><th>Format</th><th>Games</th><th>Patch</th><th>Tournament</th><th>Data Provenance</th></tr>
          </thead>
          <tbody>
            ${store.series.map(
    (s) => `
              <tr>
                <td style="font-family:var(--font-mono);font-size:11.5px;">${escapeHtml(s.seriesId)}</td>
                <td><strong>${escapeHtml(s.teams[0])}</strong> vs <strong>${escapeHtml(s.teams[1])}</strong></td>
                <td>${escapeHtml(s.format.toUpperCase())}</td>
                <td>${s.games.length}</td>
                <td>${escapeHtml(s.patch)}</td>
                <td style="color:var(--text-2);">${escapeHtml(s.tournamentName)}</td>
                <td><span class="role-chip">${escapeHtml(s.dataOrigin)}</span></td>
              </tr>`
  ).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
  const ingestText = (text, sourceLabel) => {
    const res = parseGridPayload(text, "grid-json-upload");
    if (!res.ok) {
      store.gridStatusMsg = { kind: "err", text: `Import failed: ${res.errors.join(" ")}` };
    } else {
      const existingIds = new Set(store.series.map((s) => s.seriesId));
      const added = res.series.filter((s) => !existingIds.has(s.seriesId));
      store.series = [...added, ...store.series];
      const importedOpp = res.series[0]?.teams.find((t) => t !== "Cloud9 Kia") ?? res.series[0]?.teams[0];
      if (importedOpp) store.selectedOpponent = importedOpp;
      store.gridStatusMsg = {
        kind: "ok",
        text: `Imported ${res.series.length} series (${res.series.reduce((n, s) => n + s.games.length, 0)} games) from ${sourceLabel}. ${res.warnings.length ? `Warnings: ${res.warnings.join(" ")}` : ""}`
      };
    }
    renderAll();
  };
  const fileInput = panel.querySelector("#gridFileInput");
  fileInput?.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const text = await file.text();
    ingestText(text, file.name);
  });
  const dropzone = panel.querySelector("#gridDropzone");
  dropzone?.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });
  dropzone?.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
  dropzone?.addEventListener("drop", async (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    ingestText(await file.text(), file.name);
  });
  panel.querySelector("#loadDemoJsonBtn")?.addEventListener("click", () => {
    const mockGraphQlResponse = {
      data: {
        seriesState: {
          ...SAMPLE_GRID_CORPUS[0],
          id: `uploaded-grid-demo-${Date.now().toString().slice(-4)}`,
          tournamentName: "Uploaded GRID Series State Demo",
          dataOrigin: "grid-json-upload"
        }
      }
    };
    ingestText(JSON.stringify(mockGraphQlResponse), "GRID GraphQL JSON Demo Payload");
  });
  panel.querySelector("#fetchLiveGridBtn")?.addEventListener("click", async () => {
    const seriesId = panel.querySelector("#gridSeriesIdInput").value;
    const apiKey = panel.querySelector("#gridApiKeyInput").value;
    const res = await fetchGridSeriesStateLive(seriesId, apiKey);
    if (!res.ok) {
      store.gridStatusMsg = { kind: "err", text: res.errors.join(" ") };
    } else {
      store.series = [...res.series, ...store.series];
      store.gridStatusMsg = { kind: "ok", text: `Fetched live GRID series ${seriesId} (${res.series[0]?.games.length ?? 0} games).` };
    }
    renderAll();
  });
  panel.querySelector("#restoreSampleBtn")?.addEventListener("click", () => {
    store.series = parseGridPayload(SAMPLE_GRID_CORPUS, "synthetic-sample").series;
    store.gridStatusMsg = { kind: "ok", text: "Restored built-in 12-series synthetic GRID sample corpus." };
    renderAll();
  });
}
function setActiveTab(tab) {
  store.activeTab = tab;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.setAttribute("aria-selected", String(btn.dataset.tab === tab));
  });
  ["draft", "scouting", "fearless", "grid"].forEach((id) => {
    const el = document.getElementById(`panel-${id}`);
    el.hidden = id !== tab;
  });
  renderAll();
}
function renderAll() {
  const report = getReport();
  renderTopBar(report);
  if (store.activeTab === "draft") renderDraftTab(report);
  else if (store.activeTab === "scouting") renderScoutingTab(report);
  else if (store.activeTab === "fearless") renderFearlessTab(report);
  else renderGridTab();
}
function bootstrap() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
  });
  document.getElementById("opponentSelect")?.addEventListener("change", (e) => {
    store.selectedOpponent = e.target.value;
    store.draftState = { ...store.draftState, opponentTeamName: store.selectedOpponent };
    renderAll();
  });
  document.getElementById("ourSideSelect")?.addEventListener("change", (e) => {
    store.draftState = { ...store.draftState, ourSide: e.target.value };
    renderAll();
  });
  document.getElementById("fearlessModeSelect")?.addEventListener("change", (e) => {
    store.draftState = { ...store.draftState, fearlessMode: e.target.value };
    renderAll();
  });
  const exportDialog = document.getElementById("exportDialog");
  const exportPreview = document.getElementById("exportPreview");
  const exportStatus = document.getElementById("exportStatus");
  document.getElementById("openExportBtn")?.addEventListener("click", () => {
    const report = getReport();
    const evaluation = evaluateDraft(store.draftState, report);
    exportPreview.textContent = generateCoachMarkdownReport(report, store.draftState, evaluation);
    exportStatus.hidden = true;
    exportDialog.showModal();
  });
  document.getElementById("closeExportBtn")?.addEventListener("click", () => exportDialog.close());
  document.getElementById("copyMarkdownBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(exportPreview.textContent ?? "");
      exportStatus.textContent = "Markdown dossier copied to clipboard.";
      exportStatus.hidden = false;
    } catch {
      exportStatus.textContent = "Clipboard permission unavailable \u2014 use Download .md instead.";
      exportStatus.hidden = false;
    }
  });
  document.getElementById("downloadMarkdownBtn")?.addEventListener("click", () => {
    const slug = store.selectedOpponent.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    triggerDownload(`macrodraft-briefing-vs-${slug}.md`, exportPreview.textContent ?? "", "text/markdown;charset=utf-8");
    exportStatus.textContent = `Downloaded macrodraft-briefing-vs-${slug}.md`;
    exportStatus.hidden = false;
  });
  document.getElementById("downloadHtmlBtn")?.addEventListener("click", () => {
    const report = getReport();
    const evaluation = evaluateDraft(store.draftState, report);
    const html = generateCoachHtmlReport(report, store.draftState, evaluation);
    const slug = store.selectedOpponent.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    triggerDownload(`macrodraft-briefing-vs-${slug}.html`, html, "text/html;charset=utf-8");
    exportStatus.textContent = `Downloaded printable macrodraft-briefing-vs-${slug}.html`;
    exportStatus.hidden = false;
  });
  renderAll();
}
bootstrap();
//# sourceMappingURL=app.js.map
