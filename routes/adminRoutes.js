const express = require("express");

const RestaurantBooking = require("../models/RestaurantBooking");
const HotelBooking = require("../models/HotelBooking");

const router = express.Router();


// Get all pending restaurant bookings
router.get("/restaurant/pending", async (req, res) => {
    try {

        const bookings = await RestaurantBooking.find({
            status: "Pending"
        });

        res.json({
            success: true,
            count: bookings.length,
            data: bookings
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
});


// Get all pending hotel bookings
router.get("/hotel/pending", async (req, res) => {
    try {

        const bookings = await HotelBooking.find({
            status: "Pending"
        });

        res.json({
            success: true,
            count: bookings.length,
            data: bookings
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
});


// Accept Restaurant Booking
router.patch("/restaurant/:id/accept", async (req, res) => {
    try {

        const booking = await RestaurantBooking.findByIdAndUpdate(
            req.params.id,
            { status: "Accepted" },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found."
            });
        }

        res.json({
            success: true,
            message: "Restaurant booking accepted.",
            data: booking
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
});


// Reject Restaurant Booking
router.patch("/restaurant/:id/reject", async (req, res) => {
    try {

        const booking = await RestaurantBooking.findByIdAndUpdate(
            req.params.id,
            { status: "Rejected" },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found."
            });
        }

        res.json({
            success: true,
            message: "Restaurant booking rejected.",
            data: booking
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
});


// Accept Hotel Booking
router.patch("/hotel/:id/accept", async (req, res) => {
    try {

        const booking = await HotelBooking.findByIdAndUpdate(
            req.params.id,
            { status: "Accepted" },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found."
            });
        }

        res.json({
            success: true,
            message: "Hotel booking accepted.",
            data: booking
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
});


// Reject Hotel Booking
router.patch("/hotel/:id/reject", async (req, res) => {
    try {

        const booking = await HotelBooking.findByIdAndUpdate(
            req.params.id,
            { status: "Rejected" },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found."
            });
        }

        res.json({
            success: true,
            message: "Hotel booking rejected.",
            data: booking
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
});

module.exports = router;