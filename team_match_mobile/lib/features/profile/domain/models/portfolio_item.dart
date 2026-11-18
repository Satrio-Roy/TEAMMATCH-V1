class PortfolioItem {
  final String id;
  final String title;
  final String? imageUrl;
  final String description;
  final String? link;
  final DateTime? date;
  final String verificationStatus; // 'unsubmitted', 'pending', 'verified', 'revision'
  final String? reviewerNotes;
  final DateTime? verifiedAt;

  const PortfolioItem({
    required this.id,
    required this.title,
    this.imageUrl,
    this.description = '',
    this.link,
    this.date,
    this.verificationStatus = 'verified',
    this.reviewerNotes,
    this.verifiedAt,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      if (imageUrl != null) 'image_url': imageUrl,
      'description': description,
      if (link != null) 'link': link,
      if (date != null) 'date': date!.toIso8601String(),
      'verification_status': verificationStatus,
      if (reviewerNotes != null) 'reviewer_notes': reviewerNotes,
      if (verifiedAt != null) 'verified_at': verifiedAt!.toIso8601String(),
    };
  }

  factory PortfolioItem.fromJson(Map<String, dynamic> json) {
    return PortfolioItem(
      id: json['id'] as String,
      title: json['title'] as String,
      imageUrl: json['image_url'] as String?,
      description: json['description'] as String? ?? '',
      link: json['link'] as String?,
      date: json['date'] != null
          ? DateTime.tryParse(json['date'] as String)
          : null,
      verificationStatus: json['verification_status'] as String? ?? 'verified',
      reviewerNotes: json['reviewer_notes'] as String?,
      verifiedAt: json['verified_at'] != null
          ? DateTime.tryParse(json['verified_at'] as String)
          : null,
    );
  }

  PortfolioItem copyWith({
    String? id,
    String? title,
    String? imageUrl,
    String? description,
    String? link,
    DateTime? date,
    String? verificationStatus,
    String? reviewerNotes,
    DateTime? verifiedAt,
  }) {
    return PortfolioItem(
      id: id ?? this.id,
      title: title ?? this.title,
      imageUrl: imageUrl ?? this.imageUrl,
      description: description ?? this.description,
      link: link ?? this.link,
      date: date ?? this.date,
      verificationStatus: verificationStatus ?? this.verificationStatus,
      reviewerNotes: reviewerNotes ?? this.reviewerNotes,
      verifiedAt: verifiedAt ?? this.verifiedAt,
    );
  }
}
