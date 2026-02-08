
const ctx = document.getElementById('sessionsChart').getContext('2d');

const data = {
  labels: [
    'Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн',
    'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'
  ],
  datasets: [							

    {
      label: '2022',
      data: [27415, 25528, 29286, 27916, 27619, 27661, 27128, 36793, 27946, 31054, 32593, 31091],
      borderWidth: 2,
      tension: 0.3
    },
    {
      label: '2023',
      data: [41763, 37561, 38854, 36072, 36494, 34090, 33905, 34716, 32891, 36121, 37944, 40454],
      borderWidth: 2,
      tension: 0.3
    },
    {
      label: '2024',
      data: [38682, 36545, 42604, 40480, 40684, 39947, 39054, 40461, 35611, 35503, 37791, 40428],
      borderWidth: 2,
      tension: 0.3
    },
    {
      label: '2025',
      data: [45775, 41115, 42112, 38896, 41440, 39734, 40041, 39670, 42876, 42262, 46532, 44943],
      borderWidth: 2,
      tension: 0.3
    }
  ]
};

const config = {
  type: 'line',
  data: data,
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        title: {
          display: true,
          text: 'Кол-во Новых Пользователей'
        }
      }
    }
  }
};

new Chart(ctx, config);

