import carRental from "./projectImage/car-rental.png";
import toysland from "./projectImage/toysland.png";
import blogify from "./projectImage/blogify.png";
import threadMart from "./projectImage/thread-mart.png"

export const projectsData = [
  {
    id: 1,
    title: "Thread Mart – Multi-Vendor Garments Marketplace",
    description:
      "A role-based multi-vendor garments marketplace with dashboards, Stripe payments, and real-world e-commerce workflows.",
    deepIntro:
      "Thread Mart is a full-stack MERN application designed to simulate a real-world multi-vendor garments marketplace. The platform connects buyers and garment managers through a centralized system where admins control users, products, and payments. It features role-based dashboards, Stripe payment integration, analytics with charts, rich text product descriptions, and a modern animated UI focused on scalability, security, and user experience.",

    techStack: [
      "React",
      "React Router",
      "Tailwind CSS",
      "DaisyUI",
      "Framer Motion",
      "@tanstack/react-query",
      "Axios",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Authentication",
      "JWT",
      "Stripe",
      "Rich Text Editor",
      "Chart.js",
    ],

    image: threadMart,
    images: [],
    liveLink: "https://thread-mart.web.app",
    githubFrontend: "https://github.com/kamrulhasanPro/Thread-Mart",
    githubBackend: "https://github.com/kamrulhasanPro/Thread-Mart-Backend",

    features: [
      "Role-based system with Admin, Manager, and Buyer dashboards",
      "Multi-vendor marketplace with centralized management",
      "Secure Stripe payment gateway with real-world checkout flow",
      "Dashboard overview with charts and analytics for different roles",
      "Product search, filtering, and sorting",
      "Order management with role-specific visibility",
      "Rich text editor for formatted product descriptions",
      "Protected routes using Firebase Authentication and JWT",
      "Newsletter subscription system",
      "Contact form with email delivery",
      "Responsive layout with smooth scrolling and Framer Motion animations",
    ],

    challenges: [
      "Designing role-based access control across client and server",
      "Implementing secure Stripe payment flow with order validation",
      "Ensuring managers can access only their own products and orders",
      "Synchronizing dashboard data and charts for different user roles",
      "Maintaining UI performance while using animations and charts",
    ],

    improvements: [
      "Add refund and payment dispute handling",
      "Implement invoice generation after successful payment",
      "Add email notifications for order and payment status",
      "Introduce product reviews and ratings",
      "Advanced admin analytics and sales reporting",
    ],
  },
  {
    id: 2,
    title: "Car Rental – Full Stack MERN Platform",
    description:
      "A modern car rental platform with advanced filtering, booking system, dashboard analytics, and smooth animated UI.",
    deepIntro:
      "Car Rental is a full-stack MERN application designed to deliver a professional car booking experience. The platform allows users to browse, filter, sort, and book cars with real-time availability, while authenticated users can manage bookings and listings through a dedicated dashboard. The project focuses on performance, clean UI, smooth animations, and real-world features such as theme toggling, charts, newsletter subscription, and email-based contact system.",

    techStack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "JWT",
      "Axios",
      "Swiper",
      "Framer Motion",
    ],

    image: carRental,
    images: [],

    liveLink: "https://car-rental-9358d.web.app",
    githubFrontend: "https://github.com/kamrulhasanPro/Car-Rental-Client",
    githubBackend: "https://github.com/kamrulhasanPro/Car-Rental-Server",

    features: [
      "Car search by name with brand filtering",
      "Sorting cars by price (Low–High, High–Low), newest and oldest",
      "Secure car booking system with authentication",
      "Dark and light theme toggle",
      "Dashboard with overview charts and statistics",
      "Separate dashboard layout for bookings and car management",
      "Add, update, and delete car listings (protected routes)",
      "User profile update functionality",
      "Responsive UI with smooth scrolling and Framer Motion animations",
      "Newsletter subscription system",
      "Contact form with email delivery",
    ],

    challenges: [
      "Implementing dynamic car availability and booking logic",
      "Securing protected routes using Firebase Auth and JWT",
      "Designing a scalable dashboard layout with charts",
      "Managing global theme state (dark / light mode)",
      "Ensuring smooth animations without affecting performance",
    ],

    improvements: [
      "Integrate payment gateway",
      "Add admin role management",
      "Implement booking confirmation emails",
    ],
  },

  {
    id: 3,
    title: "ToysLand - Kids Toys Application",
    description:
      "A modern and child-friendly toys application featuring three toy categories, secure authentication, responsive UI, and smooth browsing experience for children.",

    deepIntro:
      "ToysLand is a playful and interactive kids toys application designed for children to explore toys easily. It includes three main categories—Puzzle Games, Remote Control Cars, and Rocker Toys. The app is built with a clean, colorful UI, Firebase authentication, dynamic category filtering, and responsive layouts. This project reflects my ability to build modern kid-focused applications with secure login, clean UX, and real-time UI enhancements.",

    techStack: [
      "React",
      "Firebase",
      "React Router",
      "TailwindCSS",
      "DaisyUI",
      "Swiper",
      "Axios",
      "React-Toastify",
      "SweetAlert2",
    ],

    image: toysland,

    liveLink: "https://toysland-5cdae.web.app",
    githubFrontend: "https://github.com/kamrulhasanPro/ToysLand-Website",

    challenges: [
      "Designing a kid-friendly and colorful UI",
      "Implementing Firebase authentication securely",
      "Creating smooth category-wise toy filtering",
      "Managing responsive layouts for all devices",
      "Adding real-time notifications and loading states",
    ],

    improvements: [
      "Add AI-based personalized toy recommendations",
      "Add wishlist or favorite toys feature",
      "Introduce reviews and ratings for toys",
      "Add interactive animated toy preview",
      "Implement toy purchase system using Stripe",
    ],
    features: [],
  },
  {
    id: 4,
    title: "Blogify – Exploring Next.js Blog Website",
    description:
      "A fully SEO-optimized blog platform built with Next.js, featuring markdown support, dynamic routing, blog categories, code highlighting, and super-fast performance.",
    deepIntro:
      "Blogify is a modern developer-friendly blog system that focuses on speed, SEO, readability, and structured blog management. Using Next.js dynamic routes and pre-rendering, Blogify delivers extremely fast page performance. It is built as a long-term growth platform with clean UI and file-based markdown blogging.",
    techStack: [
      "Next.js",
      "React",
      "TailwindCSS",
      "NextAuth.js",
      "Vercel Hosting",
    ],
    image: blogify,
    images: [
      "https://media.licdn.com/dms/image/v2/D4E22AQGE5cFRtvvU7w/feedshare-shrink_1280/B4EZrKd0BkHMAs-/0/1764333407647?e=1770249600&v=beta&t=6FYVRNmo8FFKQLa3CFDMGExytzyxrtSeNK4eI_ZPcPI",
    ],
    liveLink: "https://blogify-lilac-two.vercel.app",
    githubFrontend: "https://github.com/kamrulhasanPro/Blogify",
    challenges: [
      "Implementing dynamic routing & static generation",
      "SEO optimization with metadata & OG tags",
      "Building MDX blog support",
      "Adding smooth scroll & responsive typography",
    ],
    improvements: [
      "Add comment system (Firebase or MongoDB)",
      "Add admin dashboard for writing blogs online",
      "Add dark mode for better reading experience",
      "Enable blog search and tag filtering",
    ],
    features: [],
  },
];
