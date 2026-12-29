/* ===== PHYISISIM – SAMPLE DATA ===== */
const EXPERIMENTS = [
  {
    phet: { name: 'Circuit Construction Kit: DC', url: 'https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc' },
    id: 1,
    number: '01',
    title: "Ohm's Law",
    subtitle: 'Explore the relationship between voltage, current and resistance.',
    icon: '⚡',
    route: 'experiment-1'
    
  },
  {
    
    id: 2,
    number: '02',
    title: 'Resistors in Series',
    subtitle: 'Understand how resistors combine when connected in series.',
    icon: '🔗',
    route: 'experiment-2'
  },
  {
    id: 3,
    number: '03',
    title: 'Resistors in Parallel',
    subtitle: 'Discover the behaviour of resistors in parallel circuits.',
    icon: '🔀',
    route: 'experiment-3'
  },
  {
    id: 4,
    number: '04',
    title: 'Focal Length of Concave Mirror & Convex Lens',
    subtitle: 'Determine focal lengths using optical methods.',
    icon: '🪞',
    route: 'experiment-4'
  },
  {
    id: 5,
    number: '05',
    title: 'Refraction Through Glass Slab',
    subtitle: 'Observe lateral shift and refraction of light through a slab.',
    icon: '📐',
    route: 'experiment-5'
  },
  {
    id: 6,
    number: '06',
    title: 'Refraction Through Prism',
    subtitle: 'Study deviation and dispersion of light through a prism.',
    icon: '🔺',
    route: 'experiment-6'
  },
  {
    id: 7,
    number: '07',
    title: 'Image Formation by a Convex Lens',
    subtitle: 'Explore ray diagrams and image formation by convex lenses.',
    icon: '🔍',
    route: 'experiment-7'
  }
];

const ACHIEVEMENTS = [
  { id: 'first', name: 'First Experiment Completed', icon: '🎯', unlocked: false },
  { id: 'circuit', name: 'Circuit Explorer', icon: '⚡', unlocked: false },
  { id: 'optics', name: 'Optics Expert', icon: '🔬', unlocked: false },
  { id: 'champion', name: 'Physics Champion', icon: '🏆', unlocked: false }
];

const RESOURCES = [
  {
    title: "Ohm's Law manual",
    desc: 'manual, formulas and  Ohm\'s law.',
    icon: '⚡',
    tags: ['Manual'],
    file: 'assets/ohms-law-manual.pdf'
  },
  {
    title: "Resistors in Series Manual",
    desc: "Complete practical manual for the series combination of resistors.",
    icon: "🔌",
    tags: ["Manual", "Electricity"],
    file: "assets/series-resistors-manual.pdf"
},
{
    title: "Resistors in Parallel Manual",
    desc: "Complete practical manual for the parallel combination of resistors.",
    icon: "🔌",
    tags: ["Manual", "Electricity"],
    file: "assets/parallel-resistors-manual.pdf"
},
{
    title: 'Focal Length Manual',
    desc: 'Complete practical manual for concave mirror and convex lens experiments.',
    icon: '🔍',
    tags: ['Manual', 'Optics'],
    file: 'assets/focal-length-concave-mirror-convex-lens-manual.pdf'
},
  {
    title: "Glass Slab Refraction Manual",
    desc: "Complete practical manual for refraction through a rectangular glass slab.",
    icon: "🔍",
    tags: ["Manual", "Light"],
    file: "assets/glass-slab-manual.pdf"
},
{
    title: "Refraction Through Prism Manual",
    desc: "Complete practical manual for refraction of light through a prism.",
    icon: "🔺",
    tags: ["Manual", "Light"],
    file: "assets/prism-refraction-manual.pdf"
},
{
    title: "Image Formation by Convex Lens Manual",
    desc: "Complete practical manual for image formation by a convex lens.",
    icon: "🔍",
    tags: ["Manual", "Light"],
    file: "assets/convex-lens-manual.pdf"
}
];

const AI_RESPONSES = {
  "explain ohm's law simply": "Ohm's Law is super simple! ⚡\n\nIt says: Voltage (V) = Current (I) × Resistance (R)\n\nThink of it like water flowing through a pipe:\n• Voltage is the water pressure\n• Current is how much water flows\n• Resistance is how narrow the pipe is\n\nIf you increase resistance (narrower pipe), less current flows for the same voltage. That's Ohm's Law!",
  "why do we use resistors?": "Great question! Resistors control the flow of electric current in a circuit. 🔌\n\nWe use them to:\n1. Protect components from too much current\n2. Set the right current for LEDs and other devices\n3. Divide voltage in circuits\n4. Create specific voltage drops\n\nWithout resistors, many electronic devices would burn out instantly!",
  "what is refraction?": "Refraction is the bending of light when it passes from one transparent medium to another! 🌈\n\nExample: When you put a pencil in a glass of water, it looks bent. That's refraction.\n\nLight travels at different speeds in different materials (air, water, glass). When speed changes, the light ray bends. The amount of bending depends on the refractive index of the material.",
  "explain convex lenses": "A convex lens is thicker in the middle and thinner at the edges — like a magnifying glass! 🔍\n\nKey points for Class 10:\n• It converges parallel rays of light to a focal point\n• Focal length (f) is the distance from optical centre to the focus\n• It can form both real & inverted or virtual & erect images depending on object distance\n• Used in cameras, microscopes, projectors and the human eye!",
  "i don't understand this experiment": "No worries, Young Scientist! 😊\n\nWhich experiment are you stuck on? Tell me the name or number (e.g., Ohm's Law or Experiment 01) and I'll break it down step by step in simple language.\n\nYou can also try:\n• Reading the aim and apparatus first\n• Watching the concept explanation\n• Asking me for a hint!",
  "give me a hint": "Here's a general tip for physics experiments: 💡\n\n1. Always note down the aim clearly\n2. Identify independent and dependent variables\n3. Take multiple readings for accuracy\n4. Draw neat, labelled diagrams\n5. Write the conclusion in your own words\n\nNeed a specific hint for one experiment? Just tell me which one!",
  "default": "That's an interesting question! 🤔\n\nAs Physio AI, I'm here to help you understand Class 10 Physics. Try asking me about:\n• Ohm's Law\n• Series & Parallel circuits\n• Lenses and Mirrors\n• Refraction\n• Any of the 7 experiments\n\nOr pick one of the suggested questions below!"
};

const SUGGESTED_QUESTIONS = [
  "Explain Ohm's Law simply",
  "Why do we use resistors?",
  "What is refraction?",
  "Explain convex lenses",
  "I don't understand this experiment",
  "Give me a hint"
];

// Default progress state
const DEFAULT_PROGRESS = {
  completed: [],
  progress: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0
  },
  lastExperiment: null,
  totalTimeMinutes: 0,
  accuracy: 0,
  activities: []
};

 