// A rotating set of short, well-known azkar/dhikr phrases with transliteration
// and translation. Kept general (not tied to a specific time-of-day azkar set)
// so they're appropriate to show at any interval throughout the day.
const DEFAULT_AZKAR_LIST = [
  {
    arabic: "سُبْحَانَ اللَّهِ",
    translit: "SubhanAllah",
    meaning: "Glory be to Allah"
  },
  {
    arabic: "الْحَمْدُ لِلَّهِ",
    translit: "Alhamdulillah",
    meaning: "All praise is due to Allah"
  },
  {
    arabic: "اللَّهُ أَكْبَرُ",
    translit: "Allahu Akbar",
    meaning: "Allah is the Greatest"
  },
  {
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ",
    translit: "La ilaha illallah",
    meaning: "There is no god but Allah"
  },
  {
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    translit: "Astaghfirullah",
    meaning: "I seek forgiveness from Allah"
  },
  {
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    translit: "La hawla wala quwwata illa billah",
    meaning: "There is no power nor strength except with Allah"
  },
  {
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    translit: "SubhanAllahi wa bihamdihi",
    meaning: "Glory be to Allah and praise Him"
  },
  {
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    translit: "Hasbunallahu wa ni'mal wakeel",
    meaning: "Allah is sufficient for us, and He is the best disposer of affairs"
  },
  {
    arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ",
    translit: "Allahumma salli 'ala Muhammad",
    meaning: "O Allah, send blessings upon Muhammad ﷺ"
  },
  {
    arabic: "رَبِّ اغْفِرْ لِي",
    translit: "Rabbi ighfir li",
    meaning: "My Lord, forgive me"
  },
  {
    arabic: "يَا حَيُّ يَا قَيُّومُ",
    translit: "Ya Hayyu ya Qayyum",
    meaning: "O Ever-Living, O Sustainer of all"
  },
  {
    arabic: "تَوَكَّلْتُ عَلَى اللَّهِ",
    translit: "Tawakkaltu 'alallah",
    meaning: "I place my trust in Allah"
  }
];

if (typeof module !== "undefined") {
  module.exports = DEFAULT_AZKAR_LIST;
}
