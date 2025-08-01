// // App.jsx - Main Dashboard Component
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   PointElement,
//   LineElement,
//   RadialLinearScale,
// } from 'chart.js';
// import { Bar, Doughnut, Line, Radar } from 'react-chartjs-2';
// import Select from 'react-select';
// import { Filter, BarChart3, TrendingUp, Globe, Zap, Table, PieChart } from 'lucide-react';
// import DataTable from '../components/DataTable';

// // Register Chart.js components
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement,
//   PointElement,
//   LineElement,
//   RadialLinearScale
// );

// const API_BASE_URL = 'http://localhost:5000/api';

// const Dashboard = () => {
//   const [activeTab, setActiveTab] = useState('charts');
//   const [data, setData] = useState([]);
//   const [analytics, setAnalytics] = useState({});
//   const [filters, setFilters] = useState({});
//   const [filterOptions, setFilterOptions] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [selectedFilters, setSelectedFilters] = useState({
//     end_year: '',
//     topic: '',
//     sector: '',
//     region: '',
//     pestle: '',
//     source: '',
//     country: ''
//   });

//   // Fetch data and analytics
//   useEffect(() => {
//     fetchFilterOptions();
//     fetchData();
//     fetchAnalytics();
//   }, [selectedFilters]);

//   const fetchFilterOptions = async () => {
//     try {
//       const response = await axios.get(`${API_BASE_URL}/filters`);
//       setFilterOptions(response.data);
//     } catch (error) {
//       console.error('Error fetching filter options:', error);
//     }
//   };

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       const params = new URLSearchParams();
//       Object.entries(selectedFilters).forEach(([key, value]) => {
//         if (value) params.append(key, value);
//       });
      
//       const response = await axios.get(`${API_BASE_URL}/data?${params}`);
//       setData(response.data);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchAnalytics = async () => {
//     try {
//       const filterQuery = Object.entries(selectedFilters)
//         .filter(([key, value]) => value)
//         .reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {});

//       const response = await axios.get(`${API_BASE_URL}/analytics`, {
//         params: { filter: JSON.stringify(filterQuery) }
//       });
//       setAnalytics(response.data);
//     } catch (error) {
//       console.error('Error fetching analytics:', error);
//     }
//   };

//   const handleFilterChange = (field, value) => {
//     setSelectedFilters(prev => ({
//       ...prev,
//       [field]: value
//     }));
//   };

//   const clearFilters = () => {
//     setSelectedFilters({
//       end_year: '',
//       topic: '',
//       sector: '',
//       region: '',
//       pestle: '',
//       source: '',
//       country: ''
//     });
//   };

//   // Chart configurations
//   const intensityBySectorChart = {
//     labels: analytics.intensityBySector?.map(item => item._id) || [],
//     datasets: [
//       {
//         label: 'Average Intensity',
//         data: analytics.intensityBySector?.map(item => item.avgIntensity) || [],
//         backgroundColor: [
//           '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
//           '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF6384'
//         ],
//         borderWidth: 2,
//         borderColor: '#fff'
//       }
//     ]
//   };

//   const topicsDistributionChart = {
//     labels: analytics.topicsDistribution?.map(item => item._id) || [],
//     datasets: [
//       {
//         label: 'Topic Frequency',
//         data: analytics.topicsDistribution?.map(item => item.count) || [],
//         backgroundColor: [
//           '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
//           '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF6384'
//         ],
//         hoverOffset: 4
//       }
//     ]
//   };

//   const regionalAnalysisChart = {
//     labels: analytics.regionalAnalysis?.map(item => item._id) || [],
//     datasets: [
//       {
//         label: 'Average Intensity',
//         data: analytics.regionalAnalysis?.map(item => item.avgIntensity) || [],
//         backgroundColor: 'rgba(54, 162, 235, 0.8)',
//         borderColor: 'rgba(54, 162, 235, 1)',
//         borderWidth: 2
//       },
//       {
//         label: 'Average Likelihood',
//         data: analytics.regionalAnalysis?.map(item => item.avgLikelihood) || [],
//         backgroundColor: 'rgba(255, 99, 132, 0.8)',
//         borderColor: 'rgba(255, 99, 132, 1)',
//         borderWidth: 2
//       }
//     ]
//   };

