
/* ==================================================
   PHYSISIM - TROUBLESHOOTING GUIDE
   Member 3: Intelligent Feedback & Learning
   Covers all seven experiments
   ================================================== */

const TroubleshootingGuide = {

  problems: {

    1: {
      name: "Ohm's Law",
      issues: [
        {
          problem: "Current reading is zero.",
          cause: "The electrical circuit may be incomplete.",
          solution: "Check all wire connections and ensure the switch is closed."
        },
        {
          problem: "The calculated resistance is incorrect.",
          cause: "Voltage or current may have been entered incorrectly.",
          solution: "Use R = V/I and make sure current is measured in amperes."
        },
        {
          problem: "The voltage-current graph is not a straight line.",
          cause: "The resistance or circuit conditions may have changed.",
          solution: "Keep resistance and physical conditions constant while taking readings."
        },
        {
          problem: "The current is unexpectedly high.",
          cause: "The resistance may be too low or the voltage too high.",
          solution: "Verify the voltage supply and resistance values."
        }
      ]
    },

    2: {
      name: "Resistors in Series",
      issues: [
        {
          problem: "Equivalent resistance is incorrect.",
          cause: "One or more resistor values may have been omitted.",
          solution: "Add all resistor values using R = R1 + R2 + ... + Rn."
        },
        {
          problem: "Current readings are different at different points.",
          cause: "The circuit may not be connected in a single series path.",
          solution: "Check the connections. The same current should flow through every series resistor."
        },
        {
          problem: "The total resistance is smaller than an individual resistor.",
          cause: "The parallel resistance formula may have been used accidentally.",
          solution: "Use the addition formula for series resistors."
        },
        {
          problem: "The circuit is not conducting.",
          cause: "A wire may be disconnected or a resistor connection may be loose.",
          solution: "Inspect the circuit path and reconnect any loose connections."
        }
      ]
    },

    3: {
      name: "Resistors in Parallel",
      issues: [
        {
          problem: "Equivalent resistance is too high.",
          cause: "The series resistance formula may have been used.",
          solution: "Use the reciprocal formula: 1/R = 1/R1 + 1/R2 + ... + 1/Rn."
        },
        {
          problem: "Voltage readings differ between branches.",
          cause: "The branches may not be connected across the same two nodes.",
          solution: "Check the parallel connections. Voltage should be the same across each branch."
        },
        {
          problem: "Current does not divide as expected.",
          cause: "Branch resistance values or current measurements may be incorrect.",
          solution: "Verify each branch resistance and measure the current in each branch."
        },
        {
          problem: "The circuit is not working.",
          cause: "A branch may have an incomplete connection.",
          solution: "Check every branch and ensure that all connections are complete."
        }
      ]
    },

    4: {
      name: "Focal Length of Concave Mirror and Convex Lens",
      issues: [
        {
          problem: "A sharp image is not obtained.",
          cause: "The object, optical device and screen may not be aligned.",
          solution: "Adjust their positions until a clear image is formed."
        },
        {
          problem: "The focal length has an unexpected sign.",
          cause: "The Cartesian sign convention may not have been applied correctly.",
          solution: "Check the direction of object distance, image distance and focal length."
        },
        {
          problem: "The measured focal length is inconsistent.",
          cause: "Distance measurements may be inaccurate.",
          solution: "Repeat the measurements and use the appropriate reference point."
        },
        {
          problem: "No real image appears on the screen.",
          cause: "The object may be inside the focal length of the convex lens.",
          solution: "Move the object beyond the focal point to obtain a real image."
        }
      ]
    },

    5: {
      name: "Refraction Through Glass Slab",
      issues: [
        {
          problem: "The angle of refraction is incorrect.",
          cause: "The angle may have been measured from the glass surface.",
          solution: "Draw the normal and measure the angle from the normal."
        },
        {
          problem: "The emergent ray is not parallel to the incident ray.",
          cause: "The slab may not be positioned correctly or measurements may be inaccurate.",
          solution: "Check that the slab has parallel faces and repeat the ray tracing."
        },
        {
          problem: "The refractive index is unexpected.",
          cause: "The incidence and refraction angles may be inaccurate.",
          solution: "Use n = sin(i)/sin(r) and verify the angle measurements."
        },
        {
          problem: "The pins do not appear aligned.",
          cause: "The pins may be tilted or incorrectly positioned.",
          solution: "Keep the pins vertical and align them carefully."
        }
      ]
    },

    6: {
      name: "Refraction Through Prism",
      issues: [
        {
          problem: "The deviation angle is incorrect.",
          cause: "One or more angles may have been measured incorrectly.",
          solution: "Verify the incidence angle, emergence angle and prism angle."
        },
        {
          problem: "The emergent ray is difficult to identify.",
          cause: "The prism may be incorrectly positioned.",
          solution: "Check the prism orientation and trace the emergent ray carefully."
        },
        {
          problem: "Minimum deviation is not obtained.",
          cause: "The incidence angle may not be at the minimum-deviation condition.",
          solution: "Adjust the incidence angle and observe the change in deviation."
        },
        {
          problem: "The expected dispersion is not visible.",
          cause: "The incoming light may not be white light or the prism arrangement may be incorrect.",
          solution: "Check the light source and prism orientation."
        }
      ]
    },

    7: {
      name: "Image Formation by a Convex Lens",
      issues: [
        {
          problem: "A clear image is not formed on the screen.",
          cause: "The object and screen may not be at suitable positions.",
          solution: "Adjust the screen position until a sharp image is obtained."
        },
        {
          problem: "The image distance is incorrect.",
          cause: "Distance may have been measured from the wrong reference point.",
          solution: "Measure image distance from the optical centre of the lens."
        },
        {
          problem: "The focal length is incorrect.",
          cause: "The lens formula or sign convention may have been applied incorrectly.",
          solution: "Use 1/f = 1/v - 1/u with signed distances."
        },
        {
          problem: "The image cannot be obtained on the screen.",
          cause: "The object may be placed between the optical centre and focal point.",
          solution: "Move the object beyond the focal point to obtain a real image."
        }
      ]
    }

  },

  // Get all troubleshooting issues for an experiment

  getIssues(experimentId) {
    const experiment = this.problems[experimentId];
    return experiment ? experiment.issues : [];
  },

  // Get experiment name

  getExperimentName(experimentId) {
    const experiment = this.problems[experimentId];
    return experiment ? experiment.name : "Unknown Experiment";
  },

  // Search for a particular problem

  searchProblem(experimentId, searchText) {
    const issues = this.getIssues(experimentId);

    if (!searchText || !searchText.trim()) {
      return issues;
    }

    const query = searchText.toLowerCase();

    return issues.filter(issue =>
      issue.problem.toLowerCase().includes(query) ||
      issue.cause.toLowerCase().includes(query) ||
      issue.solution.toLowerCase().includes(query)
    );
  },

  // Get all troubleshooting information

  getAllExperiments() {
    return Object.keys(this.problems).map(id => ({
      id: Number(id),
      name: this.problems[id].name,
      issueCount: this.problems[id].issues.length
    }));
  },

  // Render troubleshooting guide inside the experiment page

  render(experimentId) {

    const quizContainer = document.getElementById('quizContainer');

    if (!quizContainer) {
      console.error('Troubleshooting: Quiz container not found.');
      return;
    }

    const assessmentCard = quizContainer.closest('.glass-card');

    if (!assessmentCard) {
      console.error('Troubleshooting: Assessment card not found.');
      return;
    }

    // Remove an existing guide before rendering again

    document.getElementById('troubleshootingContainer')?.remove();

    const container = document.createElement('div');

    container.id = 'troubleshootingContainer';
    container.className = 'glass-card';

    container.style.cssText = `
      padding: 24px;
      margin-top: 24px;
    `;

    const experimentName = this.getExperimentName(experimentId);

    container.innerHTML = `
      <h2>🔧 Troubleshooting Guide</h2>

      <p style="color:var(--text-secondary);margin-bottom:18px;">
        Having difficulty with ${experimentName}?
        Find common problems, their causes and solutions below.
      </p>

      <input
        type="text"
        id="troubleshootingSearch"
        placeholder="Search for a problem..."
        style="
          width:100%;
          padding:12px;
          border-radius:10px;
          border:1px solid var(--border-color);
          margin-bottom:20px;
          box-sizing:border-box;
        "
      >

      <div id="troubleshootingResults"></div>
    `;

    // Place guide immediately after Knowledge Assessment

    assessmentCard.insertAdjacentElement('afterend', container);

    const searchInput = container.querySelector('#troubleshootingSearch');
    const resultsContainer = container.querySelector('#troubleshootingResults');

    const displayIssues = (issues) => {

      if (issues.length === 0) {
        resultsContainer.innerHTML = `
          <p>No matching problems found. Try another search.</p>
        `;
        return;
      }

      resultsContainer.innerHTML = issues.map((issue, index) => `
        <div style="
          padding:16px;
          margin-bottom:14px;
          border:1px solid var(--border-color);
          border-radius:12px;
        ">
          <h3 style="margin-top:0;">
            ${index + 1}. ${issue.problem}
          </h3>

          <p><strong>Possible Cause:</strong> ${issue.cause}</p>

          <p style="margin-bottom:0;">
            <strong>Solution:</strong> ${issue.solution}
          </p>
        </div>
      `).join('');
    };

    // Display all issues initially

    displayIssues(this.getIssues(experimentId));

    // Search issues dynamically

    searchInput.addEventListener('input', () => {
      const filteredIssues = this.searchProblem(
        experimentId,
        searchInput.value
      );

      displayIssues(filteredIssues);
    });

  }

};

// End of Troubleshooting Guide
