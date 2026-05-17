import { Request, Response, NextFunction } from 'express';
import Lead from '../models/Lead';
import { validationResult } from 'express-validator';
import { Parser } from 'json2csv';

export const createLead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, data: null, message: errors.array()[0].msg });
    }
    const { name, email, status, source } = req.body;
    const lead = await Lead.create({
      name,
      email,
      status: status || 'New',
      source,
      createdBy: req.user!._id,
    });
    res.status(201).json({ success: true, data: lead, message: 'Lead created successfully' });
  } catch (err) {
    next(err);
  }
};

export const getLeads = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, source, search, sort = 'latest', page = '1', limit = '10' } = req.query;
    const filter: any = {};
    if (req.user!.role === 'sales') {
      filter.createdBy = req.user!._id;
    }
    if (status && status !== 'all') filter.status = status;
    if (source && source !== 'all') filter.source = source;
    if (search && typeof search === 'string') {
      const regex = new RegExp(search, 'i');
      filter.$or = [{ name: regex }, { email: regex }];
    }

    let sortOption: any = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };

    const pageNum = parseInt(page as string, 10) || 1;
    const limitNum = parseInt(limit as string, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    const total = await Lead.countDocuments(filter);
    const leads = await Lead.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum)
      .populate('createdBy', 'name email');

    const totalPages = Math.ceil(total / limitNum);
    res.json({
      success: true,
      data: leads,
      meta: {
        total,
        page: pageNum,
        totalPages,
        hasNext: pageNum < totalPages,
        hasPrev: pageNum > 1,
      },
      message: 'Leads fetched successfully',
    });
  } catch (err) {
    next(err);
  }
};

export const getLeadById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, data: null, message: 'Lead not found' });
    if (req.user!.role === 'sales' && lead.createdBy.toString() !== req.user!._id.toString()) {
      return res.status(403).json({ success: false, data: null, message: 'Not authorized' });
    }
    res.json({ success: true, data: lead, message: 'Lead fetched' });
  } catch (err) {
    next(err);
  }
};

export const updateLead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, data: null, message: errors.array()[0].msg });
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, data: null, message: 'Lead not found' });
    if (req.user!.role === 'sales' && lead.createdBy.toString() !== req.user!._id.toString()) {
      return res.status(403).json({ success: false, data: null, message: 'Not authorized' });
    }
    const { name, email, status, source } = req.body;
    lead.name = name || lead.name;
    lead.email = email || lead.email;
    lead.status = status || lead.status;
    lead.source = source || lead.source;
    await lead.save();
    res.json({ success: true, data: lead, message: 'Lead updated successfully' });
  } catch (err) {
    next(err);
  }
};

export const deleteLead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ success: false, data: null, message: 'Lead not found' });
    if (req.user!.role !== 'admin') return res.status(403).json({ success: false, data: null, message: 'Only admins can delete leads' });
    await lead.deleteOne();
    res.json({ success: true, data: {}, message: 'Lead deleted successfully' });
  } catch (err) {
    next(err);
  }
};

export const exportLeads = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, source, search } = req.query;
    const filter: any = {};
    if (req.user!.role === 'sales') filter.createdBy = req.user!._id;
    if (status && status !== 'all') filter.status = status;
    if (source && source !== 'all') filter.source = source;
    if (search && typeof search === 'string') {
      const regex = new RegExp(search, 'i');
      filter.$or = [{ name: regex }, { email: regex }];
    }

    const leads = await Lead.find(filter).sort({ createdAt: -1 }).populate('createdBy', 'name email').lean();

    const fields = [
      { label: 'Name', value: 'name' },
      { label: 'Email', value: 'email' },
      { label: 'Status', value: 'status' },
      { label: 'Source', value: 'source' },
      { label: 'Created By', value: 'createdBy.name' },
      { label: 'Created At', value: 'createdAt' },
    ];

    const json2csvParser = new Parser({ fields });
    const csv = json2csvParser.parse(leads);

    res.header('Content-Type', 'text/csv');
    res.attachment('leads.csv');
    res.send(csv);
  } catch (err) {
    next(err);
  }
};