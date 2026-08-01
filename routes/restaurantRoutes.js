const express = require("express");

const RestaurantBooking = require("../models/RestaurantBooking");

const router = express.Router();

router.post("/", async (req, res) => {

    try {

        const booking = await RestaurantBooking.create(req.body);

        res.status(201).json({
            success: true,
            message: "Restaurant booking created successfully.",
            data: booking
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});

router.get("/", async (req, res) => {

    try {

        const bookings = await RestaurantBooking.find();

        res.status(200).json({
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

router.get("/:id", async (req, res) => {

    try {

        const booking = await RestaurantBooking.findById(req.params.id);

        if (!booking) {

            return res.status(404).json({
                success: false,
                message: "Booking not found."
            });

        }

        res.json({
            success: true,
            data: booking
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});

router.put("/:id", async (req, res) => {

    try {

        const booking = await RestaurantBooking.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!booking) {

            return res.status(404).json({
                success: false,
                message: "Booking not found."
            });

        }

        res.json({

            success: true,

            message: "Booking updated successfully.",

            data: booking

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});

router.patch("/:id/cancel", async (req, res) => {

    try {

        const booking = await RestaurantBooking.findByIdAndUpdate(

            req.params.id,

            {
                status: "Cancelled"
            },

            {
                new: true
            }

        );

        if (!booking) {

            return res.status(404).json({

                success: false,
                message: "Booking not found."

            });

        }
        if (booking.status === "Cancelled") {

            return res.status(400).json({

                success: false,
                message: "Booking is already cancelled."

            });

        }

        res.json({

            success: true,
            message: "Booking cancelled successfully.",
            data: booking

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});


module.exports = router;