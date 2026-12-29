
const $ = (id) => document.getElementById(id);

const incidence = $("incidence");
const prismAngle = $("prismAngle");
const refractiveIndex = $("refractiveIndex");

const rayLayer = $("rayLayer");
const angleLayer = $("angleLayer");
const componentLayer = $("placedComponents");
const board = $("rayDiagram");

let currentReading = null;
let observations = [];
let placedCount = 0;

function toRad(deg) {
    return deg * Math.PI / 180;
}

function toDeg(rad) {
    return rad * 180 / Math.PI;
}

// BFS ALGORITHM

function bfs(graph, start) {
    const queue = [start];
    const visited = new Set([start]);
    const order = [];

    while (queue.length > 0) {
        const current = queue.shift();
        order.push(current);

        for (const neighbor of graph[current] || []) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
    }

    return { order, visited };
}

// OPTICAL PATH GRAPH

function buildOpticalGraph() {
    return {
        "Light Source": ["Incident Ray"],
        "Incident Ray": ["First Prism Surface"],
        "First Prism Surface": ["Refracted Ray Inside Glass"],
        "Refracted Ray Inside Glass": ["Second Prism Surface"],
        "Second Prism Surface": ["Emergent Ray"],
        "Emergent Ray": ["Observation Screen"],
        "Observation Screen": []
    };
}

// CALCULATE REFRACTION

function calculateRay() {
    const i = Number(incidence.value);
    const A = Number(prismAngle.value);
    const n = Number(refractiveIndex.value);

    const sinR1 = Math.sin(toRad(i)) / n;

    if (Math.abs(sinR1) > 1) {
        return { error: "No real refracted ray for these settings." };
    }

    const r1 = toDeg(Math.asin(sinR1));
    const r2 = A - r1;
    const sinE = n * Math.sin(toRad(r2));

    if (Math.abs(sinE) > 1) {
        return {
            error: "Total internal reflection occurs. Change the settings."
        };
    }

    const e = toDeg(Math.asin(sinE));
    const delta = i + e - A;

    return { i, A, n, r1, r2, e, delta };
}

// SVG HELPERS

function line(x1, y1, x2, y2, className) {
    return `
        <line x1="${x1}" y1="${y1}"
              x2="${x2}" y2="${y2}"
              class="${className}" />
    `;
}

function label(x, y, text, className = "angle-label") {
    return `
        <text x="${x}" y="${y}" class="${className}">
            ${text}
        </text>
    `;
}

// DRAW RAY DIAGRAM (to true scale)

function drawDiagram(data) {
    const dir = a => ({ x: Math.cos(toRad(a)), y: Math.sin(toRad(a)) });
    const move = (p, u, t) => ({ x: p.x + u.x * t, y: p.y + u.y * t });
    const cross = (a, b) => a.x * b.y - a.y * b.x;
    const seg = (p, q, c) => line(p.x, p.y, q.x, q.y, c);

    const half = data.A / 2;
    const apex = { x: 400, y: 70 };
    const width = 360 * Math.tan(toRad(half));
    $("prism").setAttribute("points",
        `400,70 ${400 - width},430 ${400 + width},430`);

    const entry = { x: 400 - width / 2, y: 250 };
    const inDir = dir(half - data.i);
    const midDir = dir(half - data.r1);
    const outDir = dir(data.e - half);
    const faceAC = { x: width, y: 360 };

    const t = cross({ x: apex.x - entry.x, y: apex.y - entry.y }, faceAC)
        / cross(midDir, faceAC);
    const exit = move(entry, midDir, t);

    const start = move(entry, inDir, -200);
    const end = move(exit, outDir, 200);
    const n1 = dir(half);
    const n2 = dir(-half);

    rayLayer.innerHTML =
        seg(start, entry, "ray-line") +
        seg(entry, exit, "ray-line internal-ray") +
        seg(exit, end, "ray-line") +
        `<circle cx="${entry.x}" cy="${entry.y}" r="6" class="pin-mark"/>` +
        `<circle cx="${exit.x}" cy="${exit.y}" r="6" class="pin-mark"/>` +
        label(start.x, start.y - 12, "Incident Ray", "small-svg-label") +
        label(end.x - 60, end.y - 12, "Emergent Ray", "small-svg-label") +
        label(entry.x - 6, entry.y + 26, "E", "point-label") +
        label(exit.x - 4, exit.y + 26, "F", "point-label");

    // Normals, plus both rays extended to show the deviation
    angleLayer.innerHTML =
        seg(move(entry, n1, -80), move(entry, n1, 80), "normal-line") +
        seg(move(exit, n2, -80), move(exit, n2, 80), "normal-line") +
        seg(entry, move(entry, inDir, 210), "normal-line") +
        seg(exit, move(exit, outDir, -170), "normal-line") +
        label(entry.x - 95, entry.y - 45, `i = ${data.i}°`) +
        label(entry.x + 30, entry.y + 55, `r₁ = ${data.r1.toFixed(1)}°`) +
        label(exit.x + 30, exit.y - 45, `e = ${data.e.toFixed(1)}°`) +
        label(570, 115, `δ = ${data.delta.toFixed(1)}°`);
}

