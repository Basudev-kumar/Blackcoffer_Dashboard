import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  Filler
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { 
  formatChartData, 
  formatLineChartData, 
  formatMultiLineChartData,
  barChartOptions, 
  lineChartOptions, 
  doughnutChartOptions 
} from '../utils/chartUtils';
import { TrendingUp, BarChart3, PieChart, Activity, Info, X } from 'lucide-react';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Loading Spinner Component
const ChartLoader = () => (
  <div className="flex items-center justify-center h-48 sm:h-64 lg:h-80">
    <div className="loading-spinner"></div>
  </div>
);

// Chart Explanation Component
const ChartExplanation = ({ title, explanation, onClose }) => (
  <>
    {/* Backdrop */}
    <div 
      className="fixed inset-0 z-30 bg-black bg-opacity-25" 
      onClick={onClose}
    />
    
    <div className="absolute top-16 right-4 w-72 sm:w-80 lg:w-96 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-40 max-h-96 overflow-y-auto">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-semibold text-gray-800 text-sm sm:text-base">📊 {title}</h4>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="text-xs sm:text-sm text-gray-600 space-y-3">
        {explanation}
      </div>
    </div>
  </>
);

// Chart Container Wrapper with Explanation
const ChartContainer = ({ title, icon: Icon, children, className = "", explanation }) => {
  const [showExplanation, setShowExplanation] = useState(false);
  
  return (
    <div className={`chart-container animate-slide-up ${className} relative`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
          <h3 className="text-sm sm:text-lg font-semibold text-gray-800">{title}</h3>
        </div>
        {explanation && (
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="p-1.5 sm:p-2 bg-blue-100 hover:bg-blue-200 rounded-full transition-colors z-20 shrink-0"
            title="Learn about this chart"
          >
            <Info className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
          </button>
        )}
      </div>
      <div className="h-48 sm:h-64 lg:h-80">
        {children}
      </div>
      
      {/* Explanation Panel */}
      {showExplanation && explanation && (
        <ChartExplanation 
          title={title}
          explanation={explanation}
          onClose={() => setShowExplanation(false)}
        />
      )}
    </div>
  );
};

// Chart Explanations Data
const chartExplanations = {
  intensityBySector: (
    <div>
      <div>
        <p className="font-medium text-gray-800 mb-1">What it shows:</p>
        <p>Average intensity levels across different business sectors, helping identify which sectors have the highest impact or activity levels.</p>
      </div>
      
      <div>
        <p className="font-medium text-gray-800 mb-1">Key Insights:</p>
        <ul className="list-disc list-inside space-y-1 text-xs">
          <li><strong>High Intensity:</strong> Sectors requiring immediate attention or high resource allocation</li>
          <li><strong>Medium Intensity:</strong> Balanced sectors with moderate activity levels</li>
          <li><strong>Low Intensity:</strong> Sectors with minimal current activity or stable operations</li>
        </ul>
      </div>
      
      <div>
        <p className="font-medium text-gray-800 mb-1">Business Value:</p>
        <p>Helps prioritize resource allocation, strategic planning, and risk management across different business sectors.</p>
      </div>
    </div>
  ),
  
  topicsDistribution: (
    <div>
      <div>
        <p className="font-medium text-gray-800 mb-1">What it shows:</p>
        <p>Distribution of data records across different topics, showing which subjects are most frequently mentioned or analyzed.</p>
      </div>
      
      <div>
        <p className="font-medium text-gray-800 mb-1">Chart Elements:</p>
        <ul className="list-disc list-inside space-y-1 text-xs">
          <li><strong>Percentages:</strong> Relative importance of each topic</li>
          <li><strong>Colors:</strong> Different segments for easy identification</li>
          <li><strong>Hover Info:</strong> Shows exact counts and relevance scores</li>
        </ul>
      </div>
      
      <div>
        <p className="font-medium text-gray-800 mb-1">Business Value:</p>
        <p>Identifies trending topics, content gaps, and areas of focus for strategic planning and content creation.</p>
      </div>
    </div>
  ),
  
  regionalAnalysis: (
    <div>
      <div>
        <p className="font-medium text-gray-800 mb-1">What it shows:</p>
        <p>Number of data records and average metrics by geographical region, revealing regional patterns and distributions.</p>
      </div>
      
      <div>
        <p className="font-medium text-gray-800 mb-1">Key Metrics:</p>
        <ul className="list-disc list-inside space-y-1 text-xs">
          <li><strong>Record Count:</strong> Volume of data per region</li>
          <li><strong>Avg Intensity:</strong> Regional activity levels</li>
          <li><strong>Avg Likelihood:</strong> Probability scores by region</li>
        </ul>
      </div>
      
      <div>
        <p className="font-medium text-gray-800 mb-1">Business Value:</p>
        <p>Supports market expansion decisions, regional resource allocation, and geographical risk assessment strategies.</p>
      </div>
    </div>
  ),
  
  yearlyTrend: (
    <div>
      <div>
        <p className="font-medium text-gray-800 mb-1">What it shows:</p>
        <p>Multi-metric trends over time showing how intensity, relevance, and record counts have evolved year over year.</p>
      </div>
      
      <div>
        <p className="font-medium text-gray-800 mb-1">Trend Lines:</p>
        <div className="grid grid-cols-1 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-blue-500"></div>
            <span><strong>Intensity:</strong> Activity levels over time</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-green-500"></div>
            <span><strong>Relevance:</strong> Content relevance trends</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-orange-500"></div>
            <span><strong>Records:</strong> Data volume changes</span>
          </div>
        </div>
      </div>
      
      <div>
        <p className="font-medium text-gray-800 mb-1">Business Value:</p>
        <p>Identifies patterns, seasonal trends, and growth opportunities for strategic planning and forecasting.</p>
      </div>
    </div>
  ),
  
  likelihoodRelevance: (
    <div>
      <div>
        <p className="font-medium text-gray-800 mb-1">What it shows:</p>
        <p>Scatter plot showing the relationship between <strong>Relevance</strong> (X-axis) and <strong>Likelihood</strong> (Y-axis) for each region.</p>
      </div>
      
      <div>
        <p className="font-medium text-gray-800 mb-1">Quadrant Analysis:</p>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-red-50 p-2 rounded border-l-2 border-red-400">
            <strong>High R + High L</strong><br/>
            🎯 Priority regions
          </div>
          <div className="bg-yellow-50 p-2 rounded border-l-2 border-yellow-400">
            <strong>High R + Low L</strong><br/>
            👀 Monitor closely
          </div>
          <div className="bg-blue-50 p-2 rounded border-l-2 border-blue-400">
            <strong>Low R + High L</strong><br/>
            💡 Opportunities
          </div>
          <div className="bg-gray-50 p-2 rounded border-l-2 border-gray-400">
            <strong>Low R + Low L</strong><br/>
            📉 Lower priority
          </div>
        </div>
      </div>
      
      <div>
        <p className="font-medium text-gray-800 mb-1">Business Value:</p>
        <p>Helps prioritize regional strategies, resource allocation, and risk management decisions.</p>
      </div>
    </div>
  )
};

// Intensity by Sector Bar Chart
export const IntensityBySectorChart = ({ data, loading }) => {
  if (loading) return (
    <ChartContainer 
      title="Average Intensity by Sector" 
      icon={BarChart3}
      explanation={chartExplanations.intensityBySector}
    >
      <ChartLoader />
    </ChartContainer>
  );

  const chartData = formatChartData(data, '_id', 'avgIntensity', 10);
  
  return (
    <ChartContainer 
      title="Average Intensity by Sector" 
      icon={BarChart3}
      explanation={chartExplanations.intensityBySector}
    >
      <Bar 
        data={{
          ...chartData,
          datasets: [{
            ...chartData.datasets[0],
            label: 'Average Intensity'
          }]
        }} 
        options={{
          ...barChartOptions,
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            ...barChartOptions.plugins,
            tooltip: {
              ...barChartOptions.plugins.tooltip,
              callbacks: {
                label: (context) => {
                  const dataPoint = data[context.dataIndex];
                  return [
                    `Average Intensity: ${context.parsed.y.toFixed(2)}`,
                    `Total Records: ${dataPoint?.count || 0}`
                  ];
                }
              }
            }
          },
          scales: {
            ...barChartOptions.scales,
            x: {
              ...barChartOptions.scales.x,
              ticks: {
                ...barChartOptions.scales.x.ticks,
                maxRotation: window.innerWidth < 640 ? 90 : 45,
                font: {
                  size: window.innerWidth < 640 ? 10 : 11
                }
              }
            }
          }
        }} 
      />
    </ChartContainer>
  );
};

