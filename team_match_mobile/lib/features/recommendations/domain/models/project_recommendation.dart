import '../../../projects/domain/models/project.dart';

/// Model penampung hasil kalkulasi rekomendasi proyek untuk profil mahasiswa
/// menggunakan metode Simple Additive Weighting (SAW).
class ProjectRecommendation {
  final Project project;
  final double score; // Nilai preferensi V_i dalam rentang [0.0, 1.0]
  final Map<String, double> criterionScores; // Nilai mentah (x_ij)
  final Map<String, double> normalizedScores; // Nilai ternormalisasi (r_ij)
  final Map<String, double>
  weightedContributions; // Kontribusi terbobot (W_j * r_ij)
  final String matchReason; // Penjelasan ringkas kecocokan
  final List<String> matchedSkills; // Irisan keahlian mahasiswa dan proyek

  const ProjectRecommendation({
    required this.project,
    required this.score,
    required this.criterionScores,
    required this.normalizedScores,
    required this.weightedContributions,
    required this.matchReason,
    required this.matchedSkills,
  });

  /// Persentase kecocokan dalam rentang [0, 100]
  int get matchPercentage => (score * 100).round().clamp(0, 100);

  Map<String, dynamic> toJson() {
    return {
      'project_id': project.id,
      'score': score,
      'match_percentage': matchPercentage,
      'criterion_scores': criterionScores,
      'normalized_scores': normalizedScores,
      'weighted_contributions': weightedContributions,
      'match_reason': matchReason,
      'matched_skills': matchedSkills,
    };
  }
}
