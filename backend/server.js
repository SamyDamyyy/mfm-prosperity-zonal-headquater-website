const express = require("express");
const cors = require("cors");
const homeRoutes = require("./routes/homeRoutes");
const aboutRoutes = require("./routes/aboutRoutes");
const activitiesRoutes = require("./routes/activitiesRoutes");
const announcementsRoutes = require("./routes/announcementsRoutes");
const departmentsRoutes = require("./routes/departmentsRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const donationsRoutes = require("./routes/donationsRoutes");
const contactRoutes = require("./routes/contactRoutes");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/home", homeRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/activities", activitiesRoutes);
app.use("/api/announcements", announcementsRoutes);
app.use("/api/departments", departmentsRoutes);
app.use("/api/gallery", require("./routes/galleryRoutes"));
app.use("/api/donations", donationsRoutes);
app.use("/api/contact", contactRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to MFM Prosperity Zonal Headquarters Website API"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});