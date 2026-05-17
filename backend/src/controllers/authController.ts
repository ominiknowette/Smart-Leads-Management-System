import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';

const generateToken = (id: string, role: string): string => {
  const secret = process.env.JWT_SECRET || 'defaultsecret';
  return jwt.sign({ id, role }, secret, { expiresIn: '7d' });
};

// @desc    Register user
export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, data: null, message: errors.array()[0].msg });
    }

    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, data: null, message: 'User already exists' });
    }

    const user = await User.create({ name, email, password, role: role || 'sales' });

    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id.toString(), user.role),
      },
      message: 'User registered successfully',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Login user
export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, data: null, message: errors.array()[0].msg });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, data: null, message: 'Invalid email or password' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, data: null, message: 'Invalid email or password' });
    }

    res.json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id.toString(), user.role),
      },
      message: 'Login successful',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get current user profile
export const getMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await User.findById(req.user!._id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, data: null, message: 'User not found' });
    }
    res.json({ success: true, data: user, message: 'Profile fetched' });
  } catch (err) {
    next(err);
  }
};

// @desc    Update email
export const updateEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, data: null, message: errors.array()[0].msg });
    }
    const { email } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser._id.toString() !== req.user!._id.toString()) {
      return res.status(400).json({ success: false, data: null, message: 'Email already in use' });
    }

    const user = await User.findByIdAndUpdate(
      req.user!._id,
      { email },
      { new: true }
    ).select('-password');

    res.json({ success: true, data: user, message: 'Email updated successfully' });
  } catch (err) {
    next(err);
  }
};

// @desc    Update password
export const updatePassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, data: null, message: errors.array()[0].msg });
    }
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user!._id).select('+password');
    if (!user) {
      return res.status(404).json({ success: false, data: null, message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, data: null, message: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, data: null, message: 'Password updated successfully' });
  } catch (err) {
    next(err);
  }
};