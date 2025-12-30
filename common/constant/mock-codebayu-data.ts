import { ICodeBayuData } from '@/common/types'

export const MOCK_CODEBAYU_DATA: ICodeBayuData = {
  careers: [
    {
      id: '1',
      position: 'Senior Frontend Developer',
      company: 'Tech Innovators Inc.',
      logo: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=TI',
      location: 'Jakarta, Indonesia',
      location_type: 'Hybrid',
      type: 'Full-time',
      start_date: new Date('2023-01-15'),
      end_date: null,
      link: 'https://techinnovators.com',
      slug: 'senior-frontend-developer-tech-innovators'
    },
    {
      id: '2',
      position: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      logo: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=DS',
      location: 'Bandung, Indonesia',
      location_type: 'Remote',
      type: 'Full-time',
      start_date: new Date('2021-06-01'),
      end_date: new Date('2022-12-31'),
      link: 'https://digitalsolutions.com',
      slug: 'full-stack-developer-digital-solutions'
    },
    {
      id: '3',
      position: 'Junior Web Developer',
      company: 'StartUp Ventures',
      logo: 'https://via.placeholder.com/150/00FF00/FFFFFF?text=SV',
      location: 'Surabaya, Indonesia',
      location_type: 'On-site',
      type: 'Contract',
      start_date: new Date('2020-03-10'),
      end_date: new Date('2021-05-31'),
      link: null,
      slug: 'junior-web-developer-startup-ventures'
    }
  ],
  projects: [
    {
      id: 1,
      title: 'E-Commerce Platform',
      slug: 'e-commerce-platform',
      description: 'A modern e-commerce platform built with Next.js and TypeScript, featuring real-time inventory management and payment integration.',
      image: 'https://via.placeholder.com/600x400/4F46E5/FFFFFF?text=E-Commerce',
      link_demo: 'https://demo-ecommerce.example.com',
      link_github: 'https://github.com/username/ecommerce-platform',
      stacks: ['Next.js', 'TypeScript', 'TailwindCSS', 'Prisma', 'PostgreSQL'],
      content: 'Full project documentation and implementation details...',
      is_show: true,
      is_featured: true
    },
    {
      id: 2,
      title: 'Task Management App',
      slug: 'task-management-app',
      description: 'A collaborative task management application with real-time updates, team collaboration features, and advanced filtering.',
      image: 'https://via.placeholder.com/600x400/10B981/FFFFFF?text=Task+Manager',
      link_demo: 'https://demo-taskmanager.example.com',
      link_github: 'https://github.com/username/task-manager',
      stacks: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
      content: null,
      is_show: true,
      is_featured: true
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      slug: 'weather-dashboard',
      description: 'A beautiful weather dashboard with forecasts, interactive maps, and location-based weather alerts.',
      image: 'https://via.placeholder.com/600x400/F59E0B/FFFFFF?text=Weather+App',
      link_demo: 'https://demo-weather.example.com',
      link_github: null,
      stacks: ['Vue.js', 'TypeScript', 'Chart.js', 'OpenWeather API'],
      content: 'Weather dashboard with advanced features...',
      is_show: true,
      is_featured: false
    },
    {
      id: 4,
      title: 'Portfolio Website',
      slug: 'portfolio-website',
      description: 'A personal portfolio website showcasing projects, skills, and blog posts with a modern design.',
      image: 'https://via.placeholder.com/600x400/8B5CF6/FFFFFF?text=Portfolio',
      link_demo: null,
      link_github: 'https://github.com/username/portfolio',
      stacks: ['Next.js', 'MDX', 'TailwindCSS', 'Framer Motion'],
      content: null,
      is_show: false,
      is_featured: false
    }
  ],
  learns: [
    {
      id: 'learn-1',
      title: 'Complete React Developer Course',
      slug: 'complete-react-developer',
      description: 'Master React from basics to advanced concepts including hooks, context API, and performance optimization.',
      image: 'https://via.placeholder.com/400x300/61DAFB/000000?text=React',
      is_new: true,
      level: 'Intermediate',
      is_show: true,
      language: 'English'
    },
    {
      id: 'learn-2',
      title: 'TypeScript Fundamentals',
      slug: 'typescript-fundamentals',
      description: 'Learn TypeScript from scratch and understand how to write type-safe JavaScript applications.',
      image: 'https://via.placeholder.com/400x300/3178C6/FFFFFF?text=TypeScript',
      is_new: true,
      level: 'Beginner',
      is_show: true,
      language: 'English'
    },
    {
      id: 'learn-3',
      title: 'Next.js Full Stack Development',
      slug: 'nextjs-full-stack',
      description: 'Build full-stack applications with Next.js, including API routes, server-side rendering, and deployment.',
      image: 'https://via.placeholder.com/400x300/000000/FFFFFF?text=Next.js',
      is_new: false,
      level: 'Advanced',
      is_show: true,
      language: 'Indonesian'
    },
    {
      id: 'learn-4',
      title: 'CSS Grid & Flexbox Mastery',
      slug: 'css-grid-flexbox',
      description: 'Master modern CSS layout techniques with Grid and Flexbox for responsive web design.',
      image: 'https://via.placeholder.com/400x300/264DE4/FFFFFF?text=CSS',
      is_new: false,
      level: 'Beginner',
      is_show: true,
      language: 'English'
    },
    {
      id: 'learn-5',
      title: 'Node.js Backend Development',
      slug: 'nodejs-backend',
      description: 'Build scalable backend applications with Node.js, Express, and database integration.',
      image: 'https://via.placeholder.com/400x300/339933/FFFFFF?text=Node.js',
      is_new: false,
      level: 'Intermediate',
      is_show: false,
      language: 'Indonesian'
    }
  ],
  roadmaps: {
    frontend: [
      {
        icon: '📚',
        title: 'HTML & CSS Basics',
        linkIndonesia: '/learn/html-css-basics-id',
        linkEnglish: '/learn/html-css-basics-en'
      },
      {
        icon: '⚡',
        title: 'JavaScript Fundamentals',
        linkIndonesia: '/learn/javascript-fundamentals-id',
        linkEnglish: '/learn/javascript-fundamentals-en'
      },
      {
        icon: '⚛️',
        title: 'React Framework',
        linkIndonesia: '/learn/react-framework-id',
        linkEnglish: '/learn/react-framework-en'
      },
      {
        icon: '🎨',
        title: 'Modern CSS (Grid & Flexbox)',
        linkIndonesia: '/learn/modern-css-id',
        linkEnglish: '/learn/modern-css-en'
      },
      {
        icon: '🚀',
        title: 'Next.js & SSR',
        linkIndonesia: '/learn/nextjs-ssr-id',
        linkEnglish: '/learn/nextjs-ssr-en'
      }
    ],
    mastering_react: [
      {
        icon: '🎯',
        title: 'React Hooks Deep Dive',
        linkIndonesia: '/learn/react-hooks-id',
        linkEnglish: '/learn/react-hooks-en'
      },
      {
        icon: '🔄',
        title: 'State Management (Redux/Zustand)',
        linkIndonesia: '/learn/state-management-id',
        linkEnglish: '/learn/state-management-en'
      },
      {
        icon: '⚡',
        title: 'Performance Optimization',
        linkIndonesia: '/learn/react-performance-id',
        linkEnglish: '/learn/react-performance-en'
      },
      {
        icon: '🧪',
        title: 'Testing with Jest & RTL',
        linkIndonesia: '/learn/react-testing-id',
        linkEnglish: '/learn/react-testing-en'
      },
      {
        icon: '🏗️',
        title: 'Advanced Patterns',
        linkIndonesia: '/learn/react-patterns-id',
        linkEnglish: '/learn/react-patterns-en'
      }
    ]
  },
  services: [
    {
      id: 'service-1',
      title: 'Web Development',
      description: 'Custom web application development using modern technologies like React, Next.js, and TypeScript.',
      tag: 'development',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-06-20T14:30:00Z'
    },
    {
      id: 'service-2',
      title: 'UI/UX Design',
      description: 'Creating beautiful and intuitive user interfaces with focus on user experience and accessibility.',
      tag: 'design',
      createdAt: '2024-02-01T09:00:00Z',
      updatedAt: '2024-07-10T16:45:00Z'
    },
    {
      id: 'service-3',
      title: 'Technical Consulting',
      description: 'Expert advice on technology stack selection, architecture design, and best practices implementation.',
      tag: 'consulting',
      createdAt: '2024-03-10T11:30:00Z',
      updatedAt: null
    },
    {
      id: 'service-4',
      title: 'Code Review & Mentoring',
      description: 'Professional code review services and one-on-one mentoring for developers looking to improve their skills.',
      tag: 'education',
      createdAt: '2024-04-05T08:15:00Z',
      updatedAt: '2024-08-15T10:20:00Z'
    },
    {
      id: 'service-5',
      title: 'API Development',
      description: 'RESTful and GraphQL API development with proper documentation and security best practices.',
      tag: 'development',
      createdAt: '2024-05-20T13:00:00Z',
      updatedAt: null
    }
  ]
}
