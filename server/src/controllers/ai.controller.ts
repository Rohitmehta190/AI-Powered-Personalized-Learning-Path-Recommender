import { Response, NextFunction } from 'express';
import { prisma } from '../index';
import { AuthRequest } from '../middleware/auth';

export const chat = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const { message } = req.body;
    if (!message) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    // Save user message
    await prisma.chatMessage.create({
      data: { userId, role: 'user', message }
    });

    // Check for AI Key
    const aiKey = process.env.AI_API_KEY;
    let aiResponseText = '';

    if (!aiKey) {
      // Deterministic Fallback Logic
      const lowerMsg = message.toLowerCase();
      
      if (lowerMsg.includes('what should i learn next')) {
        const path = await prisma.learningPath.findFirst({
          where: { userId },
          include: { items: { where: { status: { not: 'Completed' } }, orderBy: { order: 'asc' }, take: 1 } }
        });
        if (path && path.items.length > 0) {
          aiResponseText = `Based on your roadmap, you should learn "${path.items[0].title}" next.`;
        } else {
          aiResponseText = "You have completed all items in your learning path, or you haven't generated one yet!";
        }
      } else if (lowerMsg.includes('why')) {
        aiResponseText = "I recommended this based on your current skill gaps and your main learning goal.";
      } else if (lowerMsg.includes('progress')) {
        const progress = await prisma.progress.findMany({ where: { userId, status: 'Completed' } });
        aiResponseText = `You have completed ${progress.length} items so far. Keep up the good work!`;
      } else {
        aiResponseText = "I am currently running in fallback mode (no AI API key). I can answer questions like 'What should I learn next?' or 'What is my progress?'.";
      }
    } else {
      // Here you would integrate with an LLM SDK (OpenAI, Gemini, etc)
      // Example pseudo-implementation:
      // const response = await llmClient.chat({ prompt: message, context: userProfile });
      // aiResponseText = response.text;
      
      aiResponseText = "AI Integration goes here. Currently echoing in AI mode: " + message;
    }

    // Save AI response
    const aiMessage = await prisma.chatMessage.create({
      data: { userId, role: 'assistant', message: aiResponseText }
    });

    res.status(200).json(aiMessage);
  } catch (error) {
    next(error);
  }
};