// UPDATE SLIDER LABELS

function updateLabels() {
    $("incidenceValue").textContent = `${incidence.value}°`;
    $("prismAngleValue").textContent = `${prismAngle.value}°`;
    $("refractiveIndexValue").textContent =
        Number(refractiveIndex.value).toFixed(2);
}

// STATUS MESSAGE

function setStatus(message, type = "") {
    $("status").textContent = message;
    $("status").className = `status-message ${type}`;

    if (type === "success") {
        $("headerStatus").textContent = "● Ray Traced";
    } else if (type === "error") {
        $("headerStatus").textContent = "● Check Settings";
    } else {
        $("headerStatus").textContent = "● Lab Ready";
    }
}

// RUN SIMULATION

function traceRay() {
    updateLabels();

    const data = calculateRay();

    if (data.error) {
        currentReading = null;
        $("addReadingBtn").disabled = true;

        setStatus(data.error, "error");
        $("bfsOutput").textContent =
            "BFS traversal: path not completed.";

        return;
    }

    currentReading = data;
    drawDiagram(data);

    $("r1Value").textContent = `${data.r1.toFixed(2)}°`;
    $("r2Value").textContent = `${data.r2.toFixed(2)}°`;
    $("emergenceValue").textContent = `${data.e.toFixed(2)}°`;
    $("deviationValue").textContent = `${data.delta.toFixed(2)}°`;

    const graph = buildOpticalGraph();
    const result = bfs(graph, "Light Source");

    const passed =
        result.visited.size === Object.keys(graph).length;

    $("bfsOutput").textContent =
        `BFS traversal: ${result.order.join(" → ")}. ` +
        (passed ? "Connectivity check passed." : "Path incomplete.");

    $("addReadingBtn").disabled = !passed;

    setStatus(
        "Ray traced successfully. Add this reading to the observation table.",
        "success"
    );
}

// OBSERVATION TABLE

