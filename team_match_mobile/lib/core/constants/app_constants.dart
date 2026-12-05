class AppConstants {
  AppConstants._();

  /// Daftar resmi program studi sistem TeamMatch (4 Prodi Resmi)
  static const List<String> studyPrograms = [
    'TRPL',
    'TRI',
    'TRE',
    'MI',
  ];

  static const Map<String, String> studyProgramLabels = {
    'TRPL': 'Teknologi Rekayasa Perangkat Lunak (TRPL)',
    'TRI': 'Teknologi Rekayasa Internet (TRI)',
    'TRE': 'Teknologi Rekayasa Elektronik (TRE)',
    'MI': 'Manajemen Informatika (MI)',
  };

  static String getStudyProgramLabel(String code) {
    return studyProgramLabels[code] ?? code;
  }

  /// Daftar 9 pilihan keahlian (skills) terstruktur resmi TeamMatch
  static const List<String> allowedSkills = [
    'Backend',
    'Frontend',
    'UI/UX',
    'Mobile Dev',
    'Flutter',
    'IoT',
    'Machine Learning',
    'Data Science',
    'DevOps',
  ];

  /// Pilihan status ketersediaan kolaborasi
  static const List<String> availabilityOptions = [
    'Tersedia',
    'Terbatas',
    'Sibuk',
  ];
}
