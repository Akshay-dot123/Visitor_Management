const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
  {
    requestId: {
      type: String,
      unique: true,
      required: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    photo: {
      type: String,
      default: null
    },
    email: {
      type: String,
      lowercase: true,
    },
    from: {
      type: String,
      required: true,
    },
    visitingCompany: {
      type: String,
      required: true,
    },
    hostName: {
      type: String,
      required: true,
    },
    purpose: {
      type: String,
      required: true,
    },
    visitDate: {
      type: String,
      required: true,
    },
    arrivalTime: {
      type: String,
      required: true,
    },
    duration: {
      type: String,
      required: true,
    },
    entryGate: {
      type: String,
      required: true,
    },
    idType: {
      type: String,
      required: true,
    },
    idNumber: {
      type: String,
      required: true,
    },
    qrCode: {
      type: String,
      default: null
    },
    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "CHECKED_IN", "CHECKED_OUT"],
      default: "APPROVED",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Visitor", visitorSchema);