import { readFileSync } from 'fs';
import { join } from 'path';
import mongoose from 'mongoose';
import dbConnect from '../src/lib/mongodb';
import Project from '../src/lib/models/Project';
import Skill from '../src/lib/models/Skill';

// Load environment variables from .env.local
const envPath = join(process.cwd(), '.env.local');
try {
  const envContent = readFileSync(envPath, 'utf8');
  const envVars = envContent.split('\n').reduce((acc, line) => {
    const [key, ...valueParts] = line.split('=');
    if (key && valueParts.length > 0) {
      acc[key.trim()] = valueParts.join('=').trim();
    }
    return acc;
  }, {} as Record<string, string>);

  Object.assign(process.env, envVars);
  console.log('✅ Loaded environment variables from .env.local');
} catch (error) {
  console.error('❌ Failed to load .env.local file:', error);
}

interface MongooseCache {
  conn: mongoose.Mongoose | null;
  promise: Promise<mongoose.Mongoose> | null;
}

declare global {
  var mongoose: MongooseCache | undefined;
}

// Clear the cached mongoose connection to force a fresh connection
if (!global.mongoose) {
  global.mongoose = { conn: null, promise: null };
}

async function seedDatabase() {
  try {
    await dbConnect();
    console.log('Connected to MongoDB');

    // Clear existing data
    await Project.deleteMany({});
    await Skill.deleteMany({});
    console.log('Cleared existing data');

    // Seed projects
    const projects = [
      {
        title: 'Cafe Website',
        description: 'A responsive website for learning HTML, CSS, and JavaScript. It features a modern design, interactive elements, and showcases my frontend development skills.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        githubUrl: 'https://github.com/shivampal12345/Cafe-Wbsite',
        liveUrl: 'cafewebsitebyme.netlify.app',
        image: '/project1.jpg'
      },
      {
        title: 'Task Management App',
        description: 'A collaborative task management application with real-time updates and team collaboration features',
        technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
        githubUrl: 'https://github.com/username/taskapp',
        liveUrl: 'https://taskapp-demo.vercel.app',
        image: '/project2.jpg'
      },
      {
        title: 'Weather Dashboard',
        description: 'A responsive weather dashboard with location-based forecasts and detailed weather analytics',
        technologies: ['Vue.js', 'OpenWeather API', 'Chart.js'],
        githubUrl: 'https://github.com/username/weather',
        liveUrl: 'https://weather-demo.vercel.app',
        image: '/project3.jpg'
      },
      {
        title: 'Social Media Analytics',
        description: 'Advanced analytics platform for tracking social media performance with real-time insights',
        technologies: ['Next.js', 'Python', 'PostgreSQL', 'D3.js'],
        githubUrl: 'https://github.com/username/analytics',
        liveUrl: 'https://analytics-demo.vercel.app',
        image: '/project4.jpg'
      },
      {
        title: 'Personal Blog Platform',
        description: 'A modern blogging platform with markdown support, dark mode, and SEO optimization',
        technologies: ['Next.js', 'MDX', 'Prisma', 'PostgreSQL'],
        githubUrl: 'https://github.com/username/blog',
        liveUrl: 'https://blog-demo.vercel.app',
        image: '/project5.jpg'
      },
      {
        title: 'Machine Learning Model Deployment',
        description: 'End-to-end ML pipeline with model training, deployment, and monitoring capabilities',
        technologies: ['Python', 'TensorFlow', 'Flask', 'Docker'],
        githubUrl: 'https://github.com/username/mlmodel',
        liveUrl: 'https://mlmodel-demo.herokuapp.com',
        image: '/project6.jpg'
      }
    ];

    await Project.insertMany(projects);
    console.log('Seeded projects');

    // Seed skills
    const skills = [
      {
        category: 'Frontend',
        name: 'React',
        level: 90,
        icon: '⚛️'
      },
      {
        category: 'Frontend',
        name: 'Next.js',
        level: 85,
        icon: '▲'
      },
      {
        category: 'Frontend',
        name: 'TypeScript',
        level: 80,
        icon: '🔷'
      },
      {
        category: 'Frontend',
        name: 'Tailwind CSS',
        level: 85,
        icon: '🎨'
      },
      {
        category: 'Backend',
        name: 'Node.js',
        level: 75,
        icon: '🟢'
      },
      {
        category: 'Backend',
        name: 'Express',
        level: 70,
        icon: '🚀'
      },
      {
        category: 'Database',
        name: 'MongoDB',
        level: 65,
        icon: '🍃'
      },
      {
        category: 'Tools',
        name: 'Git',
        level: 80,
        icon: '📚'
      },
      {
        category: 'Vibe Coding',
        name: 'ChatGPT',
        level: 95,
        icon: ''
      },
      {
        category: 'Vibe Coding',
        name: 'Codex',
        level: 72,
        icon: ''
      },
      {
        category: 'Vibe Coding',
        name: 'Claude AI',
        level: 70,
        icon: ''
      }
    ];

    await Skill.insertMany(skills);
    console.log('Seeded skills');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
