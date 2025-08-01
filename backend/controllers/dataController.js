import Data from '../models/Data.js';

export const getFilteredData = async (req, res) => {
  try {
    const [
      endYears,
      topics,
      sectors,
      regions,
      pestles,
      sources,
      countries
    ] = await Promise.all([
      Data.distinct('end_year'),
      Data.distinct('topic'),
      Data.distinct('sector'),
      Data.distinct('region'),
      Data.distinct('pestle'),
      Data.distinct('source'),
      Data.distinct('country')
    ]);

    res.json({
      endYears: endYears.filter(Boolean),
      topics: topics.filter(Boolean),
      sectors: sectors.filter(Boolean),
      regions: regions.filter(Boolean),
      pestles: pestles.filter(Boolean),
      sources: sources.filter(Boolean),
      countries: countries.filter(Boolean)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/filters
export const getFilterOptions = async (req, res) => {
  try {
    const keys = ['end_year', 'topic', 'sector', 'region', 'pestle', 'source', 'country'];
    const results = await Promise.all(keys.map(k => Data.distinct(k)));
    const response = {};
    keys.forEach((k, i) => {
      response[k] = results[i].filter(Boolean).sort();
    });
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Helper function to build match filter
const buildMatchFilter = (queryFilters) => {
  const matchFilter = {};
  
  Object.entries(queryFilters).forEach(([key, value]) => {
    if (value && value !== '') {
      if (typeof value === 'object' && value.$in) {
        // Handle array filters
        matchFilter[key] = { $in: value.$in };
      } else if (Array.isArray(value)) {
        // Handle direct array
        matchFilter[key] = { $in: value };
      } else {
        // Handle single value
        matchFilter[key] = value;
      }
    }
  });
  
  return matchFilter;
};

// GET /api/analytics
export const getAnalytics = async (req, res) => {
  try {
    const queryFilters = req.query.filter ? JSON.parse(req.query.filter) : {};
    const matchFilter = buildMatchFilter(queryFilters);

    // Log the filter for debugging
    console.log('Applied filters:', matchFilter);

    const [intensityBySector, topicsDistribution, regionalAnalysis, yearlyTrend] = await Promise.all([
      // Intensity by Sector
      Data.aggregate([
        { $match: { ...matchFilter, intensity: { $exists: true, $ne: null } } },
        { 
          $group: { 
            _id: '$sector', 
            avgIntensity: { $avg: '$intensity' }, 
            count: { $sum: 1 },
            maxIntensity: { $max: '$intensity' },
            minIntensity: { $min: '$intensity' }
          } 
        },
        { $match: { _id: { $ne: null, $ne: '' } } },
        { $sort: { avgIntensity: -1 } },
        { $limit: 15 }
      ]),

      // Topics Distribution
      Data.aggregate([
        { $match: { ...matchFilter, topic: { $exists: true, $ne: null, $ne: '' } } },
        { 
          $group: { 
            _id: '$topic', 
            count: { $sum: 1 }, 
            avgRelevance: { $avg: '$relevance' },
            avgLikelihood: { $avg: '$likelihood' }
          } 
        },
        { $sort: { count: -1 } },
        { $limit: 12 }
      ]),

      // Regional Analysis
      Data.aggregate([
        { $match: { ...matchFilter, region: { $exists: true, $ne: null, $ne: '' } } },
        { 
          $group: {
            _id: '$region',
            avgIntensity: { $avg: '$intensity' },
            avgLikelihood: { $avg: '$likelihood' },
            avgRelevance: { $avg: '$relevance' },
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1 } },
        { $limit: 10 }
      ]),

      // Yearly Trend
      Data.aggregate([
        { 
          $match: { 
            ...matchFilter, 
            end_year: { $ne: '', $exists: true, $ne: null },
            $expr: { $regexMatch: { input: '$end_year', regex: /^\d{4}$/ } }
          } 
        },
        { 
          $group: {
            _id: '$end_year',
            avgIntensity: { $avg: '$intensity' },
            avgRelevance: { $avg: '$relevance' },
            avgLikelihood: { $avg: '$likelihood' },
            count: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } },
        { $limit: 20 }
      ])
    ]);

    res.json({ 
      intensityBySector, 
      topicsDistribution, 
      regionalAnalysis, 
      yearlyTrend,
      appliedFilters: matchFilter,
      totalResults: {
        sectors: intensityBySector.length,
        topics: topicsDistribution.length,
        regions: regionalAnalysis.length,
        years: yearlyTrend.length
      }
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: error.message });
  }
};

// GET /api/data - Get all data with optional filters
export const getAllData = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 100, 
      sortBy = 'added', 
      sortOrder = 'desc',
      ...filters 
    } = req.query;

    const matchFilter = buildMatchFilter(filters);
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const [data, total] = await Promise.all([
      Data.find(matchFilter)
        .sort(sortOptions)
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Data.countDocuments(matchFilter)
    ]);

    res.json({
      data,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total,
        limit: parseInt(limit)
      },
      filters: matchFilter
    });
  } catch (error) {
    console.error('Get all data error:', error);
    res.status(500).json({ error: error.message });
  }
};

// POST /api/data
export const addNewData = async (req, res) => {
  try {
    const newData = new Data(req.body);
    const saved = await newData.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// GET /api/summary - Get dashboard summary statistics
export const getSummaryStats = async (req, res) => {
  try {
    const queryFilters = req.query.filter ? JSON.parse(req.query.filter) : {};
    const matchFilter = buildMatchFilter(queryFilters);

    const [
      totalRecords,
      avgIntensity,
      avgRelevance,
      avgLikelihood,
      topSector,
      topTopic,
      topRegion
    ] = await Promise.all([
      Data.countDocuments(matchFilter),
      
      Data.aggregate([
        { $match: { ...matchFilter, intensity: { $exists: true, $ne: null } } },
        { $group: { _id: null, avg: { $avg: '$intensity' } } }
      ]),
      
      Data.aggregate([
        { $match: { ...matchFilter, relevance: { $exists: true, $ne: null } } },
        { $group: { _id: null, avg: { $avg: '$relevance' } } }
      ]),
      
      Data.aggregate([
        { $match: { ...matchFilter, likelihood: { $exists: true, $ne: null } } },
        { $group: { _id: null, avg: { $avg: '$likelihood' } } }
      ]),

      Data.aggregate([
        { $match: { ...matchFilter, sector: { $exists: true, $ne: null, $ne: '' } } },
        { $group: { _id: '$sector', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 1 }
      ]),

      Data.aggregate([
        { $match: { ...matchFilter, topic: { $exists: true, $ne: null, $ne: '' } } },
        { $group: { _id: '$topic', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 1 }
      ]),

      Data.aggregate([
        { $match: { ...matchFilter, region: { $exists: true, $ne: null, $ne: '' } } },
        { $group: { _id: '$region', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 1 }
      ])
    ]);

    res.json({
      totalRecords,
      averages: {
        intensity: avgIntensity[0]?.avg || 0,
        relevance: avgRelevance[0]?.avg || 0,
        likelihood: avgLikelihood[0]?.avg || 0
      },
      topCategories: {
        sector: topSector[0] || null,
        topic: topTopic[0] || null,
        region: topRegion[0] || null
      }
    });
  } catch (error) {
    console.error('Summary stats error:', error);
    res.status(500).json({ error: error.message });
  }
};





















// import Data from '../models/Data.js';

// GET /api/data with optional filters comment it error in this code
// export const getFilteredData = async (req, res) => {
//   try {
//     const filters = req.query;
//     const query = {};
//     for (let key in filters) {
//       if (filters[key]) {
//         query[key] = new RegExp(filters[key], 'i');
//       }
//     }
//     const data = await Data.find(query);
//     res.json(data);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };


// export const getFilteredData = async (req, res) => {
//   try {
//     const [
//       endYears,
//       topics,
//       sectors,
//       regions,
//       pestles,
//       sources,
//       countries
//     ] = await Promise.all([
//       Data.distinct('end_year'),
//       Data.distinct('topic'),
//       Data.distinct('sector'),
//       Data.distinct('region'),
//       Data.distinct('pestle'),
//       Data.distinct('source'),
//       Data.distinct('country')
//     ]);

//     res.json({
//       endYears: endYears.filter(Boolean),
//       topics: topics.filter(Boolean),
//       sectors: sectors.filter(Boolean),
//       regions: regions.filter(Boolean),
//       pestles: pestles.filter(Boolean),
//       sources: sources.filter(Boolean),
//       countries: countries.filter(Boolean)
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // GET /api/filters
// export const getFilterOptions = async (req, res) => {
//   try {
//     const keys = ['end_year', 'topic', 'sector', 'region', 'pestle', 'source', 'country'];
//     const results = await Promise.all(keys.map(k => Data.distinct(k)));
//     const response = {};
//     keys.forEach((k, i) => {
//       response[k] = results[i].filter(Boolean);
//     });
//     res.json(response);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // GET /api/analytics
// export const getAnalytics = async (req, res) => {
//   try {
//     const matchFilter = req.query.filter ? JSON.parse(req.query.filter) : {};

//     const intensityBySector = await Data.aggregate([
//       { $match: matchFilter },
//       { $group: { _id: '$sector', avgIntensity: { $avg: '$intensity' }, count: { $sum: 1 } } },
//       { $sort: { avgIntensity: -1 } }
//     ]);

//     const topicsDistribution = await Data.aggregate([
//       { $match: matchFilter },
//       { $group: { _id: '$topic', count: { $sum: 1 }, avgRelevance: { $avg: '$relevance' } } },
//       { $sort: { count: -1 } },
//       { $limit: 10 }
//     ]);

//     const regionalAnalysis = await Data.aggregate([
//       { $match: matchFilter },
//       { $group: {
//         _id: '$region',
//         avgIntensity: { $avg: '$intensity' },
//         avgLikelihood: { $avg: '$likelihood' },
//         count: { $sum: 1 }
//       }},
//       { $sort: { count: -1 } }
//     ]);

//     const yearlyTrend = await Data.aggregate([
//       { $match: { ...matchFilter, end_year: { $ne: '', $exists: true } } },
//       { $group: {
//         _id: '$end_year',
//         avgIntensity: { $avg: '$intensity' },
//         avgRelevance: { $avg: '$relevance' },
//         count: { $sum: 1 }
//       }},
//       { $sort: { _id: 1 } }
//     ]);

//     res.json({ intensityBySector, topicsDistribution, regionalAnalysis, yearlyTrend });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// // POST /api/data
// export const addNewData = async (req, res) => {
//   try {
//     const newData = new Data(req.body);
//     const saved = await newData.save();
//     res.status(201).json(saved);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// };
