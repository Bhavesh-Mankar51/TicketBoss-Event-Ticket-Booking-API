const mongoose = require("mongoose");
const Event = require("../models/Event"); 

const seedEvents = async () => {
  try {
    
    const existingEvent = await Event.findOne({ eventId: "node-meetup-2025" });
    
    if (existingEvent) {
      console.log("Seed Event already exists, skipping seed ...");
      return;
    }

   
    console.log("No existing event found, creating new one...");
    
    await Event.deleteOne({ eventId: "node-meetup-2025" }); 
    console.log("Cleared any partial event");

    const eventData = {
      eventId: "node-meetup-2025",
      name: "Node.js Meet-up",
      totalSeats: 500,
      availableSeats: 500,
      version: 0
    };

    const event = new Event(eventData);
    await event.save();

    console.log("Event seeded successfully!");
    console.log("Event Data:", {
      id: event._id,
      eventId: event.eventId,
      name: event.name,
      totalSeats: event.totalSeats,
      availableSeats: event.availableSeats,
      version: event.version,
      createdAt: event.createdAt
    });

  } catch (error) {
    console.error("Seed failed:", error.message);
    throw error; 
  }
};

module.exports = seedEvents;