//   const yearlyTrendChart = {
//     labels: analytics.yearlyTrend?.map(item => item._id) || [],
//     datasets: [
//       {
//         label: 'Intensity Trend',
//         data: analytics.yearlyTrend?.map(item => item.avgIntensity) || [],
//         borderColor: 'rgb(75, 192, 192)',
//         backgroundColor: 'rgba(75, 192, 192, 0.2)',
//         tension: 0.4,
//         fill: true
//       },
//       {
//         label: 'Relevance Trend',
//         data: analytics.yearlyTrend?.map(item => item.avgRelevance) || [],
//         borderColor: 'rgb(255, 99, 132)',
//         backgroundColor: 'rgba(255, 99, 132, 0.2)',
//         tension: 0.4,
//         fill: true
//       }
//     ]
//   };

//   const chartOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: {
//         position: 'top',
//       },
//       title: {
//         display: true,
//         font: {
//           size: 16,
//           weight: 'bold'
//         }
//       }
//     },
//     scales: {
//       y: {
//         beginAtZero: true
//       }
//     }
//   };

//   const doughnutOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: {
//         position: 'right',
//       },
//       title: {
//         display: true,
//         font: {
//           size: 16,
//           weight: 'bold'
//         }
//       }
//     }
//   };

//   // Statistics cards
// //   const totalRecords = data.length;
// //   const avgIntensity = data.reduce((sum, item) => sum + (item.intensity || 0), 0) / totalRecords || 0;
// //   const avgRelevance = data.reduce((sum, item) => sum + (item.relevance || 0), 0) / totalRecords || 0;
// //   const avgLikelihood = data.reduce((sum, item) => sum + (item.likelihood || 0), 0) / totalRecords || 0;


// const totalRecords = Array.isArray(data) ? data.length : 0;
// const avgIntensity = Array.isArray(data) ? data.reduce((sum, item) => sum + (item.intensity || 0), 0) / (data.length || 1) : 0;
// const avgRelevance = Array.isArray(data)
//   ? data.reduce((sum, item) => sum + (item.relevance || 0), 0) / (data.length || 1)
//   : 0;

// const avgLikelihood = Array.isArray(data)
//   ? data.reduce((sum, item) => sum + (item.likelihood || 0), 0) / (data.length || 1)
//   : 0;


//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-white shadow-sm border-b">
//         <div className="px-6 py-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-900">Blackcoffer Dashboard</h1>
//               <p className="text-gray-600">Data Visualization & Analytics Platform</p>
//             </div>
//             <div className="flex items-center space-x-4">
//               <div className="text-sm text-gray-500">
//                 Total Records: <span className="font-semibold text-gray-900">{totalRecords}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Filters Section */}
//       <div className="bg-white shadow-sm border-b p-6">
//         <div className="flex items-center justify-between mb-4">
//           <h2 className="text-lg font-semibold text-gray-900 flex items-center">
//             <Filter className="mr-2" size={20} />
//             Filters
//           </h2>
//           <button
//             onClick={clearFilters}
//             className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
//           >
//             Clear All
//           </button>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
//           {Object.entries(filterOptions).map(([key, options]) => {
//             const displayKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
//             const fieldKey = key === 'endYears' ? 'end_year' : 
//                            key === 'topics' ? 'topic' :
//                            key === 'sectors' ? 'sector' :
//                            key === 'regions' ? 'region' :
//                            key === 'pestles' ? 'pestle' :
//                            key === 'sources' ? 'source' :
//                            key === 'countries' ? 'country' : key;

