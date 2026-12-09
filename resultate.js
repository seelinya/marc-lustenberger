/* ==========================================================================
   Erfolge & Resultate – die EINZIGE Stelle, die nach jedem Fest angepasst wird.
   Daraus berechnen sich automatisch:
   · die Seite «Erfolge & Resultate» (Tabellen + Kennzahlen)
   · der Kalender «Sei dabei.» auf der Startseite (letzte Saison als Platzhalter)
   · die Kranz-Zahl im blauen Band auf der Startseite
   Format pro Fest: [Datum "TT.MM.JJJJ", Anlass, Rang, Kranz (true/false), Typ]
   Typ: "esaf" = Eidgenössisches, "berg" = Bergkranzfest, "tv" = Teilverbandsfest,
        "kant" = Kantonales, "" = übrige Schwinget
   ========================================================================== */
window.ML_RESULTATE = [
  { jahr: 2026, wertung: null, feste: [
    ["26.07.2026", "Brünig-Schwinget", "2d", true, "berg"],
    ["05.07.2026", "Innerschweizer Schwingfest Arth", "1a", true, "tv"],
    ["29.06.2026", "Schwarzsee-Schwinget", "10b", false, ""],
    ["04.06.2026", "Schwarzenberg-Schwinget", "1", false, ""],
    ["25.05.2026", "Luzerner Kantonalschwingfest Ruswil", "2d", true, "kant"],
    ["14.05.2026", "Schybi-Schwinget Escholzmatt", "1", false, ""],
    ["10.05.2026", "Zuger Kantonalschwingfest Oberägeri", "3b", true, "kant"],
    ["26.04.2026", "Ob- und Nidwaldner Kantonalschwingfest Hergiswil", "6g", true, "kant"],
    ["19.04.2026", "Bad-Schwinget Wolhusen", "2", false, ""],
    ["11.04.2026", "Surentaler Frühjahrsschwinget Sursee", "2a", false, ""]
  ]},
  { jahr: 2025, wertung: ["Schlussgang Jahreswertung 2025", "16"], feste: [
    ["28.09.2025", "Herbstschwinget Schachen", "2b", false, ""],
    ["20.09.2025", "Tessiner Kantonalschwingfest Biasca", "7a", false, "kant"],
    ["14.09.2025", "Allweg-Schwinget Ennetmoos", "6d", false, ""],
    ["30.08.2025", "Eidgenössisches Schwing- und Älplerfest Glarnerland", "7c", true, "esaf"],
    ["03.08.2025", "Bergschwinget Sörenberg", "4a", false, ""],
    ["13.07.2025", "Rigi-Schwinget", "6b", true, "berg"],
    ["06.07.2025", "Innerschweizer Schwingfest Seedorf", "7h", true, "tv"],
    ["29.06.2025", "Nordostschweizer Schwingfest St. Gallen", "6e", true, "tv"],
    ["09.06.2025", "Stoos-Schwinget", "6b", true, "berg"],
    ["01.06.2025", "Ob- und Nidwaldner Kantonalschwingfest Sachseln", "1", true, "kant"],
    ["29.05.2025", "Schybi-Schwinget Escholzmatt", "3a", false, ""],
    ["25.05.2025", "Luzerner Kantonalschwingfest Root", "2a", true, "kant"],
    ["11.05.2025", "Schwyzer Kantonalschwingfest Einsiedeln", "7c", true, "kant"],
    ["19.04.2025", "Ballenberg-Schwinget Hofstetten bei Brienz", "5d", false, ""],
    ["05.04.2025", "Surentaler Frühjahrsschwinget Sursee", "5d", false, ""]
  ]},
  { jahr: 2024, wertung: ["Schlussgang Jahreswertung 2024", "29"], feste: [
    ["22.09.2024", "Herbstschwinget Schachen", "3b", false, ""],
    ["08.09.2024", "Jubiläumsschwingfest 125 Jahre ESV Appenzell", "8g", false, ""],
    ["01.09.2024", "Allweg-Schwinget Ennetmoos", "3a", false, ""],
    ["17.08.2024", "Basellandschaftliches Kantonalschwingfest Pratteln", "8d", false, "kant"],
    ["28.07.2024", "Brünig-Schwinget", "7d", false, "berg"],
    ["20.07.2024", "Weissenstein-Schwinget", "5b", true, "berg"],
    ["07.07.2024", "Innerschweizer Schwingfest Menzingen", "5c", true, "tv"],
    ["16.06.2024", "Nordwestschweizer Schwingfest Lausen", "9i", false, "tv"],
    ["09.06.2024", "Stoos-Schwinget", "3b", true, "berg"],
    ["02.06.2024", "Luzerner Kantonalschwingfest Hasle", "6l", true, "kant"],
    ["26.05.2024", "Urner Kantonalschwingfest Attinghausen", "6f", true, "kant"],
    ["12.05.2024", "100. Schwyzer Kantonales Schwing- und Älplerfest Galgenen", "6d", true, "kant"],
    ["04.05.2024", "Roteborger Schwinget Rothenburg", "5a", false, ""],
    ["28.04.2024", "Seetaler Schwinget Hochdorf", "4a", false, ""],
    ["23.03.2024", "Rang-Hallenschwinget Engelberg", "5d", false, ""]
  ]},
  { jahr: 2023, wertung: ["Eidgenössische Jahreswertung 2023", "35"], feste: [
    ["24.09.2023", "Herbstschwinget Schachen", "5a", false, ""],
    ["11.09.2023", "86. Allweg-Schwinget Ennetmoos", "5e", false, ""],
    ["27.08.2023", "Unspunnen-Schwinget Interlaken", "7b", false, ""],
    ["20.08.2023", "23. Schwägalp-Schwinget", "12f", false, "berg"],
    ["16.07.2023", "Fête Romande Lausanne", "5b", true, "tv"],
    ["02.07.2023", "116. Innerschweizer Schwing- und Älplerfest Dagmersellen", "6b", true, "tv"],
    ["11.06.2023", "Stoos-Schwinget", "14f", false, "berg"],
    ["29.05.2023", "Rottal-Schwinget", "7b", false, ""],
    ["27.05.2023", "Oberaargauisches Schwingfest Kirchberg", "11h", false, ""],
    ["21.05.2023", "100. Urner Kantonales Schwingfest Altdorf", "5j", true, "kant"],
    ["14.05.2023", "103. Luzerner Kantonales Schwingfest Nottwil", "11d", false, "kant"],
    ["30.04.2023", "99. Schwyzer Kantonales Schwing- und Älplerfest Küssnacht", "3f", true, "kant"],
    ["23.04.2023", "Bad-Schwinget Wolhusen", "6b", false, ""]
  ]},
  { jahr: 2022, wertung: ["Schlussgang Jahreswertung 2022", "55"], feste: [
    ["17.09.2022", "1. Tessiner Kantonalschwingfest Cadenazzo", "7f", true, "kant"],
    ["11.09.2022", "Allweg-Schwinget Ennetmoos", "5a", false, ""],
    ["27.08.2022", "Eidg. Schwing- und Älplerfest Pratteln", "11g", false, "esaf"],
    ["07.08.2022", "Bergschwinget Sörenberg", "4b", false, ""],
    ["31.07.2022", "Brünig-Schwinget", "6a", true, "berg"],
    ["10.07.2022", "Rigi-Schwinget", "12c", false, "berg"],
    ["03.07.2022", "Innerschweizer Schwing- und Älplerfest Ennetbürgen", "7b", true, "tv"],
    ["26.06.2022", "Bernerjurassisches Schwingfest Mont-Crosin", "6e", true, "kant"],
    ["12.06.2022", "Luzerner Kant. Nachwuchsschwinget", "1", false, ""],
    ["06.06.2022", "Rottal-Schwinget", "1", false, ""],
    ["29.05.2022", "Luzerner Kantonales Schwingfest Rothenburg", "4a", true, "kant"],
    ["22.05.2022", "Schybi-Schwinget", "2", false, ""],
    ["08.05.2022", "Ob- und Nidwaldner Kantonalschwingfest Kerns", "2d", true, "kant"],
    ["01.05.2022", "Zuger Kantonalschwingfest", "6c", true, "kant"],
    ["24.04.2022", "Bad-Schwinget Wolhusen", "7c", false, ""],
    ["09.04.2022", "Surentaler Frühjahrsschwinget", "7f", false, ""]
  ]},
  { jahr: 2021, wertung: ["Schlussgang Jahreswertung 2021", "112"], feste: [
    ["26.09.2021", "Herbstschwinget Siebnen", "8b", false, ""],
    ["12.09.2021", "Luzerner Kantonales Schwingfest", "6a", true, "kant"],
    ["22.08.2021", "Emmentalisches Schwingfest", "7b", true, "kant"],
    ["15.08.2021", "Zuger Kantonales Schwingfest", "10f", false, "kant"],
    ["01.08.2021", "Bergschwinget Sörenberg", "6a", false, ""],
    ["25.07.2021", "Brünig-Schwinget", "9b", false, "berg"],
    ["18.07.2021", "Schwyzer Kantonales Schwingfest", "6b", true, "kant"],
    ["04.07.2021", "Innerschweizer Schwing- und Älplerfest", "13l", false, "tv"],
    ["27.06.2021", "Innerschweizer Nachwuchsschwingertag", "3a", false, ""],
    ["13.06.2021", "Luzerner Kant. Nachwuchsschwinget", "1b", false, ""],
    ["04.06.2021", "Rothenburger Nachwuchsschwinget U20", "1", false, ""],
    ["24.05.2021", "Rottal-Schwinget U20", "2", false, ""],
    ["22.05.2021", "Rangschwinget Jungaktive Sarnen U20", "3", false, ""],
    ["13.05.2021", "Schibyschwinget U20", "5c", false, ""],
    ["25.04.2021", "Luzerner Rangschwinget", "2", false, ""],
    ["10.04.2021", "Surentaler Frühjahrsschwinget U20", "1a", false, ""],
    ["05.04.2021", "Kleiner Frühjahrsschwinget Ibach U20", "2", false, ""]
  ]}
];

/* Kennzahlen – werden aus den Festen oben berechnet */
window.ML_STATS = (function () {
  var s = { esaf: 0, berg: 0, tv: 0, siege: 0, total: 0 };
  (window.ML_RESULTATE || []).forEach(function (j) {
    j.feste.forEach(function (f) {
      if (!f[3]) return;
      s.total++;
      if (f[4] === "esaf") s.esaf++;
      if (f[4] === "berg") s.berg++;
      if (f[4] === "tv") s.tv++;
      if (/^1[a-z]?$/.test(f[2])) s.siege++;
    });
  });
  return s;
})();
