import { Router } from 'express';
import {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
  exportLeads,
} from '../controllers/leadController';
import { protect, authorize } from '../middleware/auth';
import { body } from 'express-validator';

const router = Router();

router.use(protect);

router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('source').isIn(['Website', 'Instagram', 'Referral']).withMessage('Invalid source'),
  ],
  createLead
);

router.get('/export', exportLeads);
router.get('/', getLeads);
router.get('/:id', getLeadById);
router.put(
  '/:id',
  [
    body('email').optional().isEmail().withMessage('Valid email required'),
    body('source').optional().isIn(['Website', 'Instagram', 'Referral']).withMessage('Invalid source'),
  ],
  updateLead
);
router.delete('/:id', authorize('admin'), deleteLead);

export default router;