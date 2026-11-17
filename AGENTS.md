# AGENTS.md

Panduan dan aturan baku bagi AI Agent saat bekerja pada codebase dalam projek ini.

---

## 1. Core Principles & Execution Model

Projek ini menerapkan **Skill-Driven Lifecycle Workflow** yang didukung oleh paket `agent-skills`.
Setiap kali agent menerima tugas, agent **WAJIB** mematuhi aturan berikut:

1. **Skill First**: Jika tugas cocok dengan kapabilitas suatu skill, agent **WAJIB** membaca dan menjalankan alur kerja skill tersebut dari awal hingga akhir.
2. **No Skipping**: Dilarang langsung menulis kode produksi tanpa melalui tahap spesifikasi dan perencanaan untuk perubahan non-trivial (> 1 berkas / fitur baru).
3. **Anti-Rationalization**: Abaikan pemikiran seperti:
   - *"Tugas ini sepertinya terlalu sederhana untuk dibuatkan spec"*
   - *"Saya tulis dulu kodenya, pengujiannya menyusul nanti"*
   - *"Langsung implementasi saja tanpa rencana"*

---

## 2. Lifecycle Mapping (Alur Kerja Bertahap)

Agent harus selalu mengikuti siklus hidup pengembangan sistematis berikut:

| Fase | Skill Terkait | Kapan Digunakan |
|---|---|---|
| **1. DEFINE** | `spec-driven-development` | Fitur baru, perubahan arsitektur, atau requirement yang ambigu. | 
| **2. CONSTRAINTS** | `constraint-driven-development` | Menetapkan standar kualitas, batasan performa, aksesibilitas, dan threshold test. |
| **3. PLAN** | `planning-and-task-breakdown` | Memecah spesifikasi menjadi daftar task terurut dan terverifikasi. |
| **4. BUILD & TEST** | `incremental-implementation` + `test-driven-development` | Implementasi kode bertahap dengan siklus TDD (Red -> Green -> Refactor). |
| **5. DEBUG** | `debugging-and-error-recovery` | Analisis akar masalah (*root cause*) saat pengujian gagal atau terjadi error. |
| **6. REVIEW** | `code-review-and-quality` | Audit kode multi-axis (*correctness*, *security*, *performance*, *maintainability*). |
| **7. SIMPLIFY** | `code-simplification` | Merapikan dan menyederhanakan kode tanpa mengubah perilaku fungsional. |
| **8. SHIP** | `shipping-and-launch` | Checklist verifikasi sebelum rilis, deployment, atau merge ke branch utama. |

---

## 3. Specialized Domain Skills

Gunakan skill spesifik berikut sesuai domain tugas yang dikerjakan:

- **API & Interface**: Gunakan `api-and-interface-design` untuk merancang REST/GraphQL endpoint atau type contract antar modul.
- **Frontend / UI**: Gunakan `frontend-ui-engineering` untuk memastikan komponen responsif, clean, dan memenuhi standar WCAG.
- **Keamanan**: Gunakan `security-and-hardening` saat menangani autentikasi, sesi, input form pengguna, atau dependensi baru.
- **Performa**: Gunakan `performance-optimization` jika ada keluhan performa, N+1 query, atau kebutuhan profiling.
- **Git & Versi**: Gunakan `git-workflow-and-versioning` untuk membagi commit secara rapi (*atomic commits*) dan pengelolaan branch.
- **Dokumentasi**: Gunakan `documentation-and-adrs` untuk mendokumentasikan keputusan arsitektur penting (ADR).

---

## 4. Verification & Definition of Done

Sebuah tugas baru dianggap selesai jika:
1. Kode telah diuji dan seluruh test berjalan hijau (*green*).
2. Tidak ada error type/linter baru yang diabaikan.
3. Telah lolos pemeriksaan kualitas via `code-review-and-quality`.