//             return (
//               <div key={key}>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   {displayKey.replace('s', '')}
//                 </label>
//                 <Select
//                   value={selectedFilters[fieldKey] ? { value: selectedFilters[fieldKey], label: selectedFilters[fieldKey] } : null}
//                   onChange={(option) => handleFilterChange(fieldKey, option?.value || '')}
//                   options={options.map(option => ({ value: option, label: option }))}
//                   placeholder={`Select ${displayKey.replace('s', '').toLowerCase()}`}
//                   isClearable
//                   className="text-sm"
//                 />
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Statistics Cards */}
//       <div className="p-6">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white rounded-xl p-6 shadow-sm border">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Total Records</p>
//                 <p className="text-2xl font-bold text-gray-900">{totalRecords}</p>
//               </div>
//               <div className="bg-blue-100 p-3 rounded-lg">
//                 <BarChart3 className="text-blue-600" size={24} />
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Avg Intensity</p>
//                 <p className="text-2xl font-bold text-gray-900">{avgIntensity.toFixed(1)}</p>
//               </div>
//               <div className="bg-green-100 p-3 rounded-lg">
//                 <Zap className="text-green-600" size={24} />
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Avg Relevance</p>
//                 <p className="text-2xl font-bold text-gray-900">{avgRelevance.toFixed(1)}</p>
//               </div>
//               <div className="bg-purple-100 p-3 rounded-lg">
//                 <TrendingUp className="text-purple-600" size={24} />
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Avg Likelihood</p>
//                 <p className="text-2xl font-bold text-gray-900">{avgLikelihood.toFixed(1)}</p>
//               </div>
//               <div className="bg-orange-100 p-3 rounded-lg">
//                 <Globe className="text-orange-600" size={24} />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Charts Grid */}
//         {loading ? (
//           <div className="flex items-center justify-center h-64">
//             <div className="text-lg text-gray-600">Loading dashboard data...</div>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             {/* Intensity by Sector Chart */}
//             <div className="bg-white rounded-xl p-6 shadow-sm border">
//               <h3 className="text-lg font-semibold text-gray-900 mb-4">Intensity by Sector</h3>
//               <div className="h-80">
//                 <Bar
//                   data={intensityBySectorChart}
//                   options={{
//                     ...chartOptions,
//                     plugins: {
//                       ...chartOptions.plugins,
//                       title: { display: false }
//                     }
//                   }}
//                 />
//               </div>
//             </div>

//             {/* Topics Distribution Chart */}
//             <div className="bg-white rounded-xl p-6 shadow-sm border">
//               <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Topics Distribution</h3>
//               <div className="h-80">
//                 <Doughnut
//                   data={topicsDistributionChart}
//                   options={{
//                     ...doughnutOptions,
//                     plugins: {
//                       ...doughnutOptions.plugins,
//                       title: { display: false }
//                     }
//                   }}
//                 />
//               </div>
//             </div>

//             {/* Regional Analysis Chart */}
//             <div className="bg-white rounded-xl p-6 shadow-sm border">
//               <h3 className="text-lg font-semibold text-gray-900 mb-4">Regional Analysis</h3>
//               <div className="h-80">
//                 <Bar
//                   data={regionalAnalysisChart}
//                   options={{
//                     ...chartOptions,
//                     plugins: {
//                       ...chartOptions.plugins,
//                       title: { display: false }
//                     }
//                   }}
//                 />
//               </div>
//             </div>

//             {/* Yearly Trend Chart */}
//             <div className="bg-white rounded-xl p-6 shadow-sm border">
//               <h3 className="text-lg font-semibold text-gray-900 mb-4">Yearly Trends</h3>
//               <div className="h-80">
//                 <Line
//                   data={yearlyTrendChart}
//                   options={{
//                     ...chartOptions,
//                     plugins: {
//                       ...chartOptions.plugins,
//                       title: { display: false }
//                     }
//                   }}
//                 />
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;