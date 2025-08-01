import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet, Database, FileImage, ChevronDown } from 'lucide-react';
import { 
  downloadCSV, 
  downloadExcel, 
  downloadJSON, 
  downloadPDF,
  generateReportData, 
  flattenAnalyticsData 
} from '../utils/downloadUtils';

const DownloadOptions = ({ analyticsData, filters, className = "" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadingType, setDownloadingType] = useState('');

  const handleDownload = async (format) => {
    setDownloading(true);
    setDownloadingType(format);
    
    try {
      switch (format) {
        case 'csv':
          const flatData = flattenAnalyticsData(analyticsData);
          downloadCSV(flatData, 'blackcoffer_analytics_report');
          break;
          
        case 'excel':
          const excelData = flattenAnalyticsData(analyticsData);
          await downloadExcel(excelData, 'blackcoffer_analytics_report');
          break;
          
        case 'json':
          const reportData = generateReportData(analyticsData, filters);
          downloadJSON(reportData, 'blackcoffer_analytics_report');
          break;
          
        case 'pdf':
          await downloadPDF(analyticsData, filters, 'blackcoffer_analytics_report');
          break;
          
        case 'detailed-csv':
          // Download separate CSV files for each chart
          if (analyticsData.intensityBySector?.length) {
            downloadCSV(analyticsData.intensityBySector, 'intensity_by_sector');
          }
          if (analyticsData.topicsDistribution?.length) {
            downloadCSV(analyticsData.topicsDistribution, 'topics_distribution');
          }
          if (analyticsData.regionalAnalysis?.length) {
            downloadCSV(analyticsData.regionalAnalysis, 'regional_analysis');
          }
          if (analyticsData.yearlyTrend?.length) {
            downloadCSV(analyticsData.yearlyTrend, 'yearly_trend');
          }
          break;
          
        default:
          console.error('Unknown download format:', format);
      }
    } catch (error) {
      console.error('Download error:', error);
      alert('Error downloading file. Please try again.');
    } finally {
      setDownloading(false);
      setDownloadingType('');
      setIsOpen(false);
    }
  };

  const downloadOptions = [
    {
      key: 'pdf',
      label: 'Download as PDF',
      icon: FileImage,
      description: 'Complete visual report (recommended)',
      color: 'text-red-600',
      badge: 'Popular'
    },
    {
      key: 'excel',
      label: 'Download as Excel',
      icon: FileSpreadsheet,
      description: 'Microsoft Excel format (.xlsx)',
      color: 'text-green-600'
    },
    {
      key: 'csv',
      label: 'Download as CSV',
      icon: FileText,
      description: 'Spreadsheet compatible format',
      color: 'text-blue-600'
    },
    {
      key: 'json',
      label: 'Download as JSON',
      icon: Database,
      description: 'Complete report with metadata',
      color: 'text-purple-600'
    },
    {
      key: 'detailed-csv',
      label: 'Download Detailed CSVs',
      icon: FileText,
      description: 'Separate files for each chart',
      color: 'text-orange-600'
    }
  ];

  const hasData = analyticsData && (
    analyticsData.intensityBySector?.length > 0 ||
    analyticsData.topicsDistribution?.length > 0 ||
    analyticsData.regionalAnalysis?.length > 0 ||
    analyticsData.yearlyTrend?.length > 0
  );

  if (!hasData) {
    return (
      <div className={`relative ${className}`}>
        <button
          disabled
          className="flex items-center gap-2 px-3 py-2 sm:px-4 bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed transition-colors text-sm"
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">No Data to Download</span>
          <span className="sm:hidden">No Data</span>
        </button>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={downloading}
        className="flex items-center gap-2 px-3 py-2 sm:px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md text-sm"
      >
        <Download className={`w-4 h-4 ${downloading ? 'animate-bounce' : ''}`} />
        <span className="hidden sm:inline">
          {downloading ? `Downloading ${downloadingType.toUpperCase()}...` : 'Download Report'}
        </span>
        <span className="sm:hidden">
          {downloading ? 'Loading...' : 'Download'}
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown Menu */}
          <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-lg shadow-xl border border-gray-200 z-20 animate-slide-up max-h-96 overflow-y-auto">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800 text-base sm:text-lg">Download Analytics Report</h3>
              <p className="text-sm text-gray-600 mt-1">
                Choose your preferred format to export the dashboard data
              </p>
            </div>
            
            <div className="p-2">
              {downloadOptions.map((option) => {
                const IconComponent = option.icon;
                const isDownloadingThis = downloading && downloadingType === option.key;
                
                return (
                  <button
                    key={option.key}
                    onClick={() => handleDownload(option.key)}
                    disabled={downloading}
                    className={`w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed relative ${
                      isDownloadingThis ? 'bg-blue-50' : ''
                    }`}
                  >
                    <IconComponent className={`w-5 h-5 ${option.color} ${isDownloadingThis ? 'animate-pulse' : ''}`} />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-800 flex items-center gap-2">
                        {option.label}
                        {option.badge && (
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                            {option.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-500 truncate">{option.description}</div>
                      {isDownloadingThis && (
                        <div className="text-xs text-blue-600 mt-1">Preparing download...</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            
            <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-lg">
              <div className="text-xs text-gray-500">
                <p className="mb-2 font-medium">📊 Data included:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {analyticsData.intensityBySector?.length > 0 && (
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                      <span>Sectors ({analyticsData.intensityBySector.length})</span>
                    </div>
                  )}
                  {analyticsData.topicsDistribution?.length > 0 && (
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      <span>Topics ({analyticsData.topicsDistribution.length})</span>
                    </div>
                  )}
                  {analyticsData.regionalAnalysis?.length > 0 && (
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                      <span>Regions ({analyticsData.regionalAnalysis.length})</span>
                    </div>
                  )}
                  {analyticsData.yearlyTrend?.length > 0 && (
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                      <span>Years ({analyticsData.yearlyTrend.length})</span>
                    </div>
                  )}
                </div>
                <div className="mt-2 pt-2 border-t border-gray-200">
                  <p className="text-xs text-gray-400">
                    💡 <strong>Tip:</strong> PDF format provides the best overview with charts and insights
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DownloadOptions;




























// import React, { useState } from 'react';
// import { Download, FileText, FileSpreadsheet, Database, ChevronDown } from 'lucide-react';
// import { 
//   downloadCSV, 
//   downloadExcel, 
//   downloadJSON, 
//   generateReportData, 
//   flattenAnalyticsData 
// } from '../utils/downloadUtils';

// const DownloadOptions = ({ analyticsData, filters, className = "" }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [downloading, setDownloading] = useState(false);

//   const handleDownload = async (format) => {
//     setDownloading(true);
    
//     try {
//       switch (format) {
//         case 'csv':
//           const flatData = flattenAnalyticsData(analyticsData);
//           downloadCSV(flatData, 'blackcoffer_analytics_report');
//           break;
          
//         case 'excel':
//           const excelData = flattenAnalyticsData(analyticsData);
//           await downloadExcel(excelData, 'blackcoffer_analytics_report');
//           break;
          
//         case 'json':
//           const reportData = generateReportData(analyticsData, filters);
//           downloadJSON(reportData, 'blackcoffer_analytics_report');
//           break;
          
//         case 'detailed-csv':
//           // Download separate CSV files for each chart
//           if (analyticsData.intensityBySector?.length) {
//             downloadCSV(analyticsData.intensityBySector, 'intensity_by_sector');
//           }
//           if (analyticsData.topicsDistribution?.length) {
//             downloadCSV(analyticsData.topicsDistribution, 'topics_distribution');
//           }
//           if (analyticsData.regionalAnalysis?.length) {
//             downloadCSV(analyticsData.regionalAnalysis, 'regional_analysis');
//           }
//           if (analyticsData.yearlyTrend?.length) {
//             downloadCSV(analyticsData.yearlyTrend, 'yearly_trend');
//           }
//           break;
          
//         default:
//           console.error('Unknown download format:', format);
//       }
//     } catch (error) {
//       console.error('Download error:', error);
//       alert('Error downloading file. Please try again.');
//     } finally {
//       setDownloading(false);
//       setIsOpen(false);
//     }
//   };

//   const downloadOptions = [
//     {
//       key: 'csv',
//       label: 'Download as CSV',
//       icon: FileText,
//       description: 'Spreadsheet compatible format',
//       color: 'text-green-600'
//     },
//     {
//       key: 'excel',
//       label: 'Download as Excel',
//       icon: FileSpreadsheet,
//       description: 'Microsoft Excel format',
//       color: 'text-blue-600'
//     },
//     {
//       key: 'json',
//       label: 'Download as JSON',
//       icon: Database,
//       description: 'Complete report with metadata',
//       color: 'text-purple-600'
//     },
//     {
//       key: 'detailed-csv',
//       label: 'Download Detailed CSVs',
//       icon: FileText,
//       description: 'Separate files for each chart',
//       color: 'text-orange-600'
//     }
//   ];

//   const hasData = analyticsData && (
//     analyticsData.intensityBySector?.length > 0 ||
//     analyticsData.topicsDistribution?.length > 0 ||
//     analyticsData.regionalAnalysis?.length > 0 ||
//     analyticsData.yearlyTrend?.length > 0
//   );

//   if (!hasData) {
//     return (
//       <div className={`relative ${className}`}>
//         <button
//           disabled
//           className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed transition-colors"
//         >
//           <Download className="w-4 h-4" />
//           No Data to Download
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className={`relative ${className}`}>
//       <button
//         onClick={() => setIsOpen(!isOpen)}
//         disabled={downloading}
//         className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
//       >
//         <Download className={`w-4 h-4 ${downloading ? 'animate-bounce' : ''}`} />
//         {downloading ? 'Downloading...' : 'Download Report'}
//         <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
//       </button>

//       {isOpen && (
//         <>
//           {/* Backdrop */}
//           <div 
//             className="fixed inset-0 z-10" 
//             onClick={() => setIsOpen(false)}
//           />
          
//           {/* Dropdown Menu */}
//           <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-20 animate-slide-up">
//             <div className="p-4 border-b border-gray-100">
//               <h3 className="font-semibold text-gray-800">Download Analytics Report</h3>
//               <p className="text-sm text-gray-600 mt-1">
//                 Choose your preferred format to export the dashboard data
//               </p>
//             </div>
            
//             <div className="p-2">
//               {downloadOptions.map((option) => {
//                 const IconComponent = option.icon;
//                 return (
//                   <button
//                     key={option.key}
//                     onClick={() => handleDownload(option.key)}
//                     disabled={downloading}
//                     className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     <IconComponent className={`w-5 h-5 ${option.color}`} />
//                     <div className="flex-1">
//                       <div className="font-medium text-gray-800">{option.label}</div>
//                       <div className="text-sm text-gray-500">{option.description}</div>
//                     </div>
//                   </button>
//                 );
//               })}
//             </div>
            
//             <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-lg">
//               <div className="text-xs text-gray-500">
//                 <p className="mb-1">📊 <strong>Data included:</strong></p>
//                 <ul className="list-disc list-inside space-y-0.5 ml-2">
//                   {analyticsData.intensityBySector?.length > 0 && (
//                     <li>Intensity by Sector ({analyticsData.intensityBySector.length} sectors)</li>
//                   )}
//                   {analyticsData.topicsDistribution?.length > 0 && (
//                     <li>Topics Distribution ({analyticsData.topicsDistribution.length} topics)</li>
//                   )}
//                   {analyticsData.regionalAnalysis?.length > 0 && (
//                     <li>Regional Analysis ({analyticsData.regionalAnalysis.length} regions)</li>
//                   )}
//                   {analyticsData.yearlyTrend?.length > 0 && (
//                     <li>Yearly Trends ({analyticsData.yearlyTrend.length} years)</li>
//                   )}
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default DownloadOptions;