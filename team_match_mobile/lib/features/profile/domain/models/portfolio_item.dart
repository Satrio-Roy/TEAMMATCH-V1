class PortfolioItem {
  final String id;
  final String title;
  final String? imageUrl;
  final String description;
  final String? link;
  final DateTime? date;

  const PortfolioItem({
    required this.id,
    required this.title,
    this.imageUrl,
    this.description = '',
    this.link,
    this.date,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      if (imageUrl != null) 'image_url': imageUrl,
      'description': description,
      if (link != null) 'link': link,
      if (date != null) 'date': date!.toIso8601String(),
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
    );
  }

  PortfolioItem copyWith({
    String? id,
    String? title,
    String? imageUrl,
    String? description,
    String? link,
    DateTime? date,
  }) {
    return PortfolioItem(
      id: id ?? this.id,
      title: title ?? this.title,
      imageUrl: imageUrl ?? this.imageUrl,
      description: description ?? this.description,
      link: link ?? this.link,
      date: date ?? this.date,
    );
  }
}
