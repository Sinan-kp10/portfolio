export const profile = {
  name: 'Sinan',
  role: 'MERN Stack Developer',
  intro:
    'I build responsive web apps with thoughtful interfaces and reliable APIs, from the first sketch to deployment.',
  about: [
    "I'm a full-stack developer based in Kerala, India, driven by curiosity and a passion for technology. As a self-directed learner, I enjoy exploring new technologies, researching how things work, and solving real-world problems through practical development.",
    "I enjoy working across the entire development process, from creating intuitive user interfaces to building reliable backend systems, with a strong focus on performance, scalability, and optimization. I'm always looking for opportunities to expand my knowledge, refine my skills, and find better ways to build software.",
  ],
  email: 'sinankp9503@gmail.com',
  github: 'https://github.com/Sinan-kp10',
  linkedin: 'https://www.linkedin.com/in/muhammed-sinan-kp-853057383',
}
export const skills = {
  Frontend: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
  Backend: ['Node.js', 'Express', 'REST APIs', 'GraphQL', 'Strapi', 'Microservices'],
  Databases: ['SQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Prisma'],
  'AI integration': ['RAG', 'LangChain', 'LangGraph', 'Tool calling'],
  'Cloud & DevOps': ['AWS', 'Google Cloud', 'Vercel', 'Docker', 'CI/CD'],
  Tools: ['Git', 'Figma', 'Postman'],
}
export const projects = [
  {
    name: 'Dealio',
    type: 'Quotation marketplace',
    id: 'dealio',
    demo: 'https://dealio.sinankp.in/',
    repo: 'https://github.com/Sinan-kp10/Dealio',
    summary:
      'Request bulk orders from verified sellers and compare their proposals with AI assistance.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    problem:
      'Buyers sourcing products in bulk need to compare offers from different sellers without losing track of each negotiation.',
    solution:
      'I built a shared quotation workflow where buyers post requests, verified businesses submit proposals and buyers can use AI to compare offers before accepting a deal.',
  },
  {
    name: 'Quavix',
    type: 'Electronics store',
    id: 'quavix',
    demo: 'https://quavix-ecommerce-platform.onrender.com',
    repo: 'https://github.com/Sinan-kp10/quavix-ecommerce-platform',
    summary:
      'Find electronics by brand and price, pay online or on delivery, and track orders and refunds.',
    stack: ['Node.js', 'Express', 'MongoDB', 'EJS'],
    problem:
      'An electronics store needs to handle returns, refunds and invoices alongside product discovery and checkout.',
    solution:
      'I separated the storefront and admin views from the business logic using MVC and a service layer. Checkout supports Razorpay, a digital wallet and cash on delivery.',
  },
  {
    name: 'Tic-Tac-Toe',
    type: 'Multiplayer game',
    id: 'tic-tac-toe',
    demo: 'https://tic-tac-toe-phi-olive-31.vercel.app',
    repo: 'https://github.com/Sinan-kp10/Tic-Tac-Toe',
    summary:
      'Play on one device, invite a friend to an online room or take on the computer at three difficulty levels.',
    stack: ['React', 'React Router', 'Vite'],
    problem:
      'Players need to know whose turn it is and which moves are valid across local, computer and online matches.',
    solution:
      'I added session IDs for online rooms, turn indicators and checks for occupied squares. The board highlights the winning line and offers a rematch.',
  },
]
