import { defaultCriteria } from "../utils/sawEngine";
import { X, Calculator } from "lucide-react";

export const SawBreakdownModal = ({ result, project, onClose }) => {
  const criteriaLabels = {
    skill_match: "C1: Kecocokan Keahlian (Skill Match)",
    interest_match: "C2: Kecocokan Minat / Topik",
    study_program_match: "C3: Kesesuaian Program Studi",
    availability: "C4: Ketersediaan Waktu / Komitmen",
    experience: "C5: Pengalaman & Portofolio",
    gpa: "C6: Prestasi Akademik / IPK",
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        style={{ maxWidth: "680px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid var(--color-border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                backgroundColor: "var(--color-primary)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Calculator size={18} />
            </div>
            <div>
              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: 800,
                  color: "var(--color-text-primary)",
                }}
              >
                Rincian Perhitungan Matematis SPK SAW
              </h3>
              <p
                style={{
                  fontSize: "12px",
                  color: "var(--color-text-secondary)",
                }}
              >
                Kandidat: <strong>{result.student.fullName}</strong> • Proyek:{" "}
                <strong>{project.title}</strong>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn-icon"
            style={{ width: "34px", height: "34px" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: "24px" }}>
          {/* Formula Education Box */}
          <div
            style={{
              padding: "12px 16px",
              backgroundColor: "#F8FAFC",
              borderRadius: "12px",
              border: "1px solid var(--color-border)",
              marginBottom: "20px",
              fontSize: "12.5px",
              color: "var(--color-text-secondary)",
            }}
          >
            <div
              style={{
                fontWeight: 700,
                color: "var(--color-text-primary)",
                marginBottom: "4px",
              }}
            >
              Formula Simple Additive Weighting (SAW):
            </div>
            <div>
              1. Normalisasi Atribut Benefit:{" "}
              <code>r_ij = x_ij / max(x_j)</code>
            </div>
            <div>
              2. Nilai Preferensi Akhir: <code>V_i = ∑ (w_j × r_ij)</code>
            </div>
          </div>

          {/* Matrix Breakdown Table */}
          <div style={{ overflowX: "auto", marginBottom: "20px" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "13px",
              }}
            >
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--color-surface-variant)",
                    borderBottom: "2px solid var(--color-border)",
                  }}
                >
                  <th
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      fontWeight: 700,
                    }}
                  >
                    Kriteria (C_j)
                  </th>
                  <th
                    style={{
                      textAlign: "center",
                      padding: "10px",
                      fontWeight: 700,
                    }}
                  >
                    Bobot (w_j)
                  </th>
                  <th
                    style={{
                      textAlign: "center",
                      padding: "10px",
                      fontWeight: 700,
                    }}
                  >
                    Nilai Mentah (x_ij)
                  </th>
                  <th
                    style={{
                      textAlign: "center",
                      padding: "10px",
                      fontWeight: 700,
                    }}
                  >
                    Normalisasi (r_ij)
                  </th>
                  <th
                    style={{
                      textAlign: "right",
                      padding: "10px 12px",
                      fontWeight: 700,
                    }}
                  >
                    Kontribusi (w_j × r_ij)
                  </th>
                </tr>
              </thead>
              <tbody>
                {defaultCriteria.map((c) => {
                  const weight = project.criteriaWeights?.[c.key] ?? c.weight;
                  const raw = result.rawValues[c.key] ?? 0;
                  const norm = result.normalizedValues[c.key] ?? 0;
                  const contrib = result.criterionContributions[c.key] ?? 0;

                  return (
                    <tr
                      key={c.key}
                      style={{
                        borderBottom: "1px solid var(--color-border-subtle)",
                      }}
                    >
                      <td style={{ padding: "10px 12px", fontWeight: 500 }}>
                        {criteriaLabels[c.key] || c.label}
                      </td>
                      <td
                        style={{
                          textAlign: "center",
                          padding: "10px",
                          fontWeight: 600,
                          color: "var(--color-primary)",
                        }}
                      >
                        {Math.round(weight * 100)}%
                      </td>
                      <td style={{ textAlign: "center", padding: "10px" }}>
                        {raw.toFixed(2)}
                      </td>
                      <td
                        style={{
                          textAlign: "center",
                          padding: "10px",
                          fontWeight: 600,
                        }}
                      >
                        {norm.toFixed(2)}
                      </td>
                      <td
                        style={{
                          textAlign: "right",
                          padding: "10px 12px",
                          fontWeight: 700,
                          color: "var(--color-primary-dark)",
                        }}
                      >
                        {contrib.toFixed(4)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr
                  style={{
                    backgroundColor: "var(--color-primary-pale)",
                    borderTop: "2px solid var(--color-primary-light)",
                  }}
                >
                  <td
                    colSpan={4}
                    style={{
                      padding: "12px",
                      fontWeight: 800,
                      color: "var(--color-primary-dark)",
                    }}
                  >
                    Total Nilai Preferensi Akhir (V_i)
                  </td>
                  <td
                    style={{
                      padding: "12px",
                      textAlign: "right",
                      fontWeight: 800,
                      fontSize: "15px",
                      color: "var(--color-primary-dark)",
                    }}
                  >
                    {result.score.toFixed(4)} ({result.matchPercentage}%)
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button onClick={onClose} className="btn btn-primary btn-sm">
              Tutup Rincian
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
