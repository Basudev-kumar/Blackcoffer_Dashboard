// import React, { useState, useEffect, useCallback } from 'react';
// import { apiService } from '../services/api';
// import Filters from './Filters';
// import DownloadOptions from './DownloadOptions';
// import {
//   IntensityBySectorChart,
//   TopicsDistributionChart,
//   RegionalAnalysisChart,
//   YearlyTrendChart,
//   LikelihoodRelevanceChart
// } from './Charts';
// import { 
//   BarChart3, 
//   TrendingUp, 
//   Globe, 
//   Target, 
//   RefreshCw,
//   AlertCircle,
//   CheckCircle,
//   Info
// } from 'lucide-react';

// const Dashboard = () => {
//   const [analyticsData, setAnalyticsData] = useState({
//     intensityBySector: [],
//     topicsDistribution: [],
//     regionalAnalysis: [],
//     yearlyTrend: []
//   });
//   const [filterOptions, setFilterOptions] = useState({});
//   const [filters, setFilters] = useState({
//     end_year: [],
//     topic: [],
//     sector: [],
//     region: [],
//     pestle: [],
//     source: [],
//     country: []
//   });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [lastUpdated, setLastUpdated] = useState(null);
//   const [showExplanation, setShowExplanation] = useState(false);

//   // Fetch filter options on component mount
//   useEffect(() => {
//     const fetchFilterOptions = async () => {
//       try {
//         const options = await apiService.getFilterOptions();
//         setFilterOptions(options);
//       } catch (err) {
//         console.error('Failed to fetch filter options:', err);
//         setError('Failed to load filter options');
//       }
//     };

//     fetchFilterOptions();
//   }, []);

//   // Fetch analytics data whenever filters change
//   const fetchAnalyticsData = useCallback(async () => {
//     setLoading(true);
//     setError(null);
    
//     try {
//       // Convert filter arrays to filter object for API
//       const apiFilters = {};
//       Object.entries(filters).forEach(([key, values]) => {
//         if (values && Array.isArray(values) && values.length > 0) {
//           // Handle single vs multiple values based on your API requirements
//           if (values.length === 1) {
//             apiFilters[key] = values[0];
//           } else {
//             // Adjust this based on how your API handles multiple values
//             // Option 1: Send as array
//             apiFilters[key] = values;
//             // Option 2: Use MongoDB $in operator format
//             // apiFilters[key] = { $in: values };
//           }
//         }
//       });

//       console.log('Sending filters to API:', apiFilters); // Debug log

//       const data = await apiService.getAnalytics(apiFilters);
      
//       // Validate the response data structure
//       if (!data || typeof data !== 'object') {
//         throw new Error('Invalid response format from API');
//       }

//       setAnalyticsData({
//         intensityBySector: data.intensityBySector || [],
//         topicsDistribution: data.topicsDistribution || [],
//         regionalAnalysis: data.regionalAnalysis || [],
//         yearlyTrend: data.yearlyTrend || []
//       });
      
//       setLastUpdated(new Date());
//     } catch (err) {
//       console.error('Failed to fetch analytics:', err);
      
//       // More specific error handling
//       if (err.response) {
//         // API responded with error status
//         const status = err.response.status;
//         const message = err.response.data?.message || err.response.statusText;
//         setError(`API Error (${status}): ${message}`);
//       } else if (err.request) {
//         // Request was made but no response received
//         setError('Network error: Unable to reach the server. Please check your connection.');
//       } else {
//         // Something else happened
//         setError(err.message || 'Failed to load analytics data. Please try again.');
//       }
//     } finally {
//       setLoading(false);
//     }
//   }, [filters]);

//   useEffect(() => {
//     fetchAnalyticsData();
//   }, [fetchAnalyticsData]);

//   const handleFilterChange = (key, values) => {
//     setFilters(prev => ({
//       ...prev,
//       [key]: values
//     }));
//   };

//   const handleClearFilters = () => {
//     setFilters({
//       end_year: [],
//       topic: [],
//       sector: [],
//       region: [],
//       pestle: [],
//       source: [],
//       country: []
//     });
//   };

//   const handleRefresh = () => {
//     fetchAnalyticsData();
//   };

//   // Calculate summary statistics
//   const summaryStats = {
//     totalSectors: analyticsData.intensityBySector?.length || 0,
//     totalTopics: analyticsData.topicsDistribution?.length || 0,
//     totalRegions: analyticsData.regionalAnalysis?.length || 0,
//     totalYears: analyticsData.yearlyTrend?.length || 0
//   };

