/**
 * ============================================================================
 * TeamMatch Admin Portal - Chart Engine
 * Visualisasi Data Menggunakan Chart.js 4.x
 * ============================================================================
 */

class AdminChartEngine {
  constructor() {
    this.charts = {};
  }

  initDashboardCharts() {
    if (typeof Chart === 'undefined') {
      console.warn('Chart.js library belum termuat. Menunggu...');
      return;
    }

    this.renderProdiDistribution();
    this.renderTeamStatusChart();
  }

  renderProdiDistribution() {
    const canvas = document.getElementById('chartProdiDist');
    if (!canvas) return;

    if (this.charts.prodi) {
      this.charts.prodi.destroy();
    }

    const ctx = canvas.getContext('2d');
    this.charts.prodi = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Teknik Informatika', 'Sistem Informasi', 'Teknik Komputer', 'DKV & Elektronika'],
        datasets: [{
          data: [42, 28, 18, 12],
          backgroundColor: [
            '#2563EB', // Cobalt Blue
            '#38BDF8', // Sky Blue
            '#818CF8', // Indigo
            '#CBD5E1'  // Slate
          ],
          borderWidth: 2,
          borderColor: '#FFFFFF',
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              padding: 14,
              font: {
                family: "'Plus Jakarta Sans', sans-serif",
                size: 11,
                weight: '500'
              },
              color: '#475569'
            }
          },
          tooltip: {
            backgroundColor: '#0F172A',
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              label: function(context) {
                return ` ${context.label}: ${context.raw}% Tim`;
              }
            }
          }
        },
        cutout: '72%'
      }
    });
  }

  renderTeamStatusChart() {
    const canvas = document.getElementById('chartTeamStatus');
    if (!canvas) return;

    if (this.charts.status) {
      this.charts.status.destroy();
    }

    const ctx = canvas.getContext('2d');
    this.charts.status = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['IoT & Hardware', 'Flutter Mobile', 'UI/UX Design', 'Backend API', 'Machine Learning'],
        datasets: [{
          label: 'Kebutuhan Lowongan Dicari',
          data: [14, 22, 18, 19, 9],
          backgroundColor: '#3B82F6',
          borderRadius: 6,
          hoverBackgroundColor: '#1D4ED8'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: '#0F172A',
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              label: function(context) {
                return ` ${context.raw} Lowongan dibuka`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 },
              color: '#64748B'
            }
          },
          y: {
            grid: { color: '#F1F5F9' },
            ticks: {
              stepSize: 5,
              font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 },
              color: '#64748B'
            }
          }
        }
      }
    });
  }
}

window.tmCharts = new AdminChartEngine();

