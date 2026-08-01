const express = require("express");

const HotelBooking = require("../models/HotelBooking");

const router = express.Router();

// Create Hotel Booking
router.post("/", async (req, res) => {

    try {

        const booking = await HotelBooking.create(req.body);

        res.status(201).json({

            success: true,
            message: "Hotel booking created successfully.",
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

// Get All Hotel Bookings
router.get("/", async (req, res) => {

    try {

        const bookings = await HotelBooking.find();

        res.json({

            success: true,
            count: bookings.length,
            data: bookings

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});

// Get One Hotel Booking
router.get("/:id", async (req, res) => {

    try {

        const booking = await HotelBooking.findById(req.params.id);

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

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});

// Update Hotel Booking
router.put("/:id", async (req, res) => {

    try {

        const booking = await HotelBooking.findByIdAndUpdate(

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

    }

    catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});

// Cancel Hotel Booking
router.patch("/:id/cancel", async (req, res) => {

    try {

        const booking = await HotelBooking.findById(req.params.id);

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

        booking.status = "Cancelled";

        await booking.save();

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