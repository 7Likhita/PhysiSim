const $ = id => document.getElementById(id);
const F = 10, LENS = 50, H = 6, AXIS = 210;
const X = cm => 50 + cm * 9;
let showRays = false, readings = [];

function add(tag, attrs, text) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const key in attrs) node.setAttribute(key, attrs[key]);
    if (text !== undefined) node.textContent = text;
    $("bench").appendChild(node);
    return node;
}
const line = (x1, y1, x2, y2, stroke, width = 2, dash = "") =>
    add("line", { x1, y1, x2, y2, stroke, "stroke-width": width, "stroke-dasharray": dash });
const write = (x, y, text, fill = "#a5b2c5") =>
    add("text", { x, y, fill, "font-size": 13, "text-anchor": "middle" }, text);

// Lens formula: 1/f = 1/v - 1/u, with u negative
function state() {
    const a = Number($("a").value), s = Number($("s").value);
    const d = LENS - a;                               // object distance without sign
    const v = d === F ? Infinity : F * d / (d - F);   // negative means virtual
    const sharp = v > 0 && Math.abs(s - LENS - v) <= 0.5;
    return { a, s, d, v, sharp };
}

function nature(d) {
    if (d > 2 * F) return "Real, inverted, diminished";
    if (d === 2 * F) return "Real, inverted, same size";
    if (d > F) return "Real, inverted, enlarged";
    if (d === F) return "Image at infinity";
    return "Virtual, erect, enlarged";
}

function draw() {
    const { a, s, d, v } = state();
    $("bench").innerHTML = '<defs><filter id="blur" x="-200%" y="-50%" width="500%" height="200%"><feGaussianBlur id="amount"/></filter></defs>';
    $("aText").textContent = a + " cm";
    $("sText").textContent = s + " cm";

    // Scale and principal axis
    line(X(0), 380, X(100), 380, "#8ab8cf");
    for (let cm = 0; cm <= 100; cm += 5) {
        line(X(cm), 380, X(cm), 388, "#8ab8cf", 1);
        write(X(cm), 403, cm);
    }
    line(X(0), AXIS, X(100), AXIS, "#9aa9bd", 1, "7 7");

    // Lens and focus points
    add("path", { d: `M${X(LENS)} 60 Q${X(LENS) + 38} ${AXIS} ${X(LENS)} 360 Q${X(LENS) - 38} ${AXIS} ${X(LENS)} 60`,
        fill: "rgba(80,170,210,.18)", stroke: "#8ab8cf", "stroke-width": 2 });
    [[-20, "2F₁"], [-10, "F₁"], [0, "O"], [10, "F₂"], [20, "2F₂"]].forEach(([cm, name]) => {
        add("circle", { cx: X(LENS + cm), cy: AXIS, r: 4, fill: "#e5edf7" });
        write(X(LENS + cm), AXIS + 20, name);
    });

    // Candle: the flame tip is H cm above the axis
    const top = AXIS - H * 9;
    line(X(a), 380, X(a), top + 18, "#e5edf7", 7);
    add("ellipse", { cx: X(a), cy: top + 9, rx: 6, ry: 10, fill: "#ffd166" });
    write(X(a), top - 8, "Candle", "#ffd166");

    // Screen and the image falling on it
    line(X(s), 45, X(s), 380, "#e5edf7", 4);
    write(X(s), 35, "Screen", "#e5edf7");
    if (v > 0 && v < Infinity) {
        const blur = Math.min(14, Math.abs(s - LENS - v) * 1.2);
        $("amount").setAttribute("stdDeviation", blur);
        const h = Math.min(160, H * 9 * v / d);       // inverted image height
        const image = add("g", { filter: "url(#blur)", opacity: Math.max(.25, 1 - blur / 16) });
        const flame = add("path", { d: `M${X(s)} ${AXIS}V${AXIS + h * .75}`, stroke: "#e5edf7", "stroke-width": 6 });
        const tip = add("ellipse", { cx: X(s), cy: AXIS + h * .87, rx: 7, ry: h * .14 + 2, fill: "#ffd166" });
        image.append(flame, tip);
    }

    if (showRays) drawRays(a, d, v, top);
}

