const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config();

const botToken = process.env.TELEGRAM_BOT_TOKEN;
let bot = null;

if (botToken && botToken !== 'your_telegram_bot_token_here') {
  bot = new TelegramBot(botToken, { polling: false });
} else {
  console.warn('TELEGRAM_BOT_TOKEN is not configured in .env');
}

// Generate a random 6 digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Request OTP Route
router.post('/request-otp', async (req, res) => {
  const { telegramId } = req.body;

  if (!telegramId) {
    return res.status(400).json({ message: 'Telegram ID is required' });
  }

  try {
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 minutes from now

    // Upsert: insert if new telegram_id, update if exists
    const { data, error: dbError } = await supabase
      .from('users')
      .upsert(
        { telegram_id: telegramId, otp, otp_expiry: otpExpiry },
        { onConflict: 'telegram_id' }
      )
      .select();

    if (dbError) {
      console.error('Supabase upsert error:', dbError);
      return res.status(500).json({ message: 'Database error' });
    }

    if (bot) {
      try {
        await bot.sendMessage(telegramId, `Your OTP for login is: ${otp}. It will expire in 10 minutes.`);
        res.status(200).json({ message: 'OTP sent successfully' });
      } catch (botError) {
        console.error('Error sending telegram message:', botError);
        res.status(500).json({ message: 'Failed to send OTP via Telegram. The bot may not have permission or user not found.' });
      }
    } else {
      // Fallback for testing when bot isn't configured, we return it in the response (INSECURE - for dev only)
      res.status(200).json({ message: 'Bot not configured, OTP is returned for testing', mockOtp: otp });
    }

  } catch (error) {
    console.error('Request OTP Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify OTP Route
router.post('/verify-otp', async (req, res) => {
  const { telegramId, otp } = req.body;

  if (!telegramId || !otp) {
    return res.status(400).json({ message: 'Telegram ID and OTP are required' });
  }

  try {
    // Look up user by telegram_id
    const { data: users, error: dbError } = await supabase
      .from('users')
      .select('*')
      .eq('telegram_id', telegramId)
      .limit(1);

    if (dbError) {
      console.error('Supabase select error:', dbError);
      return res.status(500).json({ message: 'Database error' });
    }

    if (!users || users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = users[0];

    if (user.otp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    if (new Date() > new Date(user.otp_expiry)) {
      return res.status(400).json({ message: 'OTP has expired' });
    }

    // OTP is valid — clear it to prevent reuse
    await supabase
      .from('users')
      .update({ otp: null, otp_expiry: null })
      .eq('telegram_id', telegramId);

    res.status(200).json({
      message: 'Authentication successful',
      user: {
        id: user.id,
        telegramId: user.telegram_id
      }
    });

  } catch (error) {
    console.error('Verify OTP Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
