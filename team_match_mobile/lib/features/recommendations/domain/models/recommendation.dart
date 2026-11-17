class Recommendation {
  final String candidateId;
  final String projectId;
  final Map<String, double> criterionScores; // Nilai kriteria mentah (x_ij)
  final Map<String, double> normalizedScores; // Nilai ternormalisasi (r_ij)
  final Map<String, double>
  weightedContributions; // Kontribusi terbobot (w_j * r_ij)
  final double totalScore; // Skor akhir preferensi (V_i)
  final String explanation; // Ringkasan penjelasan rekomendasi
  final DateTime generatedAt;

  const Recommendation({
    required this.candidateId,
    required this.projectId,
    required this.criterionScores,
    required this.normalizedScores,
    required this.weightedContributions,
    required this.totalScore,
    required this.explanation,
    required this.generatedAt,
  });

  Map<String, dynamic> toJson() {
    return {
      'candidate_id': candidateId,
      'project_id': projectId,
      'criterion_scores': criterionScores,
      'normalized_scores': normalizedScores,
      'weighted_contributions': weightedContributions,
      'total_score': totalScore,
      'explanation': explanation,
      'generated_at': generatedAt.toIso8601String(),
    };
  }

  factory Recommendation.fromJson(Map<String, dynamic> json) {
    return Recommendation(
      candidateId: json['candidate_id'] as String,
      projectId: json['project_id'] as String,
      criterionScores: Map<String, double>.from(
        (json['criterion_scores'] as Map).map(
          (k, v) => MapEntry(k as String, (v as num).toDouble()),
        ),
      ),
      normalizedScores: Map<String, double>.from(
        (json['normalized_scores'] as Map).map(
          (k, v) => MapEntry(k as String, (v as num).toDouble()),
        ),
      ),
      weightedContributions: Map<String, double>.from(
        (json['weighted_contributions'] as Map).map(
          (k, v) => MapEntry(k as String, (v as num).toDouble()),
        ),
      ),
      totalScore: (json['total_score'] as num).toDouble(),
      explanation: json['explanation'] as String? ?? '',
      generatedAt: DateTime.parse(json['generated_at'] as String),
    );
  }
}