// Topics Distribution Doughnut Chart
export const TopicsDistributionChart = ({ data, loading }) => {
  if (loading) return (
    <ChartContainer 
      title="Top Topics Distribution" 
      icon={PieChart}
      explanation={chartExplanations.topicsDistribution}
    >
      <ChartLoader />
    </ChartContainer>
  );

  const chartData = formatChartData(data, '_id', 'count', 8);
  
  return (
    <ChartContainer 
      title="Top Topics Distribution" 
      icon={PieChart}
      explanation={chartExplanations.topicsDistribution}
    >
      <Doughnut 
        data={chartData} 
        options={{
          ...doughnutChartOptions,
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            ...doughnutChartOptions.plugins,
            legend: {
              position: window.innerWidth < 768 ? 'bottom' : 'right',
              labels: {
                padding: window.innerWidth < 640 ? 10 : 20,
                usePointStyle: true,
                font: {
                  size: window.innerWidth < 640 ? 10 : 12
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
                        text: window.innerWidth < 640 
                          ? `${label.substring(0, 15)}...: ${percentage}%`
                          : `${label}: ${percentage}%`,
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
            },
            tooltip: {
              ...doughnutChartOptions.plugins.tooltip,
              callbacks: {
                label: (context) => {
                  const dataPoint = data[context.dataIndex];
                  const total = data.reduce((sum, item) => sum + item.count, 0);
                  const percentage = ((context.parsed / total) * 100).toFixed(1);
                  return [
                    `${context.label}: ${context.parsed}`,
                    `Percentage: ${percentage}%`,
                    `Avg Relevance: ${dataPoint?.avgRelevance?.toFixed(2) || 'N/A'}`
                  ];
                }
              }
            }
          }
        }} 
      />
    </ChartContainer>
  );
};

// Regional Analysis Bar Chart
export const RegionalAnalysisChart = ({ data, loading }) => {
  if (loading) return (
    <ChartContainer 
      title="Data Distribution by Region" 
      icon={TrendingUp}
      explanation={chartExplanations.regionalAnalysis}
    >
      <ChartLoader />
    </ChartContainer>
  );

  const chartData = formatChartData(data, '_id', 'count', 10);
  
  return (
    <ChartContainer 
      title="Data Distribution by Region" 
      icon={TrendingUp}
      explanation={chartExplanations.regionalAnalysis}
    >
      <Bar 
        data={{
          ...chartData,
          datasets: [{
            ...chartData.datasets[0],
            label: 'Number of Records'
          }]
        }} 
        options={{
          ...barChartOptions,
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            ...barChartOptions.plugins,
            tooltip: {
              ...barChartOptions.plugins.tooltip,
              callbacks: {
                label: (context) => {
                  const dataPoint = data[context.dataIndex];
                  return [
                    `Records: ${context.parsed.y}`,
                    `Avg Intensity: ${dataPoint?.avgIntensity?.toFixed(2) || 'N/A'}`,
                    `Avg Likelihood: ${dataPoint?.avgLikelihood?.toFixed(2) || 'N/A'}`
                  ];
                }
              }
            }
          },
          scales: {
            ...barChartOptions.scales,
            x: {
              ...barChartOptions.scales.x,
              ticks: {
                ...barChartOptions.scales.x.ticks,
                maxRotation: window.innerWidth < 640 ? 90 : 45,
                font: {
                  size: window.innerWidth < 640 ? 10 : 11
                }
              }
            }
          }
        }} 
      />
    </ChartContainer>
  );
};

