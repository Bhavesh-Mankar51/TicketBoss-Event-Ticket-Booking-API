const express = require("express");
const {
  reserveUser,
    cancelReservation,
    getEventSummary,
} = require("../controllers/reserve-controller");
const router = express.Router();
const authMiddleware = require("../middleware/auth-middleware");



router.post("/reservations", authMiddleware, reserveUser);
router.delete("/reservations/:reservationId", authMiddleware, cancelReservation);
router.get("/reservations", authMiddleware, getEventSummary);

module.exports = router;