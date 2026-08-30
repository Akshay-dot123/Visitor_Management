const express = require("express");
const Visitor = require("../models/Visitor");
const authenticateToken = require("../middleware/authMiddleware");
const crypto = require('crypto')
const upload = require("../middleware/upload");
const router = express.Router();

const getPhotoUrl = (relativePath, req) => {
  if (!relativePath) return null;
  const cleanPath = relativePath.replace(/\\/g, "/");
  const baseUrl = process.env.BASE_URI;
  return `${baseUrl}/${cleanPath}`;
};

router.post("/", upload.single("photo"), async (req, res) => {
  try {
    const requestId = `VIS-${Date.now()}`;
    const visitor = await Visitor.create({
      ...req.body,
      requestId,
      qrCode: crypto.randomBytes(32).toString("hex"),
      photo: req.file ? req.file.path : null,
    });

    res.status(201).json({
      message: "Request submitted successfully",
      requestId: visitor.requestId,
      status: visitor.status,
      qrCode: visitor.qrCode,
      photo: visitor.photo
    });
  } catch (error) {
    console.log(error);
    res.status(400).json({
      message: "Failed to create visitor request",
      error: error.message,
    });
  }
});

router.get("/count", authenticateToken, async (req, res) => {
  try {
    const count = await Visitor.countDocuments();
    res.json({ totalVisitors: count });
  } catch (error) {
    console.log("error=====>", error);
    res.status(500).json({
      message: "Failed to get visitor count",
    });
  }
});

router.get("/pending/count", authenticateToken, async (req, res) => {
  try {
    const count = await Visitor.countDocuments({ status: "PENDING" });
    console.log("count====>", count)
    res.json({ pendingVisitors: count });
  } catch (error) {
    console.log("error=========>", error);
    res.status(500).json({
      message: "Failed to get pending visitor count",
    });
  }
});

router.get("/", authenticateToken, async (req, res) => {
  try {
    const visitors = await Visitor.find().sort({ createdAt: -1});
    res.json({visitors});
  } catch (error) {
    console.log("error==========>",error);
    res.status(500).json({
      message: "Failed to get visitors",
    });
  }
});

router.get("/qr/:requestId",authenticateToken, async (req, res) => {
  try {
    const { requestId } = req.params;
    const visitor = await Visitor.findOne({
      requestId: requestId
    });
    if (!visitor) {
      return res.status(404).json({
        message: "QR code is not valid"
      });
    }
    const photoUrl = getPhotoUrl(visitor.photo, req);
    res.json({
      visitor: {
        fullName: visitor.fullName,
        status: visitor.status,
        hostName: visitor.hostName,
        visitingCompany: visitor.visitingCompany,
        photoUrl: photoUrl,
      },
    });

  } catch (error) {
    console.log("error==============>",error);
    res.status(500).json({
      message: "Failed to retrieve visitor"
    });
  }
});

router.get("/status/:requestId", async (req, res) => {
  try {
    const visitor = await Visitor.findOne({
      requestId: req.params.requestId,
    });

    if (!visitor) {
      return res.status(404).json({
        message: "Visitor request not found",
      });
    }

    res.json({
      requestId: visitor.requestId,
      status: visitor.status,
      visitor: visitor.fullName,
      visitingCompany: visitor.visitingCompany,
      hostName: visitor.hostName,
      visitDate: visitor.visitDate,
      arrivalTime: visitor.arrivalTime,
    });

  } catch (error) {
    console.log("error=====>",error);
    res.status(500).json({
      message: "Failed to retrieve visitor status",
    });
  }
});

module.exports = router;