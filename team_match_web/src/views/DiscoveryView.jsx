import React, { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { ProjectCard } from "../components/ProjectCard";
import {
  Search,
  SlidersHorizontal,
  X,
  PlusCircle,
  FolderKanban,
  Check,
  RefreshCw,
} from "lucide-react";

export const DiscoveryView = () => {
  const { projects, setIsProjectFormOpen, setEditingProject, setActiveTab } =
    useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  // Filter Drawer State
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [filterProgram, setFilterProgram] = useState("Semua");
  const [filterCohort, setFilterCohort] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState("Semua");

  const categories = [
    "Semua",
    "IoT & Lingkungan",
    "EdTech",
    "Healthcare",
    "Artificial Intelligence",
    "Mobile App",
    "Sistem Informasi",
    "FinTech",
    "UI/UX Design",
    "Software Dev",
    "Data Science",
    "Business",
    "KTI",
  ];

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchDesc = p.description.toLowerCase().includes(q);
        const matchSkill = p.requiredSkills.some((s) =>
          s.toLowerCase().includes(q),
        );
        if (!matchTitle && !matchDesc && !matchSkill) return false;
      }

      // 2. Category
      if (selectedCategory !== "Semua" && p.category !== selectedCategory) {
        return false;
      }

      // 3. Program Studi
      if (filterProgram !== "Semua") {
        if (!p.targetPrograms.includes(filterProgram)) return false;
      }

      // 4. Cohort
      if (filterCohort !== "Semua") {
        if (!p.targetCohorts.includes(parseInt(filterCohort))) return false;
      }

      // 5. Status
      if (filterStatus === "Buka" && p.status !== "open") return false;
      if (filterStatus === "Penuh" && p.filledSlots < p.memberSlots)
        return false;

      return true;
    });
  }, [
    projects,
    searchQuery,
    selectedCategory,
    filterProgram,
    filterCohort,
    filterStatus,
  ]);

  const hasActiveFilters =
    filterProgram !== "Semua" ||
    filterCohort !== "Semua" ||
    filterStatus !== "Semua";

  const resetFilters = () => {
    setFilterProgram("Semua");
    setFilterCohort("Semua");
    setFilterStatus("Semua");
  };

  return (
    <div style={{ padding: "24px 0 60px" }}>
      {/* Top Bar: Title & Action */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "18px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "26px",
              fontWeight: 800,
              letterSpacing: "-0.5px",
            }}
          >
            Jelajah Lowongan Proyek PJBL
          </h1>
          <p
            style={{
              fontSize: "13.5px",
              color: "var(--color-text-secondary)",
              marginTop: "2px",
            }}
          >
            Temukan dan bergabunglah dengan tim proyek mata kuliah yang sesuai
            kompetensi Anda
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button
            onClick={() => setActiveTab("my-projects")}
            className="btn btn-outline btn-sm"
          >
            <FolderKanban size={15} />
            <span>Proyek Saya</span>
          </button>
          <button
            onClick={() => {
              setEditingProject(null);
              setIsProjectFormOpen(true);
            }}
            className="btn btn-primary btn-sm"
          >
            <PlusCircle size={15} />
            <span>Buat Proyek</span>
          </button>
        </div>
      </div>

      {/* Search Input Bar & Filter Toggle */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
        <div style={{ position: "relative", flex: 1 }}>
          <Search
            size={18}
            color="var(--color-text-muted)"
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul proyek, topik minat, atau keahlian (cth: Flutter, IoT, UI/UX)..."
            className="input-field"
            style={{
              paddingLeft: "44px",
              paddingRight: searchQuery ? "40px" : "16px",
            }}
          />

          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              style={{
                position: "absolute",
                right: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: "var(--color-text-muted)",
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        <button
          onClick={() => setIsFilterModalOpen(true)}
          className={`btn ${hasActiveFilters ? "btn-primary" : "btn-outline"}`}
          style={{ whiteSpace: "nowrap" }}
        >
          <SlidersHorizontal size={16} />
          <span>Filter Lanjutan</span>
          {hasActiveFilters && (
            <span
              style={{
                backgroundColor: "#FFFFFF",
                color: "var(--color-primary)",
                borderRadius: "50%",
                width: "18px",
                height: "18px",
                fontSize: "11px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
              }}
            >
              !
            </span>
          )}
        </button>
      </div>

      {/* Horizontal Category Chips */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          overflowX: "auto",
          paddingBottom: "8px",
          marginBottom: "20px",
        }}
      >
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: "6px 14px",
                borderRadius: "var(--radius-pill)",
                border: isSelected
                  ? "1.5px solid var(--color-primary)"
                  : "1px solid var(--color-border)",
                backgroundColor: isSelected
                  ? "var(--color-primary)"
                  : "#FFFFFF",
                color: isSelected ? "#FFFFFF" : "var(--color-text-secondary)",
                fontSize: "13px",
                fontWeight: isSelected ? 700 : 500,
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.15s ease",
                boxShadow: isSelected
                  ? "0 2px 8px rgba(37, 99, 235, 0.2)"
                  : "var(--shadow-subtle)",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Active Filter Chips Summary */}
      {hasActiveFilters && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "16px",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontSize: "12px",
              color: "var(--color-text-muted)",
              fontWeight: 600,
            }}
          >
            Filter Aktif:
          </span>
          {filterProgram !== "Semua" && (
            <span className="badge badge-primary">
              Prodi: {filterProgram}
              <X
                size={12}
                style={{ cursor: "pointer", marginLeft: "4px" }}
                onClick={() => setFilterProgram("Semua")}
              />
            </span>
          )}
          {filterCohort !== "Semua" && (
            <span className="badge badge-sky">
              Angkatan: {filterCohort}
              <X
                size={12}
                style={{ cursor: "pointer", marginLeft: "4px" }}
                onClick={() => setFilterCohort("Semua")}
              />
            </span>
          )}
          {filterStatus !== "Semua" && (
            <span className="badge badge-warning">
              Status: {filterStatus}
              <X
                size={12}
                style={{ cursor: "pointer", marginLeft: "4px" }}
                onClick={() => setFilterStatus("Semua")}
              />
            </span>
          )}
          <button
            onClick={resetFilters}
            style={{
              background: "transparent",
              border: "none",
              fontSize: "12px",
              color: "var(--color-primary)",
              cursor: "pointer",
              fontWeight: 600,
              textDecoration: "underline",
            }}
          >
            Reset Semua Filter
          </button>
        </div>
      )}

      {/* Projects Grid Feed */}
      {filteredProjects.length === 0 ? (
        <div
          className="tm-card"
          style={{
            padding: "48px 24px",
            textAlign: "center",
            backgroundColor: "#FFFFFF",
          }}
        >
          <div
            style={{
              width: "54px",
              height: "54px",
              borderRadius: "50%",
              backgroundColor: "var(--color-surface-variant)",
              color: "var(--color-text-muted)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
            }}
          >
            <Search size={26} />
          </div>
          <h3
            style={{ fontSize: "18px", fontWeight: 800, marginBottom: "6px" }}
          >
            Tidak Ada Lowongan Proyek Ditemukan
          </h3>
          <p
            style={{
              fontSize: "13.5px",
              color: "var(--color-text-secondary)",
              maxWidth: "420px",
              margin: "0 auto 20px",
            }}
          >
            Coba ganti kata kunci pencarian atau sesuaikan opsi filter program
            studi dan kategori.
          </p>
          <button onClick={resetFilters} className="btn btn-outline btn-sm">
            <RefreshCw size={14} />
            <span>Kembalikan Semua Proyek</span>
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))",
            gap: "18px",
          }}
        >
          {filteredProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      )}

      {/* Filter Modal Sheet */}
      {isFilterModalOpen && (
        <div
          className="modal-overlay"
          onClick={() => setIsFilterModalOpen(false)}
        >
          <div
            className="modal-content"
            style={{ maxWidth: "480px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                padding: "18px 24px",
                borderBottom: "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <h3 style={{ fontSize: "16.5px", fontWeight: 800 }}>
                Filter Lanjutan Proyek
              </h3>
              <button
                onClick={() => setIsFilterModalOpen(false)}
                className="btn-icon"
                style={{ width: "32px", height: "32px" }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: "20px 24px" }}>
              {/* Program Studi */}
              <div style={{ marginBottom: "18px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "13px",
                    fontWeight: 700,
                    marginBottom: "6px",
                  }}
                >
                  Target Program Studi
                </label>
                <select
                  value={filterProgram}
                  onChange={(e) => setFilterProgram(e.target.value)}
                  className="input-field"
                  style={{ borderRadius: "12px" }}
                >
                  <option value="Semua">
                    Semua Program Studi (TRPL, TRI, TRE, MI)
                  </option>
                  <option value="TRPL">TRPL - Rekayasa Perangkat Lunak</option>
                  <option value="TRI">TRI - Rekayasa Instrumentasi</option>
                  <option value="TRE">TRE - Rekayasa Elektro</option>
                  <option value="MI">MI - Manajemen Informatika</option>
                </select>
              </div>

              {/* Angkatan */}
              <div style={{ marginBottom: "18px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "13px",
                    fontWeight: 700,
                    marginBottom: "6px",
                  }}
                >
                  Target Angkatan Sasaran
                </label>
                <select
                  value={filterCohort}
                  onChange={(e) => setFilterCohort(e.target.value)}
                  className="input-field"
                  style={{ borderRadius: "12px" }}
                >
                  <option value="Semua">Semua Angkatan</option>
                  <option value="2021">Angkatan 2021</option>
                  <option value="2022">Angkatan 2022</option>
                  <option value="2023">Angkatan 2023</option>
                  <option value="2024">Angkatan 2024</option>
                </select>
              </div>

              {/* Status Lowongan */}
              <div style={{ marginBottom: "24px" }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "13px",
                    fontWeight: 700,
                    marginBottom: "6px",
                  }}
                >
                  Status Ketersediaan Slot
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="input-field"
                  style={{ borderRadius: "12px" }}
                >
                  <option value="Semua">Semua Lowongan</option>
                  <option value="Buka">
                    Hanya Lowongan Masih Terbuka (Slot Tersedia)
                  </option>
                  <option value="Penuh">Lowongan Kuota Penuh</option>
                </select>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "8px",
                }}
              >
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn btn-outline btn-sm"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setIsFilterModalOpen(false)}
                  className="btn btn-primary btn-sm"
                >
                  <Check size={16} />
                  <span>Terapkan Filter</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
