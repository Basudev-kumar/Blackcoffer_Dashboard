// Color palettes for charts
export const COLORS = {
  primary: [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
    '#06B6D4', '#F97316', '#84CC16', '#EC4899', '#6366F1'
  ],
  gradient: [
    'rgba(59, 130, 246, 0.8)', 'rgba(239, 68, 68, 0.8)', 
    'rgba(16, 185, 129, 0.8)', 'rgba(245, 158, 11, 0.8)',
    'rgba(139, 92, 246, 0.8)', 'rgba(6, 182, 212, 0.8)'
  ],
  background: [
    'rgba(59, 130, 246, 0.2)', 'rgba(239, 68, 68, 0.2)',
    'rgba(16, 185, 129, 0.2)', 'rgba(245, 158, 11, 0.2)',
    'rgba(139, 92, 246, 0.2)', 'rgba(6, 182, 212, 0.2)'
  ]
};

// Default chart options
export const defaultChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        padding: 20,
        usePointStyle: true,
        font: {
          size: 12,
          family: 'Inter, sans-serif'
        }
      }
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#fff',
      bodyColor: '#fff',
      borderColor: '#374151',
      borderWidth: 1,
      cornerRadius: 8,
      displayColors: true,
      titleFont: {
        size: 14,
        weight: 'bold'
      },
      bodyFont: {
        size: 12
      }
    }
  },
  animation: {
    duration: 1000,
    easing: 'easeInOutQuad'
  }
};

// Bar chart specific options
export const barChartOptions = {
  ...defaultChartOptions,
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: 'rgba(156, 163, 175, 0.2)'
      },
      ticks: {
        font: {
          size: 11
        },
        color: '#6B7280'
      }
    },
    x: {
      grid: {
        display: false
      },
      ticks: {
        font: {
          size: 11
        },
        color: '#6B7280',
        maxRotation: 45
      }
    }
  }
};

// Line chart specific options
export const lineChartOptions = {
  ...defaultChartOptions,
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: 'rgba(156, 163, 175, 0.2)'
      },
      ticks: {
        font: {
          size: 11
        },
        color: '#6B7280'
      }
    },
    x: {
      grid: {
        color: 'rgba(156, 163, 175, 0.1)'
      },
      ticks: {
        font: {
          size: 11
        },
        color: '#6B7280'
      }
    }
  },
  elements: {
    line: {
      tension: 0.4,
      borderWidth: 3
    },
    point: {
      radius: 6,
      hoverRadius: 8,
      borderWidth: 2,
      backgroundColor: '#fff'
    }
  }
};

// Doughnut chart specific options
export const doughnutChartOptions = {
  ...defaultChartOptions,
  cutout: '60%',
  plugins: {
    ...defaultChartOptions.plugins,
    legend: {
      position: 'right',
      labels: {
        padding: 20,
        usePointStyle: true,
        font: {
          size: 12
        },
        generateLabels: (chart) => {
          const data = chart.data;
          if (data.labels.length && data.datasets.length) {
            return data.labels.map((label, i) => {
              const dataset = data.datasets[0];
              const value = dataset.data[i];
              const total = dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((value / total) * 100).toFixed(1);
              
              return {
                text: `${label}: ${percentage}%`,
                fillStyle: dataset.backgroundColor[i],
                strokeStyle: dataset.backgroundColor[i],
                pointStyle: 'circle',
                hidden: false,
                index: i
              };
            });
          }
          return [];
        }
      }
    }
  }
};

// Utility functions
export const formatChartData = (data, labelKey, valueKey, limit = 10) => {
  const sortedData = data
    .filter(item => item[labelKey] && item[valueKey] !== null)
    .sort((a, b) => b[valueKey] - a[valueKey])
    .slice(0, limit);

  return {
    labels: sortedData.map(item => item[labelKey]),
    datasets: [{
      data: sortedData.map(item => item[valueKey]),
      backgroundColor: COLORS.primary.slice(0, sortedData.length),
      borderColor: COLORS.primary.slice(0, sortedData.length),
      borderWidth: 2,
      hoverBackgroundColor: COLORS.gradient.slice(0, sortedData.length),
      hoverBorderWidth: 3
    }]
  };
};

export const formatLineChartData = (data, labelKey, valueKey, label = 'Data') => {
  const sortedData = data
    .filter(item => item[labelKey] && item[valueKey] !== null)
    .sort((a, b) => a[labelKey] - b[labelKey]);

  return {
    labels: sortedData.map(item => item[labelKey]),
    datasets: [{
      label,
      data: sortedData.map(item => item[valueKey]),
      borderColor: COLORS.primary[0],
      backgroundColor: COLORS.background[0],
      fill: true,
      tension: 0.4
    }]
  };
};

export const formatMultiLineChartData = (data, labelKey, datasets) => {
  const sortedData = data
    .filter(item => item[labelKey])
    .sort((a, b) => a[labelKey] - b[labelKey]);

  return {
    labels: sortedData.map(item => item[labelKey]),
    datasets: datasets.map((dataset, index) => ({
      label: dataset.label,
      data: sortedData.map(item => item[dataset.key] || 0),
      borderColor: COLORS.primary[index % COLORS.primary.length],
      backgroundColor: COLORS.background[index % COLORS.background.length],
      fill: false,
      tension: 0.4
    }))
  };
};