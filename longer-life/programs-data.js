// Content for the four Longer Life programs.
// Icons are inline SVG path strings (Feather-style), rendered by script.js.
const PROGRAMS = [
  {
    id: "sauna",
    name: "Sauna Therapy",
    tagline: "Heat exposure for cardiovascular and cellular resilience.",
    icon: '<path d="M4 15s1.5-2 1.5-4S4 8 4 8m4 7s1.5-2 1.5-4S8 7 8 7m4 8s1.5-2 1.5-4-1.5-3-1.5-3m4 7s1.5-2 1.5-4-1.5-4-1.5-4M3 21h18"/>',
    duration: "45 min / session",
    frequency: "3–4x per week",
    format: "Individual or group",
    level: "All fitness levels",
    overview: "Our medical-grade infrared and traditional saunas raise core body temperature in a controlled environment, triggering the same cardiovascular response as moderate exercise. Regular sessions improve heart health, support detoxification through sweating, ease chronic muscle and joint pain, and have been linked in long-term studies to significantly reduced risk of cardiovascular disease and all-cause mortality.",
    benefits: [
      "Improves cardiovascular endurance and lowers blood pressure over time",
      "Increases heat-shock proteins that support cellular repair and longevity",
      "Reduces chronic muscle tension, joint stiffness and inflammation",
      "Promotes deeper sleep and lowers cortisol/stress levels",
      "Supports skin health and circulation through increased blood flow"
    ],
    whatToExpect: "Your first session begins with a vitals check and a short consultation to set safe temperature and duration limits. Sessions are supervised, with hydration breaks and gradual heat acclimation over your first two weeks before moving to our standard 45-minute protocol.",
  },
  {
    id: "physiotherapy",
    name: "Physiotherapy",
    tagline: "Personalized rehabilitation to restore strength and mobility.",
    icon: '<path d="M6 4a2 2 0 104 0 2 2 0 00-4 0zM8 8l-3 3 2 2 3-2 2 4-1 5h3l1-6-2-3 2-2 3 1 2-2-4-2-3 1-4-2z"/>',
    duration: "50 min / session",
    frequency: "2–3x per week",
    format: "One-on-one with licensed therapist",
    level: "Post-surgery, injury & chronic pain",
    overview: "Led by licensed physiotherapists, this program builds a personalized recovery plan around your injury, surgery history, or chronic pain condition. Using manual therapy, targeted strengthening, and mobility work, we help you regain function safely and reduce the risk of re-injury — whether you're recovering from a joint replacement, sports injury, or living with arthritis or back pain.",
    benefits: [
      "Restores strength, flexibility and range of motion",
      "Reduces chronic pain without over-reliance on medication",
      "Speeds up post-surgical and post-injury recovery timelines",
      "Improves posture, balance and fall prevention for older adults",
      "Builds a home exercise plan for long-term maintenance"
    ],
    whatToExpect: "Your first visit includes a full movement assessment, pain and mobility scoring, and goal-setting with your therapist. You'll leave with a custom treatment plan, and progress is re-assessed every 2 weeks to adjust intensity and exercises.",
  },
  {
    id: "diabetes",
    name: "Type 2 Diabetes Reversal",
    tagline: "A structured, medically supervised path to metabolic health.",
    icon: '<path d="M12 2v6M12 22v-6M4.9 4.9l4.2 4.2M14.9 14.9l4.2 4.2M2 12h6M16 12h6M4.9 19.1l4.2-4.2M14.9 9.1l4.2-4.2"/>',
    duration: "12-week core program",
    frequency: "Weekly coaching + daily tracking",
    format: "1:1 coaching with medical oversight",
    level: "Pre-diabetes to Type 2 diabetes",
    overview: "Our flagship program combines nutrition therapy, structured movement, sleep optimization and continuous glucose monitoring to address the root cause of Type 2 diabetes — insulin resistance. Working alongside your physician, our metabolic health coaches guide you through a 12-week protocol designed to lower HbA1c, reduce or eliminate medication dependency (under medical supervision), and build habits that sustain remission long-term.",
    benefits: [
      "Lowers HbA1c and fasting glucose through personalized nutrition plans",
      "Reduces dependency on insulin and oral medication over time",
      "Improves energy, weight and cardiovascular risk markers",
      "Continuous glucose monitoring for real-time feedback and coaching",
      "Ongoing physician collaboration to adjust medication safely"
    ],
    whatToExpect: "You'll begin with a full metabolic panel, HbA1c test and consultation with our care team. Weeks 1–4 focus on nutrition and glucose stabilization, weeks 5–8 introduce structured movement and strength training, and weeks 9–12 focus on habit consolidation and medication review with your physician.",
  },
  {
    id: "coldplunge",
    name: "Cold Plunge",
    tagline: "Controlled cold exposure for recovery and mental resilience.",
    icon: '<path d="M12 2v20M4 7l8 3 8-3M4 12l8 3 8-3M4 17l8 3 8-3"/>',
    duration: "10–15 min / session",
    frequency: "2–3x per week",
    format: "Individual, supervised",
    level: "All fitness levels (medical screening required)",
    overview: "Cold plunge therapy uses controlled exposure to cold water (often paired directly after a sauna session) to reduce inflammation, speed up muscle recovery, and build mental resilience through deliberate discomfort. Our supervised plunges are temperature-controlled and monitored by staff trained in cold-exposure safety protocols, making it accessible even for first-timers.",
    benefits: [
      "Reduces exercise-induced muscle soreness and inflammation",
      "Improves circulation and cardiovascular adaptability",
      "Boosts alertness, mood and stress resilience",
      "Supports immune function with regular practice",
      "Pairs powerfully with sauna sessions for contrast therapy"
    ],
    whatToExpect: "First-time members complete a brief health screening before their plunge. Sessions start at a shorter duration and gradually build up, with a staff member present throughout to guide breathing technique and monitor safety.",
  },
];
