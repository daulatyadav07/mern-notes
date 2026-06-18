 export const cards = [
  {
    title: "Project Kickoff Notes",
    id:1,
    content: `
• Agenda:
   1. Introductions
   2. Project goals
   3. Timeline discussion
   4. Assigning responsibilities

• Key Points:
   - Budget approval pending
   - Need design mockups by next week
   - Client prefers weekly updates
    `,
    tags: ["#project", "#meeting", "#kickoff"],
    attachments: [{ name: "Kickoff_Agenda.pdf", type: "pdf" }],
    pinned: true,
    archived: false
  },
  {
    title: "Weekend Plans",
    id:2,
    content: `
- Buy groceries
- Call mom
- Finish reading 'Atomic Habits'
- Movie night with friends
    `,
    tags: ["#personal", "#weekend"],
    attachments: [{ name: "ShoppingList.txt", type: "text" }],
    pinned: false,
    archived: false
  },
  {
    title: "JavaScript Basics",
    id:3,
    content: `
• Variables: var, let, const
• Functions: function vs arrow functions
• Objects & Arrays
• DOM Manipulation basics
    `,
    tags: ["#study", "#javascript"],
    attachments: [{ name: "JS_Notes.pdf", type: "pdf" }],
    pinned: true,
    archived: false
  },
  {
    title: "Grocery List",
    id:4,
    content: `
- Milk
- Bread
- Eggs
- Apples
- Coffee
    `,
    tags: ["#shopping", "#groceries"],
    attachments: [],
    pinned: false,
    archived: false
  },
  {
    title: "Creative Ideas",
    id:5,
    content: `
Brainstorming session:
- Mobile app for pet care
- AI-powered recipe generator
- Smart plant watering system
    `,
    tags: ["#ideas", "#brainstorm"],
    attachments: [{ name: "Sketch.png", type: "image" }],
    pinned: false,
    archived: false
  },
  {
    title: "Fitness Tracker",
    id:6,
    content: `
Workout Log:
- Monday: Cardio 30 min
- Wednesday: Strength training
- Friday: Yoga
    `,
    tags: ["#fitness", "#health"],
    attachments: [],
    pinned: true,
    archived: false
  },
  {
    title: "Book Notes",
    content: `
Book: 'Deep Work' by Cal Newport
- Focused work increases productivity
- Minimize distractions
- Schedule deep work blocks
    `,
    tags: ["#reading", "#notes"],
    attachments: [{ name: "BookSummary.docx", type: "doc" }],
    pinned: false,
    archived: false
  }
];
