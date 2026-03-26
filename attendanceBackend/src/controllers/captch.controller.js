const { createCanvas } = require('canvas');
const db = require("../models");
const bcrypt = require("bcryptjs");

const captchaModel = db.captchaModel;

const generateCaptcha = async (req, res) => {
    try {
        const canvas = createCanvas(200, 60);
        const ctx = canvas.getContext('2d');

        // Background color
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Random lines
        const no_of_lines = Math.floor(Math.random() * 4) + 3; // 3–6 lines
        for (let i = 0; i < no_of_lines; i++) {
            ctx.beginPath();
            ctx.moveTo(0, Math.random() * canvas.height);
            ctx.lineTo(canvas.width, Math.random() * canvas.height);
            ctx.strokeStyle = '#653E08';
            ctx.stroke();
        }

        // Random noise pixels
        for (let i = 0; i < 300; i++) {
            ctx.fillStyle = '#0000FF';
            ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 1, 1);
        }

        // Captcha character pool
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lowercase = 'abcdefghijklmnopqrstuvwxyz';
        const digits = '0123456789';
        const pool = uppercase + lowercase + digits;

        const capLength = 6;
        let captcha = '';

        // Ensure at least 1 upper, 1 lower, 1 digit
        captcha += uppercase[Math.floor(Math.random() * uppercase.length)];
        captcha += lowercase[Math.floor(Math.random() * lowercase.length)];
        captcha += digits[Math.floor(Math.random() * digits.length)];

        // Fill remaining chars randomly
        for (let i = 3; i < capLength; i++) {
            captcha += pool[Math.floor(Math.random() * pool.length)];
        }

        // Shuffle chars
        captcha = captcha.split('').sort(() => Math.random() - 0.5).join('');

        // Draw captcha text
        ctx.font = '30px Arial';
        for (let i = 0; i < captcha.length; i++) {
            ctx.fillStyle = '#' + Math.floor(Math.random() * 16777215).toString(16);
            ctx.fillText(captcha[i], 20 + (i * 25), 40);
        }

        // Convert to base64 image
        const buffer = canvas.toDataURL(); // "data:image/png;base64,..."

        // Hash captcha
        const hash = await bcrypt.hash(captcha, 10);

        // Save only hash in DB
        await captchaModel.create({
            hash: hash,
            createdDate: new Date(),
            isVerify: "unverified"
        });

        // Return captcha image
        return res.status(200).json({ image: buffer });

    } catch (err) {
        console.error("Error generating captcha:", err);
        return res.status(500).json({ error: "Failed to generate captcha" });
    }
};
const verifyCaptcha = async (req, res) => {
  try {
    const { captcha } = req.body;
    if (!captcha) {
      return res.status(400).json({ success: false, message: "Captcha is required" });
    }

    // get the latest captcha (or use session/user mapping if you have)
    const lastCaptcha = await captchaModel.findOne({
      order: [["createdDate", "DESC"]],
    });

    if (!lastCaptcha) {
      return res.status(400).json({ success: false, message: "Captcha expired" });
    }

    const isMatch = await bcrypt.compare(captcha, lastCaptcha.hash);

    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid captcha" });
    }

    // mark verified
    await lastCaptcha.update({ isVerify: "verified" });

    return res.status(200).json({ success: true, message: "Captcha verified" });
  } catch (err) {
    console.error("Error verifying captcha:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
module.exports = {
     generateCaptcha,
     verifyCaptcha
    };
