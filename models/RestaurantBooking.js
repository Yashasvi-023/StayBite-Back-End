const mongoose = require("mongoose");

const restaurantBookingSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    customerName: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    bookingDate: {
        type: Date,
        required: true
    },

    bookingTime: {
        type: String,
        required: true
    },

    guests: {
        type: Number,
        required: true
    },

    seatingPreference: {
        type: String,
        enum: ["Indoor", "Outdoor", "Window", "Private Cabin"],
        default: "Indoor"
    },

    mealPreference: {
        type: String,
        enum: ["Veg", "Non-Veg", "Vegan", "Jain"],
        default: "Veg"
    },

    occasion: {
        type: String,
        enum: [
            "None",
            "Birthday",
            "Anniversary",
            "Business Meeting",
            "Date"
        ],
        default: "None"
    },

    specialRequests: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: [
            "Pending",
            "Accepted",
            "Rejected",
            "Cancelled",
            "Completed"
        ],
        default: "Pending"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "RestaurantBooking",
    restaurantBookingSchema
);