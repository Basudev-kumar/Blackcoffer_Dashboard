// // components/DataTable.jsx - Data Table Component
// import React, { useState } from 'react';
// import { ChevronLeft, ChevronRight, Search, Download } from 'lucide-react';

// const DataTable = ({ data, loading }) => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage] = useState(10);
//   const [searchTerm, setSearchTerm] = useState('');

//   // Filter data based on search term
//   const filteredData = data.filter(item =>
//     Object.values(item).some(value =>
//       value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   );

//   // Pagination logic
//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   const currentData = filteredData.slice(startIndex, endIndex);

//   const goToPage = (page) => {
//     setCurrentPage(Math.max(1, Math.min(page, totalPages)));
//   };

//   const exportToCSV = () => {
//     const headers = ['Title', 'Sector', 'Topic', 'Region', 'Country', 'Intensity', 'Relevance', 'Likelihood'];
//     const csvData = [
//       headers.join(','),
//       ...filteredData.map(item => [
//         `"${item.title?.replace(/"/g, '""') || ''}"`,
//         item.sector || '',
//         item.topic || '',
//         item.region || '',
//         item.country || '',
//         item.intensity || 0,
//         item.relevance || 0,
//         item.likelihood || 0
//       ].join(','))
//     ].join('\n');

//     const blob = new Blob([csvData], { type: 'text/csv' });
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = 'dashboard_data.csv';
//     a.click();
//     window.URL.revokeObjectURL(url);
//   };

//   if (loading) {
//     return (
//       <div className="bg-white rounded-xl p-6 shadow-sm border">
//         <div className="animate-pulse">
//           <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
//           <div className="space-y-3">
//             {[...Array(5)].map((_, i) => (
//               <div key={i} className="h-4 bg-gray-200 rounded"></div>
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white rounded-xl shadow-sm border">
//       {/* Header */}
//       <div className="p-6 border-b border-gray-200">
//         <div className="flex items-center justify-between mb-4">
//           <h3 className="text-lg font-semibold text-gray-900">Data Records</h3>
//           <button
//             onClick={exportToCSV}
//             className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             <Download size={16} className="mr-2" />
//             Export CSV
//           </button>
//         </div>
        
