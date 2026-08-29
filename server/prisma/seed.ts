import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Create Demo User
  const passwordHash = await bcrypt.hash('Demo@12345', 10);
  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@example.com',
      passwordHash,
      profile: {
        create: {
          experienceLevel: 'Beginner',
          goal: 'I want to become a full-stack developer and get a software engineering job.',
          occupation: 'Student',
          weeklyHours: 10,
          targetDuration: 12,
          learningPreferences: JSON.stringify(['Videos', 'Projects', 'Interactive exercises']),
        },
      },
    },
  });

  // 2. Create Interests
  const interestsData = [
    'Web Development', 'Data Science', 'AI/ML', 'Cybersecurity',
    'Cloud Computing', 'DevOps', 'Mobile Development', 'UI/UX',
    'Blockchain', 'Software Testing', 'Business'
  ];

  for (const name of interestsData) {
    await prisma.interest.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  // Assign interests to demo user
  const webDevInterest = await prisma.interest.findUnique({ where: { name: 'Web Development' } });
  if (webDevInterest) {
    await prisma.userInterest.upsert({
      where: { userId_interestId: { userId: demoUser.id, interestId: webDevInterest.id } },
      update: {},
      create: { userId: demoUser.id, interestId: webDevInterest.id },
    });
  }

  // 3. Create Skills
  const skillsData = [
    { name: 'HTML', category: 'Frontend' },
    { name: 'CSS', category: 'Frontend' },
    { name: 'JavaScript', category: 'Programming' },
    { name: 'TypeScript', category: 'Programming' },
    { name: 'React', category: 'Frontend' },
    { name: 'Vue.js', category: 'Frontend' },
    { name: 'Angular', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express', category: 'Backend' },
    { name: 'SQL', category: 'Database' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'Java', category: 'Programming' },
    { name: 'Python', category: 'Programming' },
    { name: 'C++', category: 'Programming' },
    { name: 'Data Structures', category: 'Computer Science' },
    { name: 'Algorithms', category: 'Computer Science' },
    { name: 'Git', category: 'Tools' },
    { name: 'GitHub', category: 'Tools' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'REST APIs', category: 'Backend' },
    { name: 'GraphQL', category: 'Backend' },
    { name: 'Testing', category: 'Tools' },
    { name: 'CI/CD', category: 'DevOps' },
    { name: 'AWS', category: 'Cloud' },
    { name: 'Linux', category: 'Tools' },
    { name: 'Cybersecurity', category: 'Security' },
    { name: 'Machine Learning', category: 'AI/ML' },
    { name: 'Deep Learning', category: 'AI/ML' },
    { name: 'TensorFlow', category: 'AI/ML' },
  ];

  for (const skill of skillsData) {
    await prisma.skill.upsert({
      where: { name: skill.name },
      update: {},
      create: skill,
    });
  }

  // Assign existing skills to demo user
  const htmlSkill = await prisma.skill.findUnique({ where: { name: 'HTML' } });
  const cssSkill = await prisma.skill.findUnique({ where: { name: 'CSS' } });

  if (htmlSkill) {
    await prisma.userSkill.upsert({
      where: { userId_skillId: { userId: demoUser.id, skillId: htmlSkill.id } },
      update: {},
      create: { userId: demoUser.id, skillId: htmlSkill.id, proficiency: 40 },
    });
  }
  if (cssSkill) {
    await prisma.userSkill.upsert({
      where: { userId_skillId: { userId: demoUser.id, skillId: cssSkill.id } },
      update: {},
      create: { userId: demoUser.id, skillId: cssSkill.id, proficiency: 30 },
    });
  }

  // 4. Create Courses (30 courses)
  await prisma.course.deleteMany();
  const coursesData = [
    { title: 'HTML & CSS Crash Course', description: 'Learn the basics of web structure and styling with hands-on projects.', provider: 'FreeCodeCamp', category: 'Frontend', difficulty: 'Beginner', duration: 4, url: 'https://www.freecodecamp.org/learn/responsive-web-design/', skills: JSON.stringify(['HTML', 'CSS']), prerequisites: JSON.stringify([]) },
    { title: 'Git & GitHub for Beginners', description: 'Master version control fundamentals, branching, and collaboration.', provider: 'GitHub Learning Lab', category: 'Tools', difficulty: 'Beginner', duration: 3, url: 'https://docs.github.com/en/get-started', skills: JSON.stringify(['Git', 'GitHub']), prerequisites: JSON.stringify([]) },
    { title: 'JavaScript Fundamentals', description: 'Variables, data types, loops, functions, DOM manipulation, and ES6+.', provider: 'MDN Web Docs', category: 'Programming', difficulty: 'Beginner', duration: 12, url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript', skills: JSON.stringify(['JavaScript']), prerequisites: JSON.stringify(['HTML']) },
    { title: 'Advanced JavaScript', description: 'Closures, promises, async/await, prototypes, and design patterns.', provider: 'Frontend Masters', category: 'Programming', difficulty: 'Intermediate', duration: 10, url: 'https://javascript.info/', skills: JSON.stringify(['JavaScript']), prerequisites: JSON.stringify(['JavaScript']) },
    { title: 'React — The Complete Guide', description: 'Components, hooks, state management, routing, and building SPAs.', provider: 'React Docs', category: 'Frontend', difficulty: 'Intermediate', duration: 16, url: 'https://react.dev/learn', skills: JSON.stringify(['React']), prerequisites: JSON.stringify(['JavaScript']) },
    { title: 'TypeScript for JavaScript Developers', description: 'Static typing, interfaces, generics, and integrating TS with React.', provider: 'TypeScript Docs', category: 'Programming', difficulty: 'Intermediate', duration: 8, url: 'https://www.typescriptlang.org/docs/', skills: JSON.stringify(['TypeScript']), prerequisites: JSON.stringify(['JavaScript']) },
    { title: 'Node.js — Server-Side JavaScript', description: 'Build servers, handle file I/O, and understand the event loop.', provider: 'Node.js Docs', category: 'Backend', difficulty: 'Intermediate', duration: 12, url: 'https://nodejs.org/en/learn', skills: JSON.stringify(['Node.js']), prerequisites: JSON.stringify(['JavaScript']) },
    { title: 'Building REST APIs with Express', description: 'Routing, middleware, error handling, and building production APIs.', provider: 'Express Docs', category: 'Backend', difficulty: 'Intermediate', duration: 8, url: 'https://expressjs.com/', skills: JSON.stringify(['Express', 'REST APIs']), prerequisites: JSON.stringify(['Node.js']) },
    { title: 'SQL Fundamentals', description: 'SELECT, JOIN, GROUP BY, subqueries, and database design principles.', provider: 'Khan Academy', category: 'Database', difficulty: 'Beginner', duration: 8, url: 'https://www.khanacademy.org/computing/computer-programming/sql', skills: JSON.stringify(['SQL']), prerequisites: JSON.stringify([]) },
    { title: 'PostgreSQL Deep Dive', description: 'Advanced queries, indexing, stored procedures, and performance tuning.', provider: 'PostgreSQL Docs', category: 'Database', difficulty: 'Intermediate', duration: 10, url: 'https://www.postgresql.org/docs/', skills: JSON.stringify(['PostgreSQL']), prerequisites: JSON.stringify(['SQL']) },
    { title: 'Python for Beginners', description: 'Syntax, data structures, functions, OOP, and scripting.', provider: 'Python.org', category: 'Programming', difficulty: 'Beginner', duration: 10, url: 'https://docs.python.org/3/tutorial/', skills: JSON.stringify(['Python']), prerequisites: JSON.stringify([]) },
    { title: 'Data Structures & Algorithms', description: 'Arrays, linked lists, trees, graphs, sorting, and searching algorithms.', provider: 'GeeksforGeeks', category: 'Computer Science', difficulty: 'Intermediate', duration: 20, url: 'https://www.geeksforgeeks.org/data-structures/', skills: JSON.stringify(['Data Structures', 'Algorithms']), prerequisites: JSON.stringify(['JavaScript']) },
    { title: 'Java Programming Masterclass', description: 'OOP, collections, streams, and building applications with Java.', provider: 'Oracle Docs', category: 'Programming', difficulty: 'Beginner', duration: 15, url: 'https://dev.java/learn/', skills: JSON.stringify(['Java']), prerequisites: JSON.stringify([]) },
    { title: 'Introduction to Cybersecurity', description: 'Network security, encryption, threat modeling, and ethical hacking basics.', provider: 'Cisco Networking Academy', category: 'Security', difficulty: 'Beginner', duration: 8, url: 'https://www.netacad.com/', skills: JSON.stringify(['Cybersecurity']), prerequisites: JSON.stringify([]) },
    { title: 'Docker for Developers', description: 'Containers, images, Docker Compose, and containerizing applications.', provider: 'Docker Docs', category: 'DevOps', difficulty: 'Intermediate', duration: 6, url: 'https://docs.docker.com/get-started/', skills: JSON.stringify(['Docker']), prerequisites: JSON.stringify(['Linux']) },
    { title: 'AWS Cloud Practitioner', description: 'Cloud concepts, AWS services, pricing, and architecture fundamentals.', provider: 'AWS Training', category: 'Cloud', difficulty: 'Beginner', duration: 12, url: 'https://aws.amazon.com/training/', skills: JSON.stringify(['AWS']), prerequisites: JSON.stringify([]) },
    { title: 'Linux Command Line Basics', description: 'Navigation, file management, permissions, and shell scripting.', provider: 'LinuxCommand.org', category: 'Tools', difficulty: 'Beginner', duration: 5, url: 'https://linuxcommand.org/', skills: JSON.stringify(['Linux']), prerequisites: JSON.stringify([]) },
    { title: 'MongoDB Essentials', description: 'Document databases, CRUD operations, aggregation, and indexing.', provider: 'MongoDB University', category: 'Database', difficulty: 'Intermediate', duration: 8, url: 'https://learn.mongodb.com/', skills: JSON.stringify(['MongoDB']), prerequisites: JSON.stringify([]) },
    { title: 'Vue.js 3 Fundamentals', description: 'Reactivity, components, composition API, and building Vue apps.', provider: 'Vue Docs', category: 'Frontend', difficulty: 'Intermediate', duration: 10, url: 'https://vuejs.org/guide/introduction.html', skills: JSON.stringify(['Vue.js']), prerequisites: JSON.stringify(['JavaScript']) },
    { title: 'Angular Complete Course', description: 'Modules, components, services, RxJS, and Angular CLI.', provider: 'Angular Docs', category: 'Frontend', difficulty: 'Intermediate', duration: 14, url: 'https://angular.dev/', skills: JSON.stringify(['Angular']), prerequisites: JSON.stringify(['TypeScript']) },
    { title: 'Testing JavaScript Applications', description: 'Unit tests, integration tests, Jest, React Testing Library, and TDD.', provider: 'Testing Library Docs', category: 'Tools', difficulty: 'Intermediate', duration: 8, url: 'https://testing-library.com/', skills: JSON.stringify(['Testing']), prerequisites: JSON.stringify(['JavaScript']) },
    { title: 'Machine Learning with Python', description: 'Supervised and unsupervised learning, scikit-learn, and model evaluation.', provider: 'Coursera', category: 'AI/ML', difficulty: 'Intermediate', duration: 20, url: 'https://scikit-learn.org/stable/tutorial/', skills: JSON.stringify(['Machine Learning']), prerequisites: JSON.stringify(['Python']) },
    { title: 'Deep Learning Fundamentals', description: 'Neural networks, CNNs, RNNs, and TensorFlow/Keras basics.', provider: 'TensorFlow Docs', category: 'AI/ML', difficulty: 'Advanced', duration: 25, url: 'https://www.tensorflow.org/tutorials', skills: JSON.stringify(['Deep Learning', 'TensorFlow']), prerequisites: JSON.stringify(['Machine Learning']) },
    { title: 'GraphQL API Design', description: 'Schema design, resolvers, queries, mutations, and subscriptions.', provider: 'GraphQL Docs', category: 'Backend', difficulty: 'Intermediate', duration: 8, url: 'https://graphql.org/learn/', skills: JSON.stringify(['GraphQL']), prerequisites: JSON.stringify(['Node.js']) },
    { title: 'CI/CD with GitHub Actions', description: 'Automated testing, deployment pipelines, and continuous integration.', provider: 'GitHub Docs', category: 'DevOps', difficulty: 'Intermediate', duration: 6, url: 'https://docs.github.com/en/actions', skills: JSON.stringify(['CI/CD']), prerequisites: JSON.stringify(['Git']) },
    { title: 'C++ Programming', description: 'Pointers, memory management, OOP, STL, and competitive programming.', provider: 'CPlusPlus.com', category: 'Programming', difficulty: 'Intermediate', duration: 18, url: 'https://cplusplus.com/doc/tutorial/', skills: JSON.stringify(['C++']), prerequisites: JSON.stringify([]) },
    { title: 'Responsive Web Design', description: 'Flexbox, CSS Grid, media queries, and mobile-first design patterns.', provider: 'FreeCodeCamp', category: 'Frontend', difficulty: 'Beginner', duration: 5, url: 'https://www.freecodecamp.org/learn/responsive-web-design/', skills: JSON.stringify(['HTML', 'CSS']), prerequisites: JSON.stringify(['HTML', 'CSS']) },
    { title: 'Full Stack Project: E-Commerce App', description: 'Build a complete e-commerce store with React, Node.js, and PostgreSQL.', provider: 'Self-Guided', category: 'Full Stack', difficulty: 'Advanced', duration: 30, url: '#', skills: JSON.stringify(['React', 'Node.js', 'PostgreSQL', 'REST APIs']), prerequisites: JSON.stringify(['React', 'Node.js', 'SQL']) },
    { title: 'System Design Fundamentals', description: 'Scalability, load balancing, caching, databases, and microservices.', provider: 'System Design Primer', category: 'Computer Science', difficulty: 'Advanced', duration: 15, url: 'https://github.com/donnemartin/system-design-primer', skills: JSON.stringify(['Data Structures', 'Algorithms']), prerequisites: JSON.stringify(['Data Structures']) },
    { title: 'Web Accessibility (a11y)', description: 'ARIA, semantic HTML, screen readers, and WCAG guidelines.', provider: 'W3C', category: 'Frontend', difficulty: 'Beginner', duration: 4, url: 'https://www.w3.org/WAI/tutorials/', skills: JSON.stringify(['HTML']), prerequisites: JSON.stringify(['HTML']) },
  ];

  for (const course of coursesData) {
    await prisma.course.create({ data: course });
  }

  // 5. Create Projects (20 projects)
  await prisma.project.deleteMany();
  const projectsData = [
    { title: 'Personal Portfolio Website', description: 'Build a responsive portfolio to showcase your projects and skills.', difficulty: 'Beginner', estimatedHours: 6, skills: JSON.stringify(['HTML', 'CSS']), instructions: 'Create a multi-page portfolio with About, Projects, and Contact sections. Use CSS Flexbox/Grid for layout.' },
    { title: 'Interactive Todo App', description: 'A JavaScript-powered task manager with local storage.', difficulty: 'Beginner', estimatedHours: 8, skills: JSON.stringify(['HTML', 'CSS', 'JavaScript']), instructions: 'Build a CRUD todo app. Add filtering (All/Active/Completed), and persist data with localStorage.' },
    { title: 'Weather Dashboard', description: 'Fetch and display weather data from an external API.', difficulty: 'Intermediate', estimatedHours: 10, skills: JSON.stringify(['JavaScript', 'REST APIs']), instructions: 'Use the OpenWeatherMap API to show current weather and a 5-day forecast for searched cities.' },
    { title: 'React Blog Platform', description: 'A full CRUD blog with React and a mock API.', difficulty: 'Intermediate', estimatedHours: 14, skills: JSON.stringify(['React']), instructions: 'Build a blog with post listing, individual post view, create/edit/delete, and client-side routing.' },
    { title: 'Node.js REST API', description: 'Build a production-ready CRUD API with Express and a database.', difficulty: 'Intermediate', estimatedHours: 12, skills: JSON.stringify(['Node.js', 'Express', 'SQL']), instructions: 'Implement user authentication, CRUD for resources, input validation, and error handling.' },
    { title: 'Chat Application', description: 'Real-time chat using WebSockets.', difficulty: 'Intermediate', estimatedHours: 15, skills: JSON.stringify(['Node.js', 'JavaScript']), instructions: 'Use Socket.io for real-time messaging. Add multiple chat rooms and online user indicators.' },
    { title: 'E-Commerce Storefront', description: 'A full-stack shopping experience.', difficulty: 'Advanced', estimatedHours: 25, skills: JSON.stringify(['React', 'Node.js', 'PostgreSQL']), instructions: 'Build product listing, cart, checkout, and user accounts. Connect to a REST API backend.' },
    { title: 'Python Data Analyzer', description: 'Analyze and visualize datasets using Python.', difficulty: 'Intermediate', estimatedHours: 10, skills: JSON.stringify(['Python']), instructions: 'Use pandas and matplotlib to load a CSV, clean data, and generate charts and insights.' },
    { title: 'Authentication System', description: 'Secure login/register with JWT and password hashing.', difficulty: 'Intermediate', estimatedHours: 8, skills: JSON.stringify(['Node.js', 'Express']), instructions: 'Implement register, login, protected routes, and token refresh using bcrypt and JWT.' },
    { title: 'Recipe Finder App', description: 'Search and save recipes from an external API.', difficulty: 'Intermediate', estimatedHours: 10, skills: JSON.stringify(['React', 'REST APIs']), instructions: 'Use the Spoonacular API. Add search, filters, recipe details, and a favorites list.' },
    { title: 'Markdown Note Editor', description: 'A note-taking app with live Markdown preview.', difficulty: 'Beginner', estimatedHours: 6, skills: JSON.stringify(['HTML', 'CSS', 'JavaScript']), instructions: 'Build a split-pane editor. Use a Markdown library for rendering and localStorage for saving.' },
    { title: 'GitHub Profile Viewer', description: 'Fetch and display GitHub user profiles and repositories.', difficulty: 'Beginner', estimatedHours: 5, skills: JSON.stringify(['JavaScript', 'REST APIs']), instructions: 'Use the GitHub API to display user info, repos, followers, and contribution stats.' },
    { title: 'URL Shortener', description: 'Build a link-shortening service with analytics.', difficulty: 'Intermediate', estimatedHours: 10, skills: JSON.stringify(['Node.js', 'Express', 'SQL']), instructions: 'Generate short URLs, redirect to originals, and track click counts and referrers.' },
    { title: 'Task Management Board', description: 'A Kanban-style project board like Trello.', difficulty: 'Advanced', estimatedHours: 20, skills: JSON.stringify(['React', 'Node.js']), instructions: 'Implement drag-and-drop columns (Todo/In Progress/Done), task CRUD, and user assignment.' },
    { title: 'Quiz Application', description: 'An interactive quiz with scoring and timer.', difficulty: 'Beginner', estimatedHours: 7, skills: JSON.stringify(['HTML', 'CSS', 'JavaScript']), instructions: 'Display multiple-choice questions with a countdown timer. Show results and correct answers.' },
    { title: 'Movie Database Browser', description: 'Browse and search movies using TMDb API.', difficulty: 'Intermediate', estimatedHours: 10, skills: JSON.stringify(['React', 'REST APIs']), instructions: 'Show trending movies, search by title, view details, and save a watchlist.' },
    { title: 'File Upload Service', description: 'Upload, store, and serve files via an API.', difficulty: 'Intermediate', estimatedHours: 8, skills: JSON.stringify(['Node.js', 'Express']), instructions: 'Handle multipart file uploads with Multer, validate file types, and serve uploaded files.' },
    { title: 'Social Media Dashboard', description: 'Aggregate and visualize social media metrics.', difficulty: 'Advanced', estimatedHours: 18, skills: JSON.stringify(['React', 'REST APIs']), instructions: 'Display follower counts, engagement metrics, and growth charts for multiple platforms.' },
    { title: 'Budget Tracker', description: 'Track income and expenses with charts.', difficulty: 'Intermediate', estimatedHours: 12, skills: JSON.stringify(['React', 'Node.js', 'SQL']), instructions: 'Add transactions, categorize them, and display monthly breakdowns with pie and bar charts.' },
    { title: 'DevOps Pipeline Project', description: 'Set up CI/CD for a sample application.', difficulty: 'Advanced', estimatedHours: 15, skills: JSON.stringify(['Docker', 'CI/CD', 'Git']), instructions: 'Containerize an app with Docker, write a Dockerfile, and set up GitHub Actions for testing and deployment.' },
  ];

  for (const project of projectsData) {
    await prisma.project.create({ data: project });
  }

  // 6. Create Assessments (15 assessments)
  await prisma.assessment.deleteMany();
  const assessmentsData = [
    { title: 'HTML & CSS Basics Quiz', description: 'Test your knowledge of HTML tags, CSS selectors, and layout.', topic: 'Frontend', difficulty: 'Beginner' },
    { title: 'JavaScript Essentials Test', description: 'Variables, functions, arrays, objects, and ES6 features.', topic: 'Programming', difficulty: 'Beginner' },
    { title: 'Advanced JavaScript Assessment', description: 'Closures, promises, async/await, and prototypal inheritance.', topic: 'Programming', difficulty: 'Intermediate' },
    { title: 'React Concepts Check', description: 'Components, hooks, state management, and React lifecycle.', topic: 'Frontend', difficulty: 'Intermediate' },
    { title: 'Node.js Proficiency Test', description: 'Event loop, streams, modules, and server-side patterns.', topic: 'Backend', difficulty: 'Intermediate' },
    { title: 'SQL Query Challenge', description: 'Write and optimize SELECT, JOIN, GROUP BY, and subqueries.', topic: 'Database', difficulty: 'Intermediate' },
    { title: 'REST API Design Quiz', description: 'HTTP methods, status codes, authentication, and API best practices.', topic: 'Backend', difficulty: 'Intermediate' },
    { title: 'Git & Version Control Test', description: 'Branching, merging, rebasing, and collaboration workflows.', topic: 'Tools', difficulty: 'Beginner' },
    { title: 'Python Fundamentals Quiz', description: 'Syntax, data structures, functions, and OOP in Python.', topic: 'Programming', difficulty: 'Beginner' },
    { title: 'Data Structures Assessment', description: 'Arrays, linked lists, stacks, queues, trees, and hash maps.', topic: 'Computer Science', difficulty: 'Intermediate' },
    { title: 'Algorithms Problem Set', description: 'Sorting, searching, recursion, and time complexity analysis.', topic: 'Computer Science', difficulty: 'Advanced' },
    { title: 'TypeScript Proficiency Test', description: 'Types, interfaces, generics, and advanced TypeScript patterns.', topic: 'Programming', difficulty: 'Intermediate' },
    { title: 'Docker & Containers Quiz', description: 'Images, containers, Docker Compose, and orchestration basics.', topic: 'DevOps', difficulty: 'Intermediate' },
    { title: 'Cybersecurity Fundamentals', description: 'Encryption, authentication, network security, and common vulnerabilities.', topic: 'Security', difficulty: 'Beginner' },
    { title: 'Full Stack Integration Test', description: 'End-to-end understanding of frontend-backend-database interaction.', topic: 'Full Stack', difficulty: 'Advanced' },
  ];

  for (const assessment of assessmentsData) {
    await prisma.assessment.create({ data: assessment });
  }

  // 7. Generate a learning path for the demo user
  const allCourses = await prisma.course.findMany();
  const userSkillNames = ['HTML', 'CSS'];

  const recommendedCourses = allCourses.filter(course => {
    const skills: string[] = JSON.parse(course.skills);
    const prereqs: string[] = JSON.parse(course.prerequisites);
    const hasPreReqs = prereqs.every(pre => userSkillNames.includes(pre));
    const alreadyKnows = skills.every(skill => userSkillNames.includes(skill));
    return hasPreReqs && !alreadyKnows;
  }).slice(0, 8);

  await prisma.learningPath.deleteMany({ where: { userId: demoUser.id } });

  const learningPath = await prisma.learningPath.create({
    data: {
      userId: demoUser.id,
      title: 'Full-Stack Developer Roadmap',
      description: 'A personalized learning path to become a full-stack developer.',
      goal: 'I want to become a full-stack developer and get a software engineering job.',
    },
  });

  const phases = ['Foundations', 'Frontend', 'Backend', 'Database', 'Full Stack'];
  let order = 1;
  for (const course of recommendedCourses) {
    const phaseIndex = Math.min(Math.floor((order - 1) / 2), phases.length - 1);
    const status = order === 1 ? 'Completed' : order === 2 ? 'In Progress' : 'Not Started';
    const item = await prisma.learningPathItem.create({
      data: {
        learningPathId: learningPath.id,
        type: 'Course',
        resourceId: course.id,
        title: course.title,
        description: course.description,
        order: order,
        milestone: `Phase ${phaseIndex + 1}: ${phases[phaseIndex]}`,
        estimatedHours: course.duration,
        status,
        reason: `Fills skill gaps: ${JSON.parse(course.skills).join(', ')}`,
        courseId: course.id,
      },
    });

    // Create progress for demo items
    if (status !== 'Not Started') {
      await prisma.progress.create({
        data: {
          userId: demoUser.id,
          itemId: item.id,
          status,
          percentage: status === 'Completed' ? 100 : 50,
          startedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          completedAt: status === 'Completed' ? new Date() : null,
        },
      });
    }
    order++;
  }

  // 8. Add demo chat messages
  await prisma.chatMessage.deleteMany({ where: { userId: demoUser.id } });
  await prisma.chatMessage.create({
    data: { userId: demoUser.id, role: 'user', message: 'What should I learn next?' },
  });
  await prisma.chatMessage.create({
    data: { userId: demoUser.id, role: 'assistant', message: 'Based on your roadmap, you should continue with "JavaScript Fundamentals". This is a critical step before moving on to React and Node.js.' },
  });

  console.log('Database seeded successfully!');
  console.log('Demo account: demo@example.com / Demo@12345');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
