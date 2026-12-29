
/* =====================================================
   PHYSISIM - EXPERIMENT SPECIFIC FEEDBACK ENGINE
   Member 3: Intelligent Feedback & Learning

   Supports all 7 existing experiments.
   Does not modify the original simulation calculations.
   ===================================================== */

const LabFeedback = {

  // ---------------------------------------------------
  // 1. EXPERIMENT INFORMATION
  // ---------------------------------------------------

  experiments: {

    1: {
      name: "Ohm's Law",
      formula: "V = I × R",
      unit: "Resistance (Ω)",

      hints: [
        "Remember that voltage is the product of current and resistance.",
        "To calculate resistance, divide voltage by current.",
        "Make sure current is converted into amperes."
      ],

      troubleshooting: [
        {
          problem: "Current reading is zero.",
          cause: "The circuit may be incomplete or disconnected.",
          solution: "Check the circuit connections and ensure the switch is closed."
        },
        {
          problem: "Resistance value is incorrect.",
          cause: "Voltage or current may have been entered incorrectly.",
          solution: "Use R = V / I and verify the units."
        },
        {
          problem: "Voltage-current graph is not linear.",
          cause: "Readings may be inconsistent or the circuit conditions may have changed.",
          solution: "Take readings carefully while keeping the resistance constant."
        }
      ],

      concepts: [
        "Voltage is directly proportional to current when temperature and other physical conditions remain constant.",
        "Resistance opposes the flow of electric current."
      ]
    },

    2: {
      name: "Resistors in Series",
      formula: "R = R1 + R2 + ... + Rn",
      unit: "Resistance (Ω)",

      hints: [
        "Add the resistance values of all resistors.",
        "The same current flows through every resistor in a series circuit.",
        "The equivalent resistance is greater than each individual positive resistance."
      ],

      troubleshooting: [
        {
          problem: "Equivalent resistance is incorrect.",
          cause: "One or more resistor values may have been omitted.",
          solution: "Add all individual resistance values."
        },
        {
          problem: "Current readings are different.",
          cause: "The circuit may not be connected in a single series path.",
          solution: "Check the connections and measure current at different points."
        }
      ],

      concepts: [
        "The same current flows through all resistors in series.",
        "The supply voltage is divided across the resistors.",
        "Equivalent resistance is the sum of individual resistances."
      ]
    },

    3: {
      name: "Resistors in Parallel",
      formula: "1/R = 1/R1 + 1/R2 + ... + 1/Rn",
      unit: "Resistance (Ω)",

      hints: [
        "Use the reciprocal formula to calculate equivalent resistance.",
        "Voltage is the same across all parallel branches.",
        "Current divides among the parallel branches.",
        "Equivalent resistance is smaller than the smallest individual positive resistance."
      ],

      troubleshooting: [
        {
          problem: "Equivalent resistance is too high.",
          cause: "The series resistance formula may have been used.",
          solution: "Use the reciprocal formula for parallel resistors."
        },
        {
          problem: "Voltage differs between branches.",
          cause: "The measurements or circuit connections may be incorrect.",
          solution: "Check that all branches connect across the same two nodes."
        }
      ],

      concepts: [
        "Voltage remains the same across parallel branches.",
        "Current divides among parallel branches.",
        "The reciprocal of equivalent resistance equals the sum of reciprocal individual resistances."
      ]
    },

    4: {
      name: "Focal Length of Concave Mirror and Convex Lens",
      formula: "Separate mirror and lens formulas",
      unit: "Focal length (cm)",

      hints: [
        "First identify whether you are using a concave mirror or a convex lens.",
        "Apply the correct sign convention.",
        "Measure object and image distances from the appropriate reference point.",
        "Keep all distance measurements in the same unit."
      ],

      troubleshooting: [
        {
          problem: "Image is not sharp.",
          cause: "The object, optical device and screen may not be aligned.",
          solution: "Adjust the positions until a sharp image is obtained."
        },
        {
          problem: "Focal length has an unexpected sign.",
          cause: "The Cartesian sign convention may not have been applied correctly.",
          solution: "Check the direction of object distance, image distance and focal length."
        }
      ],

      concepts: [
        "A concave mirror converges parallel rays of light.",
        "A convex lens converges parallel rays of light.",
        "The focal length is the signed distance from the pole of a mirror or optical centre of a lens to its principal focus."
      ]
    },

    5: {
      name: "Refraction Through Glass Slab",
      formula: "n = sin(i) / sin(r)",
      unit: "Refractive index (dimensionless)",

      hints: [
        "Measure angles from the normal, not from the glass surface.",
        "Use the angle of incidence and angle of refraction.",
        "Use the relative refractive index of glass with respect to air."
      ],

      troubleshooting: [
        {
          problem: "Incorrect angle measurements.",
          cause: "Angles may have been measured from the surface instead of the normal.",
          solution: "Draw a perpendicular normal and measure both angles from it."
        },
        {
          problem: "Emergent ray is not parallel to incident ray.",
          cause: "The slab may not have parallel faces or the ray tracing may be inaccurate.",
          solution: "Check the slab placement and alignment of the pins."
        },
        {
          problem: "Unexpected refractive index.",
          cause: "The angles may have been measured inaccurately.",
          solution: "Repeat the measurement and verify the sine values."
        }
      ],

      concepts: [
        "Light changes direction when it passes between media of different refractive indices.",
        "For a parallel-sided glass slab, the emergent ray is parallel to the incident ray.",
        "The ray undergoes lateral displacement."
      ]
    },

    6: {
      name: "Refraction Through Prism",
      formula: "δ = i + e - A",
      unit: "Angle (degrees)",

      hints: [
        "Identify the angle of incidence, emergence and prism angle.",
        "Use the deviation formula carefully.",
        "At minimum deviation, the path of light through the prism is symmetrical."
      ],

      troubleshooting: [
        {
          problem: "Deviation angle is incorrect.",
          cause: "The incidence, emergence or prism angle may have been measured incorrectly.",
          solution: "Verify all three angles before calculating deviation."
        },
        {
          problem: "Unexpected ray direction.",
          cause: "The prism may not be positioned correctly.",
          solution: "Check the prism orientation and ray alignment."
        },
        {
          problem: "Minimum deviation is not obtained.",
          cause: "The angle of incidence may not be at the minimum-deviation condition.",
          solution: "Adjust the angle of incidence and observe the deviation."
        }
      ],

      concepts: [
        "A prism deviates light from its original path.",
        "White light can disperse into different colours.",
        "At minimum deviation, the angle of incidence equals the angle of emergence."
      ]
    },

    7: {
      name: "Image Formation by a Convex Lens",
      formula: "1/f = 1/v - 1/u",
      unit: "Focal length (cm)",

      hints: [
        "Identify the object position relative to the focal point.",
        "Apply the Cartesian sign convention.",
        "Determine whether the image is real or virtual.",
        "Remember that a virtual image cannot be obtained on a screen."
      ],

      troubleshooting: [
        {
          problem: "No sharp image appears on the screen.",
          cause: "The object may be inside the focal length or the screen may be incorrectly positioned.",
          solution: "Check the object distance and adjust the screen for a real image."
        },
        {
          problem: "Image distance is incorrect.",
          cause: "The optical centre may have been used incorrectly as the reference point.",
          solution: "Measure image distance from the optical centre."
        },
        {
          problem: "Focal length is incorrect.",
          cause: "The sign convention or distance measurements may be incorrect.",
          solution: "Use the lens formula with signed object and image distances."
        }
      ],

      concepts: [
        "A convex lens converges parallel rays of light.",
        "When the object is beyond the focal point, a real image can be formed.",
        "When the object is between the optical centre and focal point, a virtual, erect and magnified image is formed."
      ]
    }

  },

  // ---------------------------------------------------
  // 2. COMMON RESPONSE HELPERS
  // ---------------------------------------------------

  makeResult(status, errorType, message, hint, extra = {}) {
    return {
      status,
      errorType,
      message,
      hint,
      ...extra
    };
  },

  getExperiment(experimentId) {
    return this.experiments[experimentId] || null;
  },

  getHints(experimentId) {
    const experiment = this.getExperiment(experimentId);
    return experiment ? [...experiment.hints] : [];
  },

  getTroubleshooting(experimentId) {
    const experiment = this.getExperiment(experimentId);
    return experiment ? [...experiment.troubleshooting] : [];
  },

  getConcepts(experimentId) {
    const experiment = this.getExperiment(experimentId);
    return experiment ? [...experiment.concepts] : [];
  },

  isValidNumber(value) {
    return value !== "" &&
      value !== null &&
      value !== undefined &&
      Number.isFinite(Number(value));
  },

  // ---------------------------------------------------
  // 3. OHM'S LAW
  // V = I * R
  // ---------------------------------------------------

  checkOhmsLaw(voltage, current, studentResistance) {

    if (
      !this.isValidNumber(voltage) ||
      !this.isValidNumber(current) ||
      !this.isValidNumber(studentResistance)
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Please enter valid voltage, current and resistance values.",
        "Check that all measurement fields contain numbers."
      );
    }

    voltage = Number(voltage);
    current = Number(current);
    studentResistance = Number(studentResistance);

    if (current === 0) {
      return this.makeResult(
        "invalid",
        "input",
        "Resistance cannot be calculated using zero current.",
        "Check the circuit and current measurement."
      );
    }

    const expected = voltage / current;

    return this.compare(
      studentResistance,
      expected,
      "Ω",
      "Recalculate resistance using R = V / I."
    );
  },

  // ---------------------------------------------------
  // 4. SERIES RESISTORS
  // R = R1 + R2 + ... + Rn
  // ---------------------------------------------------

  checkSeriesResistors(resistances, studentEquivalent) {

    if (
      !Array.isArray(resistances) ||
      resistances.length < 2 ||
      !this.isValidNumber(studentEquivalent) ||
      !resistances.every(value => this.isValidNumber(value))
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Please enter at least two valid resistor values and an equivalent resistance.",
        "Check all resistor readings."
      );
    }

    if (resistances.some(value => Number(value) <= 0)) {
      return this.makeResult(
        "invalid",
        "input",
        "Resistor values must be positive.",
        "Check the resistor values and units."
      );
    }

    const expected = resistances.reduce(
      (sum, value) => sum + Number(value),
      0
    );

    return this.compare(
      studentEquivalent,
      expected,
      "Ω",
      "Add all individual resistor values."
    );
  },

  // ---------------------------------------------------
  // 5. PARALLEL RESISTORS
  // 1/R = 1/R1 + 1/R2 + ... + 1/Rn
  // ---------------------------------------------------

  checkParallelResistors(resistances, studentEquivalent) {

    if (
      !Array.isArray(resistances) ||
      resistances.length < 2 ||
      !this.isValidNumber(studentEquivalent) ||
      !resistances.every(value => this.isValidNumber(value))
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Please enter at least two valid resistor values and an equivalent resistance.",
        "Check all resistor readings."
      );
    }

    if (resistances.some(value => Number(value) <= 0)) {
      return this.makeResult(
        "invalid",
        "input",
        "Resistor values must be positive.",
        "Check the resistor values and units."
      );
    }

    const reciprocalSum = resistances.reduce(
      (sum, value) => sum + 1 / Number(value),
      0
    );

    const expected = 1 / reciprocalSum;

    return this.compare(
      studentEquivalent,
      expected,
      "Ω",
      "Use the reciprocal formula for parallel resistors."
    );
  },

  // ---------------------------------------------------
  // 6. CONCAVE MIRROR
  // Cartesian convention:
  // 1/f = 1/v + 1/u
  // f = uv / (u + v)
  // ---------------------------------------------------

  checkConcaveMirror(objectDistance, imageDistance, studentFocalLength) {

    if (
      !this.isValidNumber(objectDistance) ||
      !this.isValidNumber(imageDistance) ||
      !this.isValidNumber(studentFocalLength)
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Please enter valid mirror distances and focal length.",
        "Check the distance measurements."
      );
    }

    const u = Number(objectDistance);
    const v = Number(imageDistance);

    if (u === 0 || v === 0 || u + v === 0) {
      return this.makeResult(
        "invalid",
        "input",
        "The focal length cannot be calculated from these distances.",
        "Check the object and image positions."
      );
    }

    const expected = (u * v) / (u + v);

    return this.compare(
      studentFocalLength,
      expected,
      "cm",
      "For a mirror, use 1/f = 1/v + 1/u with signed distances."
    );
  },

  // ---------------------------------------------------
  // 7. CONVEX LENS
  // Cartesian convention:
  // 1/f = 1/v - 1/u
  // f = uv / (u - v)
  // ---------------------------------------------------

  checkConvexLens(objectDistance, imageDistance, studentFocalLength) {

    if (
      !this.isValidNumber(objectDistance) ||
      !this.isValidNumber(imageDistance) ||
      !this.isValidNumber(studentFocalLength)
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Please enter valid lens distances and focal length.",
        "Check the distance measurements."
      );
    }

    const u = Number(objectDistance);
    const v = Number(imageDistance);

    if (u === 0 || v === 0 || u - v === 0) {
      return this.makeResult(
        "invalid",
        "input",
        "The focal length cannot be calculated from these distances.",
        "Check the object and image positions."
      );
    }

    const expected = (u * v) / (u - v);

    return this.compare(
      studentFocalLength,
      expected,
      "cm",
      "For a lens, use 1/f = 1/v - 1/u with signed distances."
    );
  },

  // ---------------------------------------------------
  // 8. GLASS SLAB - SNELL'S LAW
  // n (glass relative to incident medium) = sin(i)/sin(r)
  // ---------------------------------------------------

  checkGlassSlab(angleIncidence, angleRefraction, studentIndex) {

    if (
      !this.isValidNumber(angleIncidence) ||
      !this.isValidNumber(angleRefraction) ||
      !this.isValidNumber(studentIndex)
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Please enter valid angles and refractive index.",
        "Check the angle measurements."
      );
    }

    const i = Number(angleIncidence);
    const r = Number(angleRefraction);

    if (
      i < 0 || i >= 90 ||
      r <= 0 || r >= 90
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "The angles must be within valid limits.",
        "Enter angles measured from the normal, between 0° and 90°."
      );
    }

    const sinI = Math.sin(i * Math.PI / 180);
    const sinR = Math.sin(r * Math.PI / 180);

    if (sinR === 0) {
      return this.makeResult(
        "invalid",
        "input",
        "Cannot calculate refractive index.",
        "The angle of refraction must not be zero."
      );
    }

    const expected = sinI / sinR;

    return this.compare(
      studentIndex,
      expected,
      "",
      "Use n = sin(i) / sin(r)."
    );
  },

  // ---------------------------------------------------
  // 9. PRISM - ANGLE OF DEVIATION
  // δ = i + e - A
  // ---------------------------------------------------

  checkPrismDeviation(
    angleIncidence,
    angleEmergence,
    prismAngle,
    studentDeviation
  ) {

    if (
      !this.isValidNumber(angleIncidence) ||
      !this.isValidNumber(angleEmergence) ||
      !this.isValidNumber(prismAngle) ||
      !this.isValidNumber(studentDeviation)
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Please enter all four angle values.",
        "Check the incidence, emergence, prism and deviation angles."
      );
    }

    const i = Number(angleIncidence);
    const e = Number(angleEmergence);
    const A = Number(prismAngle);

    if (
      i < 0 || i > 180 ||
      e < 0 || e > 180 ||
      A <= 0 || A >= 180
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "The entered angles are outside the valid range.",
        "Check the angle measurements."
      );
    }

    const expected = i + e - A;

    if (expected < 0 || expected > 180) {
      return this.makeResult(
        "invalid",
        "input",
        "These readings do not give a physically valid deviation angle.",
        "Check the measured angles and prism orientation."
      );
    }

    return this.compare(
      studentDeviation,
      expected,
      "degrees",
      "Use the prism deviation formula: δ = i + e - A."
    );
  },

  // ---------------------------------------------------
  // 10. PRISM - REFRACTIVE INDEX AT MINIMUM DEVIATION
  //
  // n = sin((A + δm)/2) / sin(A/2)
  // ---------------------------------------------------

  checkPrismRefractiveIndex(
    prismAngle,
    minimumDeviation,
    studentIndex
  ) {

    if (
      !this.isValidNumber(prismAngle) ||
      !this.isValidNumber(minimumDeviation) ||
      !this.isValidNumber(studentIndex)
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Please enter valid prism angle, minimum deviation and refractive index.",
        "Check all angle measurements."
      );
    }

    const A = Number(prismAngle);
    const dm = Number(minimumDeviation);

    if (
      A <= 0 || A >= 180 ||
      dm < 0 || dm >= 180
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Invalid prism or minimum deviation angle.",
        "Check the measured angles."
      );
    }

    const halfA = A / 2;
    const halfSum = (A + dm) / 2;

    const denominator = Math.sin(halfA * Math.PI / 180);

    if (denominator === 0) {
      return this.makeResult(
        "invalid",
        "input",
        "Cannot calculate refractive index.",
        "Check the prism angle."
      );
    }

    const expected =
      Math.sin(halfSum * Math.PI / 180) / denominator;

    return this.compare(
      studentIndex,
      expected,
      "",
      "Use the minimum deviation formula for the prism."
    );
  },

  // ---------------------------------------------------
  // 11. GENERAL ANSWER COMPARISON
  // ---------------------------------------------------

  compare(studentAnswer, correctAnswer, unit, hint, tolerance = 0.02) {

    if (
      !this.isValidNumber(studentAnswer) ||
      !this.isValidNumber(correctAnswer)
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Please enter valid numerical values.",
        "Check your measurements and answer."
      );
    }

    const student = Number(studentAnswer);
    const correct = Number(correctAnswer);

    const difference = Math.abs(student - correct);

    const allowedDifference = Math.max(
      Math.abs(correct) * tolerance,
      0.000001
    );

    if (difference <= allowedDifference) {
      return this.makeResult(
        "correct",
        null,
        "Excellent! Your answer is correct.",
        "You have applied the calculation correctly.",
        {
          studentAnswer: student,
          correctAnswer: correct,
          unit,
          difference
        }
      );
    }

    return this.makeResult(
      "incorrect",
      "calculation",
      "Your answer needs correction.",
      hint,
      {
        studentAnswer: student,
        correctAnswer: correct,
        unit,
        difference,
        explanation:
          `The calculated value is ${correct} ${unit}.`
      }
    );
  },

  // ---------------------------------------------------
  // 12. GENERAL CONCEPTUAL FEEDBACK
  // ---------------------------------------------------

  checkConcept(studentAnswer, experimentId, matchedKeywords) {

    const experiment = this.getExperiment(experimentId);

    if (!experiment) {
      return this.makeResult(
        "invalid",
        "input",
        "Experiment not found.",
        "Select a valid experiment."
      );
    }

    if (
      typeof studentAnswer !== "string" ||
      !studentAnswer.trim()
    ) {
      return this.makeResult(
        "invalid",
        "input",
        "Please enter your explanation.",
        "Try explaining the physics concept in your own words."
      );
    }

    if (
      !Array.isArray(matchedKeywords) ||
      matchedKeywords.length === 0
    ) {
      return this.makeResult(
        "review",
        "conceptual",
        "Your explanation needs further review.",
        "Review the concepts provided for this experiment.",
        {
          concepts: this.getConcepts(experimentId)
        }
      );
    }

    const answer = studentAnswer.toLowerCase();

    const matched = matchedKeywords.some(keyword =>
      answer.includes(String(keyword).toLowerCase())
    );

    return this.makeResult(
      matched ? "correct" : "review",
      matched ? null : "conceptual",
      matched
        ? "Good! Your answer contains an expected concept."
        : "Your explanation may be missing an important concept.",
      matched
        ? "Continue applying this concept in your experiment."
        : "Review the experiment concepts and try again.",
      {
        concepts: this.getConcepts(experimentId)
      }
    );
  }

};

// End of LabFeedback