//   if (error && !analyticsData.intensityBySector.length) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full mx-4">
//           <div className="flex items-center gap-3 text-red-600 mb-4">
//             <AlertCircle className="w-6 h-6" />
//             <h2 className="text-lg font-semibold">Error Loading Dashboard</h2>
//           </div>
//           <p className="text-gray-600 mb-4">{error}</p>
//           <button
//             onClick={handleRefresh}
//             className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
//           >
//             <RefreshCw className="w-4 h-4" />
//             Retry
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Header */}
//       <header className="bg-white shadow-sm border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-900">
//                 Data Visualization Dashboard
//               </h1>
//               <p className="text-gray-600 mt-1">
//                 Interactive analytics and insights dashboard
//               </p>
//             </div>
//             <div className="flex items-center gap-4">
//               {lastUpdated && (
//                 <div className="flex items-center gap-2 text-sm text-gray-500">
//                   <CheckCircle className="w-4 h-4 text-green-500" />
//                   Last updated: {lastUpdated.toLocaleTimeString()}
//                 </div>
//               )}
//               <DownloadOptions 
//                 analyticsData={analyticsData} 
//                 filters={filters}
//               />

//               {/* original */}
//               {/* <button
//                 onClick={handleRefresh}
//                 disabled={loading}
//                 className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//               >
//                 <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
//                 Refresh
//               </button> */}

//               {/* added */}
//               <button
//                 onClick={handleRefresh}
//                 disabled={loading}
//                 aria-label="Refresh dashboard data"
//                 aria-busy={loading}
//                 className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//               >
//                 <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
//                 Refresh
//               </button>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Filters Section */}
//         <div className="mb-8">
//           <Filters
//             filters={filters}
//             onFilterChange={handleFilterChange}
//             filterOptions={filterOptions}
//             onClearFilters={handleClearFilters}
//           />
//         </div>

//         {/* Summary Statistics */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <div className="metric-card bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg shadow-md">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-blue-100 text-sm font-medium">Total Sectors</p>
//                 <p className="text-3xl font-bold text-white">{summaryStats.totalSectors}</p>
//               </div>
//               <BarChart3 className="w-8 h-8 text-blue-200" />
//             </div>
//           </div>
//           <div className="metric-card bg-gradient-to-r from-green-500 to-teal-600 p-6 rounded-lg shadow-md">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-green-100 text-sm font-medium">Total Topics</p>
//                 <p className="text-3xl font-bold text-white">{summaryStats.totalTopics}</p>
//               </div>
//               <Target className="w-8 h-8 text-green-200" />
//             </div>
//           </div>
//           <div className="metric-card bg-gradient-to-r from-orange-500 to-red-600 p-6 rounded-lg shadow-md">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-orange-100 text-sm font-medium">Total Regions</p>
//                 <p className="text-3xl font-bold text-white">{summaryStats.totalRegions}</p>
//               </div>
//               <Globe className="w-8 h-8 text-orange-200" />
//             </div>
//           </div>
//           <div className="metric-card bg-gradient-to-r from-purple-500 to-pink-600 p-6 rounded-lg shadow-md">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-purple-100 text-sm font-medium">Years Covered</p>
//                 <p className="text-3xl font-bold text-white">{summaryStats.totalYears}</p>
//               </div>
//               <TrendingUp className="w-8 h-8 text-purple-200" />
//             </div>
//           </div>
//         </div>

//         {/* Error Banner */}
//         {error && (
//           <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
//             <div className="flex items-center gap-2 text-red-800">
//               <AlertCircle className="w-5 h-5" />
//               <span className="font-medium">{error}</span>
//             </div>
//           </div>
//         )}

//         {/* Charts Grid */}
//         <div className="space-y-8">
//           {/* Top Row - Two Charts */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             <IntensityBySectorChart 
//               data={analyticsData.intensityBySector} 
//               loading={loading} 
//             />
//             <TopicsDistributionChart 
//               data={analyticsData.topicsDistribution} 
//               loading={loading} 
//             />
//           </div>

