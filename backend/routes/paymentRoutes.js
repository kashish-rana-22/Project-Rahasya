const express = require("express");
const Razorpay = require("razorpay");

const router = express.Router();

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});
console.log("RAZORPAY KEY:", process.env.RAZORPAY_KEY_ID);
router.post("/create-order", async (req, res) => {
    try {
        const options = {
            amount: 9900,
            currency: "INR",
            receipt: `chapter2_${Date.now()}`,
        };

        const order = await razorpay.orders.create(options);

        res.status(200).json({
            success: true,
            order,
        });

    } catch (error) {
        console.log("Razorpay order error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to create payment order",
        });
    }
});

module.exports = router;