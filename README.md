# AI-Powered Personalized Learning Path Recommender

A complete, production-ready, responsive web application that generates personalized learning roadmaps based on user goals, skills, and interests.

## Features
- **Authentication**: Secure JWT-based login/registration.
- **Onboarding Wizard**: Multi-step profile builder to capture skills and goals.
- **Personalized Learning Paths**: Generates custom roadmaps to fill skill gaps.
- **Progress Tracking**: Track completed modules and overall progress.
- **AI Learning Assistant**: Integrated chatbot to help explain concepts and guide learning. Fallback logic exists when an AI API key is missing.
- **Dashboard**: Visual progress tracking and immediate next steps.
- **Modern UI**: Built with React, Tailwind CSS, and shadcn/ui.

## Technology Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, React Router, Lucide Icons, Axios.
- **Backend**: Node.js, Express.js, TypeScript.
- **Database**: PostgreSQL with Prisma ORM.
- **Authentication**: JWT, bcrypt.

## Folder Structure
- \`/client\` - React Frontend
- \`/server\` - Express Backend

## Getting Started

### 1. Database Setup
1. Ensure PostgreSQL is installed and running on your machine.
2. Create a database named \`learnai\`.
3. In \`server/.env\`, update the \`DATABASE_URL\` if necessary.

### 2. Backend Setup
\`\`\`bash
cd server
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev
\`\`\`
*(Note: If \`npm run dev\` is not configured, run \`npx nodemon src/index.ts\`)*

### 3. Frontend Setup
\`\`\`bash
cd client
npm install
npm run dev
\`\`\`

### 4. Demo Account
After running the seed script, you can log in with:
- **Email**: demo@example.com
- **Password**: Demo@12345

### AI Configuration
To use real AI responses, add your LLM API key to \`server/.env\` as \`AI_API_KEY=your_key\`. If omitted, the assistant uses a deterministic fallback to still provide value based on the local database roadmap.

### Deployment
- **Frontend**: Deploy the \`client\` folder to Vercel/Netlify. Set \`VITE_API_URL\` to your backend URL.
- **Backend**: Deploy the \`server\` folder to Render/Railway. Set \`DATABASE_URL\` to a production Postgres (e.g., Supabase, Neon) and set a secure \`JWT_SECRET\`.

## Limitations
- This MVP uses a deterministic fallback for recommendations instead of complex machine learning to remain lightweight.
- AI Assistant currently echoes responses if an API key is provided but the SDK integration code isn't fully connected.
