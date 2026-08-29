import { Response, NextFunction } from 'express';
import { prisma } from '../index';
import { AuthRequest } from '../middleware/auth';

export const getDashboardStats = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const path = await prisma.learningPath.findFirst({
      where: { userId },
      include: { items: true }
    });

    const completedItems = path ? path.items.filter(i => i.status === 'Completed').length : 0;
    const totalItems = path ? path.items.length : 0;
    const overallProgress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

    const userSkills = await prisma.userSkill.count({ where: { userId } });

    const nextAction = path?.items.find(i => i.status !== 'Completed');

    res.status(200).json({
      overallProgress,
      skillsDeveloped: userSkills,
      coursesCompleted: completedItems,
      currentStreak: 1, // Placeholder for streak logic
      nextAction: nextAction ? {
        id: nextAction.id,
        title: nextAction.title,
        reason: nextAction.reason
      } : null
    });
  } catch (error) {
    next(error);
  }
};
