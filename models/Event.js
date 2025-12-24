const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema(
  {
    eventId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    totalSeats: {
      type: Number,
      required: true,
      min: 0,
    },
    availableSeats: {
      type: Number,
      required: true,
      min: 0,
    },
    version: {
      type: Number,
      default: 0,
    },
  },
  { 
    timestamps: true,
    optimisticConcurrency: true  // Enables version-based concurrency control [web:12][web:15]
  }
);

module.exports = mongoose.model("Event", EventSchema);
