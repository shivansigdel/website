// src/data/projectsData.js

/** @typedef {{title:string, blurb:string, tech:string[], highlights:string[], links?:{demo?:string, github?:string}}} Project */

/** @type {Project[]} */
export const projects = [
  {
    title: "Youth Sports Science Institute (J.P. Morgan Hackathon)",
    blurb:
      "Full-stack platform built for a J.P. Morgan hackathon: youth sports/STEM events with interactive calendar, RSVP/attendance, profiles, leaderboard, and sports tech news.",
    tech: ["Next.js 14", "React", "TailwindCSS", "Node.js", "Express", "MongoDB"],
    highlights: [
      "Built event lifecycle: create, edit, join, RSVP, and capacity tracking with MongoDB/Mongoose.",
      "Role-aware UX with calendar editing for creators, RSVP modal for attendees, and profile/leaderboard views.",
      "Sidebar pulls curated and live sports-tech news to keep the experience fresh and engaging."
    ],
    links: { github: "https://github.com/cfgtexas25/Team-25" },
  },
  {
    title: "Gibber — Regional Language Guessing Game",
    blurb:
      "iOS 17+ language guessing game where map clues and AI hints help you spot real dialects while dynamic 'gibberish' phrases (text + Azure narration) try to throw you off every round.",
    tech: ["Swift", "Xcode 16", "Firebase", "OpenAI", "Azure TTS", "UIKit"],
    highlights: [
      "Implemented single-player difficulty tiers plus real-time multiplayer matches with synchronized prompts, scoring, and invites.",
      "Built a regional generator that blends ChatGPT prompts with Azure SSML voices so every round includes fresh text and audio clues.",
      "Shipped Firebase-backed authentication, friends graph, profiles, and leaderboards with live presence indicators and theme controls.",
    ],
    links: { github: "https://github.com/shivansigdel/Gib" },
  },
  {
    title: "Filmly — Movie Recommendation Web Application",
    blurb:
      "Personalized movie recommendations using collaborative filtering (Truncated SVD) with nightly retraining.",
    tech: ["React", "Express", "Node.js", "MongoDB", "Docker", "AWS (EC2, S3)"],
    highlights: [
      "Built a full-stack app: React frontend, Node.js/Express API, MongoDB for users and movie ratings.",
      "Implemented collaborative filtering with Truncated SVD (scikit-learn) to return up to 20 personalized recommendations per request.",
      "Dockerized training pipeline on AWS (EC2 + S3) with a nightly schedule; hot-reloaded latent factors into the running API via an admin endpoint for zero-downtime updates.",
    ],
    links: { github: "https://github.com/shivansigdel/Filmly" },
  },
  {
    title: "Hermes Messaging Platform",
    blurb:
      "Full-stack messaging app with secure auth, DMs, group chat, and a clean UI.",
    tech: ["React", "Node.js", "Express", "MongoDB", "REST APIs", "UI/UX"],
    highlights: [
      "Collaborated with a team of 6 to build a secure messaging web app with user authentication, direct messages, and group chats.",
      "Designed and implemented core frontend features including login, sign-up, and the messaging dashboard.",
      "Won a head-to-head class competition based on functionality and design.",
    ],
    links: { github: "https://github.com/shivansigdel/Hermes" },
  },
  {
    title: "Sigdle — NBA Wordle-Style Game",
    blurb:
      "Wordle-inspired NBA guessing game where attributes like team, conference, division, position, height, and jersey number guide you to the mystery player.",
    tech: ["React", "TailwindCSS", "DaisyUI"],
    highlights: [
      "Developed a Wordle-style game focused on NBA players with attribute-based hints instead of letters.",
      "Implemented tile flip animations, streak/guess tracking, and a mobile-friendly UI with theme support.",
      "Deployed live version on Netlify with real-time NBA player data integration.",
    ],
    links: {
      github: "https://github.com/shivansigdel/sigdle",
      demo: "https://sigdle.netlify.app/",
    },
  },
];