// Yearly Trend Multi-Line Chart
export const YearlyTrendChart = ({ data, loading }) => {
  if (loading) return (
    <ChartContainer 
      title="Yearly Trends Analysis" 
      icon={Activity}
      explanation={chartExplanations.yearlyTrend}
    >
      <ChartLoader />
    </ChartContainer>
  );

  const chartData = formatMultiLineChartData(data, '_id', [
    { key: 'avgIntensity', label: 'Average Intensity' },
    { key: 'avgRelevance', label: 'Average Relevance' },
    { key: 'count', label: 'Number of Records' }
  ]);
  
  return (
    <ChartContainer 
      title="Yearly Trends Analysis" 
      icon={Activity}
      explanation={chartExplanations.yearlyTrend}
    >
      <Line 
        data={chartData} 
        options={{
          ...lineChartOptions,
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            ...lineChartOptions.scales,
            y: {
              ...lineChartOptions.scales.y,
              title: {
                display: true,
                text: 'Values',
                font: {
                  size: window.innerWidth < 640 ? 10 : 12,
                  weight: 'bold'
                }
              },
              ticks: {
                font: {
                  size: window.innerWidth < 640 ? 9 : 11
                }
              }
            },
            x: {
              ...lineChartOptions.scales.x,
              title: {
                display: true,
                text: 'Year',
                font: {
                  size: window.innerWidth < 640 ? 10 : 12,
                  weight: 'bold'
                }
              },
              ticks: {
                font: {
                  size: window.innerWidth < 640 ? 9 : 11
                }
              }
            }
          },
          plugins: {
            ...lineChartOptions.plugins,
            legend: {
              position: window.innerWidth < 640 ? 'bottom' : 'top',
              labels: {
                padding: window.innerWidth < 640 ? 10 : 20,
                usePointStyle: true,
                font: {
                  size: window.innerWidth < 640 ? 10 : 12
                }
              }
            },
            tooltip: {
              ...lineChartOptions.plugins.tooltip,
              callbacks: {
                label: (context) => {
                  return `${context.dataset.label}: ${context.parsed.y.toFixed(2)}`;
                }
              }
            }
          }
        }} 
      />
    </ChartContainer>
  );
};

