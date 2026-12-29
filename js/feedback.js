
/* ===== PHYSISIM INTELLIGENT FEEDBACK ENGINE ===== */

const FeedbackEngine = {

  checkCalculation({
    studentAnswer,
    correctAnswer,
    tolerance = 0.05,
    expectedUnit = "",
    studentUnit = "",
    studentFormula = "",
    expectedFormula = ""
  }) {

    if (
      studentAnswer === "" ||
      studentAnswer === null ||
      studentAnswer === undefined ||
      !Number.isFinite(Number(studentAnswer))
    ) {
      return {
        status: "invalid",
        errorType: "input",
        message: "Please enter a valid numerical answer.",
        hint: "Check that the answer field is not empty."
      };
    }

    if (
      !Number.isFinite(Number(correctAnswer))
    ) {
      return {
        status: "invalid",
        errorType: "input",
        message: "The expected answer is unavailable.",
        hint: "Please check the experiment calculation."
      };
    }

    // Check formula
    if (
      expectedFormula &&
      studentFormula.trim() &&
      this.normalize(studentFormula) !==
      this.normalize(expectedFormula)
    ) {
      return {
        status: "incorrect",
        errorType: "formula",
        message: "The formula you used is incorrect.",
        hint: "Revise the formula required for this experiment.",
        correctAnswer,
        explanation: `The correct formula is ${expectedFormula}.`
      };
    }

    // Check units
    if (
      expectedUnit &&
      studentUnit.trim() &&
      studentUnit.trim().toLowerCase() !==
      expectedUnit.trim().toLowerCase()
    ) {
      return {
        status: "incorrect",
        errorType: "unit",
        message: "There is a unit mismatch.",
        hint: "Check the required unit before submitting.",
        correctAnswer,
        explanation: `The expected unit is ${expectedUnit}.`
      };
    }

    // Check numerical answer
    const difference = Math.abs(
      Number(studentAnswer) - Number(correctAnswer)
    );

    const allowedError =
      Math.max(
        Math.abs(Number(correctAnswer)) * tolerance,
        0.000001
      );

    if (difference <= allowedError) {
      return {
        status: "correct",
        errorType: null,
        message: "Excellent! Your answer is correct.",
        hint: "You have applied the calculation correctly.",
        correctAnswer
      };
    }

    return {
      status: "incorrect",
      errorType: "calculation",
      message: "Your calculation needs correction.",
      hint: "Recheck the values substituted into the formula.",
      correctAnswer,
      explanation:
        `The correct numerical answer is ${correctAnswer} ${expectedUnit}.`
    };
  },

  checkConcept({
    studentAnswer,
    keywords,
    explanation,
    hint
  }) {

    if (!studentAnswer || !studentAnswer.trim()) {
      return {
        status: "invalid",
        errorType: "input",
        message: "Please enter your explanation.",
        hint: "Try explaining the physics concept in your own words."
      };
    }

    const answer = studentAnswer.toLowerCase();

    const matched = keywords.some(keyword =>
      answer.includes(keyword.toLowerCase())
    );

    return {
      status: matched ? "correct" : "review",
      errorType: matched ? null : "conceptual",
      message: matched
        ? "Good understanding of the concept!"
        : "Your explanation may be missing an important concept.",
      hint,
      explanation
    };
  },

  normalize(formula) {
    return formula
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/[×·]/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-");
  }

};
