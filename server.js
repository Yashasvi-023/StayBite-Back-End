require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");

const connectDB = require("./db");

const app = express();
const authRoutes = require("./routes/authRoutes");
const restaurantRoutes = require("./routes/restaurantRoutes");
const hotelRoutes = require("./routes/hotelRoutes");
const adminRoutes = require("./routes/adminRoutes");




// Connect Database
connectDB();

// Middleware
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",   // We'll adjust if needed
    credentials: true
}));

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    cookie: {
        secure: false,
        maxAge: 1000 * 60 * 60 * 24
    }
}));

app.use("/api/auth", authRoutes);
app.use("/api/restaurant", restaurantRoutes);
app.use("/api/hotel", hotelRoutes);
app.use("/api/admin", adminRoutes);

// Test Route
app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "Backend is running 🚀"
    });

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`🚀 Server running on port ${PORT}`);

});