//           {/* Middle Row - Two Charts */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             <RegionalAnalysisChart 
//               data={analyticsData.regionalAnalysis} 
//               loading={loading} 
//             />
//             <div className="relative">
//               <LikelihoodRelevanceChart 
//                 data={analyticsData.regionalAnalysis} 
//                 loading={loading} 
//               />
//               {/* Explanation Button */}
//               <button
//                 onClick={() => setShowExplanation(!showExplanation)}
//                 className="absolute top-4 right-4 p-2 bg-blue-100 hover:bg-blue-200 rounded-full transition-colors z-20"
//                 title="Learn about this chart"
//               >
//                 <Info className="w-4 h-4 text-blue-600" />
//               </button>
              
//               {/* Explanation Panel */}
//               {showExplanation && (
//                 <>
//                   {/* Backdrop */}
//                   <div 
//                     className="fixed inset-0 z-30" 
//                     onClick={() => setShowExplanation(false)}
//                   />
                  
//                   <div className="absolute top-16 right-4 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-40">
//                     <div className="flex items-center justify-between mb-3">
//                       <h4 className="font-semibold text-gray-800">📊 Chart Explanation</h4>
//                       <button
//                         onClick={() => setShowExplanation(false)}
//                         className="text-gray-400 hover:text-gray-600 text-lg"
//                       >
//                         ×
//                       </button>
//                     </div>
//                     <div className="text-sm text-gray-600 space-y-3">
//                       <div>
//                         <p className="font-medium text-gray-800 mb-1">What it shows:</p>
//                         <p>Scatter plot showing the relationship between <strong>Relevance</strong> (X-axis) and <strong>Likelihood</strong> (Y-axis) for each region.</p>
//                       </div>
                      
//                       <div>
//                         <p className="font-medium text-gray-800 mb-1">Quadrant Analysis:</p>
//                         <div className="grid grid-cols-2 gap-2 text-xs">
//                           <div className="bg-red-50 p-2 rounded border-l-2 border-red-400">
//                             <strong>High R + High L</strong><br/>
//                             🎯 Priority regions
//                           </div>
//                           <div className="bg-yellow-50 p-2 rounded border-l-2 border-yellow-400">
//                             <strong>High R + Low L</strong><br/>
//                             👀 Monitor closely
//                           </div>
//                           <div className="bg-blue-50 p-2 rounded border-l-2 border-blue-400">
//                             <strong>Low R + High L</strong><br/>
//                             💡 Opportunities
//                           </div>
//                           <div className="bg-gray-50 p-2 rounded border-l-2 border-gray-400">
//                             <strong>Low R + Low L</strong><br/>
//                             📉 Lower priority
//                           </div>
//                         </div>
//                       </div>
                      
//                       <div>
//                         <p className="font-medium text-gray-800 mb-1">Business Value:</p>
//                         <p>Helps prioritize regional strategies, resource allocation, and risk management decisions.</p>
//                       </div>
//                     </div>
//                   </div>
//                 </>
//               )}
//             </div>
//           </div>

//           {/* Bottom Row - Full Width Chart */}
//           <div className="grid grid-cols-1 gap-8">
//             <YearlyTrendChart 
//               data={analyticsData.yearlyTrend} 
//               loading={loading} 
//             />
//           </div>
//         </div>

//         {/* Footer */}
//         <footer className="mt-16 pt-8 border-t border-gray-200">
//           <div className="text-center text-gray-500 text-sm">
//             <p>Data Visualization Dashboard</p>
//             <p className="mt-1">Built with React, Chart.js, and MongoDB</p>
//           </div>
//         </footer>
//       </main>
//     </div>
//   );
// };

// export default Dashboard;




























import React, { useState, useEffect, useCallback } from 'react';
import { apiService } from '../services/api';
import Filters from './Filters';
import {
  IntensityBySectorChart,
  TopicsDistributionChart,
  RegionalAnalysisChart,
  YearlyTrendChart,
  LikelihoodRelevanceChart
} from './Charts';
import { 
  BarChart3, 
  TrendingUp, 
  Globe, 
  Target, 
  RefreshCw,
  AlertCircle,
  CheckCircle 
} from 'lucide-react';