// Likelihood vs Relevance Scatter Chart
export const LikelihoodRelevanceChart = ({ data, loading }) => {
  if (loading) return (
    <ChartContainer 
      title="Likelihood vs Relevance by Region" 
      icon={Activity}
      explanation={chartExplanations.likelihoodRelevance}
    >
      <ChartLoader />
    </ChartContainer>
  );

  const scatterData = data
    .filter(item => item.avgLikelihood && item.avgRelevance)
    .map(item => ({
      x: item.avgRelevance,
      y: item.avgLikelihood,
      label: item._id
    }));

  const chartData = {
    datasets: [{
      label: 'Regions',
      data: scatterData,
      backgroundColor: 'rgba(59, 130, 246, 0.6)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 2,
      pointRadius: window.innerWidth < 640 ? 6 : 8,
      pointHoverRadius: window.innerWidth < 640 ? 10 : 12
    }]
  };

  return (
    <ChartContainer 
      title="Likelihood vs Relevance by Region" 
      icon={Activity}
      explanation={chartExplanations.likelihoodRelevance}
    >
      <Line 
        data={chartData} 
        options={{
          ...lineChartOptions,
          responsive: true,
          maintainAspectRatio: false,
          showLine: false,
          scales: {
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Average Likelihood',
                font: { 
                  size: window.innerWidth < 640 ? 10 : 12, 
                  weight: 'bold' 
                }
              },
              grid: {
                color: 'rgba(156, 163, 175, 0.2)'
              },
              ticks: {
                font: { size: window.innerWidth < 640 ? 9 : 11 },
                color: '#6B7280'
              }
            },
            x: {
              title: {
                display: true,
                text: 'Average Relevance',
                font: { 
                  size: window.innerWidth < 640 ? 10 : 12, 
                  weight: 'bold' 
                }
              },
              grid: {
                color: 'rgba(156, 163, 175, 0.1)'
              },
              ticks: {
                font: { size: window.innerWidth < 640 ? 9 : 11 },
                color: '#6B7280'
              }
            }
          },
          plugins: {
            ...lineChartOptions.plugins,
            legend: {
              position: window.innerWidth < 640 ? 'bottom' : 'top',
              labels: {
                font: {
                  size: window.innerWidth < 640 ? 10 : 12
                }
              }
            },
            tooltip: {
              ...lineChartOptions.plugins.tooltip,
              callbacks: {
                title: (context) => context[0].raw.label,
                label: (context) => [
                  `Relevance: ${context.parsed.x.toFixed(2)}`,
                  `Likelihood: ${context.parsed.y.toFixed(2)}`
                ]
              }
            }
          }
        }} 
      />
    </ChartContainer>
  );
};






























// import React from 'react';
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   LineElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   PointElement,
//   Filler
// } from 'chart.js';
// import { Bar, Line, Doughnut } from 'react-chartjs-2';
// import { 
//   formatChartData, 
//   formatLineChartData, 
//   formatMultiLineChartData,
//   barChartOptions, 
//   lineChartOptions, 
//   doughnutChartOptions 
// } from '../utils/chartUtils';
// import { TrendingUp, BarChart3, PieChart, Activity } from 'lucide-react';