function renderObservations() {
    const body = $("observationBody");

    if (observations.length === 0) {
        body.innerHTML = `
            <tr class="empty-row">
                <td colspan="4">No observations recorded yet.</td>
            </tr>
        `;
    } else {
        body.innerHTML = observations.map((row, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${row.i.toFixed(1)}°</td>
                <td>${row.delta.toFixed(2)}°</td>
                <td>
                    <button class="delete-reading"
                        data-index="${index}" type="button">
                        Remove
                    </button>
                </td>
            </tr>
        `).join("");
    }

    const meanI = observations.length
        ? observations.reduce((sum, row) => sum + row.i, 0)
            / observations.length
        : null;

    const meanD = observations.length
        ? observations.reduce((sum, row) => sum + row.delta, 0)
            / observations.length
        : null;

    $("meanIncidence").textContent =
        meanI === null ? "--°" : `${meanI.toFixed(2)}°`;

    $("meanDeviation").textContent =
        meanD === null ? "--°" : `${meanD.toFixed(2)}°`;

    body.querySelectorAll(".delete-reading").forEach(button => {
        button.addEventListener("click", () => {
            observations.splice(Number(button.dataset.index), 1);
            renderObservations();
        });
    });
    drawPrismGraph();
    sendReadingsToLab();
}

// Refractive index from each recorded reading, sent to the main page
function sendReadingsToLab() {
    const values = observations.map(row => {
        const i = toRad(row.i);
        const A = toRad(row.A);
        const e = toRad(row.delta) + A - i;
        const r1 = Math.atan(Math.sin(A) * Math.sin(i) /
            (Math.sin(e) + Math.sin(i) * Math.cos(A)));
        return Math.sin(i) / Math.sin(r1);
    });
    window.parent.postMessage(
        { type: "optics-readings", values }, window.location.origin);
}
// DRAW PRISM OBSERVATION GRAPH

function drawPrismGraph() {
    const canvas = $("prismGraph");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const left = 75;
    const right = 30;
    const top = 30;
    const bottom = 65;

    const plotWidth = width - left - right;
    const plotHeight = height - top - bottom;

    // Get actual observation readings
    const data = observations.map(row => ({
        x: row.i,
        y: row.delta
    }));

    const maxX = Math.max(70, ...data.map(p => p.x)) + 5;
    const maxY = Math.max(50, ...data.map(p => p.y)) + 5;

    // Background
    ctx.fillStyle = "#101a2c";
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1;
    ctx.font = "13px Arial";
    ctx.fillStyle = "#ffffff";

    for (let i = 0; i <= 5; i++) {
        const x = left + (plotWidth / 5) * i;
        const y = top + (plotHeight / 5) * i;

        ctx.beginPath();
        ctx.moveTo(x, top);
        ctx.lineTo(x, top + plotHeight);
        ctx.moveTo(left, y);
        ctx.lineTo(left + plotWidth, y);
        ctx.stroke();

        ctx.fillText(
            (maxX * i / 5).toFixed(0),
            x - 8,
            top + plotHeight + 20
        );

        ctx.fillText(
            (maxY * (5 - i) / 5).toFixed(0),
            30,
            y + 4
        );
    }

    // Draw axes
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left, top + plotHeight);
    ctx.lineTo(left + plotWidth, top + plotHeight);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 15px Arial";

    ctx.fillText(
        "Angle of Incidence (i) in degrees",
        270,
        height - 12
    );

    ctx.save();
    ctx.translate(18, 260);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(
        "Angle of Deviation (δ) in degrees",
        0,
        0
    );
    ctx.restore();

    // Plot observation points
    data.forEach(point => {
        const x = left + (point.x / maxX) * plotWidth;
        const y = top + plotHeight -
            (point.y / maxY) * plotHeight;

        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
    });

    // Connect observation points
    if (data.length > 1) {
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;

        ctx.beginPath();

        data.forEach((point, index) => {
            const x = left + (point.x / maxX) * plotWidth;
            const y = top + plotHeight -
                (point.y / maxY) * plotHeight;

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();
    }

    // Empty graph message
    if (data.length === 0) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "16px Arial";
        ctx.fillText(
            "Add observations to display the graph",
            245,
            210
        );
    }
}
// ADD COMPONENTS TO SVG BOARD

const componentData = {
    prism: {
        name: "Glass Prism",
        symbol: "△",
        color: "#1682a5"
    },
    source: {
        name: "Light Source",
        symbol: "☼",
        color: "#e58a20"
    },
    pin: {
        name: "Drawing Pin",
        symbol: "●",
        color: "#d94b55"
    },
    protractor: {
        name: "Protractor",
        symbol: "∠",
        color: "#16845b"
    }
};

document.querySelectorAll("[data-component]").forEach(button => {
    button.addEventListener("click", () => {
        addToBoard(button.dataset.component);
    });
});

function addToBoard(type) {
    const item = componentData[type];

    if (!item || !componentLayer) {
        console.error("Component could not be added.");
        return;
    }

    placedCount++;

    const x = 75 + ((placedCount - 1) % 4) * 65;
    const y = 85 + Math.floor((placedCount - 1) / 4) * 65;

    const group = document.createElementNS(
        "http://www.w3.org/2000/svg", "g"
    );

    group.setAttribute("class", "placed-component");
    group.setAttribute("transform", `translate(${x}, ${y})`);
    group.setAttribute("data-type", type);

    const circle = document.createElementNS(
        "http://www.w3.org/2000/svg", "circle"
    );

    circle.setAttribute("cx", "0");
    circle.setAttribute("cy", "0");
    circle.setAttribute("r", "23");
    circle.setAttribute("fill", "#ffffff");
    circle.setAttribute("stroke", item.color);
    circle.setAttribute("stroke-width", "2");

    const symbol = document.createElementNS(
        "http://www.w3.org/2000/svg", "text"
    );

    symbol.setAttribute("x", "0");
    symbol.setAttribute("y", "8");
    symbol.setAttribute("text-anchor", "middle");
    symbol.setAttribute("font-size", "25");
    symbol.setAttribute("fill", item.color);
    symbol.textContent = item.symbol;

    const title = document.createElementNS(
        "http://www.w3.org/2000/svg", "title"
    );

    title.textContent = item.name + " - Drag to move";

    group.appendChild(circle);
    group.appendChild(symbol);
    group.appendChild(title);

    componentLayer.appendChild(group);

    enableDragging(group);
}

// DRAG COMPONENTS

function enableDragging(element) {
    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    element.addEventListener("pointerdown", event => {
        event.preventDefault();

        dragging = true;
        element.setPointerCapture(event.pointerId);

        const point = board.createSVGPoint();
        point.x = event.clientX;
        point.y = event.clientY;

        const matrix = board.getScreenCTM().inverse();
        const position = point.matrixTransform(matrix);

        const transform = element.transform.baseVal.consolidate();

        const currentX = transform ? transform.matrix.e : 0;
        const currentY = transform ? transform.matrix.f : 0;

        offsetX = position.x - currentX;
        offsetY = position.y - currentY;
    });

    element.addEventListener("pointermove", event => {
        if (!dragging) return;

        const point = board.createSVGPoint();
        point.x = event.clientX;
        point.y = event.clientY;

        const matrix = board.getScreenCTM().inverse();
        const position = point.matrixTransform(matrix);

        const x = Math.max(25, Math.min(775, position.x - offsetX));
        const y = Math.max(25, Math.min(475, position.y - offsetY));

        element.setAttribute("transform", `translate(${x}, ${y})`);
    });

    element.addEventListener("pointerup", () => {
        dragging = false;
    });

    element.addEventListener("pointercancel", () => {
        dragging = false;
    });
}

// BUTTON EVENTS

$("traceBtn").addEventListener("click", traceRay);

$("addReadingBtn").addEventListener("click", () => {
    if (!currentReading) return;

    observations.push({
        i: currentReading.i,
        A: currentReading.A,
        delta: currentReading.delta
    });

    renderObservations();

    setStatus("Reading added to the observation table.", "success");
});

$("clearReadingsBtn").addEventListener("click", () => {
    observations = [];
    renderObservations();
});

// RESET SIMULATION

$("resetBtn").addEventListener("click", () => {
    incidence.value = 45;
    prismAngle.value = 60;
    refractiveIndex.value = 1.50;

    currentReading = null;
    $("prism").setAttribute("points", "400,70 190,430 610,430");

    rayLayer.innerHTML = "";
    angleLayer.innerHTML = "";
    componentLayer.innerHTML = "";

    placedCount = 0;

    $("r1Value").textContent = "--°";
    $("r2Value").textContent = "--°";
    $("emergenceValue").textContent = "--°";
    $("deviationValue").textContent = "--°";

    $("bfsOutput").textContent = "BFS traversal: --";
    $("addReadingBtn").disabled = true;

    updateLabels();
    setStatus("Settings reset. Select Trace Light Ray to begin.");
});

// UPDATE WHEN SLIDERS CHANGE

[incidence, prismAngle, refractiveIndex].forEach(input => {
    input.addEventListener("input", () => {
        updateLabels();

        currentReading = null;
        $("addReadingBtn").disabled = true;

        setStatus(
            "Settings changed. Trace the ray again to update readings."
        );
    });
});

// INITIALIZE

updateLabels();
renderObservations();

// DOUBLE-CLICK DELETES A COMPONENT
componentLayer.addEventListener("dblclick", event => {
    event.target.closest(".placed-component")?.remove();
});

// LARGE PROTRACTOR (drag to move, scroll to rotate)
document.querySelector('[data-component="protractor"]')
    .addEventListener("click", () => {
        const group = componentLayer.lastElementChild;
        let marks = `<path d="M-130 0A130 130 0 0 1 130 0Z"
            fill="#fff" fill-opacity="0.55" stroke="#16845b" stroke-width="2"/>`;

        for (let a = 0; a <= 180; a += 5) {
            const x = Math.cos(toRad(a));
            const y = -Math.sin(toRad(a));
            const inner = a % 10 === 0 ? 116 : 123;
            marks += `<line x1="${x * inner}" y1="${y * inner}"
                x2="${x * 130}" y2="${y * 130}" stroke="#16845b"/>`;
            if (a % 10 === 0) {
                marks += `<text x="${x * 104}" y="${y * 104 + 3}"
                    text-anchor="middle" font-size="10">${a}</text>`;
            }
        }

        group.innerHTML = `<g>${marks}<circle r="4" fill="#16845b"/></g>`;
        group.setAttribute("transform", "translate(400, 230)");

        let angle = 0;
        group.addEventListener("wheel", event => {
            event.preventDefault();
            angle += event.deltaY > 0 ? 1 : -1;
            group.firstChild.setAttribute("transform", `rotate(${angle})`);
        }, { passive: false });
    });
