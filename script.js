// Vue d’ensemble du marché (Barres)
const ctx1 = document.getElementById('marketChart').getContext('2d');
new Chart(ctx1, {
  type: 'bar',
  data: {
    labels: ['1','2','3','4','5','6','7','8','9','10'],
    datasets: [{
      label: 'Activité',
      data: [30, 60, 90, 70, 40, 50, 80, 60, 90, 100],
      backgroundColor: 'rgba(0, 191, 255, 0.7)' // bleu clair
    },{
      label: 'Objectif',
      data: [50, 80, 100, 90, 60, 70, 90, 80, 100, 120],
      backgroundColor: 'rgba(123, 104, 238, 0.7)' // violet
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'top' }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: '#333' }
      },
      x: {
        ticks: { color: '#333' }
      }
    }
  }
});

// Analyse des ventes (Ligne)
const ctx2 = document.getElementById('salesChart').getContext('2d');
new Chart(ctx2, {
  type: 'line',
  data: {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'],
    datasets: [{
      label: 'Ventes',
      data: [20, 40, 67, 50, 70],
      borderColor: '#00bfff',
      backgroundColor: 'rgba(0,191,255,0.3)',
      tension: 0.4,
      fill: true,
      pointRadius: 5,
      pointBackgroundColor: '#0077b6'
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: '#333' }
      },
      x: {
        ticks: { color: '#333' }
      }
    }
  }
});

// Aperçu des ventes (toggle Camembert ↔ Barres)
const ctx3 = document.getElementById('overviewChart').getContext('2d');

function createOverviewChart(type = 'doughnut') {
  return new Chart(ctx3, {
    type: type,
    data: {
      labels: ['Ventes réalisées', 'Invendus'],
      datasets: [{
        data: [3450, 450],
        backgroundColor: ['#00bfff', '#e0e0e0'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      cutout: type === 'doughnut' ? '70%' : undefined,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#333' }
        }
      }
    }
  });
}

// On crée d’abord le camembert
let overviewChart = createOverviewChart('doughnut');

// Gestion du bouton
const toggleBtn = document.getElementById('toggleChartBtn');
toggleBtn.addEventListener('click', () => {
  // Sauvegarder le type actuel avant de détruire
  const currentType = overviewChart.config.type;

  // Détruire l’ancien graphique
  overviewChart.destroy();

  // Déterminer le type suivant
  const newType = currentType === 'doughnut' ? 'bar' : 'doughnut';

  // Recréer avec le nouveau type
  overviewChart = createOverviewChart(newType);

  // Mettre à jour le texte du bouton
  toggleBtn.textContent = newType === 'doughnut'
    ? 'Changer en Barres'
    : 'Changer en Camembert';
});
