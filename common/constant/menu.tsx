import {
  BiEditAlt as BlogIcon,
  BiPaperPlane as ContactIcon,
  BiCategoryAlt as DashboardIcon,
  BiHomeSmile as HomeIcon,
  BiBookBookmark as LearnIcon,
  BiLeaf as ProfileIcon,
  BiArchive as ProjectIcon
} from 'react-icons/bi'
import { BsLinkedin as LinkedinIcon, BsWhatsapp as WhatsappIcon, BsInstagram as InstagramIcon, BsTiktok as TiktokIcon } from 'react-icons/bs'
import { LuTrello, LuWorkflow } from 'react-icons/lu'
import { PiChatTeardropDotsBold as ChatIcon } from 'react-icons/pi'

import { MenuItemProps, SocialMedia } from '../types/menu'

export const MENU_ITEMS: MenuItemProps[] = [
  // {
  //   title: 'Home',
  //   href: '/',
  //   icon: <HomeIcon />,
  //   isShow: true,
  //   isExternal: false,
  //   eventName: 'Pages: Home'
  // },
  {
    title: 'About',
    href: '/about',
    icon: <ProfileIcon />,
    isShow: true,
    isExternal: false,
    eventName: 'Pages: About'
  },
  // {
  //   title: 'Blog',
  //   href: '/blog?category=home',
  //   icon: <BlogIcon />,
  //   isShow: true,
  //   isExternal: false,
  //   eventName: 'Pages: Blog'
  // },
  {
    title: 'Projects',
    href: '/projects',
    icon: <ProjectIcon />,
    isShow: true,
    isExternal: false,
    eventName: 'Pages: Projects'
  },

  // {
  //   title: 'Learn',
  //   href: '/learn',
  //   icon: <LearnIcon />,
  //   isShow: false,
  //   isExternal: false,
  //   eventName: 'Pages: Learn'
  // },
  // {
  //   title: 'Roadmap',
  //   href: '/roadmap?tribe=frontend-developer',
  //   icon: <LuWorkflow />,
  //   isShow: true,
  //   isExternal: false,
  //   eventName: 'Pages: Roadmap'
  // },
  // {
  //   title: 'Task Board',
  //   href: '/board',
  //   icon: <LuTrello />,
  //   isShow: true,
  //   isExternal: false,
  //   eventName: 'Pages: Task Board'
  // },
  // {
  //   title: 'Chat Room',
  //   href: '/chat',
  //   icon: <ChatIcon />,
  //   isShow: true,
  //   isExternal: false,
  //   eventName: 'Pages: Chat Room'
  // },
  {
    title: 'Contact',
    href: '/contact',
    icon: <ContactIcon />,
    isShow: true,
    isExternal: false,
    eventName: 'Pages: Contact'
  },
  // {
  //   title: 'Dashboard',
  //   href: '/dashboard',
  //   icon: <DashboardIcon />,
  //   isShow: true,
  //   isExternal: false,
  //   eventName: 'Pages: Dashboard'
  // }
]

export const SOCIAL_MEDIA: SocialMedia[] = [
  {
    id: 'TikTok',
    title: 'Follow for content',
    description: 'Watch short-form videos and coding tips on TikTok.',
    href: 'https://www.tiktok.com/@geminiixgemini',
    icon: <TiktokIcon className="text-xl md:text-3xl" />,
    classContainer:
      'border-slate-800 from-slate-700 to-slate-900 dark:border-slate-600 dark:from-slate-900 dark:to-slate-950',
    classText: 'text-white dark:text-slate-400',
    classLink: 'bg-slate-900 hover:bg-slate-800 dark:bg-slate-400 dark:hover:bg-slate-300',
    classIcon: 'bg-slate-900 dark:bg-slate-500'
  },
  {
    id: 'Instagram',
    title: 'Follow my journey',
    description: 'Stay updated with my latest projects and daily coding life.',
    href: 'https://www.instagram.com/wahhdeee/',
    icon: <InstagramIcon className="text-xl md:text-3xl" />,
    classContainer:
      'border-pink-300 from-pink-100 to-pink-200 dark:border-pink-600 dark:from-pink-900 dark:to-pink-950',
    classText: 'text-pink-600 dark:text-pink-400',
    classLink: 'bg-pink-600 hover:bg-pink-500 dark:bg-pink-400 dark:hover:bg-pink-300',
    classIcon: 'bg-pink-600 dark:bg-pink-500'
  },
  {
    id: 'LinkedIn',
    title: 'Let`s connect',
    description: 'Connect for collaboration or explore my professional experience.',
    href: 'https://www.linkedin.com/in/igmn-bagus-dwika-w-7a0785291/',
    icon: <LinkedinIcon className="text-xl md:text-3xl" />,
    classContainer:
      'border-blue-300 from-blue-100 to-blue-200 dark:border-blue-600 dark:from-blue-900 dark:to-blue-950',
    classText: 'text-blue-600 dark:text-blue-400',
    classLink: 'bg-blue-600 hover:bg-blue-500 dark:bg-blue-400 dark:hover:bg-blue-300',
    classIcon: 'bg-blue-600 dark:bg-blue-500'
  },
  {
    id: 'WhatsApp',
    title: 'Send me a message',
    description: 'Reach out directly via WhatsApp for quick conversations.',
    href: 'https://wa.me/+6289686000991',
    icon: <WhatsappIcon className="text-xl md:text-3xl" />,
    classContainer:
      'border-green-300 from-green-100 to-green-200 dark:border-green-600 dark:from-green-900 dark:to-green-950',
    classText: 'text-green-600 dark:text-green-400',
    classLink: 'bg-green-600 hover:bg-green-500 dark:bg-green-400 dark:hover:bg-green-300',
    classIcon: 'bg-green-600 dark:bg-green-500'
  }
]

export const BLOG_LINK = [
  {
    id: null,
    href: '?category=home',
    label: 'Home',
    value: 'home'
  },
  {
    id: 24593,
    href: '?category=nextjs',
    label: 'Next.js',
    value: 'nextjs'
  },
  {
    id: 24596,
    href: '?category=typescript',
    label: 'TypeScript',
    value: 'typescript'
  },
  // {
  //   id: null,
  //   href: '/roadmap?tribe=frontend-developer',
  //   label: 'Roadmap',
  //   value: 'roadmap'
  // }
]
