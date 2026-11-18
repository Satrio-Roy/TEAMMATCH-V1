import 'portfolio_item.dart';

class StudentProfile {
  final String id;
  final String fullName;
  final String studentNumberMock;
  final String studyProgram;
  final int cohortYear;
  final String bio;
  final List<String> skills;
  final List<String> interests;
  final List<String> portfolioLinks;
  final List<PortfolioItem> portfolioItems;
  final String availability; // e.g., 'Tersedia', 'Sibuk', 'Terbatas'
  final int projectCount; // jumlah proyek yang pernah diselesaikan / diikuti
  final double gpa; // Indeks Prestasi Kumulatif skala 4.00
  final String? avatarUrl;
  final DateTime createdAt;
  final DateTime updatedAt;

  String get portfolioVerificationStatus {
    if (portfolioItems.isEmpty) return 'unsubmitted';
    if (portfolioItems.any((item) => item.verificationStatus == 'verified')) {
      return 'verified';
    }
    if (portfolioItems.any((item) => item.verificationStatus == 'pending')) {
      return 'pending';
    }
    if (portfolioItems.any((item) => item.verificationStatus == 'revision')) {
      return 'revision';
    }
    return 'unsubmitted';
  }

  const StudentProfile({
    required this.id,
    required this.fullName,
    required this.studentNumberMock,
    required this.studyProgram,
    required this.cohortYear,
    required this.bio,
    required this.skills,
    required this.interests,
    this.portfolioLinks = const [],
    this.portfolioItems = const [],
    this.availability = 'Tersedia',
    this.projectCount = 0,
    this.gpa = 3.50,
    this.avatarUrl,
    required this.createdAt,
    required this.updatedAt,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'full_name': fullName,
      'student_number_mock': studentNumberMock,
      'study_program': studyProgram,
      'cohort_year': cohortYear,
      'bio': bio,
      'skills': skills,
      'interests': interests,
      'portfolio_links': portfolioLinks,
      'portfolio_items': portfolioItems.map((e) => e.toJson()).toList(),
      'availability': availability,
      'project_count': projectCount,
      'gpa': gpa,
      'avatar_url': avatarUrl,
      'created_at': createdAt.toIso8601String(),
      'updated_at': updatedAt.toIso8601String(),
    };
  }

  factory StudentProfile.fromJson(Map<String, dynamic> json) {
    final links = json['portfolio_links'] != null
        ? List<String>.from(json['portfolio_links'] as List)
        : const <String>[];

    List<PortfolioItem> items = const [];
    if (json['portfolio_items'] != null) {
      items = (json['portfolio_items'] as List)
          .map((e) => PortfolioItem.fromJson(e as Map<String, dynamic>))
          .toList();
    } else if (links.isNotEmpty) {
      items = links
          .map(
            (link) => PortfolioItem(
              id: link,
              title: 'Portofolio Tautan',
              link: link,
              description: 'Tautan portofolio eksternal.',
            ),
          )
          .toList();
    }

    return StudentProfile(
      id: json['id'] as String,
      fullName: json['full_name'] as String,
      studentNumberMock: json['student_number_mock'] as String,
      studyProgram: json['study_program'] as String,
      cohortYear: json['cohort_year'] as int,
      bio: json['bio'] as String,
      skills: List<String>.from(json['skills'] as List),
      interests: List<String>.from(json['interests'] as List),
      portfolioLinks: links,
      portfolioItems: items,
      availability: json['availability'] as String? ?? 'Tersedia',
      projectCount: json['project_count'] as int? ?? 0,
      gpa: (json['gpa'] as num?)?.toDouble() ?? 3.50,
      avatarUrl: json['avatar_url'] as String?,
      createdAt: DateTime.parse(json['created_at'] as String),
      updatedAt: DateTime.parse(json['updated_at'] as String),
    );
  }

  StudentProfile copyWith({
    String? id,
    String? fullName,
    String? studentNumberMock,
    String? studyProgram,
    int? cohortYear,
    String? bio,
    List<String>? skills,
    List<String>? interests,
    List<String>? portfolioLinks,
    List<PortfolioItem>? portfolioItems,
    String? availability,
    int? projectCount,
    double? gpa,
    String? avatarUrl,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return StudentProfile(
      id: id ?? this.id,
      fullName: fullName ?? this.fullName,
      studentNumberMock: studentNumberMock ?? this.studentNumberMock,
      studyProgram: studyProgram ?? this.studyProgram,
      cohortYear: cohortYear ?? this.cohortYear,
      bio: bio ?? this.bio,
      skills: skills ?? this.skills,
      interests: interests ?? this.interests,
      portfolioLinks: portfolioLinks ?? this.portfolioLinks,
      portfolioItems: portfolioItems ?? this.portfolioItems,
      availability: availability ?? this.availability,
      projectCount: projectCount ?? this.projectCount,
      gpa: gpa ?? this.gpa,
      avatarUrl: avatarUrl ?? this.avatarUrl,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }
}
