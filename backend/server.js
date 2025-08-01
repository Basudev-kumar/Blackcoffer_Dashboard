import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import connectDB from './config/db.js';
import rateLimit from 'express-rate-limit';
import dataRoutes from './routes/dataRoutes.js';

dotenv.config();

const app = express();




// Additional start add
// Security
app.use(helmet());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,   // minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many requests, please try again later.'
});
app.use(limiter);

// additional end here

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', dataRoutes);

// Port
const PORT = process.env.PORT || 5000;

// Connect to MongoDB and start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on PORT :${PORT}`);
      console.log(`🔗 API: http://localhost:${PORT}/api`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to connect to MongoDB:', err.message);
    process.exit(1); // Optional: stop app if DB fails
  });

// end here


































// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import helmet from 'helmet';
// import connectDB from './config/db.js';
// import rateLimit from 'express-rate-limit';
// import dataRoutes from './routes/dataRoutes.js';

// dotenv.config();

// // Basic environment validation
// if (!process.env.MONGODB_URI) {
//   console.error('❌ MONGODB_URI not configured in .env');
//   process.exit(1);
// }

// const app = express();

// // ===== SECURITY MIDDLEWARE =====
// app.use(helmet()); // Basic security headers
// app.use(cors({
//   origin: process.env.FRONTEND_URL || 'http://localhost:5173'
// }));

// // Rate limiting - 100 requests per 15 minutes
// app.use(rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 100,
//   standardHeaders: true,
//   legacyHeaders: false,
//   message: 'Too many requests, please try again later.'
// }));

// // ===== APPLICATION MIDDLEWARE =====
// app.use(express.json()); // Body parser

// // ===== ROUTES =====
// app.use('/api', dataRoutes);

// // ===== SERVER STARTUP =====
// const PORT = process.env.PORT || 5000;
// connectDB()
//   .then(() => {
//     app.listen(PORT, () => {
//       console.log(`\n🚀 Server running on PORT: ${PORT}`);
//       console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
//       console.log(`🌐 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'}\n`);
//     });
//   })
//   .catch((err) => {
//     console.error('❌ Failed to connect to MongoDB:', err.message);
//     process.exit(1);
//   });