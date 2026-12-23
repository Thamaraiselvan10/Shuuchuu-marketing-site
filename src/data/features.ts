export interface Feature {
  id: string;
  icon: string;
  kicker: string;
  title: string;
  promise: string;
  bullets: string[];
  mock: "focus" | "tasks" | "goals" | "habits" | "calendar" | "notes" | "diary";
  note?: string;
}

export const FEATURES: Feature[] = [
  {
    id: "focus", icon: "hourglass", kicker: "Focus Time", mock: "focus",
    title: "Real sand for the hours that count.",
    promise: "Choose a task, set the time, and watch the sand fall. Wandering thoughts get a parking lot. Tired eyes get a break.",
    bullets: [
      "Hourglass dial from 5 to 120 min",
      "Task beside the timer, duration from its estimate",
      "Always-on-top mini timer",
      "8 procedural lo-fi beats plus Soft rain, Brown noise, Warm drone and Lo-fi pad: offline, never repeating",
      "Or play your own MP3s",
      "Distraction parking lot: each thought becomes a task or a note",
      "A calm session-end card, eye rest after 45+ min and quiet companion lines",
      "Optional water reminders: a soft sound and a \"sip of water\" note every 20 to 60 min, never pausing the session",
    ],
    note: "Try it: drag the ring or tap a preset, then press Start.",
  },
  {
    id: "tasks", icon: "checkcircle", kicker: "Tasks", mock: "tasks",
    title: "Type it the way you would say it.",
    promise: "Write \"call mom tomorrow 5pm\" and Shuuchuu sorts out the rest. Then fill Today's Focus on purpose, with nudges that keep it honest.",
    bullets: [
      "Today's Focus cart you fill on purpose",
      "Smart nudges by priority, due time and estimate",
      "Kanban with drag and drop",
      "Quick capture with a natural-language parser (Shift+Enter sends it to today)",
      "Plan it for a day, then a time (morning, afternoon, evening or your own), and it shows on the Calendar",
      "Planned later as day columns: the next 7 days with free time left in each, drag tasks between days",
      "Estimates on every task, a \"Done today\" list and a carry-over prompt",
      "Floating task windows with a dock",
    ],
  },
  {
    id: "goals", icon: "target", kicker: "Goals & Projects", mock: "goals",
    title: "Goals with a trail you can follow.",
    promise: "Goals hold the big picture, Tasks holds today. Cut a goal into milestones and steps, then send a step to Tasks the moment you are ready to do it.",
    bullets: [
      "Milestones with steps on a journey path",
      "Active, Someday and Achieved",
      "Pace forecast and stall detection",
      "12 code-drawn cover landscapes, or your own image",
      "Slim goal cards: progress and your next step at a glance",
      "A logbook of the journey",
      "Send any step to Tasks",
    ],
  },
  {
    id: "habits", icon: "repeat", kicker: "Habits", mock: "habits",
    title: "Streaks with a soft landing.",
    promise: "Built on \"never miss twice\". Skip a day and nothing resets to zero. The habit simply waits for you to return.",
    bullets: [
      "Forgiving \"never miss twice\" streaks",
      "Habit strength ring",
      "Rest days and pause",
      "Heatmap and weekly review",
      "Builder with habit stacking, a two-minute version, a cue and identity framing",
      "Unfinished habit? It saves a draft instead of losing it",
      "Short animated stories on why habits work, narrated in English or Tamil",
      "Break a bad habit by tracking only its good replacement",
    ],
  },
  {
    id: "calendar", icon: "calendar", kicker: "Calendar", mock: "calendar",
    title: "See the hours before you spend them.",
    promise: "Drag to block out time, compare your load with what is free, and book rest like any other appointment.",
    bullets: [
      "Day, week, month and agenda views",
      "Drag to time-block",
      "Load versus free time",
      "Rest blocks",
      "Weekly planner and quick add",
      "\"Find a time\"",
    ],
  },
  {
    id: "notes", icon: "note", kicker: "Notes", mock: "notes",
    title: "Catch the thought before it leaves.",
    promise: "A docs-style editor with a sketch pad, linked notes, and a global hotkey that grabs a thought from anywhere in Windows.",
    bullets: [
      "Docs-style editor and sketch pad",
      "[[links]] and backlinks",
      "Labels, pins and a board view",
      "One inbox for everything",
      "Ctrl+Shift+Space captures from anywhere in under 2 seconds",
      "PDF export",
    ],
  },
  {
    id: "diary", icon: "book", kicker: "Private Diary", mock: "diary",
    title: "A diary with a real lock.",
    promise: "Sealed with a PIN, protected by real encryption, and recoverable with a code only you hold.",
    bullets: [
      "A closed journal with a clasp: type your PIN and it opens",
      "Real encryption with a recovery code",
      "Mood, emotions and tags",
      "48 drawn stickers plus your own photo stickers",
      "On this day",
      "Insights and export as a real PDF journal",
    ],
  },
];
