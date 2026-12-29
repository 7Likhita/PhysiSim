
/* =====================================================
   PHYSISIM - EXPERIMENT 4
   Concave Mirror and Convex Lens Simulation
   All code is isolated inside this simulation folder.
===================================================== */

(() => {
    "use strict";

    const root = document.getElementById("experiment-4-simulation");

    if (!root) return;

    const canvas = root.querySelector("#optics-canvas");
    const ctx = canvas.getContext("2d");

    const screenSlider = root.querySelector("#screen-position");
    const objectSlider = root.querySelector("#object-distance");

    const screenOutput = root.querySelector("#screen-position-value");
    const objectOutput = root.querySelector("#object-distance-value");

    const focalOutput = root.querySelector("#focal-length");
    const imageOutput = root.querySelector("#image-distance");
    const sharpnessOutput = root.querySelector("#sharpness");

    const alignmentStatus = root.querySelector("#alignment-status");
    const imageStatus = root.querySelector("#image-status");

    const recordButton = root.querySelector("#record-reading");
    const clearButton = root.querySelector("#clear-readings");
    const resetButton = root.querySelector("#reset-lab");

    const observationBody = root.querySelector("#observation-body");
    const meanOutput = root.querySelector("#mean-focal-length");
    const message = root.querySelector("#lab-message");

    const leastCountInput = root.querySelector("#least-count");

    const modeLabel = root.querySelector("#mode-label");

    const PIXELS_PER_CM = 4;
const OPTICAL_AXIS_Y = 220;

// Optical geometry of the concave mirror
const MIRROR_RADIUS_PX = 160;

// Optical geometry of the convex lens
const LENS_HALF_APERTURE_PX = 72;
const LENS_SAGITTA_PX = 35;
const LENS_REFRACTIVE_INDEX = 1.5;

    let mode = "mirror";

    // Tracks whether the student has deliberately selected a mode.
    let modeSelected = false;

    let readings = [];

    let apparatus = {
    object: null,
    optical: null,
    screen: null
};

// The complete BFS setup planner is defined below,
// after apparatusComplete() and the alignment helpers.

    let dragging = null;

        let currentResult = null;

    let messageTimeout = null;

    // Guided procedure progress
    let procedureStep = 1;

    function updateProcedure(step, hint) {
        procedureStep = Math.max(1, Math.min(8, step));

        window.parent.postMessage(
            {
                type: "EXPERIMENT_4_PROCEDURE",
                step: procedureStep,
                hint: hint
            },
            window.location.origin
        );
    }

    /* -------------------------------------------------
       BASIC HELPERS
    ------------------------------------------------- */

    function showMessage(text) {
    if (!message) {
        console.log(text);
        return;
    }

    message.textContent = text;

    clearTimeout(messageTimeout);

    messageTimeout = setTimeout(() => {
        message.textContent = "";
    }, 3500);
}

    function getScreenDistance() {
    if (apparatus.screen && apparatus.optical) {
        return Math.abs(
            apparatus.screen.x - getOpticalX()
        ) / PIXELS_PER_CM;
    }

    return Number(screenSlider.value);
}

function getObjectDistance() {
    if (apparatus.object && apparatus.optical) {
        return Math.abs(
            getOpticalX() - apparatus.object.x
        ) / PIXELS_PER_CM;
    }

    return Number(objectSlider.value);
}

    function getModelFocalLength() {

    if (mode === "mirror") {

        // Concave mirror:
        // Calculate focal length from radius of curvature.
        const radius = MIRROR_RADIUS_PX / 2;

        return radius / PIXELS_PER_CM;
    }

    // Convex lens:
    // Calculate surface radius from lens geometry.
    const radiusPx =
        (
            LENS_HALF_APERTURE_PX ** 2 +
            LENS_SAGITTA_PX ** 2
        ) / (2 * LENS_SAGITTA_PX);

    // Lensmaker formula for a symmetric biconvex lens.
    const focalLengthPx =
        radiusPx / (2 * (LENS_REFRACTIVE_INDEX - 1));

    return focalLengthPx / PIXELS_PER_CM;
}


function getImageDistance() {

    // Calculate image distance using the mirror/lens formula.
    const objectDistance = getObjectDistance();
    const focalLength = getModelFocalLength();

    // A real image cannot form on the screen when the object
    // is at or inside the focal point.
    if (objectDistance <= focalLength) {
        return null;
    }

    // 1/f = 1/u + 1/v
    // Therefore, v = (f * u) / (u - f).
    const imageDistance =
        (focalLength * objectDistance) /
        (objectDistance - focalLength);

    return imageDistance;
}

    function getOpticalX() {
        return apparatus.optical
            ? apparatus.optical.x
            : 450;
    }

    function getScreenX() {
        const distance = getScreenDistance() * PIXELS_PER_CM;

        const direction = mode === "mirror" ? -1 : 1;

        return getOpticalX() + direction * distance;
    }

    function getExpectedScreenX() {
        const distance = getImageDistance();

        if (distance === null) return null;

        const direction = mode === "mirror" ? -1 : 1;

        return getOpticalX() +
            direction * distance * PIXELS_PER_CM;
    }

    function isScreenSharp() {
        const expected = getImageDistance();

        if (expected === null) return false;

        return Math.abs(getScreenDistance() - expected) <= 1.5;
    }

    function apparatusComplete() {
        return Boolean(
            apparatus.object &&
            apparatus.optical &&
            apparatus.screen
        );
    }
        /* -------------------------------------------------
       BREADTH-FIRST SEARCH (BFS)
       Finds the shortest sequence of setup actions.
    ------------------------------------------------- */

    function findShortestSetupPath() {

        const OBJECT = 1;
        const OPTICAL = 2;
        const SCREEN = 4;
        const ALIGNED = 8;
        const FOCUSED = 16;

        const GOAL =
            OBJECT | OPTICAL | SCREEN | ALIGNED | FOCUSED;

        let initialState = 0;

        if (apparatus.object) initialState |= OBJECT;
        if (apparatus.optical) initialState |= OPTICAL;
        if (apparatus.screen) initialState |= SCREEN;

        if (apparatusComplete() && isAligned()) {
            initialState |= ALIGNED;
        }

        if (
            apparatusComplete() &&
            isAligned() &&
            isScreenSharp()
        ) {
            initialState |= FOCUSED;
        }

        const queue = [
            {
                state: initialState,
                path: []
            }
        ];

        const visited = new Set([initialState]);

        while (queue.length > 0) {

            const current = queue.shift();

            if (current.state === GOAL) {
                return current.path;
            }

            const transitions = [];

            if (!(current.state & OBJECT)) {
                transitions.push({
                    state: current.state | OBJECT,
                    action: "Place the distant object."
                });
            }

            if (!(current.state & OPTICAL)) {
                transitions.push({
                    state: current.state | OPTICAL,
                    action: "Place the optical element."
                });
            }

            if (!(current.state & SCREEN)) {
                transitions.push({
                    state: current.state | SCREEN,
                    action: "Place the screen."
                });
            }

            if (
                (current.state & (OBJECT | OPTICAL | SCREEN)) ===
                (OBJECT | OPTICAL | SCREEN) &&
                !(current.state & ALIGNED)
            ) {
                transitions.push({
                    state: current.state | ALIGNED,
                    action: "Align all apparatus along the principal axis."
                });
            }

            if (
                (current.state & ALIGNED) &&
                !(current.state & FOCUSED)
            ) {
                transitions.push({
                    state: current.state | FOCUSED,
                    action: "Adjust the screen until the image is sharp."
                });
            }

            for (const next of transitions) {

                if (visited.has(next.state)) continue;

                visited.add(next.state);

                queue.push({
                    state: next.state,
                    path: [
                        ...current.path,
                        next.action
                    ]
                });
            }
        }

        return [];
    }
    function updateBFSAssistant() {

    const setupPath = findShortestSetupPath();

    let assistant = root.querySelector("#bfs-setup-assistant");

    if (!assistant) {
        assistant = document.createElement("div");
        assistant.id = "bfs-setup-assistant";
        assistant.setAttribute("role", "status");

        root.appendChild(assistant);
    }

    const heading = "BFS Setup Assistant";

    let content;

    if (setupPath.length > 0) {
        content = "Recommended setup sequence (shortest path):";

        setupPath.forEach((action, index) => {
            content += `\n${index + 1}. ${action}`;
        });

    } else {
        content = "Setup is complete! All required steps have been reached.";
    }

    // Avoid rebuilding the panel when its recommendation has not changed.
    if (assistant._bfsContent === content) {
        return;
    }

    assistant._bfsContent = content;
    assistant.textContent = "";

    const title = document.createElement("h3");
    title.textContent = heading;

    const message = document.createElement("p");
    message.textContent = content;

    assistant.appendChild(title);
    assistant.appendChild(message);
}

        function isAligned() {
        if (!apparatusComplete()) return false;

        const object = apparatus.object;
        const optical = apparatus.optical;
        const screen = apparatus.screen;

        const correctObjectSide = object.x < optical.x;

        const correctScreenSide =
            mode === "mirror"
                ? screen.x < optical.x
                : screen.x > optical.x;

        const objectAligned =
            Math.abs(object.y - OPTICAL_AXIS_Y) < 65;

        const opticalAligned =
            Math.abs(optical.y - OPTICAL_AXIS_Y) < 35;

        const screenAligned =
            Math.abs(screen.y - OPTICAL_AXIS_Y) < 45;

        return (
            correctObjectSide &&
            correctScreenSide &&
            objectAligned &&
            opticalAligned &&
            screenAligned
        );
    }

    /* -------------------------------------------------
       GUIDED PROCEDURE PROGRESS CHECK
    ------------------------------------------------- */

        function checkProcedureProgress() {
    if (!modeSelected) {
        updateProcedure(1, "Choose either the Concave Mirror or Convex Lens tab.");
        return;
    }

    if (!apparatus.object) {
        updateProcedure(2, "Drag the distant object onto the optical bench, to the left of the optical element.");
        return;
    }

    if (!apparatus.optical) {
        updateProcedure(3, mode === "mirror"
            ? "Place the concave mirror with its reflecting surface facing the distant object."
            : "Place the convex lens vertically between the distant object and the screen.");
        return;
    }

    if (!apparatus.screen) {
        updateProcedure(4, mode === "mirror"
            ? "Place the screen in front of the mirror, on the same side as the distant object."
            : "Place the screen on the opposite side of the lens to receive the image.");
        return;
    }

    if (!isAligned()) {
        updateProcedure(5, "Check the setup: keep the object, optical element and screen centred along the principal axis.");
        return;
    }

    if (!isScreenSharp()) {
        updateProcedure(6, "Move the screen until the image on it becomes clear and distinct. Watch the image as you adjust.");
        return;
    }

    if (readings.length === 0) {
        updateProcedure(7, mode === "mirror"
            ? "A clear image has formed. Read the distance from the mirror's pole to the screen and note the scale's least count."
            : "A clear image has formed. Read the distance from the lens's optical centre to the screen and note the scale's least count.");
        return;
    }

    if (readings.length === 1) {
        updateProcedure(8, "Your first observation is saved. Change the object distance, refocus the screen and record your second observation.");
        return;
    }

    if (readings.length === 2) {
        updateProcedure(8, "Two observations are saved. Change the object distance again, refocus and record your third observation.");
        return;
    }

    updateProcedure(8, "All three observations are saved. Check the readings and use the calculated mean focal length as your final result.");
}

    function getCanvasPosition(event) {
        const rect = canvas.getBoundingClientRect();

        return {
            x: (event.clientX - rect.left) *
                (canvas.width / rect.width),

            y: (event.clientY - rect.top) *
                (canvas.height / rect.height)
        };
    }

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    /* -------------------------------------------------
       APPARATUS DRAWING
    ------------------------------------------------- */

    function drawBench() {
        ctx.fillStyle = "#eee9dd";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Optical bench
        ctx.fillStyle = "#c8bfae";
        ctx.fillRect(25, 340, 850, 12);

        // Measuring marks with numerical labels
        ctx.strokeStyle = "#8e887b";
        ctx.lineWidth = 1;

        for (let x = 35; x <= 865; x += 20) {
            ctx.beginPath();
            ctx.moveTo(x, 340);
            ctx.lineTo(x, x % 40 === 35 ? 326 : 333);
            ctx.stroke();
        }

        // Scale labels: one number every 10 cm
        ctx.fillStyle = "#555148";
        ctx.font = "10px Arial";
        ctx.textAlign = "center";

        for (let cm = 0; cm <= 200; cm += 10) {
            const x = 35 + (cm * PIXELS_PER_CM);
            ctx.fillText(String(cm), x, 370);
        }

        ctx.textAlign = "left";

        // Optical axis
        ctx.setLineDash([7, 6]);
        ctx.strokeStyle = "#aaa393";

        ctx.beginPath();
        ctx.moveTo(30, OPTICAL_AXIS_Y);
        ctx.lineTo(870, OPTICAL_AXIS_Y);
        ctx.stroke();

        ctx.setLineDash([]);

        ctx.fillStyle = "#77766c";
        ctx.font = "12px Arial";
        ctx.fillText("Principal optical axis", 35, 205);
    }

    function drawObject(item) {
        if (!item) return;

        const x = item.x;
        const y = item.y;

        // Tree-like distant object illustration
        ctx.fillStyle = "#6f8d68";

        ctx.beginPath();
        ctx.arc(x, y - 30, 19, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#819b76";

        ctx.beginPath();
        ctx.arc(x - 13, y - 22, 12, 0, Math.PI * 2);
        ctx.arc(x + 13, y - 22, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#89694c";
        ctx.fillRect(x - 4, y - 12, 8, 42);

        ctx.fillStyle = "#343a36";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Object", x, y + 47);
        ctx.textAlign = "left";
    }

        function drawOpticalElement(item) {
        if (!item) return;

        const x = item.x;
        const y = item.y;

        if (mode === "mirror") {
            // Concave mirror: C-shaped, reflecting side facing LEFT.
            const radius = MIRROR_RADIUS_PX;
            const halfAperture = 65;
            const angle = Math.asin(halfAperture / radius);
            const centerX = x - radius;

            ctx.beginPath();
            ctx.arc(centerX, y, radius, -angle, angle);

            ctx.strokeStyle = "#9b7855";
            ctx.lineWidth = 9;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(centerX, y, radius, -angle, angle);

            ctx.strokeStyle = "#d5a66f";
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.fillStyle = "#343a36";
            ctx.font = "12px Arial";
            ctx.textAlign = "center";
            ctx.fillText("Concave mirror", x, y + 88);
            ctx.textAlign = "left";

        } else {
            // Convex lens.
            ctx.beginPath();
            ctx.moveTo(x, y - 72);
            ctx.quadraticCurveTo(x - 35, y, x, y + 72);
            ctx.quadraticCurveTo(x + 35, y, x, y - 72);
            ctx.closePath();

            ctx.fillStyle = "rgba(151, 181, 161, 0.65)";
            ctx.fill();

            ctx.strokeStyle = "#668875";
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.fillStyle = "#343a36";
            ctx.font = "12px Arial";
            ctx.textAlign = "center";
            ctx.fillText("Convex lens", x, y + 88);
            ctx.textAlign = "left";
        }

        // Stand.
        ctx.fillStyle = "#8c887e";
        ctx.fillRect(x - 5, y + 73, 10, 45);
        ctx.fillRect(x - 28, y + 116, 56, 6);
    }
function drawOpticalElement(item) {
    if (!item) return;

    const x = item.x;
    const y = item.y;

    if (mode === "mirror") {
        // Concave mirror: C-shaped, reflecting side facing LEFT.
        const radius = MIRROR_RADIUS_PX;
        const halfAperture = 65;
        const angle = Math.asin(halfAperture / radius);
        const centerX = x - radius;

        ctx.beginPath();
        ctx.arc(
            centerX,
            y,
            radius,
            -angle,
            angle
        );

        ctx.strokeStyle = "#9b7855";
        ctx.lineWidth = 9;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(
            centerX,
            y,
            radius,
            -angle,
            angle
        );

        ctx.strokeStyle = "#d5a66f";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "#343a36";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Concave mirror", x, y + 88);
        ctx.textAlign = "left";

    } else {
        // Convex lens — unchanged.
        ctx.beginPath();
        ctx.moveTo(x, y - 72);
        ctx.quadraticCurveTo(x - 35, y, x, y + 72);
        ctx.quadraticCurveTo(x + 35, y, x, y - 72);
        ctx.closePath();

        ctx.fillStyle = "rgba(151, 181, 161, 0.65)";
        ctx.fill();

        ctx.strokeStyle = "#668875";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = "#343a36";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Convex lens", x, y + 88);
        ctx.textAlign = "left";
    }

    // Stand — unchanged.
    ctx.fillStyle = "#8c887e";
    ctx.fillRect(x - 5, y + 73, 10, 45);
    ctx.fillRect(x - 28, y + 116, 56, 6);
}

    function drawScreen(item) {
        if (!item) return;

        const x = item.x;
        const y = item.y;

        ctx.fillStyle = "#fffdf8";
        ctx.fillRect(x - 5, y - 75, 10, 150);

        ctx.strokeStyle = "#8e887b";
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 5, y - 75, 10, 150);

        ctx.fillStyle = "#8c887e";
        ctx.fillRect(x - 3, y + 75, 6, 40);
        ctx.fillRect(x - 23, y + 113, 46, 6);

        ctx.fillStyle = "#343a36";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Screen", x, y + 135);
        ctx.textAlign = "left";

        if (apparatusComplete() && isAligned()) {
            drawScreenImage(x, y);
        }
    }

    function drawScreenImage(x, y) {
    const sharp = isScreenSharp();

    const objectDistance = getObjectDistance();
    const imageDistance = getImageDistance();

    if (imageDistance === null) return;

    // Magnification = image distance / object distance
    const magnification = imageDistance / objectDistance;

    // Original object height is approximately 78 pixels.
    const imageHeight = clamp(
        78 * magnification,
        5,
        118
    );

    const canopyRadius = Math.max(2, imageHeight * 0.23);
    const trunkWidth = Math.max(2, imageHeight * 0.10);

    ctx.save();

    ctx.globalAlpha = sharp ? 1 : 0.35;
    ctx.fillStyle = sharp ? "#6f8d68" : "#a9b8a2";

    // Inverted image: trunk above, canopy below.
    ctx.fillRect(
        x - trunkWidth / 2,
        y - imageHeight * 0.48,
        trunkWidth,
        imageHeight * 0.60
    );

    // Main canopy
    ctx.beginPath();
    ctx.arc(
        x,
        y + imageHeight * 0.30,
        canopyRadius,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // Left and right canopy sections
    ctx.beginPath();

    ctx.arc(
        x - canopyRadius * 0.65,
        y + imageHeight * 0.23,
        canopyRadius * 0.68,
        0,
        Math.PI * 2
    );

    ctx.arc(
        x + canopyRadius * 0.65,
        y + imageHeight * 0.23,
        canopyRadius * 0.68,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.restore();
}

    // Separate scale and stand drawing functions removed.
    // The optical bench has its own scale.
    // The optical element has its integrated stand.

    /* -------------------------------------------------
       RAY DIAGRAM
    ------------------------------------------------- */

        function drawRays() {
        if (!apparatusComplete() || !isAligned()) return;

        const ox = apparatus.optical.x;
        const oy = OPTICAL_AXIS_Y;

        const object = apparatus.object;

        const u = getObjectDistance();
        const v = getImageDistance();

        if (v === null || u <= 0) return;

        const isMirror = mode === "mirror";

        const direction = isMirror ? -1 : 1;

        const focalLength = getModelFocalLength();

        const focusX = ox +
            direction * focalLength * PIXELS_PER_CM;

        const imageX = ox +
            direction * v * PIXELS_PER_CM;

        const magnification = v / u;

        const imageHeight = clamp(
            78 * magnification,
            5,
            118
        );

        const objectTopY = object.y - 30;
        const imagePointY = oy + imageHeight * 0.48;

        ctx.lineWidth = 2;

        // -----------------------------------------
        // RAY 1: PARALLEL INCIDENT RAY
        // -----------------------------------------

        ctx.strokeStyle = "#c18d4c";

        ctx.beginPath();
        ctx.moveTo(object.x, objectTopY);
        ctx.lineTo(ox, objectTopY);
        ctx.stroke();

        // After reflection or refraction, the ray
        // passes through the calculated image point.
        ctx.strokeStyle = "#718b72";

        ctx.beginPath();
        ctx.moveTo(ox, objectTopY);
        ctx.lineTo(imageX, imagePointY);
        ctx.stroke();

        // -----------------------------------------
        // RAY 2: CENTRAL / CENTRE-OF-CURVATURE RAY
        // -----------------------------------------

        ctx.strokeStyle = "#c18d4c";

        if (isMirror) {

            // A ray directed through the centre of
            // curvature retraces its path after reflection.
            const centreX = ox -
                2 * focalLength * PIXELS_PER_CM;

            const dx = centreX - object.x;
            const dy = oy - objectTopY;

            const ratio = (ox - object.x) / dx;

            const hitY = objectTopY + dy * ratio;

            ctx.beginPath();
            ctx.moveTo(object.x, objectTopY);
            ctx.lineTo(ox, hitY);
            ctx.stroke();

            ctx.strokeStyle = "#718b72";

            ctx.beginPath();
            ctx.moveTo(ox, hitY);
            ctx.lineTo(imageX, imagePointY);
            ctx.stroke();

        } else {

            // A ray passing through the optical centre
            // of a thin convex lens continues straight.
            ctx.beginPath();
            ctx.moveTo(object.x, objectTopY);
            ctx.lineTo(imageX, imagePointY);
            ctx.stroke();
        }

        // -----------------------------------------
        // PRINCIPAL FOCUS
        // -----------------------------------------

        ctx.fillStyle = "#a06e37";

        ctx.beginPath();
        ctx.arc(focusX, oy, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#665c4c";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText("F", focusX, oy + 20);
        ctx.textAlign = "left";

        // -----------------------------------------
        // EXPECTED IMAGE PLANE
        // -----------------------------------------

        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = "#7d9579";

        ctx.beginPath();
        ctx.moveTo(imageX, oy - 70);
        ctx.lineTo(imageX, oy + 70);
        ctx.stroke();

        ctx.setLineDash([]);
    }
    /* -------------------------------------------------
       APPARATUS LABELS AND DRAWING
    ------------------------------------------------- */

    function drawSelection(item, name) {
        if (!item || dragging !== name) return;

        ctx.strokeStyle = "#687d66";
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);

        ctx.beginPath();
        ctx.arc(item.x, item.y, 24, 0, Math.PI * 2);
        ctx.stroke();

        ctx.setLineDash([]);
    }

        function draw() {
        drawBench();

        drawRays();

        drawObject(apparatus.object);
        drawOpticalElement(apparatus.optical);
        drawScreen(apparatus.screen);

        Object.keys(apparatus).forEach((name) => {
            drawSelection(apparatus[name], name);
        });
    }

    /* -------------------------------------------------
       SIMULATION STATUS AND CALCULATIONS
    ------------------------------------------------- */

    function updateStatus() {
        const distance = getImageDistance();
        const screenDistance = getScreenDistance();

        screenOutput.textContent =
            screenDistance.toFixed(1) + " cm";

        objectOutput.textContent =
            getObjectDistance() >= 900
                ? "Distant"
                : getObjectDistance() + " cm";

        const aligned = isAligned();
        const complete = apparatusComplete();

        if (!complete) {
            alignmentStatus.textContent =
                "Drag the object, optical element and screen onto the bench.";

            imageStatus.textContent = "Image: Not formed";

            focalOutput.textContent = "-- cm";
            imageOutput.textContent = "-- cm";
            sharpnessOutput.textContent = "Not focused";

            recordButton.disabled = true;

            currentResult = null;

            return;
        }

        if (!aligned) {
            alignmentStatus.textContent =
                "Check the apparatus positions and optical-axis alignment.";

            imageStatus.textContent = "Image: Setup not aligned";

            focalOutput.textContent = "-- cm";
            imageOutput.textContent = "-- cm";
            sharpnessOutput.textContent = "Not aligned";

            recordButton.disabled = true;

            currentResult = null;

            return;
        }

        if (distance === null) {
            alignmentStatus.textContent =
                "The object must be outside the focal point.";

            imageStatus.textContent = "Image: Virtual";

            recordButton.disabled = true;

            currentResult = null;

            return;
        }

        const sharp = isScreenSharp();

        alignmentStatus.textContent =
            "Apparatus arranged. Adjust the screen to focus the image.";

        imageStatus.textContent = sharp
            ? "Image: Sharp and focused"
            : "Image: Blurred";

                const objectDistance = getObjectDistance();

        // Calculate experimental focal length using:
        // f = (u * v) / (u + v)
        const measuredFocalLength =
            (objectDistance * screenDistance) /
            (objectDistance + screenDistance);

        focalOutput.textContent = sharp
            ? measuredFocalLength.toFixed(2) + " cm"
            : "-- cm";

        imageOutput.textContent =
            screenDistance.toFixed(2) + " cm";

        sharpnessOutput.textContent =
            sharp ? "Sharp" : "Blurred";

        recordButton.disabled =
            !sharp || readings.length >= 3;

        currentResult = sharp
            ? {
                objectDistance: objectDistance,
                screenDistance: screenDistance,
                imageDistance: screenDistance,
                focalLength: measuredFocalLength,
                status: "Sharp"
            }
            : null;
    }

    function update() {
    updateStatus();
    checkProcedureProgress();
    updateBFSAssistant();
    draw();
    sendParentUpdate();
}
function sendParentUpdate() {
    const total = readings.reduce(
        (sum, reading) => sum + Number(reading.focalLength),
        0
    );

    // Send the actual numerical mean, not text containing "cm".
    const mean = readings.length > 0
        ? Number((total / readings.length).toFixed(2))
        : null;

    window.parent.postMessage(
        {
            type: "EXPERIMENT_4_UPDATE",

            focalLength: focalOutput?.textContent || "-- cm",
            imageDistance: imageOutput?.textContent || "-- cm",
            sharpness: sharpnessOutput?.textContent || "Not focused",

            // Send all four measurement values to the parent page.
            readings: readings.map((reading) => ({
                objectDistance: Number(reading.objectDistance),
                screenDistance: Number(reading.screenDistance),
                imageDistance: Number(reading.imageDistance),
                focalLength: Number(reading.focalLength),
                status: reading.status
            })),

            // The parent page will display the "cm" unit.
            meanFocalLength: mean,

            message: message?.textContent || ""
        },
        window.location.origin
    );
}
    /* -------------------------------------------------
       OBSERVATION TABLE
    ------------------------------------------------- */
    function renderReadings() {
    if (observationBody) {
        observationBody.innerHTML = "";

        if (readings.length === 0) {
            observationBody.innerHTML =
                '<tr><td colspan="5">No observations recorded.</td></tr>';
        } else {
            readings.forEach((reading, index) => {
                const row = document.createElement("tr");

                [
                    index + 1,
                    reading.objectDistance >= 900
                        ? "Distant"
                        : reading.objectDistance + " cm",
                    reading.screenDistance.toFixed(2),
                    reading.focalLength.toFixed(2),
                    reading.status
                ].forEach((value) => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

                observationBody.appendChild(row);
            });
        }
    }

    const total = readings.reduce(
        (sum, reading) => sum + reading.focalLength,
        0
    );

    const mean = readings.length > 0
        ? (total / readings.length).toFixed(2) + " cm"
        : "-- cm";

    if (meanOutput) {
        meanOutput.textContent = mean;
    }
}

    recordButton.addEventListener("click", () => {
    if (readings.length >= 3) {
        showMessage("All three observations are already recorded. Clear readings to start again.");
        return;
    }

    if (!currentResult || !isScreenSharp()) {
        showMessage("Focus the image before recording an observation.");
        return;
    }

    const currentObjectDistance = getObjectDistance();

    const alreadyRecorded = readings.some(
        reading => reading.objectDistance === currentObjectDistance
    );

    if (alreadyRecorded) {
        showMessage("Change the object setting before recording another observation.");
        return;
    }

    readings.push({
        ...currentResult
    });

    renderReadings();

    if (readings.length === 3) {
        showMessage("All three observations recorded. Check the calculated mean focal length.");
    } else {
        showMessage("Observation " + readings.length + " recorded successfully.");
    }

    update();
});

    clearButton.addEventListener("click", () => {
        readings = [];

        renderReadings();

        showMessage("All observations have been cleared.");

        update();
    });

    /* RECEIVE COMMANDS FROM THE PARENT PHYSISIM PAGE */

window.addEventListener("message", (event) => {
    if (
        event.source !== window.parent ||
        event.origin !== window.location.origin
    ) {
        return;
    }

    if (event.data?.type === "EXPERIMENT_4_RECORD") {
        recordButton.click();
    }

    if (event.data?.type === "EXPERIMENT_4_CLEAR") {
        clearButton.click();
    }
});
    /* -------------------------------------------------
       DRAG APPARATUS FROM LEFT PANEL
    ------------------------------------------------- */

    const apparatusItems =
        root.querySelectorAll(".apparatus-item");

    apparatusItems.forEach((item) => {
        item.addEventListener("dragstart", (event) => {
            event.dataTransfer.setData(
                "text/plain",
                item.dataset.apparatus
            );

            event.dataTransfer.effectAllowed = "copy";
        });

        // Touch / pointer support for palette items
        item.addEventListener("pointerdown", (event) => {
            if (event.pointerType === "mouse") return;

            const name = item.dataset.apparatus;

            const rect = canvas.getBoundingClientRect();

            const x = clamp(
                (event.clientX - rect.left) *
                (canvas.width / rect.width),
                40,
                canvas.width - 40
            );

            const y = clamp(
                (event.clientY - rect.top) *
                (canvas.height / rect.height),
                50,
                310
            );

            if (event.clientY >= rect.top &&
                event.clientY <= rect.bottom &&
                event.clientX >= rect.left &&
                event.clientX <= rect.right) {

                placeApparatus(name, x, y);
            }
        });
    });

    canvas.addEventListener("dragover", (event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
    });

    canvas.addEventListener("drop", (event) => {
        event.preventDefault();

        const name = event.dataTransfer.getData("text/plain");

        if (!Object.prototype.hasOwnProperty.call(apparatus, name)) {
            return;
        }

        const position = getCanvasPosition(event);

        placeApparatus(name, position.x, position.y);
    });

    function placeApparatus(name, x, y) {
        apparatus[name] = {
            x: clamp(x, 35, canvas.width - 35),
            y: clamp(y, 80, 315)
        };

        if (name === "optical") {
            apparatus[name].y = OPTICAL_AXIS_Y;
        }

        if (name === "object" || name === "screen") {
            apparatus[name].y = OPTICAL_AXIS_Y;
        }

        update();

        showMessage(
            name.charAt(0).toUpperCase() +
            name.slice(1) +
            " added to the optical bench."
        );
    }

    /* -------------------------------------------------
       MOVE APPARATUS ON THE CANVAS
    ------------------------------------------------- */

    function hitTest(position) {
    const names = [
        "object",
        "screen",
        "optical"
    ];

    for (const name of names) {
        const item = apparatus[name];

        if (!item) continue;

        if (name === "optical" && mode === "mirror") {
            const centerX = item.x - MIRROR_RADIUS_PX;
            const centerY = item.y;

            const dx = position.x - centerX;
            const dy = position.y - centerY;

            const distance = Math.sqrt(
                dx * dx + dy * dy
            );

            const halfAperture = 65;

            // Detect the left-facing concave mirror surface.
            if (
                Math.abs(distance - MIRROR_RADIUS_PX) <= 18 &&
                Math.abs(dy) <= halfAperture + 15 &&
                dx > 0
            ) {
                return name;
            }

            // Allow dragging from the mirror vertex.
            if (
                Math.abs(position.x - item.x) <= 22 &&
                Math.abs(position.y - item.y) <= 75
            ) {
                return name;
            }

            // Allow dragging from the mirror stand.
            if (
                Math.abs(position.x - item.x) <= 20 &&
                position.y >= item.y + 45 &&
                position.y <= item.y + 125
            ) {
                return name;
            }

            continue;
        }

        const width = 32;
        const height = 75;

        if (
            Math.abs(position.x - item.x) < width &&
            Math.abs(position.y - item.y) < height
        ) {
            return name;
        }
    }

    return null;
}

    canvas.addEventListener("pointerdown", (event) => {
        const position = getCanvasPosition(event);
        const selected = hitTest(position);

        if (!selected) return;

        dragging = selected;

        canvas.setPointerCapture(event.pointerId);

        update();
    });

    canvas.addEventListener("pointermove", (event) => {
        if (!dragging) return;

        const position = getCanvasPosition(event);

        apparatus[dragging].x = clamp(
            position.x,
            35,
            canvas.width - 35
        );

        apparatus[dragging].y = clamp(
            position.y,
            80,
            315
        );

        update();
    });

    canvas.addEventListener("pointerup", () => {
    if (!dragging) return;

    // Keep all apparatus aligned with the principal optical axis.
    apparatus[dragging].y = OPTICAL_AXIS_Y;

    // Update the sliders to match the manually dragged positions.
    if (apparatus.optical && apparatus.object) {
        objectSlider.value = clamp(
            getObjectDistance(),
            Number(objectSlider.min),
            Number(objectSlider.max)
        );
    }

    if (apparatus.optical && apparatus.screen) {
        screenSlider.value = clamp(
            getScreenDistance(),
            Number(screenSlider.min),
            Number(screenSlider.max)
        );
    }

    dragging = null;

    update();
});

    canvas.addEventListener("pointercancel", () => {
        dragging = null;
        update();
    });

    /* -------------------------------------------------
       SCREEN AND OBJECT DISTANCE CONTROLS
    ------------------------------------------------- */

    screenSlider.addEventListener("input", () => {
    const distance = Number(screenSlider.value);

    if (apparatus.optical && apparatus.screen) {
        const direction = mode === "mirror" ? -1 : 1;

        const x = getOpticalX() +
            direction * distance * PIXELS_PER_CM;

        apparatus.screen.x = clamp(
            x,
            35,
            canvas.width - 35
        );
    }

    update();
});

    objectSlider.addEventListener("input", () => {
    const distance = Number(objectSlider.value);

    if (apparatus.object && apparatus.optical) {
        const x = getOpticalX() - distance * PIXELS_PER_CM;

        apparatus.object.x = clamp(
            x,
            35,
            canvas.width - 35
        );
    }

    update();
});

    /* -------------------------------------------------
       EXPERIMENT MODE
    ------------------------------------------------- */

    const tabs = root.querySelectorAll(".tab");

        tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            mode = tab.dataset.mode;

            // The student has now deliberately selected a mode.
            modeSelected = true;

            tabs.forEach((button) => {
                button.classList.toggle(
                    "active",
                    button === tab
                );
            });

            modeLabel.textContent =
                mode === "mirror"
                    ? "Concave Mirror Experiment"
                    : "Convex Lens Experiment";

            // Place the screen on the correct side when changing modes.
            if (apparatus.optical && apparatus.screen) {
                const direction = mode === "mirror" ? -1 : 1;

                apparatus.screen.x = clamp(
                    apparatus.optical.x +
                    direction * getScreenDistance() * PIXELS_PER_CM,
                    35,
                    canvas.width - 35
                );
            }

            update();

            showMessage(
                mode === "mirror"
                    ? "Concave mirror experiment selected."
                    : "Convex lens experiment selected."
            );
        });
    });

    /* -------------------------------------------------
       RESET LABORATORY
    ------------------------------------------------- */

    resetButton.addEventListener("click", () => {
            apparatus = {
            object: null,
            optical: null,
            screen: null
        };

                readings = [];

        mode = "mirror";
        modeSelected = false;

        procedureStep = 1;
        updateProcedure(
            1,
            "Choose either the Concave Mirror or Convex Lens tab."
        );

        screenSlider.value = 20.4;
        objectSlider.value = 1000;

        tabs.forEach((tab) => {
            tab.classList.toggle(
                "active",
                tab.dataset.mode === "mirror"
            );
        });

        modeLabel.textContent = "Concave Mirror Experiment";

        renderReadings();
        update();

        showMessage("Laboratory has been reset.");
    });

    /* -------------------------------------------------
       INITIALISE
    ------------------------------------------------- */

    renderReadings();
    update();

})();