//         {/* Search */}
//         <div className="relative">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
//           <input
//             type="text"
//             placeholder="Search data..."
//             value={searchTerm}
//             onChange={(e) => {
//               setSearchTerm(e.target.value);
//               setCurrentPage(1);
//             }}
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-gray-50 border-b border-gray-200">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Title
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Sector
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Topic
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Region
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Country
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Intensity
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Relevance
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Likelihood
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {currentData.map((item, index) => (
//               <tr key={index} className="hover:bg-gray-50">
//                 <td className="px-6 py-4 text-sm text-gray-900">
//                   <div className="max-w-xs truncate" title={item.title}>
//                     {item.title || 'N/A'}
//                   </div>
//                 </td>
//                 <td className="px-6 py-4 text-sm text-gray-900">
//                   <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
//                     {item.sector || 'N/A'}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 text-sm text-gray-900">
//                   <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
//                     {item.topic || 'N/A'}
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 text-sm text-gray-900">{item.region || 'N/A'}</td>
//                 <td className="px-6 py-4 text-sm text-gray-900">{item.country || 'N/A'}</td>
//                 <td className="px-6 py-4 text-sm text-gray-900">
//                   <div className="flex items-center">
//                     <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
//                       <div
//                         className="bg-blue-600 h-2 rounded-full"
//                         style={{ width: `${Math.min((item.intensity || 0) * 10, 100)}%` }}
//                       ></div>
//                     </div>
//                     <span className="text-sm font-medium">{item.intensity || 0}</span>
//                   </div>
//                 </td>
//                 <td className="px-6 py-4 text-sm text-gray-900">
//                   <div className="flex items-center">
//                     <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
//                       <div
//                         className="bg-green-600 h-2 rounded-full"
//                         style={{ width: `${Math.min((item.relevance || 0) * 20, 100)}%` }}
//                       ></div>
//                     </div>
//                     <span className="text-sm font-medium">{item.relevance || 0}</span>
//                   </div>
//                 </td>
//                 <td className="px-6 py-4 text-sm text-gray-900">
//                   <div className="flex items-center">
//                     <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
//                       <div
//                         className="bg-purple-600 h-2 rounded-full"
//                         style={{ width: `${Math.min((item.likelihood || 0) * 20, 100)}%` }}
//                       ></div>
//                     </div>
//                     <span className="text-sm font-medium">{item.likelihood || 0}</span>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="px-6 py-3 border-t border-gray-200 bg-gray-50">
//         <div className="flex items-center justify-between">
//           <div className="text-sm text-gray-700">
//             Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of {filteredData.length} results
//           </div>
//           <div className="flex items-center space-x-2">
//             <button
//               onClick={() => goToPage(currentPage - 1)}
//               disabled={currentPage === 1}
//               className="p-2 rounded-lg border border-gray-300 text-gray-500 hover:text-gray-700 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <ChevronLeft size={16} />
//             </button>
            
//             <div className="flex space-x-1">
//               {[...Array(Math.min(5, totalPages))].map((_, i) => {
//                 const page = i + Math.max(1, currentPage - 2);
//                 if (page > totalPages) return null;
//                 return (
//                   <button
//                     key={page}
//                     onClick={() => goToPage(page)}
//                     className={`px-3 py-1 rounded-lg text-sm ${
//                       currentPage === page
//                         ? 'bg-blue-600 text-white'
//                         : 'text-gray-700 hover:bg-gray-200'
//                     }`}
//                   >
//                     {page}
//                   </button>
//                 );
//               })}
//             </div>

//             <button
//               onClick={() => goToPage(currentPage + 1)}
//               disabled={currentPage === totalPages}
//               className="p-2 rounded-lg border border-gray-300 text-gray-500 hover:text-gray-700 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <ChevronRight size={16} />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DataTable;











































// // // components/DataTable.jsx - Data Table Component
// // import React, { useState } from 'react';
// // import { ChevronLeft, ChevronRight, Search, Download } from 'lucide-react';

// // const DataTable = ({ data, loading }) => {
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const [itemsPerPage] = useState(10);
// //   const [searchTerm, setSearchTerm] = useState('');

// //   // Filter data based on search term
// //   const filteredData = data.filter(item =>
// //     Object.values(item).some(value =>
// //       value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
// //     )
// //   );

// //   // Pagination logic
// //   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
// //   const startIndex = (currentPage - 1) * itemsPerPage;
// //   const endIndex = startIndex + itemsPerPage;
// //   const currentData = filteredData.slice(startIndex, endIndex);

// //   const goToPage = (page) => {
// //     setCurrentPage(Math.max(1, Math.min(page, totalPages)));
// //   };

// //   const exportToCSV = () => {
// //     const headers = ['Title', 'Sector', 'Topic', 'Region', 'Country', 'Intensity', 'Relevance', 'Likelihood'];
// //     const csvData = [
// //       headers.join(','),
// //       ...filteredData.map(item => [
// //         `"${item.title?.replace(/"/g, '""') || ''}"`,
// //         item.sector || '',
// //         item.topic || '',
// //         item.region || '',
// //         item.country || '',
// //         item.intensity || 0,
// //         item.relevance || 0,
// //         item.likelihood || 0
// //       ].join(','))
// //     ].join('\n');

// //     const blob = new Blob([csvData], { type: 'text/csv' });
// //     const url = window.URL.createObjectURL(blob);
// //     const a = document.createElement('a');
// //     a.href = url;
// //     a.download = 'dashboard_data.csv';
// //     a.click();
// //     window.URL.revokeObjectURL(url);
// //   };

// //   if (loading) {
// //     return (
// //       <div className="bg-white rounded-xl p-6 shadow-sm border">
// //         <div className="animate-pulse">
// //           <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
// //           <div className="space-y-3">
// //             {[...Array(5)].map((_, i) => (
// //               <div key={i} className="h-4 bg-gray-200 rounded"></div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="bg-white rounded-xl shadow-sm border">
// //       {/* Header */}
// //       <div className="p-6 border-b border-gray-200">
// //         <div className="flex items-center justify-between mb-4">
// //           <h3 className="text-lg font-semibold text-gray-900">Data Records</h3>
// //           <button
// //             onClick={exportToCSV}
// //             className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
// //           >
// //             <Download size={16} className="mr-2" />
// //             Export CSV
// //           </button>
// //         </div>
        
// //         {/* Search */}
// //         <div className="relative">
// //           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
// //           <input
// //             type="text"
// //             placeholder="Search data..."
// //             value={searchTerm}
// //             onChange={(e) => {
// //               setSearchTerm(e.target.value);
// //               setCurrentPage(1);
// //             }}
// //             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
// //           />
// //         </div>
// //       </div>

// //       {/* Table */}
// //       <div className="overflow-x-auto">
// //         <table className="w-full">
// //           <thead className="bg-gray-50 border-b border-gray-200">
// //             <tr>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                 Title
// //               </th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                 Sector
// //               </th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                 Topic
// //               </th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                 Region
// //               </th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                 Country
// //               </th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                 Intensity
// //               </th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                 Relevance
// //               </th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                 Likelihood
// //               </th>
// //             </tr>
// //           </thead>
// //           <tbody className="bg-white divide-y divide-gray-200">
// //             {currentData.map((item, index) => (
// //               <tr key={index} className="hover:bg-gray-50">
// //                 <td className="px-6 py-4 text-sm text-gray-900">
// //                   <div className="max-w-xs truncate" title={item.title}>
// //                     {item.title || 'N/A'}
// //                   </div>
// //                 </td>
// //                 <td className="px-6 py-4 text-sm text-gray-900">
// //                   <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
// //                     {item.sector || 'N/A'}
// //                   </span>
// //                 </td>
// //                 <td className="px-6 py-4 text-sm text-gray-900">
// //                   <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
// //                     {item.topic || 'N/A'}
// //                   </span>
// //                 </td>
// //                 <td className="px-6 py-4 text-sm text-gray-900">{item.region || 'N/A'}</td>
// //                 <td className="px-6 py-4 text-sm text-gray-900">{item.country || 'N/A'}</td>
// //                 <td className="px-6 py-4 text-sm text-gray-900">
// //                   <div className="flex items-center">
// //                     <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
// //                       <div
// //                         className="bg-blue-600 h-2 rounded-full"
// //                         style={{ width: `${Math.min((item.intensity || 0) * 10, 100)}%` }}
// //                       ></div>
// //                     </div>
// //                     <span className="text-sm font-medium">{item.intensity || 0}</span>
// //                   </div>
// //                 </td>
// //                 <td className="px-6 py-4 text-sm text-gray-900">
// //                   <div className="flex items-center">
// //                     <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
// //                       <div
// //                         className="bg-green-600 h-2 rounded-full"
// //                         style={{ width: `${Math.min((item.relevance || 0) * 20, 100)}%` }}
// //                       ></div>
// //                     </div>
// //                     <span className="text-sm font-medium">{item.relevance || 0}</span>
// //                   </div>
// //                 </td>
// //                 <td className="px-6 py-4 text-sm text-gray-900">
// //                   <div className="flex items-center">
// //                     <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
// //                       <div
// //                         className="bg-purple-600 h-2 rounded-full"
// //                         style={{ width: `${Math.min((item.likelihood || 0) * 20, 100)}%` }}
// //                       ></div>
// //                     </div>
// //                     <span className="text-sm font-medium">{item.likelihood || 0}</span>
// //                   </div>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>

// //       {/* Pagination */}
// //       <div className="px-6 py-3 border-t border-gray-200 bg-gray-50">
// //         <div className="flex items-center justify-between">
// //           <div className="text-sm text-gray-700">
// //             Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of {filteredData.length} results
// //           </div>
// //           <div className="flex items-center space-x-2">
// //             <button
// //               onClick={() => goToPage(currentPage - 1)}
// //               disabled={currentPage === 1}
// //               className="p-2 rounded-lg border border-gray-300 text-gray-500 hover:text-gray-700 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
// //             >
// //               <ChevronLeft size={16} />
// //             </button>
            
// //             <div className="flex space-x-1">
// //               {[...Array(Math.min(5, totalPages))].map((_, i) => {
// //                 const page = i + Math.max(1, currentPage - 2);
// //                 if (page > totalPages) return null;
// //                 return (
// //                   <button
// //                     key={page}
// //                     onClick={() => goToPage(page)}
// //                     className={`px-3 py-1 rounded-lg text-sm ${
// //                       currentPage === page
// //                         ? 'bg-blue-600 text-white'
// //                         : 'text-gray-700 hover:bg-gray-200'
// //                     }`}
// //                   >
// //                     {page}
// //                   </button>
// //                 );
// //               })}
// //             </div>

// //             <button
// //               onClick={() => goToPage(currentPage + 1)}
// //               disabled={currentPage === totalPages}
// //               className="p-2 rounded-lg border border-gray-300 text-gray-500 hover:text-gray-700 hover:border-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
// //             >
// //               <ChevronRight size={16} />
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default DataTable;