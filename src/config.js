// Cloud Ascend Platform Configuration

// Configurable authentication route
export const AUTH_ROUTE = "/auth";

// Configurable statistics for the Hero section
export const communityStats = [
  {
    value: "500+",
    label: "Community Members"
  },
  {
    value: "25+",
    label: "Events Conducted"
  },
  {
    value: "10+",
    label: "Workshops Hosted"
  }
];

// About the Platform Features
export const platformFeatures = [
  {
    id: "event-reg",
    title: "Event Registration",
    description: "Discover, join, and track upcoming cloud workshops, bootcamps, and hackathons.",
    icon: "Calendar"
  },
  {
    id: "learning-roadmaps",
    title: "AWS Learning Roadmaps",
    description: "Follow structured, step-by-step guidance tailored for student builders to master cloud computing.",
    icon: "Map"
  },
  {
    id: "cert-guidance",
    title: "Certification Guidance",
    description: "Get structured resources, exam vouchers, and practice quizzes for AWS industry-recognized credentials.",
    icon: "Award"
  },
  {
    id: "community-acts",
    title: "Community Activities",
    description: "Connect with peer developers, share cloud projects, and collaborate on open-source solutions.",
    icon: "Users"
  },
  {
    id: "student-res",
    title: "Student Resources",
    description: "Access curated whitepapers, free credits guidance, and template repositories to build faster.",
    icon: "BookOpen"
  },
  {
    id: "quizzes",
    title: "Quizzes & Learning Labs",
    description: "Test your skills with cloud challenges, sandbox lab guides, and gamified trivia boards.",
    icon: "Gamepad2"
  }
];

// Mock Upcoming Events Preview (3-4 events) with image cover metadata and contextual CTA labels
export const upcomingEvents = [
  {
    id: "evt-1",
    title: "Cloud Practitioner Bootcamp",
    date: "June 24, 2026 • 10:00 AM IST",
    venue: "Lab 3, CSE Block & Hybrid",
    type: "Workshop",
    image: "/images/student_workshop.png",
    description: "A fast-paced, hands-on boot camp covering core AWS architecture, services, and billing. Perfect for beginners planning their AWS Certified Cloud Practitioner exam.",
    ctaText: "Register Now"
  },
  {
    id: "evt-2",
    title: "AWS Serverless Hackfest",
    date: "July 17-19, 2026 • 3-Day Sprint",
    venue: "Main Campus Incubation Hub",
    type: "Hackathon",
    image: "/images/student_hackathon.png",
    description: "Form a team, build cloud-native serverless solutions to real-world issues on AWS, and pitch to industry judges. Win AWS credits and premium merchandise.",
    ctaText: "Register Now"
  },
  {
    id: "evt-3",
    title: "Generative AI on AWS Session",
    date: "August 05, 2026 • 5:00 PM IST",
    venue: "Virtual Session via Discord",
    type: "Tech Talk",
    image: "/images/student_meetup.png",
    description: "Explore Amazon Bedrock and AWS Q. Learn how to integrate pre-trained foundation models into your React web applications in under an hour.",
    ctaText: "Register Now"
  }
];

// Community Gallery Items (student-focused activities) with mixed aspect ratio layout metrics
export const galleryItems = [
  {
    id: "gal-1",
    title: "Hands-on Cloud Lab",
    subtitle: "Students building serverless APIs",
    image: "/images/student_workshop.png",
    category: "Workshop",
    ratioClass: "ratio-landscape"
  },
  {
    id: "gal-2",
    title: "AWS Builder Day",
    subtitle: "Hackathon ideation session",
    image: "/images/student_hackathon.png",
    category: "Hackathon",
    ratioClass: "ratio-portrait"
  },
  {
    id: "gal-3",
    title: "Cloud Mixer Meetup",
    subtitle: "Peer networking & cloud debate",
    image: "/images/student_meetup.png",
    category: "Meetup",
    ratioClass: "ratio-square"
  },
  {
    id: "gal-4",
    title: "AWS Cloud Quest Challenge",
    subtitle: "Gamified cloud learning sprint",
    image: "/images/student_lab.png",
    category: "Activity",
    ratioClass: "ratio-portrait"
  },
  {
    id: "gal-5",
    title: "Alumni AMA Tech Session",
    subtitle: "AWS Solution Architects share tips",
    image: "/images/student_ama.png",
    category: "Tech Talk",
    ratioClass: "ratio-landscape"
  },
  {
    id: "gal-6",
    title: "Cloud Career Guidance Panel",
    subtitle: "Panel discussions on AWS Certifications",
    image: "/images/student_panel.png",
    category: "Guidance",
    ratioClass: "ratio-square"
  }
];
