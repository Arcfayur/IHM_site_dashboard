// Barres
const ctx1 = document.getElementById('marketChart').getContext('2d');
new Chart(ctx1, {
  type: 'bar',
  data: {
    labels: ['1','2','3','4','5','6','7','8','9','10'],
    datasets: [{
      label: 'Activité',
      data: [30,60,90,70,40,50,80,60,90,100],
      backgroundColor: 'rgba(0,191,255,0.7)'
    },{
      label: 'Objectif',
      data: [50,80,100,90,60,70,90,80,100,120],
      backgroundColor: 'rgba(123,104,238,0.7)'
    }]
  },
  options: { responsive: true, plugins: { legend: { position: 'top' } } }
});

// Ligne
const ctx2 = document.getElementById('salesChart').getContext('2d');
new Chart(ctx2, {
  type: 'line',
  data: {
    labels: ['Lun','Mar','Mer','Jeu','Ven'],
    datasets: [{
      label: 'Ventes',
      data: [20,40,67,50,70],
      borderColor: '#00bfff',
      backgroundColor: 'rgba(0,191,255,0.3)',
      tension: 0.4,
      fill: true,
      pointRadius: 5,
      pointBackgroundColor: '#0077b6'
    }]
  },
  options: { responsive: true, plugins: { legend: { display: false } } }
});

// Camembert
const ctx3 = document.getElementById('overviewChart').getContext('2d');
new Chart(ctx3, {
  type: 'doughnut',
  data: {
    labels: ['Ventes réalisées', 'Reste'],
    datasets: [{
      data: [3450, 450],
      backgroundColor: ['#00bfff', '#e0e0e0'],
      borderWidth: 0
    }]
  },
  options: {
    responsive: true,
    cutout: '70%',
    plugins: { legend: { position: 'bottom' } }
  }
});