// // Register Chart.js components
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   LineElement,
//   PointElement,
//   ArcElement,
//   Title,
//   Tooltip,
//   Legend,
//   Filler
// );

// // Loading Spinner Component
// const ChartLoader = () => (
//   <div className="flex items-center justify-center h-64">
//     <div className="loading-spinner"></div>
//   </div>
// );

// // Chart Container Wrapper
// const ChartContainer = ({ title, icon: Icon, children, className = "" }) => (
//   <div className={`chart-container animate-slide-up ${className}`}>
//     <div className="flex items-center gap-2 mb-4">
//       <Icon className="w-5 h-5 text-blue-600" />
//       <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
//     </div>
//     <div className="h-64 sm:h-80">
//       {children}
//     </div>
//   </div>
// );

// // Intensity by Sector Bar Chart
// export const IntensityBySectorChart = ({ data, loading }) => {

  
//   // added code
//   const chartData = React.useMemo(() => 
//     formatChartData(data, '_id', 'avgIntensity', 10), 
//     [data]
//   );

//   if (loading) return <ChartContainer title="Intensity by Sector" icon={BarChart3}><ChartLoader /></ChartContainer>;

//   // original code
//   // const chartData = formatChartData(data, '_id', 'avgIntensity', 10);
  
//   return (
//     <ChartContainer title="Average Intensity by Sector" icon={BarChart3}>
//       <Bar 
//         data={{
//           ...chartData,
//           datasets: [{
//             ...chartData.datasets[0],
//             label: 'Average Intensity'
//           }]
//         }} 
//         options={{
//           ...barChartOptions,
//           plugins: {
//             ...barChartOptions.plugins,
//             tooltip: {
//               ...barChartOptions.plugins.tooltip,
//               callbacks: {
//                 label: (context) => {
//                   const dataPoint = data[context.dataIndex];
//                   return [
//                     `Average Intensity: ${context.parsed.y.toFixed(2)}`,
//                     `Total Records: ${dataPoint?.count || 0}`
//                   ];
//                 }
//               }
//             }
//           }
//         }} 
//       />
//     </ChartContainer>
//   );
// };

// // Topics Distribution Doughnut Chart
// export const TopicsDistributionChart = ({ data, loading }) => {
//   if (loading) return <ChartContainer title="Topics Distribution" icon={PieChart}><ChartLoader /></ChartContainer>;

//   const chartData = formatChartData(data, '_id', 'count', 8);
  
//   return (
//     <ChartContainer title="Top Topics Distribution" icon={PieChart}>
//       <Doughnut 
//         data={chartData} 
//         options={{
//           ...doughnutChartOptions,
//           plugins: {
//             ...doughnutChartOptions.plugins,
//             tooltip: {
//               ...doughnutChartOptions.plugins.tooltip,
//               callbacks: {
//                 label: (context) => {
//                   const dataPoint = data[context.dataIndex];
//                   const total = data.reduce((sum, item) => sum + item.count, 0);
//                   const percentage = ((context.parsed / total) * 100).toFixed(1);
//                   return [
//                     `${context.label}: ${context.parsed}`,
//                     `Percentage: ${percentage}%`,
//                     `Avg Relevance: ${dataPoint?.avgRelevance?.toFixed(2) || 'N/A'}`
//                   ];
//                 }
//               }
//             }
//           }
//         }} 
//       />
//     </ChartContainer>
//   );
// };

// // Regional Analysis Bar Chart
// export const RegionalAnalysisChart = ({ data, loading }) => {
//   if (loading) return <ChartContainer title="Regional Analysis" icon={TrendingUp}><ChartLoader /></ChartContainer>;

//   const chartData = formatChartData(data, '_id', 'count', 10);
  
//   return (
//     <ChartContainer title="Data Distribution by Region" icon={TrendingUp}>
//       <Bar 
//         data={{
//           ...chartData,
//           datasets: [{
//             ...chartData.datasets[0],
//             label: 'Number of Records'
//           }]
//         }} 
//         options={{
//           ...barChartOptions,
//           plugins: {
//             ...barChartOptions.plugins,
//             tooltip: {
//               ...barChartOptions.plugins.tooltip,
//               callbacks: {
//                 label: (context) => {
//                   const dataPoint = data[context.dataIndex];
//                   return [
//                     `Records: ${context.parsed.y}`,
//                     `Avg Intensity: ${dataPoint?.avgIntensity?.toFixed(2) || 'N/A'}`,
//                     `Avg Likelihood: ${dataPoint?.avgLikelihood?.toFixed(2) || 'N/A'}`
//                   ];
//                 }
//               }
//             }
//           }
//         }} 
//       />
//     </ChartContainer>
//   );
// };

