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
