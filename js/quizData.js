
/* ==========================================
   PHYSISIM - PRE-TEST AND POST-TEST DATABASE
   Member 3: Intelligent Feedback & Learning
   5 Questions Per Test for Each Experiment
   ========================================== */

const QuizData = {

  preTest: [

    // ======================================
    // EXPERIMENT 1: OHM'S LAW
    // ======================================

    {
      id: 1,
      experimentId: 1,
      topic: "Ohm's Law",
      question: "Which physical quantity is measured in amperes?",
      options: ["Voltage", "Current", "Resistance", "Power"],
      correctAnswer: 1,
      explanation: "Electric current is measured in amperes (A)."
    },
    {
      id: 2,
      experimentId: 1,
      topic: "Ohm's Law",
      question: "Which instrument is used to measure electric current?",
      options: ["Voltmeter", "Ammeter", "Thermometer", "Barometer"],
      correctAnswer: 1,
      explanation: "An ammeter is used to measure electric current in a circuit."
    },
    {
      id: 3,
      experimentId: 1,
      topic: "Ohm's Law",
      question: "What is the SI unit of electrical resistance?",
      options: ["Ampere", "Volt", "Ohm", "Watt"],
      correctAnswer: 2,
      explanation: "Electrical resistance is measured in ohms (Ω)."
    },
    {
      id: 4,
      experimentId: 1,
      topic: "Ohm's Law",
      question: "Which formula represents Ohm's Law?",
      options: ["V = I × R", "V = I / R", "V = R / I", "V = I + R"],
      correctAnswer: 0,
      explanation: "Ohm's Law states that voltage is equal to current multiplied by resistance, provided temperature remains constant."
    },
    {
      id: 5,
      experimentId: 1,
      topic: "Ohm's Law",
      question: "What happens to current if voltage increases while resistance remains constant?",
      options: [
        "Current decreases",
        "Current increases",
        "Current becomes zero",
        "Current remains unchanged"
      ],
      correctAnswer: 1,
      explanation: "According to Ohm's Law, current is directly proportional to voltage when resistance is constant."
    },

    // ======================================
    // EXPERIMENT 2: RESISTORS IN SERIES
    // ======================================

    {
      id: 6,
      experimentId: 2,
      topic: "Resistors in Series",
      question: "How are resistors connected in a series circuit?",
      options: [
        "In separate branches",
        "Across the same two points",
        "One after another in a single path",
        "Without connecting wires"
      ],
      correctAnswer: 2,
      explanation: "In a series circuit, resistors are connected one after another, providing a single path for current."
    },
    {
      id: 7,
      experimentId: 2,
      topic: "Resistors in Series",
      question: "What remains the same through all resistors in a series circuit?",
      options: ["Voltage", "Current", "Resistance", "Power"],
      correctAnswer: 1,
      explanation: "The same current flows through every resistor in a series circuit."
    },
    {
      id: 8,
      experimentId: 2,
      topic: "Resistors in Series",
      question: "How is the equivalent resistance calculated for resistors in series?",
      options: [
        "By adding their resistances",
        "By subtracting their resistances",
        "By multiplying their resistances",
        "By dividing the largest resistance by the smallest"
      ],
      correctAnswer: 0,
      explanation: "The equivalent resistance in series is the sum of all individual resistances."
    },
    {
      id: 9,
      experimentId: 2,
      topic: "Resistors in Series",
      question: "What happens to the total resistance when another resistor is added in series?",
      options: [
        "It decreases",
        "It becomes zero",
        "It increases",
        "It remains the same"
      ],
      correctAnswer: 2,
      explanation: "Adding another resistor in series increases the total resistance."
    },
    {
      id: 10,
      experimentId: 2,
      topic: "Resistors in Series",
      question: "If one resistor breaks in a simple series circuit, what happens?",
      options: [
        "Current continues normally",
        "The entire circuit stops conducting",
        "Current doubles",
        "Only that resistor is affected"
      ],
      correctAnswer: 1,
      explanation: "A break in a series circuit interrupts the only available path for current."
    },

    // ======================================
    // EXPERIMENT 3: RESISTORS IN PARALLEL
    // ======================================

    {
      id: 11,
      experimentId: 3,
      topic: "Resistors in Parallel",
      question: "What remains the same across all branches in a parallel circuit?",
      options: ["Current", "Voltage", "Resistance", "Power"],
      correctAnswer: 1,
      explanation: "The voltage across every branch of a parallel circuit is the same."
    },
    {
      id: 12,
      experimentId: 3,
      topic: "Resistors in Parallel",
      question: "How are resistors connected in a parallel circuit?",
      options: [
        "One after another",
        "In a single path",
        "In separate branches across the same two points",
        "Without a power source"
      ],
      correctAnswer: 2,
      explanation: "Parallel resistors are connected in separate branches between the same two points."
    },
    {
      id: 13,
      experimentId: 3,
      topic: "Resistors in Parallel",
      question: "What happens to current at a junction in a parallel circuit?",
      options: [
        "It divides among the branches",
        "It becomes zero",
        "It disappears",
        "It always doubles"
      ],
      correctAnswer: 0,
      explanation: "The total current divides among the different branches of a parallel circuit."
    },
    {
      id: 14,
      experimentId: 3,
      topic: "Resistors in Parallel",
      question: "What is the equivalent resistance of two identical resistors connected in parallel?",
      options: [
        "Twice the resistance",
        "The same resistance",
        "Half the resistance",
        "Zero resistance"
      ],
      correctAnswer: 2,
      explanation: "For two identical resistors in parallel, equivalent resistance is half the value of one resistor."
    },
    {
      id: 15,
      experimentId: 3,
      topic: "Resistors in Parallel",
      question: "Why are household electrical appliances generally connected in parallel?",
      options: [
        "They all receive different voltages",
        "Each appliance can work independently",
        "Current cannot flow through them",
        "The total resistance becomes infinite"
      ],
      correctAnswer: 1,
      explanation: "Parallel connections allow appliances to operate independently and receive the same supply voltage."
    },

    // ======================================
    // EXPERIMENT 4: FOCAL LENGTH
    // ======================================

    {
      id: 16,
      experimentId: 4,
      topic: "Focal Length",
      question: "What is the principal focus of a concave mirror?",
      options: [
        "The point where parallel rays meet after reflection",
        "The centre of the mirror",
        "The point where light is absorbed",
        "The point behind the mirror where all rays meet"
      ],
      correctAnswer: 0,
      explanation: "A concave mirror converges parallel rays at its principal focus after reflection."
    },
    {
      id: 17,
      experimentId: 4,
      topic: "Focal Length",
      question: "What is the relationship between focal length (f) and radius of curvature (R) of a spherical mirror?",
      options: ["f = R", "f = 2R", "f = R / 2", "f = R + 2"],
      correctAnswer: 2,
      explanation: "The focal length of a spherical mirror is half its radius of curvature."
    },
    {
      id: 18,
      experimentId: 4,
      topic: "Focal Length",
      question: "Which type of mirror converges parallel rays of light?",
      options: ["Plane mirror", "Concave mirror", "Convex mirror", "None of these"],
      correctAnswer: 1,
      explanation: "A concave mirror is a converging mirror because it brings parallel rays together."
    },
    {
      id: 19,
      experimentId: 4,
      topic: "Focal Length",
      question: "What is the SI unit commonly used to express focal length?",
      options: ["Kilogram", "Second", "Centimetre or metre", "Ampere"],
      correctAnswer: 2,
      explanation: "Focal length is a distance and can be expressed in centimetres or metres."
    },
    {
      id: 20,
      experimentId: 4,
      topic: "Focal Length",
      question: "Where is the principal focus of a concave mirror located?",
      options: [
        "In front of the mirror",
        "Behind the mirror",
        "At the edge of the mirror",
        "At infinity"
      ],
      correctAnswer: 0,
      explanation: "The principal focus of a concave mirror lies in front of the reflecting surface."
    },

    // ======================================
    // EXPERIMENT 5: GLASS SLAB
    // ======================================

    {
      id: 21,
      experimentId: 5,
      topic: "Refraction Through Glass Slab",
      question: "What happens when light travels from air into glass at an angle?",
      options: [
        "It bends towards the normal",
        "It always bends away from the normal",
        "It stops travelling",
        "It changes into sound"
      ],
      correctAnswer: 0,
      explanation: "Light entering glass from air at an angle generally bends towards the normal."
    },
    {
      id: 22,
      experimentId: 5,
      topic: "Refraction Through Glass Slab",
      question: "What is refraction of light?",
      options: [
        "Bouncing of light from a surface",
        "Bending of light when it passes between different media",
        "Splitting of light into colours",
        "Complete absorption of light"
      ],
      correctAnswer: 1,
      explanation: "Refraction is the change in direction of light when it passes from one transparent medium to another."
    },
    {
      id: 23,
      experimentId: 5,
      topic: "Refraction Through Glass Slab",
      question: "What is the normal at a point on a surface?",
      options: [
        "A line parallel to the surface",
        "A line perpendicular to the surface",
        "A curved line",
        "A line along the incident ray"
      ],
      correctAnswer: 1,
      explanation: "The normal is an imaginary line drawn perpendicular to the surface at the point of incidence."
    },
    {
      id: 24,
      experimentId: 5,
      topic: "Refraction Through Glass Slab",
      question: "Which instrument is commonly used to draw and measure angles in a glass slab experiment?",
      options: ["Thermometer", "Ammeter", "Protractor", "Stopwatch"],
      correctAnswer: 2,
      explanation: "A protractor is used to measure angles of incidence and refraction."
    },
    {
      id: 25,
      experimentId: 5,
      topic: "Refraction Through Glass Slab",
      question: "What happens to the speed of light when it enters glass from air?",
      options: [
        "It increases",
        "It decreases",
        "It becomes zero",
        "It remains exactly the same"
      ],
      correctAnswer: 1,
      explanation: "Light travels slower in glass than in air because glass is optically denser."
    },

    // ======================================
    // EXPERIMENT 6: PRISM
    // ======================================

    {
      id: 26,
      experimentId: 6,
      topic: "Refraction Through Prism",
      question: "Which phenomenon causes white light to split into different colours through a prism?",
      options: ["Reflection", "Dispersion", "Absorption", "Diffraction"],
      correctAnswer: 1,
      explanation: "Dispersion occurs because different colours of light undergo different amounts of refraction."
    },
    {
      id: 27,
      experimentId: 6,
      topic: "Refraction Through Prism",
      question: "How many main colours are commonly observed in the spectrum of white light?",
      options: ["Three", "Five", "Seven", "Ten"],
      correctAnswer: 2,
      explanation: "White light is commonly described as splitting into seven main colours: violet, indigo, blue, green, yellow, orange and red."
    },
    {
      id: 28,
      experimentId: 6,
      topic: "Refraction Through Prism",
      question: "Which colour of visible light generally deviates the least through a glass prism?",
      options: ["Violet", "Blue", "Green", "Red"],
      correctAnswer: 3,
      explanation: "Red light generally deviates the least because glass has a lower refractive index for red light."
    },
    {
      id: 29,
      experimentId: 6,
      topic: "Refraction Through Prism",
      question: "Which instrument produces a spectrum from white light?",
      options: ["Plane mirror", "Glass prism", "Convex mirror", "Ammeter"],
      correctAnswer: 1,
      explanation: "A glass prism disperses white light into its constituent colours."
    },
    {
      id: 30,
      experimentId: 6,
      topic: "Refraction Through Prism",
      question: "What is the approximate shape of a typical triangular glass prism?",
      options: [
        "Rectangular",
        "Triangular",
        "Circular",
        "Spherical"
      ],
      correctAnswer: 1,
      explanation: "A typical glass prism used in school experiments has a triangular cross-section."
    },

    // ======================================
    // EXPERIMENT 7: CONVEX LENS
    // ======================================

    {
      id: 31,
      experimentId: 7,
      topic: "Image Formation by Convex Lens",
      question: "Which type of lens is thicker at the centre than at the edges?",
      options: [
        "Concave lens",
        "Plane glass",
        "Convex lens",
        "Cylindrical mirror"
      ],
      correctAnswer: 2,
      explanation: "A convex lens is thicker at the centre and thinner at the edges."
    },
    {
      id: 32,
      experimentId: 7,
      topic: "Image Formation by Convex Lens",
      question: "What happens to parallel rays of light passing through a convex lens?",
      options: [
        "They diverge",
        "They converge at the principal focus",
        "They stop travelling",
        "They reflect backwards"
      ],
      correctAnswer: 1,
      explanation: "A convex lens converges parallel rays of light at its principal focus."
    },
    {
      id: 33,
      experimentId: 7,
      topic: "Image Formation by Convex Lens",
      question: "Which instrument can be used to observe an image formed by a convex lens on a screen?",
      options: ["Ammeter", "White screen", "Thermometer", "Voltmeter"],
      correctAnswer: 1,
      explanation: "A white screen can be used to observe a real image formed by a convex lens."
    },
    {
      id: 34,
      experimentId: 7,
      topic: "Image Formation by Convex Lens",
      question: "What type of image is formed when an object is placed at infinity in front of a convex lens?",
      options: [
        "Virtual and erect",
        "Real and highly diminished at the focus",
        "Real and magnified",
        "No image is formed"
      ],
      correctAnswer: 1,
      explanation: "Parallel rays from a distant object converge at the principal focus, forming a highly diminished real image."
    },
    {
      id: 35,
      experimentId: 7,
      topic: "Image Formation by Convex Lens",
      question: "Which formula is used for a thin convex lens using the Cartesian sign convention?",
      options: [
        "1/f = 1/v - 1/u",
        "1/f = 1/v + 1/u",
        "1/f = u + v",
        "f = u × v"
      ],
      correctAnswer: 0,
      explanation: "The lens formula using the Cartesian sign convention is 1/f = 1/v - 1/u."
    }

  ],

  postTest: [

    // ======================================
    // EXPERIMENT 1: OHM'S LAW
    // ======================================

    {
      id: 1,
      experimentId: 1,
      topic: "Ohm's Law",
      question: "A resistor of 5 ohms carries a current of 2 A. What is the voltage?",
      options: ["2.5 V", "7 V", "10 V", "15 V"],
      correctAnswer: 2,
      explanation: "Using V = I × R, voltage = 2 × 5 = 10 V."
    },
    {
      id: 2,
      experimentId: 1,
      topic: "Ohm's Law",
      question: "A voltage of 12 V is applied across a resistance of 4 ohms. Find the current.",
      options: ["2 A", "3 A", "4 A", "6 A"],
      correctAnswer: 1,
      explanation: "Using I = V / R, current = 12 / 4 = 3 A."
    },
    {
      id: 3,
      experimentId: 1,
      topic: "Ohm's Law",
      question: "If a current of 3 A flows through a resistor of 2 ohms, what is the voltage?",
      options: ["5 V", "6 V", "8 V", "9 V"],
      correctAnswer: 1,
      explanation: "Using V = I × R, voltage = 3 × 2 = 6 V."
    },
    {
      id: 4,
      experimentId: 1,
      topic: "Ohm's Law",
      question: "A conductor has a voltage of 20 V and a current of 5 A. What is its resistance?",
      options: ["2 ohms", "4 ohms", "5 ohms", "10 ohms"],
      correctAnswer: 1,
      explanation: "Using R = V / I, resistance = 20 / 5 = 4 ohms."
    },
    {
      id: 5,
      experimentId: 1,
      topic: "Ohm's Law",
      question: "What is the shape of the voltage-current graph for an ohmic conductor at constant temperature?",
      options: [
        "A straight line through the origin",
        "A circle",
        "A horizontal curve",
        "A zigzag line"
      ],
      correctAnswer: 0,
      explanation: "Voltage is directly proportional to current for an ohmic conductor, producing a straight-line graph through the origin."
    },

    // ======================================
    // EXPERIMENT 2: RESISTORS IN SERIES
    // ======================================

    {
      id: 6,
      experimentId: 2,
      topic: "Resistors in Series",
      question: "Two resistors of 4 ohms and 6 ohms are connected in series. Find their equivalent resistance.",
      options: ["2 ohms", "10 ohms", "24 ohms", "1.5 ohms"],
      correctAnswer: 1,
      explanation: "For series resistors, R = R1 + R2 = 4 + 6 = 10 ohms."
    },
    {
      id: 7,
      experimentId: 2,
      topic: "Resistors in Series",
      question: "Three resistors of 2 ohms, 3 ohms and 5 ohms are connected in series. Find the total resistance.",
      options: ["5 ohms", "8 ohms", "10 ohms", "15 ohms"],
      correctAnswer: 2,
      explanation: "Equivalent resistance = 2 + 3 + 5 = 10 ohms."
    },
    {
      id: 8,
      experimentId: 2,
      topic: "Resistors in Series",
      question: "A 12 V battery is connected to two series resistors of 2 ohms and 4 ohms. Find the circuit current.",
      options: ["1 A", "2 A", "3 A", "6 A"],
      correctAnswer: 1,
      explanation: "Total resistance = 2 + 4 = 6 ohms. Current = V / R = 12 / 6 = 2 A."
    },
    {
      id: 9,
      experimentId: 2,
      topic: "Resistors in Series",
      question: "Two resistors of 3 ohms each are connected in series. What is their equivalent resistance?",
      options: ["1.5 ohms", "3 ohms", "6 ohms", "9 ohms"],
      correctAnswer: 2,
      explanation: "Equivalent resistance = 3 + 3 = 6 ohms."
    },
    {
      id: 10,
      experimentId: 2,
      topic: "Resistors in Series",
      question: "A total voltage of 10 V is applied across two series resistors. If one resistor has a voltage drop of 4 V, what is the voltage drop across the other?",
      options: ["4 V", "5 V", "6 V", "10 V"],
      correctAnswer: 2,
      explanation: "The sum of voltage drops in a series circuit equals the supply voltage. Therefore, the other voltage drop = 10 - 4 = 6 V."
    },

    // ======================================
    // EXPERIMENT 3: RESISTORS IN PARALLEL
    // ======================================

    {
      id: 11,
      experimentId: 3,
      topic: "Resistors in Parallel",
      question: "Two resistors of 6 ohms each are connected in parallel. Find their equivalent resistance.",
      options: ["12 ohms", "6 ohms", "3 ohms", "1 ohm"],
      correctAnswer: 2,
      explanation: "For two equal resistors in parallel, equivalent resistance = 6 / 2 = 3 ohms."
    },
    {
      id: 12,
      experimentId: 3,
      topic: "Resistors in Parallel",
      question: "Two resistors of 2 ohms and 2 ohms are connected in parallel. What is their equivalent resistance?",
      options: ["1 ohm", "2 ohms", "4 ohms", "8 ohms"],
      correctAnswer: 0,
      explanation: "For two equal resistors in parallel, equivalent resistance = 2 / 2 = 1 ohm."
    },
    {
      id: 13,
      experimentId: 3,
      topic: "Resistors in Parallel",
      question: "Two resistors of 3 ohms and 6 ohms are connected in parallel. Find the equivalent resistance.",
      options: ["9 ohms", "4 ohms", "2 ohms", "18 ohms"],
      correctAnswer: 2,
      explanation: "Using 1/R = 1/3 + 1/6 = 3/6 = 1/2. Therefore, R = 2 ohms."
    },
    {
      id: 14,
      experimentId: 3,
      topic: "Resistors in Parallel",
      question: "A 12 V supply is connected across a 6-ohm resistor. What current flows through it?",
      options: ["1 A", "2 A", "3 A", "6 A"],
      correctAnswer: 1,
      explanation: "Using Ohm's Law, I = V / R = 12 / 6 = 2 A."
    },
    {
      id: 15,
      experimentId: 3,
      topic: "Resistors in Parallel",
      question: "What is the equivalent resistance of a parallel combination compared with the smallest individual resistance?",
      options: [
        "Always greater",
        "Always equal",
        "Always smaller",
        "Always infinite"
      ],
      correctAnswer: 2,
      explanation: "The equivalent resistance of resistors connected in parallel is always less than the smallest individual resistance."
    },

    // ======================================
    // EXPERIMENT 4: FOCAL LENGTH
    // ======================================

    {
      id: 16,
      experimentId: 4,
      topic: "Focal Length",
      question: "A concave mirror has a radius of curvature of 30 cm. What is the magnitude of its focal length?",
      options: ["60 cm", "30 cm", "15 cm", "10 cm"],
      correctAnswer: 2,
      explanation: "The magnitude of focal length is f = R / 2 = 30 / 2 = 15 cm."
    },
    {
      id: 17,
      experimentId: 4,
      topic: "Focal Length",
      question: "A concave mirror has a focal length of 10 cm. What is the magnitude of its radius of curvature?",
      options: ["5 cm", "10 cm", "20 cm", "30 cm"],
      correctAnswer: 2,
      explanation: "Using R = 2f, radius of curvature = 2 × 10 = 20 cm."
    },
    {
      id: 18,
      experimentId: 4,
      topic: "Focal Length",
      question: "A concave mirror forms the image of a distant object. Where is the image formed approximately?",
      options: [
        "At the principal focus",
        "At the centre of curvature",
        "Behind the mirror",
        "At infinity"
      ],
      correctAnswer: 0,
      explanation: "Light rays from a distant object are nearly parallel and converge at the principal focus of a concave mirror."
    },
    {
      id: 19,
      experimentId: 4,
      topic: "Focal Length",
      question: "If the radius of curvature of a spherical mirror is 40 cm, what is its focal length magnitude?",
      options: ["10 cm", "20 cm", "40 cm", "80 cm"],
      correctAnswer: 1,
      explanation: "Using f = R / 2, focal length magnitude = 40 / 2 = 20 cm."
    },
    {
      id: 20,
      experimentId: 4,
      topic: "Focal Length",
      question: "Which relationship is correct for a spherical mirror?",
      options: [
        "Radius of curvature = focal length / 2",
        "Radius of curvature = 2 × focal length",
        "Radius of curvature = focal length squared",
        "Radius of curvature = 1 / focal length"
      ],
      correctAnswer: 1,
      explanation: "For a spherical mirror, the radius of curvature is twice the focal length: R = 2f."
    },

    // ======================================
    // EXPERIMENT 5: GLASS SLAB
    // ======================================

    {
      id: 21,
      experimentId: 5,
      topic: "Refraction Through Glass Slab",
      question: "How is the emergent ray generally oriented relative to the incident ray in a parallel-sided glass slab?",
      options: [
        "Parallel but laterally displaced",
        "Always perpendicular",
        "Always opposite",
        "It does not emerge"
      ],
      correctAnswer: 0,
      explanation: "The emergent ray is parallel to the incident ray but laterally displaced when the surrounding medium is the same on both sides."
    },
    {
      id: 22,
      experimentId: 5,
      topic: "Refraction Through Glass Slab",
      question: "If the angle of incidence is 30° and the angle of refraction is 20°, what is the refractive index of glass approximately?",
      options: ["1.00", "1.25", "1.46", "2.00"],
      correctAnswer: 2,
      explanation: "Using n = sin(i) / sin(r), n = sin(30°) / sin(20°) ≈ 0.5 / 0.342 ≈ 1.46."
    },
    {
      id: 23,
      experimentId: 5,
      topic: "Refraction Through Glass Slab",
      question: "When light enters glass from air, which quantity changes?",
      options: [
        "Frequency",
        "Speed and wavelength",
        "Colour of light",
        "Source of light"
      ],
      correctAnswer: 1,
      explanation: "The speed and wavelength of light change when it enters another medium, while its frequency remains unchanged."
    },
    {
      id: 24,
      experimentId: 5,
      topic: "Refraction Through Glass Slab",
      question: "If the angle of incidence is 45° and the angle of refraction is 30°, what is the refractive index approximately?",
      options: ["1.00", "1.20", "1.41", "2.00"],
      correctAnswer: 2,
      explanation: "Using n = sin(45°) / sin(30°) = 0.707 / 0.5 ≈ 1.41."
    },
    {
      id: 25,
      experimentId: 5,
      topic: "Refraction Through Glass Slab",
      question: "What is lateral displacement in a glass slab?",
      options: [
        "The change in colour of light",
        "The sideways shift between the incident ray's original path and the emergent ray",
        "The increase in speed of light",
        "The reflection of light from a mirror"
      ],
      correctAnswer: 1,
      explanation: "Lateral displacement is the sideways shift of the emergent ray from the original direction of the incident ray."
    },

    // ======================================
    // EXPERIMENT 6: PRISM
    // ======================================

    {
      id: 26,
      experimentId: 6,
      topic: "Refraction Through Prism",
      question: "Which colour of visible light generally deviates the most through a glass prism?",
      options: ["Red", "Yellow", "Green", "Violet"],
      correctAnswer: 3,
      explanation: "Violet light generally deviates the most because glass has a higher refractive index for violet light."
    },
    {
      id: 27,
      experimentId: 6,
      topic: "Refraction Through Prism",
      question: "Which colour of visible light generally deviates the least through a glass prism?",
      options: ["Violet", "Blue", "Green", "Red"],
      correctAnswer: 3,
      explanation: "Red light generally deviates the least through a glass prism."
    },
    {
      id: 28,
      experimentId: 6,
      topic: "Refraction Through Prism",
      question: "A prism has an angle of 60°. If the angle of incidence is 40° and the angle of emergence is 35°, calculate the angle of deviation.",
      options: ["15°", "25°", "35°", "45°"],
      correctAnswer: 0,
      explanation: "Using δ = i + e - A, deviation = 40° + 35° - 60° = 15°. The correct result is 15°."
    },
    {
      id: 29,
      experimentId: 6,
      topic: "Refraction Through Prism",
      question: "What is the angle of deviation when a ray passes through a prism?",
      options: [
        "The angle between the incident ray's original direction and the emergent ray",
        "The angle between the prism and the table",
        "The angle of the prism's base only",
        "The angle between two mirrors"
      ],
      correctAnswer: 0,
      explanation: "The angle of deviation is the angle between the original direction of the incident ray and the emergent ray."
    },
    {
      id: 30,
      experimentId: 6,
      topic: "Refraction Through Prism",
      question: "At the condition of minimum deviation, how does the light ray travel inside a prism?",
      options: [
        "Along the surface",
        "Symmetrically through the prism",
        "Without refraction",
        "Back towards the source"
      ],
      correctAnswer: 1,
      explanation: "At minimum deviation, the path of the ray through the prism is symmetrical, and the angles of incidence and emergence are equal."
    },

    // ======================================
    // EXPERIMENT 7: CONVEX LENS
    // ======================================

    {
      id: 31,
      experimentId: 7,
      topic: "Image Formation by Convex Lens",
      question: "An object is placed beyond 2F of a convex lens. What type of image is formed?",
      options: [
        "Virtual, erect and magnified",
        "Real, inverted and diminished",
        "Real, erect and magnified",
        "Virtual, inverted and diminished"
      ],
      correctAnswer: 1,
      explanation: "An object beyond 2F forms a real, inverted and diminished image between F and 2F."
    },
    {
      id: 32,
      experimentId: 7,
      topic: "Image Formation by Convex Lens",
      question: "An object is placed at 2F of a convex lens. Where is its image formed?",
      options: [
        "At F",
        "At 2F on the opposite side",
        "At infinity",
        "On the same side as the object"
      ],
      correctAnswer: 1,
      explanation: "When an object is placed at 2F, its real, inverted image is formed at 2F on the other side of the lens."
    },
    {
      id: 33,
      experimentId: 7,
      topic: "Image Formation by Convex Lens",
      question: "A convex lens has a focal length of 10 cm. What is its power?",
      options: ["2 D", "5 D", "10 D", "20 D"],
      correctAnswer: 2,
      explanation: "Power P = 1 / f in metres = 1 / 0.10 = 10 D. The correct result is 10 D."
    },
    {
      id: 34,
      experimentId: 7,
      topic: "Image Formation by Convex Lens",
      question: "When an object is placed between the optical centre and the principal focus of a convex lens, what image is formed?",
      options: [
        "Real, inverted and diminished",
        "Real, inverted and same size",
        "Virtual, erect and magnified",
        "No image"
      ],
      correctAnswer: 2,
      explanation: "An object placed within the focal length of a convex lens forms a virtual, erect and magnified image."
    },
    {
      id: 35,
      experimentId: 7,
      topic: "Image Formation by Convex Lens",
      question: "An object is placed at 30 cm from a convex lens with a focal length of 15 cm. Where is the image formed?",
      options: [
        "At 15 cm on the opposite side",
        "At 30 cm on the opposite side",
        "At infinity",
        "At 10 cm on the same side"
      ],
      correctAnswer: 1,
      explanation: "The object is at 2F because 2 × 15 = 30 cm. Its image is formed at 2F, or 30 cm, on the opposite side."
    }

  ]

};
