import mongoose from "mongoose";

const trafficSchema = new mongoose.Schema({
  ip: String,
  page: String,
  visitTime: { type: Date, default: Date.now },
});

export default mongoose.model("Traffic", trafficSchema);