// // Yearly Trend Multi-Line Chart
// export const YearlyTrendChart = ({ data, loading }) => {
//   if (loading) return <ChartContainer title="Yearly Trends" icon={Activity}><ChartLoader /></ChartContainer>;

//   const chartData = formatMultiLineChartData(data, '_id', [
//     { key: 'avgIntensity', label: 'Average Intensity' },
//     { key: 'avgRelevance', label: 'Average Relevance' },
//     { key: 'count', label: 'Number of Records' }
//   ]);
  
//   return (
//     <ChartContainer title="Yearly Trends Analysis" icon={Activity}>
//       <Line 
//         data={chartData} 
//         options={{
//           ...lineChartOptions,
//           scales: {
//             ...lineChartOptions.scales,
//             y: {
//               ...lineChartOptions.scales.y,
//               title: {
//                 display: true,
//                 text: 'Values',
//                 font: {
//                   size: 12,
//                   weight: 'bold'
//                 }
//               }
//             },
//             x: {
//               ...lineChartOptions.scales.x,
//               title: {
//                 display: true,
//                 text: 'Year',
//                 font: {
//                   size: 12,
//                   weight: 'bold'
//                 }
//               }
//             }
//           },
//           plugins: {
//             ...lineChartOptions.plugins,
//             tooltip: {
//               ...lineChartOptions.plugins.tooltip,
//               callbacks: {
//                 label: (context) => {
//                   return `${context.dataset.label}: ${context.parsed.y.toFixed(2)}`;
//                 }
//               }
//             }
//           }
//         }} 
//       />
//     </ChartContainer>
//   );
// };

// // Likelihood vs Relevance Scatter Chart
// export const LikelihoodRelevanceChart = ({ data, loading }) => {
//   if (loading) return <ChartContainer title="Likelihood vs Relevance" icon={Activity}><ChartLoader /></ChartContainer>;

//   const scatterData = data
//     .filter(item => item.avgLikelihood && item.avgRelevance)
//     .map(item => ({
//       x: item.avgRelevance,
//       y: item.avgLikelihood,
//       label: item._id
//     }));

//   const chartData = {
//     datasets: [{
//       label: 'Regions',
//       data: scatterData,
//       backgroundColor: 'rgba(59, 130, 246, 0.6)',
//       borderColor: 'rgba(59, 130, 246, 1)',
//       borderWidth: 2,
//       pointRadius: 8,
//       pointHoverRadius: 12
//     }]
//   };

//   return (
//     <ChartContainer title="Likelihood vs Relevance by Region" icon={Activity}>
//       <Line 
//         data={chartData} 
//         options={{
//           ...lineChartOptions,
//           showLine: false,
//           scales: {
//             y: {
//               beginAtZero: true,
//               title: {
//                 display: true,
//                 text: 'Average Likelihood',
//                 font: { size: 12, weight: 'bold' }
//               },
//               grid: {
//                 color: 'rgba(156, 163, 175, 0.2)'
//               },
//               ticks: {
//                 font: { size: 11 },
//                 color: '#6B7280'
//               }
//             },
//             x: {
//               title: {
//                 display: true,
//                 text: 'Average Relevance',
//                 font: { size: 12, weight: 'bold' }
//               },
//               grid: {
//                 color: 'rgba(156, 163, 175, 0.1)'
//               },
//               ticks: {
//                 font: { size: 11 },
//                 color: '#6B7280'
//               }
//             }
//           },
//           plugins: {
//             ...lineChartOptions.plugins,
//             tooltip: {
//               ...lineChartOptions.plugins.tooltip,
//               callbacks: {
//                 title: (context) => context[0].raw.label,
//                 label: (context) => [
//                   `Relevance: ${context.parsed.x.toFixed(2)}`,
//                   `Likelihood: ${context.parsed.y.toFixed(2)}`
//                 ]
//               }
//             }
//           }
//         }} 
//       />
//     </ChartContainer>
//   );
// };