/* Accuracy comparison and Post-Test for Experiment 6 (prism) and 7 (convex lens) */

const OpticsAccuracy = {

  settings: {
    6: {
      title: "Calculate Accuracy (Refractive Index of Prism)",
      name: "Refractive Index (n)",
      unit: "",
      digits: 3,
      example: "1.50"
    },
    7: {
      title: "Calculate Accuracy (Focal Length of Convex Lens)",
      name: "Focal Length (f)",
      unit: " cm",
      digits: 2,
      example: "10"
    }
  },

  render(id) {
    const exp = this.settings[Number(id)];

    return `
      <div id="optics-accuracy-stage" class="glass-card"
        style="display:none;padding:24px;margin-top:24px">
        <h2>${exp.title}</h2>
        <p>Enter the real lab value for comparison.</p>

        <label style="display:block;margin-top:15px">
          Real Lab ${exp.name}
          <input type="number" id="optics-real-value" class="form-input"
            min="0.01" step="any" placeholder="e.g. ${exp.example}">
        </label>

        <p style="margin-top:15px">
          Experimental Mean ${exp.name}:
          <strong id="optics-experimental-value">--</strong>
        </p>

        <button type="button" id="optics-calculate" class="btn btn-primary"
          style="margin-top:15px">Calculate Accuracy</button>

        <div id="optics-result" style="margin-top:20px"></div>
      </div>

      <div id="optics-post-test-section" class="glass-card"
        style="display:none;padding:24px;margin-top:24px">
        <h2>Post-Test Assessment</h2>
        <p>Now test what you have learned by answering the post-test questions.</p>
        <button type="button" id="optics-start-post-test" class="btn btn-primary"
          style="margin-top:15px">Start Post-Test</button>
        <div id="optics-postTestContainer" style="margin-top:20px"></div>
      </div>
    `;
  },

  init(id) {
    const exp = this.settings[Number(id)];
    const get = elementId => document.getElementById(elementId);
    const frame = get(`experiment-${Number(id)}-iframe`);
    let mean = null;

    // Remove the listener left over from an earlier visit
    if (this.listener) window.removeEventListener("message", this.listener);

    this.listener = event => {
      if (!frame || event.source !== frame.contentWindow ||
          event.origin !== window.location.origin ||
          event.data?.type !== "optics-readings") return;

      const values = event.data.values.filter(Number.isFinite);

      // Same as other experiments: at least three readings are needed
      mean = values.length >= 3
        ? values.reduce((sum, value) => sum + value, 0) / values.length
        : null;

      get("optics-accuracy-stage").style.display = mean === null ? "none" : "block";
      get("optics-experimental-value").textContent =
        mean === null ? "--" : mean.toFixed(exp.digits) + exp.unit;

      // Readings changed, so accuracy must be calculated again
      get("optics-result").innerHTML = "";
      get("optics-post-test-section").style.display = "none";
      get("optics-postTestContainer").innerHTML = "";
    };

    window.addEventListener("message", this.listener);

    get("optics-calculate").addEventListener("click", () => {
      const real = Number(get("optics-real-value").value);

      if (!Number.isFinite(real) || real <= 0) {
        showToast(`Enter a valid real lab value (e.g. ${exp.example}).`, "error");
        return;
      }
      if (mean === null) return;

      const difference = Math.abs(mean - real);
      const error = (difference / real) * 100;
      const accuracy = Math.max(0, 100 - error);
      const show = value => value.toFixed(exp.digits) + exp.unit;

      get("optics-result").innerHTML = `
        <div style="padding:20px;border-radius:12px;border:1px solid rgba(255,255,255,0.12)">
          <h3>Accuracy Report</h3>
          <p>Real Lab ${exp.name}: <strong>${show(real)}</strong></p>
          <p>Experimental Mean ${exp.name}: <strong>${show(mean)}</strong></p>
          <p>Difference: <strong>${show(difference)}</strong></p>
          <p>Percentage Error: <strong>${error.toFixed(2)}%</strong></p>
          <h2 style="margin-top:15px">Accuracy: ${accuracy.toFixed(2)}%</h2>
          <p>${accuracy >= 95
            ? "Your result closely matches the real lab value."
            : "Your result differs from the real lab value. Check your readings."}</p>
        </div>
      `;

      const postTest = get("optics-post-test-section");
      postTest.style.display = "block";
      postTest.scrollIntoView({ behavior: "smooth", block: "start" });
      showToast("Accuracy calculated successfully!", "success");
    });

    get("optics-start-post-test").addEventListener("click", () => {
      QuizSystem.container = get("optics-postTestContainer");
      QuizSystem.experimentId = Number(id);
      QuizSystem.start("postTest");
    });
  }
};
