require("dotenv").config();
const express = require("express");
const connectToDB = require("./database/db");
const authRoutes = require("./routes/auth-routes");
const adminRoutes = require("./routes/admin-routes");
const reserveRoutes = require("./routes/reserve-routes");
const seedEvent = require("./utils/seed");

const app = express();

const PORT = process.env.PORT || 3000;


connectToDB();

seedEvent();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/", reserveRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
