// Enhanced download utilities with PDF support and fixed Excel functionality
import * as XLSX from 'xlsx';

// Download utilities for exporting data
export const downloadCSV = (data, filename) => {
  if (!data || data.length === 0) {
    alert('No data available to download');
    return;
  }

  // Get all unique keys from the data
  const headers = [...new Set(data.flatMap(Object.keys))];
  
  // Create CSV content
  const csvContent = [
    headers.join(','), // Header row
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        // Handle null/undefined values and escape commas
        if (value === null || value === undefined) return '';
        if (typeof value === 'string' && value.includes(',')) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Fixed Excel download using proper XLSX library
export const downloadExcel = async (data, filename) => {
  try {
    if (!data || data.length === 0) {
      alert('No data available to download');
      return;
    }

    // Create a new workbook
    const workbook = XLSX.utils.book_new();
    
    // Convert data to worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Analytics Data');
    
    // Generate Excel file and download
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading Excel file:', error);
    // Fallback to CSV
    alert('Excel download failed. Downloading as CSV instead.');
    downloadCSV(data, filename);
  }
};

export const downloadJSON = (data, filename) => {
  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.json`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// PDF download functionality
export const downloadPDF = async (analyticsData, filters, filename) => {
  try {
    // Create a simple HTML structure for PDF generation
    const htmlContent = generatePDFHTML(analyticsData, filters);
    
    // Create a new window for PDF generation
    const printWindow = window.open('', '_blank');
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    
    // Wait for content to load, then print
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
    };
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('PDF generation failed. Please try again.');
  }
};

// Generate HTML content for PDF
const generatePDFHTML = (analyticsData, filters) => {
  const currentDate = new Date().toLocaleDateString();
  const currentTime = new Date().toLocaleTimeString();
  
  const activeFilters = Object.entries(filters)
    .filter(([_, values]) => Array.isArray(values) && values.length > 0)
    .map(([key, values]) => `${key}: ${values.join(', ')}`)
    .join('<br>');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Blackcoffer Analytics Report</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 20px;
          line-height: 1.6;
          color: #333;
        }
        .header {
          text-align: center;
          border-bottom: 2px solid #3B82F6;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .header h1 {
          color: #3B82F6;
          margin: 0;
          font-size: 28px;
        }
        .header p {
          margin: 10px 0 0 0;
          color: #666;
        }
        .metadata {
          background: #f8f9fa;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 30px;
        }
        .metadata h3 {
          margin-top: 0;
          color: #3B82F6;
        }
        .section {
          margin-bottom: 40px;
          page-break-inside: avoid;
        }
        .section h2 {
          color: #3B82F6;
          border-bottom: 1px solid #ddd;
          padding-bottom: 10px;
        }
        .data-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 15px;
        }
        .data-table th,
        .data-table td {
          border: 1px solid #ddd;
          padding: 8px;
          text-align: left;
        }
        .data-table th {
          background-color: #f2f2f2;
          font-weight: bold;
        }
        .data-table tr:nth-child(even) {
          background-color: #f9f9f9;
        }
        .summary-stats {
          display: flex;
          justify-content: space-around;
          margin: 20px 0;
        }
        .stat-card {
          text-align: center;
          padding: 15px;
          background: #f8f9fa;
          border-radius: 8px;
          min-width: 120px;
        }
        .stat-number {
          font-size: 24px;
          font-weight: bold;
          color: #3B82F6;
        }
        .stat-label {
          font-size: 12px;
          color: #666;
          margin-top: 5px;
        }
        @media print {
          body { margin: 0; }
          .section { page-break-inside: avoid; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>📊 Blackcoffer Analytics Report</h1>
        <p>Comprehensive Data Analysis Dashboard</p>
      </div>

      <div class="metadata">
        <h3>📋 Report Information</h3>
        <p><strong>Generated:</strong> ${currentDate} at ${currentTime}</p>
        <p><strong>Active Filters:</strong><br>${activeFilters || 'None'}</p>
      </div>

      <div class="summary-stats">
        <div class="stat-card">
          <div class="stat-number">${analyticsData.intensityBySector?.length || 0}</div>
          <div class="stat-label">Sectors</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${analyticsData.topicsDistribution?.length || 0}</div>
          <div class="stat-label">Topics</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${analyticsData.regionalAnalysis?.length || 0}</div>
          <div class="stat-label">Regions</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${analyticsData.yearlyTrend?.length || 0}</div>
          <div class="stat-label">Years</div>
        </div>
      </div>

      ${generateSectionHTML('🏭 Intensity by Sector', analyticsData.intensityBySector, [
        { key: '_id', label: 'Sector' },
        { key: 'avgIntensity', label: 'Avg Intensity' },
        { key: 'count', label: 'Records' }
      ])}

      ${generateSectionHTML('📈 Topics Distribution', analyticsData.topicsDistribution, [
        { key: '_id', label: 'Topic' },
        { key: 'count', label: 'Count' },
        { key: 'avgRelevance', label: 'Avg Relevance' }
      ])}

      ${generateSectionHTML('🌍 Regional Analysis', analyticsData.regionalAnalysis, [
        { key: '_id', label: 'Region' },
        { key: 'count', label: 'Records' },
        { key: 'avgIntensity', label: 'Avg Intensity' },
        { key: 'avgLikelihood', label: 'Avg Likelihood' },
        { key: 'avgRelevance', label: 'Avg Relevance' }
      ])}

      ${generateSectionHTML('📅 Yearly Trends', analyticsData.yearlyTrend, [
        { key: '_id', label: 'Year' },
        { key: 'count', label: 'Records' },
        { key: 'avgIntensity', label: 'Avg Intensity' },
        { key: 'avgRelevance', label: 'Avg Relevance' }
      ])}

      <div style="margin-top: 50px; text-align: center; color: #666; font-size: 12px;">
        <p>Generated by Blackcoffer Data Visualization Dashboard</p>
        <p>Built with React, Chart.js, and MongoDB</p>
      </div>
    </body>
    </html>
  `;
};

const generateSectionHTML = (title, data, columns) => {
  if (!data || data.length === 0) {
    return `
      <div class="section">
        <h2>${title}</h2>
        <p>No data available for this section.</p>
      </div>
    `;
  }

  const tableRows = data.slice(0, 20).map(item => `
    <tr>
      ${columns.map(col => `<td>${formatValue(item[col.key])}</td>`).join('')}
    </tr>
  `).join('');

  return `
    <div class="section">
      <h2>${title}</h2>
      <table class="data-table">
        <thead>
          <tr>
            ${columns.map(col => `<th>${col.label}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${tableRows}
        </tbody>
      </table>
      ${data.length > 20 ? `<p><em>Showing top 20 of ${data.length} records</em></p>` : ''}
    </div>
  `;
};

const formatValue = (value) => {
  if (value === null || value === undefined) return 'N/A';
  if (typeof value === 'number') {
    return value % 1 === 0 ? value.toString() : value.toFixed(2);
  }
  return value.toString();
};

// Generate comprehensive report data
export const generateReportData = (analyticsData, filters) => {
  const reportData = {
    generatedAt: new Date().toISOString(),
    appliedFilters: filters,
    summary: {
      totalSectors: analyticsData.intensityBySector?.length || 0,
      totalTopics: analyticsData.topicsDistribution?.length || 0,
      totalRegions: analyticsData.regionalAnalysis?.length || 0,
      totalYears: analyticsData.yearlyTrend?.length || 0
    },
    data: {
      intensityBySector: analyticsData.intensityBySector || [],
      topicsDistribution: analyticsData.topicsDistribution || [],
      regionalAnalysis: analyticsData.regionalAnalysis || [],
      yearlyTrend: analyticsData.yearlyTrend || []
    }
  };

  return reportData;
};

// Flatten data for CSV/Excel export
export const flattenAnalyticsData = (analyticsData) => {
  const flattened = [];

  // Add sector data
  analyticsData.intensityBySector?.forEach(item => {
    flattened.push({
      category: 'Sector',
      name: item._id,
      value: item.avgIntensity,
      count: item.count,
      metric: 'Average Intensity',
      avgIntensity: item.avgIntensity,
      avgRelevance: item.avgRelevance || null,
      avgLikelihood: item.avgLikelihood || null
    });
  });

  // Add topics data
  analyticsData.topicsDistribution?.forEach(item => {
    flattened.push({
      category: 'Topic',
      name: item._id,
      value: item.count,
      count: item.count,
      metric: 'Count',
      avgIntensity: item.avgIntensity || null,
      avgRelevance: item.avgRelevance || null,
      avgLikelihood: item.avgLikelihood || null
    });
  });

  // Add regional data
  analyticsData.regionalAnalysis?.forEach(item => {
    flattened.push({
      category: 'Region',
      name: item._id,
      value: item.count,
      count: item.count,
      metric: 'Count',
      avgIntensity: item.avgIntensity || null,
      avgLikelihood: item.avgLikelihood || null,
      avgRelevance: item.avgRelevance || null
    });
  });

  // Add yearly data
  analyticsData.yearlyTrend?.forEach(item => {
    flattened.push({
      category: 'Year',
      name: item._id,
      value: item.count,
      count: item.count,
      metric: 'Count',
      avgIntensity: item.avgIntensity || null,
      avgRelevance: item.avgRelevance || null,
      avgLikelihood: item.avgLikelihood || null
    });
  });

  return flattened;
};


































// // Download utilities for exporting data
// export const downloadCSV = (data, filename) => {
//   if (!data || data.length === 0) {
//     alert('No data available to download');
//     return;
//   }

//   // Get all unique keys from the data
//   const headers = [...new Set(data.flatMap(Object.keys))];
  
//   // Create CSV content
//   const csvContent = [
//     headers.join(','), // Header row
//     ...data.map(row => 
//       headers.map(header => {
//         const value = row[header];
//         // Handle null/undefined values and escape commas
//         if (value === null || value === undefined) return '';
//         if (typeof value === 'string' && value.includes(',')) {
//           return `"${value.replace(/"/g, '""')}"`;
//         }
//         return value;
//       }).join(',')
//     )
//   ].join('\n');

//   // Create and download file
//   const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//   const link = document.createElement('a');
//   const url = URL.createObjectURL(blob);
//   link.setAttribute('href', url);
//   link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
//   link.style.visibility = 'hidden';
//   document.body.appendChild(link);
//   link.click();
//   document.body.removeChild(link);
// };

// export const downloadExcel = async (data, filename) => {
//   try {
//     // Create workbook data
//     const worksheetData = [
//       // Header row
//       Object.keys(data[0] || {}),
//       // Data rows
//       ...data.map(row => Object.values(row))
//     ];

//     // Simple Excel-compatible format (actually CSV with .xlsx extension)
//     const csvContent = worksheetData.map(row => 
//       row.map(cell => {
//         if (cell === null || cell === undefined) return '';
//         if (typeof cell === 'string' && cell.includes(',')) {
//           return `"${cell.replace(/"/g, '""')}"`;
//         }
//         return cell;
//       }).join(',')
//     ).join('\n');

//     const blob = new Blob([csvContent], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
//     const link = document.createElement('a');
//     const url = URL.createObjectURL(blob);
//     link.setAttribute('href', url);
//     link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
//     link.style.visibility = 'hidden';
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   } catch (error) {
//     console.error('Error downloading Excel file:', error);
//     // Fallback to CSV
//     downloadCSV(data, filename);
//   }
// };

// export const downloadJSON = (data, filename) => {
//   const jsonContent = JSON.stringify(data, null, 2);
//   const blob = new Blob([jsonContent], { type: 'application/json' });
//   const link = document.createElement('a');
//   const url = URL.createObjectURL(blob);
//   link.setAttribute('href', url);
//   link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.json`);
//   link.style.visibility = 'hidden';
//   document.body.appendChild(link);
//   link.click();
//   document.body.removeChild(link);
// };

// // Generate comprehensive report data
// export const generateReportData = (analyticsData, filters) => {
//   const reportData = {
//     generatedAt: new Date().toISOString(),
//     appliedFilters: filters,
//     summary: {
//       totalSectors: analyticsData.intensityBySector?.length || 0,
//       totalTopics: analyticsData.topicsDistribution?.length || 0,
//       totalRegions: analyticsData.regionalAnalysis?.length || 0,
//       totalYears: analyticsData.yearlyTrend?.length || 0
//     },
//     data: {
//       intensityBySector: analyticsData.intensityBySector || [],
//       topicsDistribution: analyticsData.topicsDistribution || [],
//       regionalAnalysis: analyticsData.regionalAnalysis || [],
//       yearlyTrend: analyticsData.yearlyTrend || []
//     }
//   };

//   return reportData;
// };

// // Flatten data for CSV/Excel export
// export const flattenAnalyticsData = (analyticsData) => {
//   const flattened = [];

//   // Add sector data
//   analyticsData.intensityBySector?.forEach(item => {
//     flattened.push({
//       category: 'Sector',
//       name: item._id,
//       value: item.avgIntensity,
//       count: item.count,
//       metric: 'Average Intensity'
//     });
//   });

//   // Add topics data
//   analyticsData.topicsDistribution?.forEach(item => {
//     flattened.push({
//       category: 'Topic',
//       name: item._id,
//       value: item.count,
//       count: item.count,
//       metric: 'Count',
//       avgRelevance: item.avgRelevance
//     });
//   });

//   // Add regional data
//   analyticsData.regionalAnalysis?.forEach(item => {
//     flattened.push({
//       category: 'Region',
//       name: item._id,
//       value: item.count,
//       count: item.count,
//       metric: 'Count',
//       avgIntensity: item.avgIntensity,
//       avgLikelihood: item.avgLikelihood,
//       avgRelevance: item.avgRelevance
//     });
//   });

//   // Add yearly data
//   analyticsData.yearlyTrend?.forEach(item => {
//     flattened.push({
//       category: 'Year',
//       name: item._id,
//       value: item.count,
//       count: item.count,
//       metric: 'Count',
//       avgIntensity: item.avgIntensity,
//       avgRelevance: item.avgRelevance,
//       avgLikelihood: item.avgLikelihood
//     });
//   });

//   return flattened;
// };