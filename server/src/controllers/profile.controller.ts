import { Response, NextFunction } from 'express';
import { prisma } from '../index';
import { AuthRequest } from '../middleware/auth';

export const getProfile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const profile = await prisma.learnerProfile.findUnique({
      where: { userId },
      include: {
        user: { select: { name: true, email: true } }
      }
    });

    if (!profile) {
      res.status(404).json({ error: 'Profile not found' });
      return;
    }

    const interests = await prisma.userInterest.findMany({
      where: { userId },
      include: { interest: true }
    });

    const skills = await prisma.userSkill.findMany({
      where: { userId },
      include: { skill: true }
    });

    res.status(200).json({
      ...profile,
      learningPreferences: JSON.parse(profile.learningPreferences),
      interests: interests.map(i => i.interest.name),
      skills: skills.map(s => ({ name: s.skill.name, category: s.skill.category, proficiency: s.proficiency }))
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const {
      experienceLevel, goal, occupation, weeklyHours, targetDuration, learningPreferences,
      interests, skills
    } = req.body;

    const prefsString = Array.isArray(learningPreferences) ? JSON.stringify(learningPreferences) : (learningPreferences || '[]');

    const profile = await prisma.learnerProfile.upsert({
      where: { userId },
      update: { experienceLevel, goal, occupation, weeklyHours, targetDuration, learningPreferences: prefsString },
      create: { userId, experienceLevel, goal, occupation, weeklyHours, targetDuration, learningPreferences: prefsString }
    });

    // Update interests
    if (interests && Array.isArray(interests)) {
      await prisma.userInterest.deleteMany({ where: { userId } });
      for (const interestName of interests) {
        let interest = await prisma.interest.findUnique({ where: { name: interestName } });
        if (!interest) {
          interest = await prisma.interest.create({ data: { name: interestName } });
        }
        await prisma.userInterest.create({ data: { userId, interestId: interest.id } });
      }
    }

    // Update skills
    if (skills && Array.isArray(skills)) {
      await prisma.userSkill.deleteMany({ where: { userId } });
      for (const skillItem of skills) {
        const skillName = typeof skillItem === 'string' ? skillItem : skillItem.name;
        const proficiency = typeof skillItem === 'object' && skillItem.proficiency ? skillItem.proficiency : 10;

        let skill = await prisma.skill.findUnique({ where: { name: skillName } });
        if (!skill) {
          skill = await prisma.skill.create({ data: { name: skillName, category: 'Other' } });
        }
        await prisma.userSkill.create({ data: { userId, skillId: skill.id, proficiency } });
      }
    }

    res.status(200).json({ message: 'Profile updated successfully', profile });
  } catch (error) {
    next(error);
  }
};
