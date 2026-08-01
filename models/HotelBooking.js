const mongoose = require("mongoose");

const hotelBookingSchema = new mongoose.Schema(
{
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

    checkInDate: {
        type: Date,
        required: true
    },

    checkOutDate: {
        type: Date,
        required: true
    },

    guests: {
        type: Number,
        required: true
    },

    rooms: {
        type: Number,
        required: true
    },

    roomType: {
        type: String,
        required: true
    },

    roomView: {
        type: String,
        default: "No Preference"
    },

    breakfastIncluded: {
        type: Boolean,
        default: false
    },

    specialRequests: {
        type: String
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

},
{
    timestamps: true
});

module.exports = mongoose.model("HotelBooking", hotelBookingSchema);