const Dashboard = () => {
  const [analyticsData, setAnalyticsData] = useState({
    intensityBySector: [],
    topicsDistribution: [],
    regionalAnalysis: [],
    yearlyTrend: []
  });
  const [filterOptions, setFilterOptions] = useState({});
  const [filters, setFilters] = useState({
    end_year: [],
    topic: [],
    sector: [],
    region: [],
    pestle: [],
    source: [],
    country: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch filter options on component mount
  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const options = await apiService.getFilterOptions();
        setFilterOptions(options);
      } catch (err) {
        console.error('Failed to fetch filter options:', err);
        setError('Failed to load filter options');
      }
    };

    fetchFilterOptions();
  }, []);

  // Fetch analytics data whenever filters change
  const fetchAnalyticsData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Convert filter arrays to filter object for API
      const apiFilters = {};
      Object.entries(filters).forEach(([key, values]) => {
        if (values.length > 0) {
          // For single value filters, use direct assignment
          // For multiple values, you might need to adjust API to handle arrays
          apiFilters[key] = values.length === 1 ? values[0] : { $in: values };
        }
      });

      const data = await apiService.getAnalytics(apiFilters);
      setAnalyticsData(data);
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
      setError('Failed to load analytics data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchAnalyticsData();
  }, [fetchAnalyticsData]);

  const handleFilterChange = (key, values) => {
    setFilters(prev => ({
      ...prev,
      [key]: values
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      end_year: [],
      topic: [],
      sector: [],
      region: [],
      pestle: [],
      source: [],
      country: []
    });
  };

  const handleRefresh = () => {
    fetchAnalyticsData();
  };

  // Calculate summary statistics
  const summaryStats = {
    totalSectors: analyticsData.intensityBySector?.length || 0,
    totalTopics: analyticsData.topicsDistribution?.length || 0,
    totalRegions: analyticsData.regionalAnalysis?.length || 0,
    totalYears: analyticsData.yearlyTrend?.length || 0
  };

  if (error && !analyticsData.intensityBySector.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full mx-4">
          <div className="flex items-center gap-3 text-red-600 mb-4">
            <AlertCircle className="w-6 h-6" />
            <h2 className="text-lg font-semibold">Error Loading Dashboard</h2>
          </div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={handleRefresh}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Blackcoffer Data Visualization Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Interactive analytics and insights dashboard
              </p>
            </div>
            <div className="flex items-center gap-4">
              {lastUpdated && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Last updated: {lastUpdated.toLocaleTimeString()}
                </div>
              )}
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Section */}
        <div className="mb-8">
          <Filters
            filters={filters}
            onFilterChange={handleFilterChange}
            filterOptions={filterOptions}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Summary Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="metric-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Total Sectors</p>
                <p className="text-3xl font-bold text-white">{summaryStats.totalSectors}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-200" />
            </div>
          </div>
          <div className="metric-card bg-gradient-to-r from-green-500 to-teal-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium">Total Topics</p>
                <p className="text-3xl font-bold text-white">{summaryStats.totalTopics}</p>
              </div>
              <Target className="w-8 h-8 text-green-200" />
            </div>
          </div>
          <div className="metric-card bg-gradient-to-r from-orange-500 to-red-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium">Total Regions</p>
                <p className="text-3xl font-bold text-white">{summaryStats.totalRegions}</p>
              </div>
              <Globe className="w-8 h-8 text-orange-200" />
            </div>
          </div>
          <div className="metric-card bg-gradient-to-r from-purple-500 to-pink-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">Years Covered</p>
                <p className="text-3xl font-bold text-white">{summaryStats.totalYears}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 text-red-800">
              <AlertCircle className="w-5 h-5" />
              <span className="font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* Charts Grid */}
        <div className="space-y-8">
          {/* Top Row - Two Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <IntensityBySectorChart 
              data={analyticsData.intensityBySector} 
              loading={loading} 
            />
            <TopicsDistributionChart 
              data={analyticsData.topicsDistribution} 
              loading={loading} 
            />
          </div>

          {/* Middle Row - Two Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <RegionalAnalysisChart 
              data={analyticsData.regionalAnalysis} 
              loading={loading} 
            />
            <LikelihoodRelevanceChart 
              data={analyticsData.regionalAnalysis} 
              loading={loading} 
            />
          </div>

          {/* Bottom Row - Full Width Chart */}
          <div className="grid grid-cols-1 gap-8">
            <YearlyTrendChart 
              data={analyticsData.yearlyTrend} 
              loading={loading} 
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200">
          <div className="text-center text-gray-500 text-sm">
            <p>Blackcoffer Data Visualization Dashboard</p>
            <p className="mt-1">Built with React, Chart.js, and MongoDB</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Dashboard;