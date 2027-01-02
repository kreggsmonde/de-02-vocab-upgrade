// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "Beyond 'Nice to Meet You': Mastering First Impressions in English",
    "date": "2026-10-16T03:49:03.752971",
    "duration_sec": 1382.64,
    "duration_min": 23.04,
    "video_file": "podcast_ep1_20261016_032719.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "Von 'Geil' bis 'Krass': Wie man Begeisterung im modernen Deutsch ausdrückt",
    "date": "2026-10-17T11:54:45.941344",
    "duration_sec": 1658.04,
    "duration_min": 27.63,
    "video_file": "podcast_ep2_20261017_113810.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Schluss mit 'Ist OK'! So sagst du wirklich, dass etwas gut ist",
    "date": "2026-10-18T05:30:06.209385",
    "duration_sec": 1506.34,
    "duration_min": 25.11,
    "video_file": "podcast_ep3_20261018_051552.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Keine Lust mehr auf 'Ich bin müde'! Neue Wege, Erschöpfung auszudrücken wie ein echter Berliner",
    "date": "2026-10-19T05:43:04.970507",
    "duration_sec": 1577.45,
    "duration_min": 26.29,
    "video_file": "podcast_ep4_20261019_052813.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "Schluss mit 'Ich verstehe nichts'! Überzeugend klarmachen, dass du etwas nicht kapierst",
    "date": "2026-10-20T05:55:24.175149",
    "duration_sec": 1536.1,
    "duration_min": 25.6,
    "video_file": "podcast_ep5_20261020_053140.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "Von 'Ja, klar!' bis 'Auf jeden Fall!': Zustimmung ausdrücken wie ein echter Deutschprofi",
    "date": "2026-10-21T05:53:21.706684",
    "duration_sec": 1572.21,
    "duration_min": 26.2,
    "video_file": "podcast_ep6_20261021_053233.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Tschüss 'Langweilig'! Wie man über Aktivitäten spricht, die wirklich Spaß machen",
    "date": "2026-10-22T05:58:55.226201",
    "duration_sec": 1520.81,
    "duration_min": 25.35,
    "video_file": "podcast_ep7_20261022_053529.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "Von 'Was geht ab?' bis 'Alles im Lot?': Die Kunst des lockeren Nachfragens",
    "date": "2026-10-23T06:00:18.373954",
    "duration_sec": 1524.29,
    "duration_min": 25.4,
    "video_file": "podcast_ep8_20261023_053421.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "Schluss mit 'Ich bin hungrig'! Raffinierte Wege, Appetit auf Deutsch auszudrücken",
    "date": "2026-10-24T05:36:39.318742",
    "duration_sec": 1488.72,
    "duration_min": 24.81,
    "video_file": "podcast_ep9_20261024_051247.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "Von 'Ich bin beschäftigt' zu 'Ich hab' gut zu tun': Zeitmanagement im lockeren Gespräch",
    "date": "2026-10-25T05:54:57.726884",
    "duration_sec": 1612.54,
    "duration_min": 26.88,
    "video_file": "podcast_ep10_20261025_052931.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "Von 'Super' zu 'Abgefahren': Begeisterung ausdrücken, die rockt!",
    "date": "2026-10-26T05:54:46.958872",
    "duration_sec": 1492.87,
    "duration_min": 24.88,
    "video_file": "podcast_ep11_20261026_053507.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "Schluss mit 'Es ist gut so'! Wie man Zufriedenheit und Wohlbefinden ausdrückt",
    "date": "2026-10-27T06:14:25.893014",
    "duration_sec": 1648.56,
    "duration_min": 27.48,
    "video_file": "podcast_ep12_20261027_054804.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "Von 'Ach so!' bis 'Das leuchtet ein!': Die Kunst, Aha-Momente im Alltag zu feiern",
    "date": "2026-10-29T07:00:47.449157",
    "duration_sec": 1513.99,
    "duration_min": 25.23,
    "video_file": "podcast_ep13_20261029_063741.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "Tschüss 'Danke'! Mehr als nur ein Wort: Ausdruck von Dankbarkeit im lockeren Gespräch",
    "date": "2026-10-30T07:03:19.538499",
    "duration_sec": 1535.69,
    "duration_min": 25.59,
    "video_file": "podcast_ep14_20261030_063821.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "Schluss mit 'Das ist schwer'! So sprichst du über Herausforderungen wie ein Profi",
    "date": "2026-10-31T06:50:40.628469",
    "duration_sec": 1600.8,
    "duration_min": 26.68,
    "video_file": "podcast_ep15_20261031_062720.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "Von 'Keine Ahnung' bis 'Ich mach mir ein Bild': Unsicherheit charmant umschreiben",
    "date": "2026-11-01T07:26:19.669478",
    "duration_sec": 1580.97,
    "duration_min": 26.35,
    "video_file": "podcast_ep16_20261101_065949.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "Von 'Kein Bock' zu 'Mega Vorfreude': So sprichst du über Motivation im Alltag",
    "date": "2026-11-02T07:21:19.212342",
    "duration_sec": 1485.62,
    "duration_min": 24.76,
    "video_file": "podcast_ep17_20261102_065836.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "Schluss mit 'Bitte'! Eloquente Wege, um höfliche Bitten im Deutschen zu formulieren",
    "date": "2026-11-03T07:45:57.123246",
    "duration_sec": 1525.54,
    "duration_min": 25.43,
    "video_file": "podcast_ep18_20261103_072319.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "Schluss mit 'Ich bin gestresst'! So sprichst du über Druck wie ein echter Berliner",
    "date": "2026-11-04T07:27:32.162757",
    "duration_sec": 1487.02,
    "duration_min": 24.78,
    "video_file": "podcast_ep19_20261104_070444.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "Schluss mit 'Ich bin müde'! Neue Wege, Erschöpfung auszudrücken wie ein echter Berliner",
    "date": "2026-11-05T07:53:38.497296",
    "duration_sec": 1455.86,
    "duration_min": 24.26,
    "video_file": "podcast_ep20_20261105_073145.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "Schluss mit 'Langeweile'! So sprichst du über deine Freizeit wie ein echter Berliner",
    "date": "2026-11-06T07:47:11.545683",
    "duration_sec": 1560.89,
    "duration_min": 26.01,
    "video_file": "podcast_ep21_20261106_073030.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "Schluss mit 'Ich bin satt'! Raffinierte Wege, kulinarische Zufriedenheit auszudrücken",
    "date": "2026-11-07T07:07:55.066907",
    "duration_sec": 1623.45,
    "duration_min": 27.06,
    "video_file": "podcast_ep22_20261107_064222.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "Von 'Ist OK' zu 'Absolut spitze!': Wie du Begeisterung authentisch zeigst",
    "date": "2026-11-08T07:11:34.733176",
    "duration_sec": 1486.37,
    "duration_min": 24.77,
    "video_file": "podcast_ep23_20261108_064902.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "Tschüss 'Zu viel'! So sprichst du über Überforderung und Stress wie ein echter Berliner",
    "date": "2026-11-09T07:47:18.378863",
    "duration_sec": 1439.57,
    "duration_min": 23.99,
    "video_file": "podcast_ep24_20261109_072505.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "Tschüss 'Ich bin beschäftigt'! Mehr als nur 'viel zu tun' – So klingt echte Alltags-Action",
    "date": "2026-11-10T08:13:55.260089",
    "duration_sec": 1427.23,
    "duration_min": 23.79,
    "video_file": "podcast_ep25_20261110_075607.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "Schluss mit 'Ist gut so'! So drückst du wirklich Zufriedenheit aus",
    "date": "2026-11-11T07:40:44.274800",
    "duration_sec": 1556.13,
    "duration_min": 25.94,
    "video_file": "podcast_ep26_20261111_072134.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "Von 'Habe Hunger' zu 'Ich könnte Bäume ausreißen': Kulinarische Gelüste auf Deutsch meistern",
    "date": "2026-11-12T08:14:21.464960",
    "duration_sec": 1539.0,
    "duration_min": 25.65,
    "video_file": "podcast_ep27_20261112_075138.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "Schluss mit 'Ich bin genervt'! So zeigst du Unmut wie ein echter Berliner",
    "date": "2026-11-13T07:47:01.443551",
    "duration_sec": 1477.39,
    "duration_min": 24.62,
    "video_file": "podcast_ep28_20261113_072811.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "Von 'Bin fertig' zu 'Bin fix und fertig': So sagst du, dass du wirklich am Ende bist",
    "date": "2026-11-14T07:35:15.520406",
    "duration_sec": 1574.11,
    "duration_min": 26.24,
    "video_file": "podcast_ep29_20261114_071010.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "Schluss mit 'Keine Ahnung'! Wie du Unsicherheit souverän meisterst",
    "date": "2026-11-15T07:45:39.862755",
    "duration_sec": 1618.25,
    "duration_min": 26.97,
    "video_file": "podcast_ep30_20261115_072107.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "Ditching Boring English Words",
    "date": "2026-11-16T07:50:00.238902",
    "duration_sec": 1472.57,
    "duration_min": 24.54,
    "video_file": "podcast_ep31_20261116_072752.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "Statt 'Okay', 'Gut', 'Super': Wie du echte Begeisterung zeigst",
    "date": "2026-11-17T09:00:53.262730",
    "duration_sec": 1366.78,
    "duration_min": 22.78,
    "video_file": "podcast_ep32_20261117_084018.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "Tschüss 'Ich bin schlau'! Klüger klingen mit modernen deutschen Ausdrücken",
    "date": "2026-11-18T08:21:23.609305",
    "duration_sec": 1409.49,
    "duration_min": 23.49,
    "video_file": "podcast_ep33_20261118_080252.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "Schluss mit 'Das ist teuer'! Wie du über Preise sprichst, ohne pleite zu klingen",
    "date": "2026-11-19T08:36:27.989653",
    "duration_sec": 1434.1,
    "duration_min": 23.9,
    "video_file": "podcast_ep34_20261119_081910.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "Tschüss 'Ich bin müde'! Mehr als nur Schlafentzug – So klingst du belebt und energiegeladen",
    "date": "2026-11-20T08:12:16.923832",
    "duration_sec": 1362.48,
    "duration_min": 22.71,
    "video_file": "podcast_ep35_20261120_075337.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "Von 'Geil!' zu 'Absolut krass!': Moderne Ausdrücke für Begeisterung und Erstaunen",
    "date": "2026-11-21T08:09:35.612231",
    "duration_sec": 1516.9,
    "duration_min": 25.28,
    "video_file": "podcast_ep36_20261121_075035.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "Schluss mit 'Ich bin gelangweilt'! Coole Wege, über Freizeit-Flaute zu quatschen",
    "date": "2026-11-22T08:01:42.873412",
    "duration_sec": 1469.57,
    "duration_min": 24.49,
    "video_file": "podcast_ep37_20261122_073742.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "Weekend Adventures and Epic Fails",
    "date": "2026-11-23T08:43:09.201166",
    "duration_sec": 1417.01,
    "duration_min": 23.62,
    "video_file": "podcast_ep38_20261123_082510.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "The Secret to Never Running Out of Words",
    "date": "2026-11-24T10:55:10.978898",
    "duration_sec": 1442.9,
    "duration_min": 24.05,
    "video_file": "podcast_ep39_20261124_103302.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "Von 'Ich bin müde' zu 'Ich bin fix und fertig': Wenn die Energie am Boden ist",
    "date": "2026-11-25T09:40:54.651895",
    "duration_sec": 1420.37,
    "duration_min": 23.67,
    "video_file": "podcast_ep40_20261125_092315.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "Von 'Langweilig' zu 'Bombe!': So wird dein Alltag zum Hingucker",
    "date": "2026-11-26T09:19:19.193357",
    "duration_sec": 1427.86,
    "duration_min": 23.8,
    "video_file": "podcast_ep41_20261126_090052.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "Schluss mit 'Ich verstehe nicht!' – So zeigst du echtes Interesse und Nachfragen",
    "date": "2026-11-27T09:37:58.014097",
    "duration_sec": 1449.36,
    "duration_min": 24.16,
    "video_file": "podcast_ep42_20261127_091541.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "Schluss mit 'Ich bin okay'! Wie du wirklich sagst, wie's dir geht",
    "date": "2026-11-28T08:53:10.026744",
    "duration_sec": 1611.24,
    "duration_min": 26.85,
    "video_file": "podcast_ep43_20261128_083348.mp4",
    "platform": "None"
  },
  {
    "episode": 44,
    "topic": "Schluss mit 'Kein Problem!' – Wie du Hilfsbereitschaft souverän und lässig zeigst",
    "date": "2026-11-29T08:28:12.214794",
    "duration_sec": 1543.51,
    "duration_min": 25.73,
    "video_file": "podcast_ep44_20261129_080628.mp4",
    "platform": "None"
  },
  {
    "episode": 45,
    "topic": "Statt 'Ja, klar!' – Wie du Zustimmung und Einverständnis locker und authentisch zeigst",
    "date": "2026-11-30T09:32:03.027915",
    "duration_sec": 1470.93,
    "duration_min": 24.52,
    "video_file": "podcast_ep45_20261130_091437.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "Statt 'Ich bin dran schuld!' – Wenn's mal nicht deine Schuld ist: Lässige Ausreden & Schuldeingeständnisse",
    "date": "2026-12-01T17:11:48.004078",
    "duration_sec": 1374.6,
    "duration_min": 22.91,
    "video_file": "podcast_ep46_20261201_165052.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "Von 'Kein Plan' zu 'Ich hab da so 'ne Idee!': Kreative Problemlösungs-Skills auf Deutsch meistern",
    "date": "2026-12-02T22:34:00.546622",
    "duration_sec": 1373.71,
    "duration_min": 22.9,
    "video_file": "podcast_ep47_20261202_221337.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "Coffee Culture Debates",
    "date": "2026-12-04T01:52:54.820118",
    "duration_sec": 1529.97,
    "duration_min": 25.5,
    "video_file": "podcast_ep48_20261204_013537.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "Schluss mit 'Ich bin nervös'! So sprichst du über Anspannung wie ein echter Profi",
    "date": "2026-12-05T08:58:28.242779",
    "duration_sec": 1467.45,
    "duration_min": 24.46,
    "video_file": "podcast_ep49_20261205_083710.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "Statt 'Schlecht drauf': Wie du deine Laune & Gefühle auf Deutsch charmant erklärst",
    "date": "2026-12-06T08:38:03.999637",
    "duration_sec": 1509.98,
    "duration_min": 25.17,
    "video_file": "podcast_ep50_20261206_082241.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "Tschüss 'Ich bin müde'! So sprichst du über Erschöpfung wie ein echter Profi",
    "date": "2026-12-07T09:35:51.458027",
    "duration_sec": 1588.17,
    "duration_min": 26.47,
    "video_file": "podcast_ep51_20261207_091233.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "Schluss mit 'Ich bin so müde'! Aufpolierte Ausdrücke, wenn du kurz vorm Umfallen bist",
    "date": "2026-12-08T11:46:43.671480",
    "duration_sec": 1486.61,
    "duration_min": 24.78,
    "video_file": "podcast_ep52_20261208_112821.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "Von 'Geht so' zu 'Absolut genial!': So feierst du kleine Erfolge",
    "date": "2026-12-09T12:31:21.701304",
    "duration_sec": 1478.33,
    "duration_min": 24.64,
    "video_file": "podcast_ep53_20261209_120927.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "Modern Social Media Obsessions",
    "date": "2026-12-10T15:16:53.299456",
    "duration_sec": 1341.67,
    "duration_min": 22.36,
    "video_file": "podcast_ep54_20261210_145614.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "Schluss mit 'Wie geht's?': Die Kunst, echtes Interesse zu zeigen – Jenseits des Smalltalks",
    "date": "2026-12-11T16:17:37.379551",
    "duration_sec": 1573.64,
    "duration_min": 26.23,
    "video_file": "podcast_ep55_20261211_155705.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "Von 'Hab keine Zeit!' zu 'Ich jongliere gerade wie ein Zirkusdirektor!' – Zeitmanagement-Slang",
    "date": "2026-12-12T15:33:59.846900",
    "duration_sec": 1391.57,
    "duration_min": 23.19,
    "video_file": "podcast_ep56_20261212_151216.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "Foodie Confessions & Kitchen Disasters",
    "date": "2026-12-13T14:16:29.742462",
    "duration_sec": 1415.62,
    "duration_min": 23.59,
    "video_file": "podcast_ep57_20261213_135911.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "Tschüss 'Ich bin schlau'! So prahlst du mit Wissen wie ein echter Nerd – aber cool!",
    "date": "2026-12-14T15:23:19.402964",
    "duration_sec": 1729.89,
    "duration_min": 28.83,
    "video_file": "podcast_ep58_20261214_150151.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "Von 'Ist okay' zu 'Läuft wie geschmiert': Wie du positive Entwicklungen feierst",
    "date": "2026-12-15T20:16:06.356517",
    "duration_sec": 1407.26,
    "duration_min": 23.45,
    "video_file": "podcast_ep59_20261215_195449.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "Statt 'Ich will nicht!': Sag, dass du Bock hast – oder eben nicht!",
    "date": "2026-12-16T12:13:53.707266",
    "duration_sec": 1569.41,
    "duration_min": 26.16,
    "video_file": "podcast_ep60_20261216_115849.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "Schluss mit 'Ich bin gestresst!': Cooler Umgang mit Alltagsdruck auf Deutsch",
    "date": "2026-12-17T07:06:30.295119",
    "duration_sec": 1431.41,
    "duration_min": 23.86,
    "video_file": "podcast_ep61_20261217_064559.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "Statt 'Keine Ahnung!' – Wie du zeigst, dass du mitdenkst und mitplanst",
    "date": "2026-12-18T06:15:56.240634",
    "duration_sec": 1642.78,
    "duration_min": 27.38,
    "video_file": "podcast_ep62_20261218_060026.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "Statt 'Ich bin sauer!' – So kommunizierst du Frust und Ärger charmant",
    "date": "2026-12-19T06:03:44.568830",
    "duration_sec": 1528.68,
    "duration_min": 25.48,
    "video_file": "podcast_ep63_20261219_054924.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "Friendship Green Flags & Red Flags",
    "date": "2026-12-20T06:06:53.959614",
    "duration_sec": 1535.3,
    "duration_min": 25.59,
    "video_file": "podcast_ep64_20261220_054652.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "The Nuance of Tone and Sarcasm",
    "date": "2026-12-21T06:49:56.837789",
    "duration_sec": 1532.88,
    "duration_min": 25.55,
    "video_file": "podcast_ep65_20261221_063800.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "Von 'Ich bin platt!' zu 'Ich bin mega drauf!': Wie du deine Energielevel aufpeppst",
    "date": "2026-12-22T07:32:43.581439",
    "duration_sec": 1458.67,
    "duration_min": 24.31,
    "video_file": "podcast_ep66_20261222_071039.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "Schluss mit 'Ich bin müde'! Die ultimative Upgrade-Liste für müde Seelen",
    "date": "2026-12-23T07:07:19.323543",
    "duration_sec": 1390.63,
    "duration_min": 23.18,
    "video_file": "podcast_ep67_20261223_064504.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "Von 'Echt jetzt?!' zu 'Ich glaub, mein Hamster bohnert!': Deutsch für Überraschung & Unglauben meistern",
    "date": "2026-12-24T07:16:32.706605",
    "duration_sec": 1480.03,
    "duration_min": 24.67,
    "video_file": "podcast_ep68_20261224_065416.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "Von 'Ich hab Hunger!' zu 'Mir knurrt der Magen wie ein Grizzly!' – Essensgelüste der Extraklasse",
    "date": "2026-12-25T07:31:45.593288",
    "duration_sec": 1543.03,
    "duration_min": 25.72,
    "video_file": "podcast_ep69_20261225_071241.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "Von 'Ich bin kaputt' zu 'Ich bin am Start!': Energie & Motivation auf Hochtouren",
    "date": "2026-12-26T07:10:06.699337",
    "duration_sec": 1449.91,
    "duration_min": 24.17,
    "video_file": "podcast_ep70_20261226_065222.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "Von 'Na ja...' zu 'Das rockt!': So feierst du Erfolg, als hättest du's erfunden",
    "date": "2026-12-27T07:08:02.596687",
    "duration_sec": 1582.58,
    "duration_min": 26.38,
    "video_file": "podcast_ep71_20261227_064400.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "Von 'Das ist gut' zu 'Das knallt!': Lobeshymnen & Komplimente, die Eindruck machen",
    "date": "2026-12-28T07:48:06.249738",
    "duration_sec": 1452.36,
    "duration_min": 24.21,
    "video_file": "podcast_ep72_20261228_073456.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "Schluss mit 'Kann nicht'! Wie du um Erlaubnis bittest, ohne dich klein zu machen",
    "date": "2026-12-29T08:06:16.838415",
    "duration_sec": 1500.69,
    "duration_min": 25.01,
    "video_file": "podcast_ep73_20261229_074856.mp4",
    "platform": "None"
  },
  {
    "episode": 74,
    "topic": "Tschüss 'Ich bin beschäftigt'! Wie du sagst, dass du Zeit hast, ohne zu lügen",
    "date": "2026-12-30T07:51:05.448889",
    "duration_sec": 1607.88,
    "duration_min": 26.8,
    "video_file": "podcast_ep74_20261230_072908.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "Statt 'Ich bin begeistert!' – Begeisterung und Lob auf Deutsch, das wirklich knallt",
    "date": "2026-12-31T07:45:57.367734",
    "duration_sec": 1553.16,
    "duration_min": 25.89,
    "video_file": "podcast_ep75_20261231_073254.mp4",
    "platform": "None"
  },
  {
    "episode": 76,
    "topic": "Von 'Das ist langweilig' zu 'Das hat Tiefgang!': Faszination & Tiefgründige Gespräche meistern",
    "date": "2027-01-01T08:00:14.762657",
    "duration_sec": 1639.61,
    "duration_min": 27.33,
    "video_file": "podcast_ep76_20270101_074620.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "Von 'Ist egal' zu 'Ich steh dahinter!': Haltung zeigen, wenn's drauf ankommt",
    "date": "2027-01-02T07:38:28.700904",
    "duration_sec": 1544.69,
    "duration_min": 25.74,
    "video_file": "podcast_ep77_20270102_072206.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
