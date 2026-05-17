import { Router } from 'express';
import { register, login, getMe, updateEmail, updatePassword } from '../controllers/authController';
import { protect } from '../middleware/auth';
import { body } from 'express-validator';

const router = Router();

router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please include a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please include a valid email'),
    body('password').exists().withMessage('Password is required'),
  ],
  login
);

// Profile routes
router.get('/me', protect, getMe);
router.put('/update-email', protect, [body('email').isEmail().withMessage('Valid email required')], updateEmail);
router.put('/update-password', protect, [
  body('currentPassword').exists().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
], updatePassword);

export default router;