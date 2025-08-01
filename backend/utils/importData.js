import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import Data from '../models/Data.js';
import connectDB from '../config/db.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    const dataPath = path.join(path.resolve(), 'data', './jsondata.json');
    const raw = fs.readFileSync(dataPath);
    const jsonData = JSON.parse(raw);

    await Data.deleteMany();
    await Data.insertMany(jsonData);

    console.log('✅ Data imported successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Failed to import data:', error);
    process.exit(1);
  }
};

importData();
