const User = require("../models/User");
const jwt = require("jsonwebtoken");

// =========================
// SEND OTP
// =========================

exports.sendOTP = async (req, res) => {

  try {

    const { phone } = req.body;

    const user = await User.findOne({ phone });

    // Allow only registered users
    if (!user) {

      return res.status(404).json({
        message: "This mobile number is not registered with DigiRation."
      });

    }

    // Demo OTP
    user.otp = "1234";

    await user.save();

    res.json({
      message: "OTP sent successfully"
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error"
    });

  }

};

// =========================
// VERIFY OTP
// =========================

exports.verifyOTP = async (req, res) => {

  try {

    const { phone, otp } = req.body;

    const user = await User.findOne({ phone });

    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });

    }

    if (user.otp !== otp) {

      return res.status(400).json({
        message: "Invalid OTP"
      });

    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    res.json({
      message: "Login Success",
      token,
      user: {
        name: user.name,
        phone: user.phone,
        cardNumber: user.cardNumber,
        cardType: user.cardType,
        location: user.location,
        familyMembers: user.familyMembers,
        role: user.role,
      },
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error"
    });

  }

};