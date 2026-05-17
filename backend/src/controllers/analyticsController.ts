import { Request, Response, NextFunction } from 'express';
import Lead from '../models/Lead';

export const getAnalytics = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const filter: any = {};
    if (req.user!.role === 'sales') {
      filter.createdBy = req.user!._id;
    }

    const totalLeads = await Lead.countDocuments(filter);

    const statusCounts = await Lead.aggregate([
      { $match: filter },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const sourceCounts = await Lead.aggregate([
      { $match: filter },
      { $group: { _id: '$source', count: { $sum: 1 } } },
    ]);

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const newThisWeek = await Lead.countDocuments({ ...filter, createdAt: { $gte: oneWeekAgo } });

    res.json({
      success: true,
      data: {
        totalLeads,
        newThisWeek,
        statusCounts: statusCounts.reduce((acc: any, item: any) => {
          acc[item._id] = item.count;
          return acc;
        }, {}),
        sourceCounts: sourceCounts.reduce((acc: any, item: any) => {
          acc[item._id] = item.count;
          return acc;
        }, {}),
      },
      message: 'Analytics fetched',
    });
  } catch (err) {
    next(err);
  }
};