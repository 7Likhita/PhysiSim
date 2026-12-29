
/* =====================================================
   PHYSISIM - EXPERIMENT 5
   Refraction Through a Rectangular Glass Slab
   Isolated simulation logic
===================================================== */

(() => {
    "use strict";

    const root = document.getElementById("experiment-5-simulation");
    if (!root) return;

    const canvas = root.querySelector("#glass-slab-canvas");
    const ctx = canvas.getContext("2d");

    const incidenceSlider = root.querySelector("#incidence-slider");
    const widthSlider = root.querySelector("#slab-width-slider");
    const recordButton = root.querySelector("#record-observation");
    const resetButton = root.querySelector("#reset-simulation");

    const incidenceValue = root.querySelector("#incidence-value");
    const widthValue = root.querySelector("#slab-width-value");

    const angleI = root.querySelector("#angle-i");
    const angleR = root.querySelector("#angle-r");
    const angleE = root.querySelector("#angle-e");
    const displacementValue = root.querySelector("#lateral-displacement");

    const message = root.querySelector("#simulation-message");
    const status = root.querySelector("#e5-status");

    const readingCount = 3;
    const refractiveIndexAir = 1.0;
    const refractiveIndexGlass = 1.5;

    const readings = [];

    let currentResult = null;
    let previousAngles = [];
    let hasChangedThickness = false;

        const hints = [
        "Adjust the angle of incidence slider and observe how the incident ray changes.",
        "Move the slab thickness slider and observe how the lateral displacement changes.",
        "Select three different incidence angles and record all three observations.",
        "Review the calculated mean incidence angle, refraction angle, emergence angle and lateral displacement."
    ];

    /*
       BFS PROCEDURE GRAPH
       Four steps connected in sequence.
       Each step unlocks after its required action.
    */

    const procedureGraph = {
        1: [2],
        2: [3],
        3: [4],
        4: []
    };
    const completedSteps = new Set();
    let activeStep = 1;

    function bfsNextStep(start) {
        const queue = [start];
        const visited = new Set();

        while (queue.length) {
            const node = queue.shift();

            if (visited.has(node)) continue;
            visited.add(node);

            if (!completedSteps.has(node)) {
                return node;
            }

            (procedureGraph[node] || []).forEach(next => {
                if (!visited.has(next)) queue.push(next);
            });
        }

        return null;
    }

        function updateProcedure() {

        activeStep = bfsNextStep(1);

        sendParentUpdate();

    }

    function completeStep(step) {
        if (completedSteps.has(step)) return;

        completedSteps.add(step);
        activeStep = bfsNextStep(1);

        updateProcedure();
    }

        function markProcedureProgress() {

    // Step 1: Change the incidence angle.
    if (
        !completedSteps.has(1) &&
        previousAngles.length >= 1
    ) {
        completedSteps.add(1);
    }

    // Step 2: Change the slab thickness.
    if (
        completedSteps.has(1) &&
        !completedSteps.has(2) &&
        hasChangedThickness
    ) {
        completedSteps.add(2);
    }

    // Step 3: Record three different observations.
    if (
        completedSteps.has(2) &&
        !completedSteps.has(3) &&
        readings.length === 3
    ) {
        completedSteps.add(3);
    }

    // Step 4: Calculate the mean values.
    if (
        completedSteps.has(3) &&
        !completedSteps.has(4) &&
        readings.length === 3
    ) {
        const means = [
            "incidence",
            "refraction",
            "emergence",
            "displacement"
        ].map(key =>
            readings.reduce(
                (sum, reading) => sum + reading[key], 0
            ) / readings.length
        );

        if (means.every(Number.isFinite)) {
            completedSteps.add(4);
        }
    }

    activeStep = bfsNextStep(1);

    sendParentUpdate();
}

    function radians(degrees) {
        return degrees * Math.PI / 180;
    }

    function degrees(radiansValue) {
        return radiansValue * 180 / Math.PI;
    }

    function calculatePhysics(incidence, thickness) {
        const i = radians(incidence);

        // Snell's law: n1 sin(i) = n2 sin(r)
        const sinR =
            (refractiveIndexAir * Math.sin(i)) /
            refractiveIndexGlass;

        const r = Math.asin(sinR);
        const emergence = i;

        // Lateral displacement: t sin(i-r) / cos(r)
        const displacement =
            thickness * Math.sin(i - r) / Math.cos(r);

        return {
            incidence,
            refraction: degrees(r),
            emergence: degrees(emergence),
            displacement
        };
    }

    function drawLine(x1, y1, x2, y2, color, width, dash = []) {
        ctx.beginPath();
        ctx.setLineDash(dash);
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    function drawArrow(x1, y1, x2, y2, color) {
        drawLine(x1, y1, x2, y2, color, 3);

        const angle = Math.atan2(y2 - y1, x2 - x1);
        const size = 12;

        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(
            x2 - size * Math.cos(angle - Math.PI / 6),
            y2 - size * Math.sin(angle - Math.PI / 6)
        );
        ctx.lineTo(
            x2 - size * Math.cos(angle + Math.PI / 6),
            y2 - size * Math.sin(angle + Math.PI / 6)
        );
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
    }

    function drawText(text, x, y, color = "#e5edf7", size = 15) {
        ctx.fillStyle = color;
        ctx.font = "13px Arial";
        ctx.font = size + "px Arial";
        ctx.fillText(text, x, y);
    }

    function drawAngleArc(cx, cy, start, end, radius, label) {
        ctx.beginPath();
        ctx.strokeStyle = "#e5edf7";
        ctx.lineWidth = 1.5;
        ctx.arc(cx, cy, radius, start, end);
        ctx.stroke();

        const mid = (start + end) / 2;

        drawText(
            label,
            cx + Math.cos(mid) * (radius + 18),
            cy + Math.sin(mid) * (radius + 18),
            "#ffffff",
            14
        );
    }

    function draw() {
        const W = canvas.width;
        const H = canvas.height;

        ctx.clearRect(0, 0, W, H);

        ctx.fillStyle = "#101a2c";
        ctx.fillRect(0, 0, W, H);

        const left = 390;
        const right = 650;
        const top = 130;
        const bottom = 430;
        const centerY = (top + bottom) / 2;

        const incidence = Number(incidenceSlider.value);
        const thickness = Number(widthSlider.value);

        const result = calculatePhysics(incidence, thickness);
        currentResult = result;

        const i = radians(incidence);
        const r = radians(result.refraction);

        const entryX = left;
        const entryY = centerY;

        const exitY = bottom;
        const internalVerticalDistance = exitY - entryY;

        const internalHorizontal =
            internalVerticalDistance * Math.tan(r);

        const exitX = entryX + internalHorizontal;

        const externalHorizontal =
            160;

        const emergentEndX = Math.min(
            right + externalHorizontal,
            900
        );

        const emergentEndY =
            exitY + (emergentEndX - exitX) / Math.tan(i);

        // Glass slab
        ctx.fillStyle = "rgba(80, 170, 210, 0.13)";
        ctx.fillRect(left, top, right - left, bottom - top);

        ctx.strokeStyle = "#8ab8cf";
        ctx.lineWidth = 3;
        ctx.strokeRect(left, top, right - left, bottom - top);

        drawText("AIR", 180, 100, "#a5b2c5", 15);
        drawText("RECTANGULAR GLASS SLAB", 420, 115, "#b8d8e8", 15);
        drawText("AIR", 790, 100, "#a5b2c5", 15);

        // Entry and exit normals
        drawLine(left, top - 55, left, bottom + 55,
            "#9aa9bd", 1.5, [7, 7]);

        drawLine(right, top - 55, right, bottom + 55,
            "#9aa9bd", 1.5, [7, 7]);

        drawText("NORMAL", left - 68, top - 34, "#a5b2c5", 11);
        drawText("NORMAL", right + 12, top - 34, "#a5b2c5", 11);

        // Incident ray
        const incidentStartX = left - 180;
        const incidentStartY =
            entryY - 180 * Math.tan(i);

        drawArrow(
            incidentStartX,
            incidentStartY,
            entryX,
            entryY,
            "#ffd166"
        );

        drawText("INCIDENT RAY", incidentStartX - 10,
            incidentStartY - 15, "#ffd166", 13);

        // Refracted ray
        drawArrow(
            entryX,
            entryY,
            exitX,
            exitY,
            "#55d6a0"
        );

        drawText("REFRACTED RAY",
            entryX + 35, entryY + 110, "#55d6a0", 13);

        // Emergent ray
        drawArrow(
            exitX,
            exitY,
            emergentEndX,
            emergentEndY,
            "#ffd166"
        );

        drawText("EMERGENT RAY",
            exitX + 85, exitY + 45, "#ffd166", 13);

        // Extended incident ray, parallel to emergent ray
        const extendedEndX = emergentEndX;
        const extendedEndY =
            entryY + (extendedEndX - entryX) / Math.tan(i);

        drawLine(
            entryX,
            entryY,
            extendedEndX,
            extendedEndY,
            "rgba(255,209,102,0.5)",
            1.5,
            [7, 6]
        );

        // Lateral displacement indicator
        drawLine(
            exitX,
            exitY,
            exitX,
            extendedEndY,
            "#ff9f7a",
            2
        );

        drawText("Lateral shift",
            exitX + 12,
            (exitY + extendedEndY) / 2,
            "#ffb08e",
            12);

        // Angle arcs
        drawAngleArc(
            entryX,
            entryY,
            -Math.PI / 2,
            -Math.PI / 2 + i,
            38,
            "i"
        );

        drawAngleArc(
            entryX,
            entryY,
            Math.PI / 2 - r,
            Math.PI / 2,
            30,
            "r"
        );

        drawAngleArc(
            right,
            exitY,
            -Math.PI / 2,
            -Math.PI / 2 + i,
            35,
            "e"
        );

        // Interface points
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(entryX, entryY, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(exitX, exitY, 5, 0, Math.PI * 2);
        ctx.fill();

        // Information
        drawText(
            "Glass refractive index = 1.50",
            25, H - 45, "#a5b2c5", 14
        );

        drawText(
            "Emergent ray is parallel to incident ray",
            25, H - 22, "#55d6a0", 13
        );

        updateMeasurements(result);

        // Only update progress when a genuine student action occurs.
        // Recording all three observations will complete step 8.
        markProcedureProgress();
    }

    function updateMeasurements(result) {
        incidenceValue.textContent =
            result.incidence.toFixed(0) + "°";

        widthValue.textContent =
            Number(widthSlider.value).toFixed(0) + " cm";

        angleI.textContent =
            result.incidence.toFixed(1) + "°";

        angleR.textContent =
            result.refraction.toFixed(1) + "°";

        angleE.textContent =
            result.emergence.toFixed(1) + "°";

        displacementValue.textContent =
            result.displacement.toFixed(2) + " cm";
    }

        function renderReadings() {

        const means = {
            incidence: 0,
            refraction: 0,
            emergence: 0,
            displacement: 0
        };

        if (readings.length > 0) {

            Object.keys(means).forEach(key => {

                means[key] =
                    readings.reduce(
                        (sum, reading) => sum + reading[key],
                        0
                    ) / readings.length;

            });

        }

        recordButton.disabled = readings.length >= readingCount;

        sendParentUpdate(means);
        markProcedureProgress();
    }

        function sendParentUpdate() {

        let means = null;

        if (readings.length > 0) {

            means = {
                incidence: readings.reduce(
                    (sum, reading) => sum + reading.incidence, 0
                ) / readings.length,

                refraction: readings.reduce(
                    (sum, reading) => sum + reading.refraction, 0
                ) / readings.length,

                emergence: readings.reduce(
                    (sum, reading) => sum + reading.emergence, 0
                ) / readings.length,

                displacement: readings.reduce(
                    (sum, reading) => sum + reading.displacement, 0
                ) / readings.length
            };

        }

        window.parent.postMessage({

            type: "EXPERIMENT_5_UPDATE",

            readings: readings.map(reading => ({ ...reading })),

            mean: means,

            procedureCompleted: completedSteps.size === 4,

            completedSteps: Array.from(completedSteps),

            activeStep: activeStep,

            calculationCompleted:
                readings.length === 3 &&
                means !== null &&
                Object.values(means).every(value =>
                    Number.isFinite(value)
                )

        }, window.location.origin);

    }

    function showMessage(text) {
        message.textContent = text;
    }

    function updateStatus() {
        const complete = readings.length === 3;

        status.textContent = complete
            ? "Observations completed"
            : readings.length + " / 3 observations";

        recordButton.disabled = complete;

        if (complete) {
            showMessage(
                "All three observations have been recorded. Check the final results."
            );
        }
    }

    incidenceSlider.addEventListener("input", () => {
        const value = Number(incidenceSlider.value);

        if (!previousAngles.includes(value)) {
            previousAngles.push(value);
        }

        draw();
        updateStatus();

        if (readings.some(r => r.incidence === value)) {
            showMessage(
                "This incidence angle has already been recorded. Choose a different angle."
            );
        } else {
            showMessage(
                "New incidence angle selected. Review the ray path and record your observation."
            );
        }
    });

widthSlider.addEventListener("input", () => {

    hasChangedThickness = true;

    draw();

    console.log("EXPERIMENT 5 DEBUG:", {
        hasChangedThickness: hasChangedThickness,
        completedSteps: Array.from(completedSteps),
        activeStep: activeStep
    });

    showMessage(
        "Slab thickness changed. Observe how the lateral displacement changes."
    );

});

    recordButton.addEventListener("click", () => {
        if (readings.length >= readingCount) {
            showMessage("All three observations are already recorded.");
            return;
        }

        if (!currentResult) {
            showMessage("Adjust the simulation before recording.");
            return;
        }

        const incidence = Number(incidenceSlider.value);

        if (readings.some(r => r.incidence === incidence)) {
            showMessage(
                "Choose a different angle of incidence for the next observation."
            );
            return;
        }

        readings.push({
            incidence: currentResult.incidence,
            refraction: currentResult.refraction,
            emergence: currentResult.emergence,
            displacement: currentResult.displacement
        });

        renderReadings();
        updateStatus();

        if (readings.length === 3) {
            showMessage(
                "All three observations are saved. The final results are ready."
            );
        } else {
            showMessage(
                "Observation " + readings.length +
                " recorded. Select a different incidence angle."
            );
        }
    });

    resetButton.addEventListener("click", () => {
        readings.length = 0;
        previousAngles = [];

        completedSteps.clear();
        activeStep = 1;

        hasChangedThickness = false;

        incidenceSlider.value = 45;
        widthSlider.value = 8;

        currentResult = null;

        renderReadings();
        updateProcedure();
        draw();
        updateStatus();

        showMessage("Simulation has been reset.");
    });

    /*
       Parent-page communication:
       The parent may request a clear or reset.
    */

    window.addEventListener("message", event => {
        if (event.origin !== window.location.origin) return;

        if (event.data?.type === "EXPERIMENT_5_CLEAR") {
            readings.length = 0;
            renderReadings();
            updateStatus();
        }

        if (event.data?.type === "EXPERIMENT_5_RESET") {
            resetButton.click();
        }
    });

    /*
       Initial setup
    */

    renderReadings();
    updateProcedure();
    draw();
    updateStatus();

})();
