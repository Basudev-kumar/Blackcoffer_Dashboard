import mongoose from 'mongoose';

const dataSchema = new mongoose.Schema({
  end_year: String,
  intensity: Number,
  sector: String,
  topic: String,
  insight: String,
  url: String,
  region: String,
  start_year: String,
  impact: String,
  added: String,
  published: String,
  country: String,
  city: String, // Assignment
  relevance: Number,
  pestle: String,
  source: String,
  swot: String, // Optional 
  title: String,
  likelihood: Number
}, { timestamps: true });

const Data = mongoose.model('Data', dataSchema);
export default Data;
