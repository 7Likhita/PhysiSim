/* ==========================================
   PHYSISIM - INTERACTIVE QUIZ SYSTEM
   Member 3: Intelligent Feedback & Learning
   Supports Pre-Test and Post-Test
   ========================================== */

const QuizSystem = {

  currentTest: null,
  currentQuestion: 0,
  answers: [],
  questions: [],
  experimentId: null,
  startedAt: null,
  results: {
    preTest: {},
    postTest: {}
  },

  // Load saved quiz results from progress storage so they persist across reloads
  syncFromProgress() {
    if (typeof getProgress !== "function") return;
    const progress = getProgress();
    if (progress && progress.quizResults) {
      this.results.preTest = { ...(progress.quizResults.preTest || {}) };
      this.results.postTest = { ...(progress.quizResults.postTest || {}) };
    }
  },

  // Start the quiz selection screen
  render(containerId, experimentId = null) {
    this.syncFromProgress();

    const container = document.getElementById(containerId);

    if (!container) {
      console.error("Quiz container not found:", containerId);
      return;
    }

    this.container = container;
    this.experimentId = experimentId !== null ? Number(experimentId) : null;

    container.innerHTML = `
      <div class="quiz-panel">
        <h2>Physics Assessment</h2>
        <p>Test your understanding of the physics experiments.</p>

        <div class="quiz-test-options">
          <button type="button" class="btn btn-primary" id="startPreTest">
            Start Pre-Test
          </button>
        </div>

        <div id="quizPreviousResults" style="margin-top:16px;"></div>
      </div>
    `;

    const startPreTestButton =
      this.container.querySelector("#startPreTest");

    if (startPreTestButton) {
      startPreTestButton.addEventListener("click", () => {
        this.start("preTest");
      });
    }

    this.showPreviousResults();
  },

  // Start the selected test
  start(testType) {
    this.syncFromProgress();

    if (!["preTest", "postTest"].includes(testType)) {
      console.error("Invalid test type.");
      return;
    }

    if (!this.container || typeof QuizData === "undefined") {
      console.error("Quiz database or container is unavailable.");
      return;
    }

    this.currentTest = testType;
    this.startedAt = Date.now();
    const numericExpId = this.experimentId !== null ? Number(this.experimentId) : null;

    const questionBank = QuizData[testType] || [];

    this.questions = numericExpId === null
      ? [...questionBank]
      : questionBank.filter(
          question => Number(question.experimentId) === numericExpId
        );

    if (this.questions.length === 0) {
      this.container.textContent =
        "No questions are available for this experiment.";
      return;
    }

    this.currentQuestion = 0;
    this.answers = new Array(this.questions.length).fill(null);

    this.showQuestion();
  },

  // Display the current question
  showQuestion() {

    const question = this.questions[this.currentQuestion];

    const progress =
      ((this.currentQuestion + 1) / this.questions.length) * 100;

    this.container.innerHTML = `
      <div class="quiz-panel">

        <h2>${this.currentTest === "preTest"
          ? "Pre-Test"
          : "Post-Test"}</h2>

        <p>${question.topic}</p>

        <p>
          Question ${this.currentQuestion + 1}
          of ${this.questions.length}
        </p>

        <div style="background:#e5e7eb;height:8px;border-radius:8px;margin:10px 0;">
          <div style="width:${progress}%;height:8px;background:#2563eb;border-radius:8px;"></div>
        </div>

        <h3 style="margin-top:14px;">${question.question}</h3>

        <div id="quizOptions"></div>

        <p id="quizSelectionMessage" style="margin-top:8px;"></p>

        <div class="quiz-navigation" style="display:flex;gap:10px;margin-top:14px;">

          <button type="button" class="btn btn-secondary" id="previousQuestion"
            ${this.currentQuestion === 0 ? "disabled" : ""}>
            Previous
          </button>

          <button type="button" class="btn btn-primary" id="nextQuestion">
            ${this.currentQuestion === this.questions.length - 1
              ? "Submit Test"
              : "Next"}
          </button>

        </div>
      </div>
    `;

    const optionsContainer =
      this.container.querySelector("#quizOptions");

    question.options.forEach((option, index) => {

      const label = document.createElement("label");

      label.style.cssText = `
        display:block;
        padding:12px;
        margin:10px 0;
        border:1px solid rgba(255,255,255,0.2);
        border-radius:8px;
        cursor:pointer;
      `;

      const radio = document.createElement("input");

      radio.type = "radio";
      radio.name = "quizAnswer";
      radio.value = index;
      radio.checked =
        this.answers[this.currentQuestion] === index;

      radio.addEventListener("change", () => {
        this.answers[this.currentQuestion] = index;

        this.container.querySelector("#quizSelectionMessage")
          .textContent = "Answer selected.";
      });

      label.appendChild(radio);
      label.appendChild(document.createTextNode(" " + option));

      optionsContainer.appendChild(label);
    });

    this.container.querySelector("#previousQuestion")
      .addEventListener("click", () => {

        if (this.currentQuestion > 0) {
          this.currentQuestion--;
          this.showQuestion();
        }
      });

    this.container.querySelector("#nextQuestion")
      .addEventListener("click", () => {

        if (this.answers[this.currentQuestion] === null) {
          this.container.querySelector("#quizSelectionMessage")
            .textContent =
            "Please select an answer before continuing.";
          return;
        }

        if (this.currentQuestion < this.questions.length - 1) {
          this.currentQuestion++;
          this.showQuestion();
        } else {
          this.submit();
        }
      });
  },

  // Calculate and save the test result
  async submit() {

    let score = 0;

    this.questions.forEach((question, index) => {
      if (this.answers[index] === question.correctAnswer) {
        score++;
      }
    });

    const total = this.questions.length;
    const percentage = Math.round((score / total) * 100);
    const numericExpId = this.experimentId !== null ? Number(this.experimentId) : null;
    const elapsedMinutes = this.startedAt
      ? Math.max(0.1, (Date.now() - this.startedAt) / 60000)
      : 0.5;

    const result = {
      testType: this.currentTest,
      experimentId: numericExpId,
      score: score,
      total: total,
      percentage: percentage,
      timeTakenMinutes: Number(elapsedMinutes.toFixed(2)),
      answers: [...this.answers],
      completedAt: new Date().toISOString()
    };

    const resultKey = numericExpId === null
      ? "allExperiments"
      : numericExpId;

    this.results[this.currentTest][resultKey] = result;

    // Save quiz result, overall Assessment Accuracy, elapsed time, and activity log
    if (typeof getProgress === "function" && typeof saveProgress === "function") {
      const progress = getProgress();

      if (!progress.quizResults) {
        progress.quizResults = { preTest: {}, postTest: {} };
      }
      if (!progress.quizResults[this.currentTest]) {
        progress.quizResults[this.currentTest] = {};
      }

      progress.quizResults[this.currentTest][resultKey] = result;

      // Accumulate elapsed quiz duration into totalTimeMinutes
      progress.totalTimeMinutes = Number(
        ((Number(progress.totalTimeMinutes) || 0) + elapsedMinutes).toFixed(2)
      );

      // Recalculate overall Assessment Accuracy across all completed pre & post tests
      const allScores = [
        ...Object.values(progress.quizResults.preTest || {}),
        ...Object.values(progress.quizResults.postTest || {})
      ]
        .map(item => Number(item.percentage))
        .filter(val => Number.isFinite(val));

      if (allScores.length > 0) {
        progress.accuracy = Math.round(
          allScores.reduce((sum, val) => sum + val, 0) / allScores.length
        );
      }

      // Log activity on the Progress dashboard
      if (Array.isArray(progress.activities)) {
        const label = this.currentTest === "preTest" ? "Pre-Test" : "Post-Test";
        const topic = this.questions[0]?.topic || `Experiment ${numericExpId}`;
        progress.activities.unshift({
          text: `Completed ${topic} ${label} (${score}/${total} · ${percentage}%)`,
          time: "Just now"
        });
        progress.activities = progress.activities.slice(0, 10);
      }

      // Mark experiment completed on Post-Test
      if (this.currentTest === "postTest" && numericExpId !== null) {
        if (!progress.completed.includes(numericExpId)) {
          progress.completed.push(numericExpId);
        }
        progress.progress[numericExpId] = 100;
        progress.lastExperiment = numericExpId;
      }

      saveProgress(progress);
    }

    // Save quiz result in backend database
    try {
      const response = await fetch("/api/auth/quiz-results", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "same-origin",
        body: JSON.stringify({
          experimentId: numericExpId,
          testType: this.currentTest,
          score: score,
          total: total
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Could not save quiz result."
        );
      }
    } catch (error) {
      console.error("Quiz result save failed:", error);
    }

    this.showResult(result);

    if (this.currentTest === "postTest" && numericExpId !== null) {
      showToast(
        `${this.questions[0].topic} experiment completed!`,
        "success"
      );
    }

    if (this.currentTest === "preTest") {
      setTimeout(() => {
        document.getElementById("simulation-section")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
      }, 300);
    }

  },

  // Display final score and answer explanations
  showResult(result) {

    let reviewHTML = "";

    this.questions.forEach((question, index) => {

      const selected = this.answers[index];
      const correct = selected === question.correctAnswer;

      reviewHTML += `
        <div style="
          padding:12px;
          margin:12px 0;
          border:1px solid ${correct ? "#22c55e" : "#ef4444"};
          border-radius:8px;
        ">

          <h4>Question ${index + 1}</h4>

          <p>${question.question}</p>

          <p>
            Your answer:
            <strong>${question.options[selected]}</strong>
          </p>

          <p>
            Correct answer:
            <strong>${question.options[question.correctAnswer]}</strong>
          </p>

          <p>
            <strong style="color:${correct ? "#22c55e" : "#ef4444"};">
              ${correct ? "✓ Correct" : "✗ Incorrect"}
            </strong>
          </p>

          <p>${question.explanation}</p>

        </div>
      `;

    });

    const isPostTest = this.currentTest === "postTest";

    this.container.innerHTML = `
      <div class="quiz-panel">

        <h2>
          ${isPostTest ? "Post-Test Results" : "Pre-Test Results"}
        </h2>

        <h3>Your Score: ${result.score} / ${result.total}</h3>

        <h3>Percentage: ${result.percentage}%</h3>

        <p>
          ${result.percentage >= 80
            ? "Excellent performance!"
            : result.percentage >= 50
              ? "Good effort! Keep practising."
              : "Keep learning and try again."}
        </p>

        <h3>Answer Review</h3>

        ${reviewHTML}

        <button type="button" class="btn btn-primary" id="backToQuiz" style="margin-top:12px;">
          ${isPostTest ? "Retake Post-Test" : "Back to Assessments"}
        </button>

      </div>
    `;

    this.container.querySelector("#backToQuiz")
      .addEventListener("click", () => {
        if (isPostTest) {
          this.start("postTest");
        } else {
          this.render(this.container.id, this.experimentId);
        }
      });

    this.showPreviousResults();
  },

  // Show previous results and compare tests
  showPreviousResults() {
    this.syncFromProgress();

    const resultContainer =
      document.getElementById("quizPreviousResults");

    if (!resultContainer) return;

    const key = this.experimentId === null
      ? "allExperiments"
      : Number(this.experimentId);

    const pre = this.results.preTest[key];
    const post = this.results.postTest[key];

    let html = "<h3>Assessment Progress</h3>";

    html += `
      <p>Pre-Test:
        <strong>${pre ? pre.score + "/" + pre.total +
          " (" + pre.percentage + "%)" : "Not completed"}</strong>
      </p>

      <p>Post-Test:
        <strong>${post ? post.score + "/" + post.total +
          " (" + post.percentage + "%)" : "Not completed"}</strong>
      </p>
    `;

    if (pre && post) {

      const improvement = post.percentage - pre.percentage;

      html += `
        <h3 style="margin-top:10px;">Learning Progress</h3>
        <p>
          ${improvement > 0
            ? "Improvement: +" + improvement + " percentage points."
            : improvement < 0
              ? "Score change: " + improvement + " percentage points."
              : "Your scores remained the same."}
        </p>
      `;

    }

    resultContainer.innerHTML = html;
  }

};