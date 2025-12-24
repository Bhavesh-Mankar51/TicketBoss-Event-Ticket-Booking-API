const Event = require("../models/Event");
const Reservation = require("../models/Reservation");
const User = require("../models/User");

const reserveUser = async (req, res) => {
  try {
    const { partnerId, seats } = req.body;

    

    if (!seats || seats <= 0 || seats > 10) {
      return res.status(400).json({
        error: "Seats must be between 1 and 10"
      });
    }

    const authUserId = req.userInfo?.userId;
    const authUserName = req.userInfo?.username;
    
    if (!authUserId) {
      return res.status(401).json({
        error: "User authentication required"
      });
    }

    if (partnerId && partnerId.toString() !== authUserName.toString()) {
      return res.status(403).json({
        error: "PartnerId must match your account username"
      });
    }


    const event = await Event.findOne({ eventId: "node-meetup-2025" });
    if (!event || event.availableSeats < seats) {
      return res.status(409).json({
        error: "Not enough seats left"
      });
    }

    
    event.availableSeats -= seats;
    await event.save();


    const reservation = new Reservation({
      userId: authUserId,        
      eventId: "node-meetup-2025",
      seats,
      status: "confirmed"
    });
    await reservation.save();

    res.status(201).json({
      reservationId: reservation._id.toString(),  
      seats,
      status: "confirmed"
    });

  } catch (error) {
    if (error.name === 'VersionError') {
      return res.status(409).json({
        error: "Not enough seats left"
      });
    }
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Some error occurred!"
    });
  }
};

const cancelReservation = async (req, res) => {
  try {
    const { reservationId } = req.params;
    const authUserId = req.userInfo?.userId;

    if (!authUserId) {
      return res.status(401).json({
        success: false,
        message: "User authentication required"
      });
    }

    
    const reservation = await Reservation.findOne({ 
      _id: reservationId, 
      userId: authUserId,  
      status: "confirmed" 
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: "Reservation not found or already cancelled"
      });
    }


    const event = await Event.findOne({ eventId: "node-meetup-2025" });
    if (!event) {
      return res.status(500).json({
        success: false,
        message: "Event not found"
      });
    }

    event.availableSeats += reservation.seats;
    await event.save();

  
    reservation.status = "cancelled";
    await reservation.save();


    res.status(204).send();

  } catch (error) {
    if (error.name === 'VersionError') {
      return res.status(409).json({
        success: false,
        message: "Event was modified by another operation"
      });
    }

    console.error(error);
    res.status(500).json({
      success: false,
      message: "Some error occurred!"
    });
  }
};


const getEventSummary = async (req, res) => {
  try {
 
    const eventd = await Event.findOne({ eventId: "node-meetup-2025" });
    if (!eventd) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }


    const reservationCount = await Reservation.countDocuments({
      eventId: "node-meetup-2025",
      status: "confirmed"
    });

   
    const bookedSeats = eventd.totalSeats - eventd.availableSeats;

    res.status(200).json({
      eventId: eventd.eventId,
      name: eventd.name,
      totalSeats: eventd.totalSeats,
      availableSeats: eventd.availableSeats,
      reservationCount,
      version: eventd.version
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Some error occurred!"
    });
  }
};

module.exports = {reserveUser, cancelReservation, getEventSummary};