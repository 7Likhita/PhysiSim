
const SeriesObservation = {
  readings: {
    R1: [],
    R2: [],
    SERIES: []
  },

  results: null,
  means: null,
  chart: null,

  render() {
    return `
      <div class="glass-card" style="padding:24px;margin-top:24px">

        <h2>Resistors in Series - Observation</h2>

        <p>
          Perform the three stages and enter the voltage and current
          readings shown by your virtual meters.
        </p>
        

        <div class="series-stage" id="series-stage-1">
          <h3>Stage 1: First Resistor (R₁)</h3>
          <p>Connect only R₁ and record three readings.</p>
          ${this.createInputs("R1")}
        </div>

        <div class="series-stage" id="series-stage-2"
             style="margin-top:25px">
          <h3>Stage 2: Second Resistor (R₂)</h3>
          <p>Replace R₁ with R₂ and record three readings.</p>
          ${this.createInputs("R2")}
        </div>

        <div class="series-stage" id="series-stage-3"
             style="margin-top:25px">
          <h3>Stage 3: Series Combination (Rₛ)</h3>
          <p>Connect R₁ and R₂ together in series and record three readings.</p>
          ${this.createInputs("SERIES")}
        </div>

        <button class="btn btn-primary"
          id="series-calculate"
          style="margin-top:22px">
          Submit Observation
        </button>

        <div id="series-calculation-result"
             style="margin-top:24px"></div>

      </div>
    `;
  },

  createInputs(stage) {
    const rows = ["a", "b", "c"];

    return `
      <div style="overflow-x:auto">
        <table style="
          width:100%;
          border-collapse:collapse;
          margin-top:12px;
          text-align:center;
        ">
          <thead>
            <tr style="background:rgba(0,180,220,0.18)">
              <th style="padding:12px">Trial</th>
              <th style="padding:12px">Voltage (V)</th>
              <th style="padding:12px">Current (A)</th>
            </tr>
          </thead>

          <tbody>
            ${rows.map((row, index) => `
              <tr>
                <td style="padding:10px">${row}</td>

                <td style="padding:10px">
                  <input class="form-input"
                    type="number"
                    min="0.001"
                    step="any"
                    id="${stage}-voltage-${index}"
                    placeholder="Voltage">
                </td>

                <td style="padding:10px">
                  <input class="form-input"
                    type="number"
                    min="0.001"
                    step="any"
                    id="${stage}-current-${index}"
                    placeholder="Current">
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  },

  init() {
    const button = document.getElementById("series-calculate");

    if (!button) return;

    button.addEventListener("click", () => {
      this.submitObservation();
    });
  },

  submitObservation() {
    const stages = [
      { key: "R1", name: "First Resistor (R₁)" },
      { key: "R2", name: "Second Resistor (R₂)" },
      { key: "SERIES", name: "Series Combination (Rₛ)" }
    ];

    const results = {};

    // Read and validate observations
    for (const stage of stages) {
      const values = [];

      for (let i = 0; i < 3; i++) {
        const voltage = Number(
          document.getElementById(`${stage.key}-voltage-${i}`).value
        );

        const current = Number(
          document.getElementById(`${stage.key}-current-${i}`).value
        );

        if (
          !Number.isFinite(voltage) ||
          !Number.isFinite(current) ||
          voltage <= 0 ||
          current <= 0
        ) {
          alert(
            `Enter valid readings for ${stage.name}, trial ${i + 1}.`
          );
          return;
        }

        values.push({
          voltage,
          current,
          resistance: voltage / current
        });
      }

      results[stage.key] = values;
    }

    // Calculate mean resistance
    const mean = key =>
      results[key].reduce(
        (sum, item) => sum + item.resistance,
        0
      ) / 3;

    this.results = results;

    this.means = {
      R1: mean("R1"),
      R2: mean("R2"),
      SERIES: mean("SERIES")
    };

    const output = document.getElementById(
      "series-calculation-result"
    );

    // Display resistance calculation tables
    output.innerHTML = `

      <div class="glass-card" style="padding:24px">

        <h2>Resistance Calculation</h2>

        <p>Formula: R = V / I</p>

        ${stages.map(stage => `
          <div style="margin-top:28px">

            <h3>${stage.name} - Observation Results</h3>

            <div style="overflow-x:auto">
              <table style="
                width:100%;
                border-collapse:collapse;
                text-align:center;
                margin-top:15px;
                font-size:15px;
              ">
                <thead>
                  <tr style="background:rgba(0,180,220,0.18)">
                    <th style="padding:14px;border:1px solid #64748b">
                      Trial
                    </th>

                    <th style="padding:14px;border:1px solid #64748b">
                      Voltage (V)
                    </th>

                    <th style="padding:14px;border:1px solid #64748b">
                      Current (A)
                    </th>

                    <th style="padding:14px;border:1px solid #64748b">
                      Resistance (Ω)
                    </th>
                  </tr>
                </thead>

                <tbody>
                  ${results[stage.key].map((item, index) => `
                    <tr style="
                      background:${index % 2 === 0
                        ? "rgba(255,255,255,0.04)"
                        : "rgba(255,255,255,0.09)"};
                    ">
                      <td style="padding:13px;border:1px solid #64748b">
                        ${["a", "b", "c"][index]}
                      </td>

                      <td style="padding:13px;border:1px solid #64748b">
                        ${item.voltage.toFixed(2)}
                      </td>

                      <td style="padding:13px;border:1px solid #64748b">
                        ${item.current.toFixed(2)}
                      </td>

                      <td style="padding:13px;border:1px solid #64748b">
                        <strong>${item.resistance.toFixed(2)} Ω</strong>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>

          </div>
        `).join("")}

      </div>

      <!-- Mean Resistance Summary -->

      <div class="glass-card" style="padding:24px;margin-top:25px">

        <h2>Mean Resistance Summary</h2>

        <p>Average resistance calculated from the three trials.</p>

        <div style="overflow-x:auto">
          <table style="
            width:100%;
            border-collapse:collapse;
            text-align:center;
            margin-top:15px;
          ">
            <thead>
              <tr style="background:rgba(0,180,220,0.18)">
                <th style="padding:14px;border:1px solid #64748b">
                  Resistor
                </th>

                <th style="padding:14px;border:1px solid #64748b">
                  Mean Resistance (Ω)
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td style="padding:14px;border:1px solid #64748b">
                  R₁
                </td>
                <td style="padding:14px;border:1px solid #64748b">
                  <strong>${this.means.R1.toFixed(2)} Ω</strong>
                </td>
              </tr>

              <tr>
                <td style="padding:14px;border:1px solid #64748b">
                  R₂
                </td>
                <td style="padding:14px;border:1px solid #64748b">
                  <strong>${this.means.R2.toFixed(2)} Ω</strong>
                </td>
              </tr>

              <tr>
                <td style="padding:14px;border:1px solid #64748b">
                  Series Combination (Rₛ)
                </td>
                <td style="padding:14px;border:1px solid #64748b">
                  <strong>${this.means.SERIES.toFixed(2)} Ω</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      <!-- Separate Graph Section -->

      <div class="glass-card" style="padding:24px;margin-top:25px">

        <h2>Voltage vs Current Graph</h2>

        <p>
          The graph is generated automatically from your observation readings.
        </p>

        <div style="height:350px;margin-top:20px">
          <canvas id="series-voltage-current-chart"></canvas>
        </div>

      </div>

      <!-- Accuracy Input Section -->

      <div class="glass-card" style="padding:24px;margin-top:25px">

        <h2>Calculate Accuracy</h2>

        <p>
          Enter the theoretical resistance values written on the given resistors.
        </p>

        <label>Theoretical R₁ (Ω)</label>

        <input class="form-input"
          type="number"
          min="0.001"
          step="any"
          id="theoretical-r1"
          placeholder="Enter R1 value">

        <label style="display:block;margin-top:15px">
          Theoretical R₂ (Ω)
        </label>

        <input class="form-input"
          type="number"
          min="0.001"
          step="any"
          id="theoretical-r2"
          placeholder="Enter R2 value">

        <button class="btn btn-primary"
          id="series-calculate-accuracy"
          style="margin-top:20px">
          Calculate Accuracy
        </button>

      </div>

      <div id="series-accuracy-result"
           style="margin-top:25px"></div>

      <div id="series-final-result"
           style="margin-top:25px"></div>

    `;

    // Draw graph
    this.drawGraph();

    // Attach accuracy button
    document.getElementById("series-calculate-accuracy")
      .addEventListener("click", () => {
        this.calculateAccuracy();
      });
  },

  drawGraph() {
    const canvas = document.getElementById(
      "series-voltage-current-chart"
    );

    if (!canvas || typeof Chart === "undefined") {
      alert("Chart.js could not be loaded.");
      return;
    }

    if (this.chart) {
      this.chart.destroy();
    }

    const dataset = (key, label) => ({
      label,
      data: [...this.results[key]]
        .sort((a, b) => a.current - b.current)
        .map(item => ({
          x: item.current,
          y: item.voltage
        })),
      showLine: true
    });

    this.chart = new Chart(canvas, {
      type: "scatter",

      data: {
        datasets: [
          dataset("R1", "R₁"),
          dataset("R2", "R₂"),
          dataset("SERIES", "Series Combination")
        ]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
          x: {
            title: {
              display: true,
              text: "Current (A)"
            }
          },

          y: {
            title: {
              display: true,
              text: "Voltage (V)"
            }
          }
        }
      }
    });
  },

  calculateAccuracy() {
    const theoreticalR1 = Number(
      document.getElementById("theoretical-r1").value
    );

    const theoreticalR2 = Number(
      document.getElementById("theoretical-r2").value
    );

    if (
      !Number.isFinite(theoreticalR1) ||
      !Number.isFinite(theoreticalR2) ||
      theoreticalR1 <= 0 ||
      theoreticalR2 <= 0
    ) {
      alert("Enter valid theoretical resistance values.");
      return;
    }

    // Theoretical and experimental values
    const theoretical = theoreticalR1 + theoreticalR2;
    const experimental = this.means.SERIES;

    const difference = Math.abs(theoretical - experimental);
    const error = (difference / theoretical) * 100;
    const accuracy = Math.max(0, 100 - error);

    // Accuracy and comparison section
    document.getElementById("series-accuracy-result").innerHTML = `

      <div class="glass-card" style="padding:24px">

        <h2>Accuracy and Comparison</h2>

        <h3>Theoretical Values</h3>

        <p>R₁:
          <strong>${theoreticalR1.toFixed(2)} Ω</strong>
        </p>

        <p>R₂:
          <strong>${theoreticalR2.toFixed(2)} Ω</strong>
        </p>

        <p>Theoretical Series Resistance:
          <strong>${theoretical.toFixed(2)} Ω</strong>
        </p>

        <hr>

        <h3>Experimental Values</h3>

        <p>Mean R₁:
          <strong>${this.means.R1.toFixed(2)} Ω</strong>
        </p>

        <p>Mean R₂:
          <strong>${this.means.R2.toFixed(2)} Ω</strong>
        </p>

        <p>Experimental Series Resistance:
          <strong>${experimental.toFixed(2)} Ω</strong>
        </p>

        <hr>

        <p>Difference:
          <strong>${difference.toFixed(2)} Ω</strong>
        </p>

        <p>Error Percentage:
          <strong>${error.toFixed(2)}%</strong>
        </p>

        <p>Accuracy:
          <strong>${accuracy.toFixed(2)}%</strong>
        </p>

      </div>
    `;

    // Separate final result section
    
document.getElementById("series-final-result").innerHTML = `
  <div class="glass-card" style="padding:24px">

    <h2>Final Result</h2>

    <p>
      1. ${
        accuracy >= 95
          ? "There is a close agreement between the calculated value and the value obtained by the experiment. Hence, Rₛ = R₁ + R₂ is verified."
          : "There is a difference between the calculated value and the value obtained by the experiment. Hence, the relation Rₛ = R₁ + R₂ is not closely verified."
      }
    </p>

    <p style="margin-top:18px">
      2. Equivalent resistance,
      <strong>Rₛ = ${experimental.toFixed(2)} Ω</strong>
    </p>

    <hr style="margin:22px 0">

    <h2>Post-Test</h2>

    <p>
      Complete the post-test to check your understanding
      of resistors connected in series.
    </p>

    <button class="btn btn-primary" id="start-series-posttest">
      Start Post-Test
    </button>

    <div id="series-posttest-area" style="margin-top:24px"></div>

  </div>
    `;
    document.getElementById("start-series-posttest")
  .addEventListener("click", () => {

    const postTestContainer =
      document.getElementById("series-posttest-area");

    QuizSystem.container = postTestContainer;
    QuizSystem.experimentId = 2;

    QuizSystem.start("postTest");

    postTestContainer.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
  }
};
