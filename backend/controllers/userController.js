const User = require('../models/user');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const transporter = require('../config/nodemailer');
const path = require('path');

exports.signup = async (req, res) => {
  const { name, email, password, passwordConfirm } = req.body;

  if (!name || !email || !password || !passwordConfirm) {
    return res.json({ status: 'error', message: 'All fields are required' });
  }

  if (password.length < 6) {
    return res.json({ status: 'error', message: 'Password must be at least 6 characters' });
  }

  if (password !== passwordConfirm) {
    return res.json({ status: 'error', message: 'Passwords do not match' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ status: 'error', message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    res.json({ status: 'success', message: 'Signup successful' });
  } catch (err) {
    console.error(err);
    res.json({ status: 'error', message: 'Signup failed' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({ status: 'error', message: 'All fields are required' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ status: 'error', message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ status: 'error', message: 'Invalid password' });
    }

    res.json({ status: 'success', message: 'Signin successful' });
  } catch (err) {
    console.error(err);
    res.json({ status: 'error', message: 'Login failed' });
  }
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ status: 'error', message: 'No account with that email found' });
    }

    const token = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await user.save();

    const resetUrl = `https://login.nicholasdiraddo.ca/user/reset-password/${token}`;
    const mailOptions = {
      from: 'nicholasdiraddo@gmail.com',
      to: user.email,
      subject: 'Password Reset Request',
      text: `Reset your password using this link: ${resetUrl}`
    };

    transporter.sendMail(mailOptions, (err) => {
      if (err) {
        console.error(err);
        return res.json({ status: 'error', message: 'Email send failed' });
      }
      res.json({ status: 'success', message: 'Reset instructions sent to email' });
    });
  } catch (err) {
    console.error(err);
    res.json({ status: 'error', message: 'Error processing request' });
  }
};

exports.resetPasswordForm = (req, res) => {
  res.sendFile(path.join(__dirname, '../public/reset-password.html'));
};

exports.resetPassword = async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  try {
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ status: 'error', message: 'Invalid or expired token' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ status: 'success', message: 'Password reset successful' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: 'error', message: 'Error resetting password' });
  }
};
