import { Response, NextFunction } from 'express';
import { prisma } from '../index';
import { AuthRequest } from '../middleware/auth';

export const getLearningPath = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const path = await prisma.learningPath.findFirst({
      where: { userId },
      include: {
        items: {
          orderBy: { order: 'asc' },
          include: {
            course: true,
            project: true,
            assessment: true,
            progress: true
          }
        }
      }
    });

    if (!path) {
      res.status(404).json({ error: 'Learning path not found. Please generate one.' });
      return;
    }

    res.status(200).json(path);
  } catch (error) {
    next(error);
  }
};

export const generateLearningPath = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const profile = await prisma.learnerProfile.findUnique({ where: { userId } });
    if (!profile) {
      res.status(400).json({ error: 'Complete your profile first' });
      return;
    }

    const userSkills = await prisma.userSkill.findMany({ where: { userId }, include: { skill: true } });
    const userSkillNames = userSkills.map(s => s.skill.name);

    const allCourses = await prisma.course.findMany();

    // Skill Gap Analysis: Filter courses where prerequisites are met and skills are NOT already known
    const recommendedCourses = allCourses.filter(course => {
      const skills: string[] = JSON.parse(course.skills);
      const prereqs: string[] = JSON.parse(course.prerequisites);
      const hasPreReqs = prereqs.length === 0 || prereqs.every(pre => userSkillNames.includes(pre));
      const alreadyKnows = skills.every(skill => userSkillNames.includes(skill));
      return hasPreReqs && !alreadyKnows;
    }).slice(0, 8);

    // Clear existing paths
    await prisma.learningPath.deleteMany({ where: { userId } });

    const learningPath = await prisma.learningPath.create({
      data: {
        userId,
        title: 'Personalized Roadmap: ' + profile.goal.substring(0, 40) + '...',
        description: 'Generated based on your current skills, interests, and career goal.',
        goal: profile.goal
      }
    });

    const phases = ['Foundations', 'Core Skills', 'Intermediate', 'Advanced', 'Capstone'];
    let order = 1;
    for (const course of recommendedCourses) {
      const phaseIndex = Math.min(Math.floor((order - 1) / 2), phases.length - 1);
      const courseSkills: string[] = JSON.parse(course.skills);
      await prisma.learningPathItem.create({
        data: {
          learningPathId: learningPath.id,
          type: 'Course',
          resourceId: course.id,
          title: course.title,
          description: course.description,
          order: order++,
          milestone: `Phase ${phaseIndex + 1}: ${phases[phaseIndex]}`,
          estimatedHours: course.duration,
          status: 'Not Started',
          reason: `Recommended to fill skill gaps: ${courseSkills.join(', ')}`,
          courseId: course.id
        }
      });
    }

    const createdPath = await prisma.learningPath.findUnique({
      where: { id: learningPath.id },
      include: { items: { orderBy: { order: 'asc' } } }
    });

    res.status(200).json(createdPath);
  } catch (error) {
    next(error);
  }
};

export const updateItemStatus = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const id = req.params.id as string;
    const { status } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const statusStr = status as string;

    const item = await prisma.learningPathItem.update({
      where: { id },
      data: { status: statusStr }
    });

    const percentage = statusStr === 'Completed' ? 100 : statusStr === 'In Progress' ? 50 : 0;

    await prisma.progress.upsert({
      where: { userId_itemId: { userId, itemId: id } },
      update: { status: statusStr, percentage, completedAt: statusStr === 'Completed' ? new Date() : null },
      create: { userId, itemId: id, status: statusStr, percentage, completedAt: statusStr === 'Completed' ? new Date() : null, startedAt: statusStr === 'In Progress' ? new Date() : null }
    });

    res.status(200).json(item);
  } catch (error) {
    next(error);
  }
};