function drawRays(a, d, v, top) {
    const x = X(a), o = X(LENS), h = AXIS - top;
    const endX = X(100);
    // Ray 1: parallel to the axis, then through F2
    const slope1 = h / (F * 9);
    // Ray 2: straight through the optical centre
    const slope2 = h / (d * 9);
    line(x, top, o, top, "#ff9f7a");
    line(o, top, endX, top + slope1 * (endX - o), "#ff9f7a");
    line(x, top, endX, AXIS + slope2 * (endX - o), "#55d6a0");

    if (v < 0) {   // extend backwards to the virtual image
        const ix = o + v * 9, iy = AXIS - h * (-v / d);
        line(o, top, ix, iy, "#ff9f7a", 1.5, "6 5");
        line(o, AXIS, ix, iy, "#55d6a0", 1.5, "6 5");
        line(ix, AXIS, ix, iy, "#ffd166", 3, "6 5");
        write(ix, iy - 8, "Virtual image", "#ffd166");
    }
}

function update() {
    draw();
    const { d, v, sharp } = state();
    let text;
    if (v === Infinity) text = "Candle at F: the rays leave parallel, so no image forms on the screen.";
    else if (v < 0) text = "No image on the screen. Show the ray diagram to see the virtual image.";
    else if (v > 50) text = "The image forms beyond the end of the bench. Move the candle away from F.";
    else text = sharp ? "Sharp image. Record the reading." : "Image is blurred. Move the screen until it is sharp.";
    $("message").textContent = text;
}

function table() {
    $("rows").innerHTML = readings.map((r, i) =>
        `<tr><td>${i + 1}</td><td>${LENS}</td><td>${r.a}</td><td>${r.s}</td><td>−${r.d}</td><td>${r.v}</td><td>${r.f}</td><td>${r.nature}</td></tr>`
    ).join("") || '<tr><td colspan="8">No readings recorded yet.</td></tr>';

    const values = readings.filter(r => r.f !== "—").map(r => Number(r.f));
    if (values.length >= 3) {
        const mean = values.reduce((sum, f) => sum + f, 0) / values.length;
        $("result").textContent = `Result: mean focal length f = ${mean.toFixed(2)} cm. Power = ${(100 / mean).toFixed(2)} D.`;
    } else {
        $("result").textContent = `Take ${3 - values.length} more sharp-image reading(s) to get the result.`;
    }
drawLensGraph();
    // Send focal length readings to the main page
    window.parent.postMessage(
        { type: "optics-readings", values }, window.location.origin);
}

$("record").onclick = () => {
    const { a, s, d, v, sharp } = state();
    const real = v > 0 && v < Infinity;
    if (real && !sharp) return update();
    if (readings.some(r => r.a === a)) { $("message").textContent = "Already recorded. Move the candle."; return; }
    const measured = s - LENS;
    readings.push({
        a, d, nature: nature(d),
        s: real ? s : "No image",
        v: real ? measured : v === Infinity ? "∞" : "Virtual",
        f: real ? (measured * d / (measured + d)).toFixed(2) : "—"
    });
    table();
    $("message").textContent = "Reading recorded.";
};
$("rays").onclick = () => {
    showRays = !showRays;
    $("rays").textContent = showRays ? "Hide ray diagram" : "Show ray diagram";
    draw();
};
$("clear").onclick = () => { readings = []; table(); };
$("a").oninput = update;
$("s").oninput = update;

update();
table();
// DRAW CONVEX LENS GRAPH

function drawLensGraph() {

    const canvas = document.getElementById("lensGraph");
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

    // Get observation readings
    const data = readings
        .filter(r => Number.isFinite(Number(r.d)) &&
                     Number.isFinite(Number(r.v)))
        .map(r => ({
            x: Number(r.d),
            y: Number(r.v)
        }));

    const maxX = Math.max(50, ...data.map(p => p.x)) + 5;
    const maxY = Math.max(50, ...data.map(p => p.y)) + 5;

    // Background
    ctx.fillStyle = "#101a2c";
    ctx.fillRect(0, 0, width, height);

    // Grid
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

    // Axes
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
        "Object Distance (u) in cm",
        300,
        height - 12
    );

    ctx.save();
    ctx.translate(18, 250);
    ctx.rotate(-Math.PI / 2);

    ctx.fillText(
        "Image Distance (v) in cm",
        0,
        0
    );

    ctx.restore();

    // Plot points
    data.forEach(point => {

        const x = left + (point.x / maxX) * plotWidth;

        const y = top + plotHeight -
            (point.y / maxY) * plotHeight;

        ctx.fillStyle = "#facc15";

        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
    });

    // Connect points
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
            "Record observations to display the graph",
            220,
            210
        );
    }
}