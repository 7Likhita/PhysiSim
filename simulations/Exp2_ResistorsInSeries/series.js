
const workspace = document.getElementById("workspace");
const svg = document.getElementById("wires");

let components = [];
let wires = [];
let counter = 0;
let selectedTerminal = null;
let wireMode = false;
let simulationCompleted = false;


// COMPONENT DATA

const componentData = {
    battery: {
        name: "Battery",
        image: `<svg viewBox="0 0 100 55">
            <path d="M5 27 H22 M78 27 H95"
                  stroke="#475569" stroke-width="3"/>
            <rect x="22" y="10" width="56" height="34"
                  rx="5" fill="#1e3a8a"/>
            <rect x="29" y="15" width="42" height="24"
                  rx="3" fill="#3b82f6"/>
            <text x="50" y="31" text-anchor="middle"
                  fill="white" font-size="13">DC</text>
            <text x="50" y="9" text-anchor="middle"
                  fill="#dc2626" font-size="10">+</text>
        </svg>`
    },

    resistor: {
        name: "Resistor",
        image: `<svg viewBox="0 0 120 55">
            <path d="M2 27 H27 M93 27 H118"
                  stroke="#64748b" stroke-width="3"/>
            <rect x="27" y="13" width="66" height="28"
                  rx="6" fill="#e9c99a"
                  stroke="#98764c" stroke-width="2"/>
            <path d="M39 14 V40 M51 14 V40 M66 14 V40 M80 14 V40"
                  stroke="#9b4b24" stroke-width="5"/>
        </svg>`
    },

    rheostat: {
        name: "Rheostat",
        image: `<svg viewBox="0 0 120 60">
            <path d="M2 34 H27 M93 34 H118"
                  stroke="#64748b" stroke-width="3"/>
            <rect x="27" y="20" width="66" height="28"
                  rx="6" fill="#e9c99a"
                  stroke="#98764c" stroke-width="2"/>
            <path d="M39 21 V47 M51 21 V47 M66 21 V47 M80 21 V47"
                  stroke="#9b4b24" stroke-width="5"/>
            <path d="M60 2 V18 M53 11 L60 18 L67 11"
                  stroke="#2563eb" stroke-width="3" fill="none"/>
        </svg>`
    },

    key: {
        name: "Key",
        image: `<svg viewBox="0 0 110 55">
            <path d="M5 30 H30 M80 30 H105"
                  stroke="#64748b" stroke-width="3"/>
            <circle cx="30" cy="30" r="5" fill="#334155"/>
            <circle cx="80" cy="30" r="5" fill="#334155"/>
            <path class="key-arm" d="M30 30 L73 12"
                  stroke="#2563eb" stroke-width="4"
                  stroke-linecap="round"/>
        </svg>`
    },

    junction: {
        name: "Junction",
        image: `<div class="junction-dot"></div>`
    },

    ammeter: {
        name: "Ammeter",
        image: `<svg viewBox="0 0 80 65">
            <circle cx="40" cy="32" r="25"
                    fill="#f8fafc" stroke="#2563eb" stroke-width="4"/>
            <text x="40" y="40" text-anchor="middle"
                  font-size="23" fill="#1e40af">A</text>
        </svg>`
    },

    voltmeter: {
        name: "Voltmeter",
        image: `<svg viewBox="0 0 80 65">
            <circle cx="40" cy="32" r="25"
                    fill="#f8fafc" stroke="#16a34a" stroke-width="4"/>
            <text x="40" y="40" text-anchor="middle"
                  font-size="23" fill="#166534">V</text>
        </svg>`
    }
};


// SELECT WIRE TOOL

function selectWireTool() {

    wireMode = !wireMode;

    const wireButton = document.querySelector(".wire-library-item");

    if (wireButton) {
        wireButton.classList.toggle("active", wireMode);
    }

    if (selectedTerminal) {
        selectedTerminal.classList.remove("selected-terminal");
        selectedTerminal = null;
    }

    document.getElementById("instruction").textContent = wireMode
        ? "Wire selected. Click one terminal line, then another terminal line."
        : "Wire tool disabled. Select Wire to make connections.";
}


// ADD TERMINALS

function addTerminals(component, type) {

    const positions = type === "rheostat"
        ? ["top", "bottom"]
        : type === "junction"
            ? ["left", "right", "top", "bottom"]
            : ["left", "right"];

    positions.forEach(position => {

        const terminal = document.createElement("button");

        terminal.type = "button";
        terminal.className = `terminal terminal-${position}`;
        terminal.dataset.side = position;
        terminal.setAttribute("aria-label", `${position} terminal`);

        terminal.addEventListener("click", e => {

            e.preventDefault();
            e.stopPropagation();

            if (terminal.clickTimer) {
                clearTimeout(terminal.clickTimer);
            }

            terminal.clickTimer = setTimeout(() => {

                terminal.clickTimer = null;

                if (!wireMode) {
                    document.getElementById("instruction").textContent =
                        "Select Wire from the Component Library first.";
                    return;
                }

                connectTerminals(terminal);

            }, 450);
        });

        component.appendChild(terminal);
    });
}


// ADD COMPONENT

function addComponent(type, x, y) {

    if (!componentData[type]) return;

    counter++;

    const component = document.createElement("div");

    component.className = "component";
    component.dataset.id = counter;
    component.dataset.type = type;

    const data = componentData[type];

    if (type === "junction") {

        component.classList.add("junction-component");

        component.innerHTML = `
            <div class="junction-dot"></div>
            <strong>Junction</strong>
        `;

    } else {

        component.innerHTML = `
            <span class="part-icon">${data.image}</span>
            <strong>${data.name}</strong>
        `;
    }

    if (type === "resistor") {

        component.dataset.resistance = "10";

        component.innerHTML += `
            <small class="fixed-resistance">10 Ω</small>
        `;
    }

    if (type === "rheostat") {

        component.dataset.resistance = "5";

        component.innerHTML += `
            <small class="fixed-resistance">5 Ω</small>
        `;
    }

    if (type === "key") {

        component.dataset.closed = "false";

        component.innerHTML += `
            <button type="button" class="switch-control">OPEN</button>
        `;

        component.querySelector(".switch-control")
            .addEventListener("click", e => {

                e.stopPropagation();

                const closed = component.dataset.closed === "true";

                component.dataset.closed = String(!closed);

                e.target.textContent = closed ? "OPEN" : "CLOSED";
                e.target.classList.toggle("closed", !closed);

                const arm = component.querySelector(".key-arm");

                if (arm) {
                    arm.setAttribute(
                        "d",
                        closed ? "M30 30 L73 12" : "M30 30 L73 30"
                    );
                }

                resetResults();
            });
    }

    addTerminals(component, type);

    workspace.appendChild(component);

    const left = x ?? 40;
    const top = y ?? 40;

    component.style.left = Math.max(
        12,
        Math.min(left, workspace.clientWidth - component.offsetWidth - 12)
    ) + "px";

    component.style.top = Math.max(
        12,
        Math.min(top, workspace.clientHeight - component.offsetHeight - 12)
    ) + "px";

    components.push(component);

    makeDraggable(component);

    component.addEventListener("dblclick", e => {

        e.preventDefault();
        e.stopPropagation();

        component.querySelectorAll(".terminal").forEach(t => {
            if (t.clickTimer) clearTimeout(t.clickTimer);
        });

        deleteComponent(component);
    });

    resetResults();

    return component;
}


// DRAG COMPONENTS AND JUNCTIONS

function makeDraggable(component) {

    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    component.addEventListener("pointerdown", e => {

        if (e.target.closest("input, button, .terminal, .switch-control")) {
            return;
        }

        dragging = true;

        const rect = component.getBoundingClientRect();

        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        component.setPointerCapture(e.pointerId);
    });

    component.addEventListener("pointermove", e => {

        if (!dragging) return;

        const rect = workspace.getBoundingClientRect();

        const x = e.clientX - rect.left - offsetX;
        const y = e.clientY - rect.top - offsetY;

        component.style.left = Math.max(
            0,
            Math.min(workspace.clientWidth - component.offsetWidth, x)
        ) + "px";

        component.style.top = Math.max(
            0,
            Math.min(workspace.clientHeight - component.offsetHeight, y)
        ) + "px";

        drawWires();
    });

    function stopDragging() {
        dragging = false;
    }

    component.addEventListener("pointerup", stopDragging);
    component.addEventListener("pointercancel", stopDragging);
}


// CONNECT TERMINALS

function connectTerminals(terminal) {

    if (!selectedTerminal) {

        selectedTerminal = terminal;
        selectedTerminal.classList.add("selected-terminal");

        document.getElementById("instruction").textContent =
            "First terminal selected. Now click another terminal line.";

        return;
    }

    if (selectedTerminal === terminal) {

        selectedTerminal.classList.remove("selected-terminal");
        selectedTerminal = null;

        document.getElementById("instruction").textContent =
            "Terminal selection cancelled.";

        return;
    }

    const firstComponent = selectedTerminal.closest(".component");
    const secondComponent = terminal.closest(".component");

    if (firstComponent === secondComponent) {

        document.getElementById("instruction").textContent =
            "Select a terminal line from another component.";

        return;
    }

    const exists = wires.some(w =>
        (w.a === selectedTerminal && w.b === terminal) ||
        (w.a === terminal && w.b === selectedTerminal)
    );

    if (!exists) {
        wires.push({
            a: selectedTerminal,
            b: terminal
        });
    }

    selectedTerminal.classList.remove("selected-terminal");
    selectedTerminal = null;

    drawWires();
    resetResults();

    document.getElementById("instruction").textContent =
        "Wire connected. Continue connecting your series circuit.";
}


// GET TERMINAL POSITION

function getTerminalPosition(terminal) {

    const terminalRect = terminal.getBoundingClientRect();
    const workspaceRect = workspace.getBoundingClientRect();

    return {
        x: terminalRect.left - workspaceRect.left + terminalRect.width / 2,
        y: terminalRect.top - workspaceRect.top + terminalRect.height / 2,
        side: terminal.dataset.side
    };
}


// DRAW WIRES

function drawWires() {

    svg.innerHTML = "";

    wires = wires.filter(w =>
        w.a.isConnected && w.b.isConnected
    );

    wires.forEach(wire => {

        const start = getTerminalPosition(wire.a);
        const end = getTerminalPosition(wire.b);

        let pathData;

        if (
            ["top", "bottom"].includes(start.side) &&
            ["top", "bottom"].includes(end.side)
        ) {

            const midY = (start.y + end.y) / 2;

            pathData =
                `M ${start.x} ${start.y}
                 L ${start.x} ${midY}
                 L ${end.x} ${midY}
                 L ${end.x} ${end.y}`;

        } else {

            const midX = (start.x + end.x) / 2;

            pathData =
                `M ${start.x} ${start.y}
                 L ${midX} ${start.y}
                 L ${midX} ${end.y}
                 L ${end.x} ${end.y}`;
        }

        const hitPath = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        hitPath.setAttribute("d", pathData);
        hitPath.setAttribute("class", "wire-hit-area");

        hitPath.addEventListener("dblclick", e => {
            e.preventDefault();
            e.stopPropagation();
            deleteWire(wire);
        });

        svg.appendChild(hitPath);

        const visiblePath = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path"
        );

        visiblePath.setAttribute("d", pathData);
        visiblePath.setAttribute("class", "wire");

        svg.appendChild(visiblePath);
    });
}


// DELETE WIRE

function deleteWire(wire) {

    wires = wires.filter(w => w !== wire);

    drawWires();
    resetResults();

    document.getElementById("instruction").textContent =
        "Connection deleted. Reconnect the circuit.";
}


// DELETE COMPONENT

function deleteComponent(component) {

    wires = wires.filter(w =>
        w.a.closest(".component") !== component &&
        w.b.closest(".component") !== component
    );

    components = components.filter(c => c !== component);

    if (
        selectedTerminal &&
        selectedTerminal.closest(".component") === component
    ) {
        selectedTerminal.classList.remove("selected-terminal");
        selectedTerminal = null;
    }

    component.querySelectorAll(".terminal").forEach(t => {
        if (t.clickTimer) clearTimeout(t.clickTimer);
    });

    component.remove();

    drawWires();
    resetResults();

    document.getElementById("instruction").textContent =
        "Component deleted. Connected wires removed.";
}


// CLEAR WORKSPACE

function clearCircuit() {

    components.forEach(c => c.remove());

    components = [];
    wires = [];

    if (selectedTerminal) {
        selectedTerminal.classList.remove("selected-terminal");
    }

    selectedTerminal = null;
    wireMode = false;

    const wireButton = document.querySelector(".wire-library-item");
    if (wireButton) wireButton.classList.remove("active");

    drawWires();
    resetResults();

    document.getElementById("instruction").textContent =
        "Workspace cleared. Add your components.";
}


// BFS ALGORITHM

function getNeighbors(component) {

    return wires
        .filter(w =>
            w.a.closest(".component") === component ||
            w.b.closest(".component") === component
        )
        .map(w =>
            w.a.closest(".component") === component
                ? w.b.closest(".component")
                : w.a.closest(".component")
        )
        .filter((c, index, array) =>
            c &&
            array.indexOf(c) === index &&
            (
                c.dataset.type !== "key" ||
                c.dataset.closed === "true"
            )
        );
}


function bfs(start) {

    const queue = [start];
    const visited = new Set([start]);
    const order = [];

    while (queue.length > 0) {

        const current = queue.shift();

        order.push(
            componentData[current.dataset.type].name +
            "-" + current.dataset.id
        );

        for (const neighbor of getNeighbors(current)) {

            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
    }

    return { visited, order };
}


// RUN SERIES SIMULATION

function runCircuit() {

    drawWires();

    const batteries = components.filter(c =>
        c.dataset.type === "battery"
    );

    const resistors = components.filter(c =>
        c.dataset.type === "resistor"
    );

    const rheostats = components.filter(c =>
        c.dataset.type === "rheostat"
    );

    const keys = components.filter(c =>
        c.dataset.type === "key"
    );

    const branches = [...resistors, ...rheostats];

    if (batteries.length !== 1) {
        showStatus("Add exactly one battery.", "error");
        return;
    }

    if (branches.length < 2) {
        showStatus("Add at least two resistors in series.", "error");
        return;
    }

    if (keys.length !== 1) {
        showStatus("Add exactly one electrical key.", "error");
        return;
    }

    if (keys[0].dataset.closed !== "true") {
        showStatus("Close the electrical key before running.", "error");
        return;
    }

    const battery = batteries[0];
    const result = bfs(battery);

    const circuitComponents = components.filter(c =>
        c.dataset.type !== "voltmeter"
    );

    const disconnected = circuitComponents.filter(c =>
        !result.visited.has(c)
    );

    if (disconnected.length > 0) {

        showStatus(
            "Some components are disconnected. Check the wire connections.",
            "error"
        );

        document.getElementById("bfs").textContent =
            "BFS traversal: " + result.order.join(" → ");

        return;
    }

    // In a simple series circuit, every component in the main
    // circuit path must have exactly two connections.

    const invalidPath = circuitComponents.some(c =>
        getNeighbors(c).length !== 2
    );

    if (invalidPath) {

        showStatus(
            "Invalid series circuit. Connect components in one continuous path without branches.",
            "error"
        );

        document.getElementById("bfs").textContent =
            "BFS traversal: " + result.order.join(" → ");

        return;
    }

    const resistanceValues = branches.map(r =>
        Number(r.dataset.resistance)
    );

    if (resistanceValues.some(r =>
        !Number.isFinite(r) || r <= 0
    )) {

        showStatus("Invalid resistance value.", "error");
        return;
    }

    calculateReadings(resistanceValues, result);
}


// SERIES CALCULATION

function calculateReadings(resistanceValues, result) {

    const voltage = Number(
        document.getElementById("supplyVoltage").value
    );

    // Series equivalent resistance:
    // R = R1 + R2 + R3 + ...

    const equivalent = resistanceValues.reduce(
        (sum, resistance) => sum + resistance,
        0
    );

    // Ohm's law:
    // I = V / R

    const current = voltage / equivalent;

    document.getElementById("equivalent").textContent =
        equivalent.toFixed(2) + " Ω";

    document.getElementById("current").textContent =
        current.toFixed(3) + " A";

    document.getElementById("voltageReading").textContent =
        voltage.toFixed(2) + " V";

    document.getElementById("resistorCount").textContent =
        resistanceValues.length;

    document.getElementById("bfs").textContent =
        "BFS traversal: " + result.order.join(" → ");

    simulationCompleted = true;

    showStatus(
        "Series circuit validated. Readings calculated successfully.",
        "success"
    );
}


// BATTERY SLIDER

document.getElementById("supplyVoltage").addEventListener("input", e => {

    const voltage = Number(e.target.value);

    document.getElementById("voltageValue").textContent =
        voltage + " V";

    if (simulationCompleted) {

        const branches = components.filter(c =>
            c.dataset.type === "resistor" ||
            c.dataset.type === "rheostat"
        );

        const resistanceValues = branches.map(r =>
            Number(r.dataset.resistance)
        );

        const battery = components.find(c =>
            c.dataset.type === "battery"
        );

        if (battery) {

            const result = bfs(battery);

            calculateReadings(resistanceValues, result);
        }
    }
});


// STATUS

function showStatus(message, type) {

    const status = document.getElementById("status");

    status.textContent = message;

    status.style.color =
        type === "error" ? "#dc2626" : "#15803d";

    document.getElementById("headerStatus").textContent =
        type === "error"
            ? "● Check Circuit"
            : "● Simulation Result";
}


// RESET RESULTS

function resetResults() {

    simulationCompleted = false;

    document.getElementById("equivalent").textContent = "-- Ω";
    document.getElementById("current").textContent = "-- A";
    document.getElementById("voltageReading").textContent = "-- V";
    document.getElementById("resistorCount").textContent = "0";
    document.getElementById("bfs").textContent = "BFS traversal: --";

    document.getElementById("status").textContent =
        "Circuit changed. Run simulation again.";

    document.getElementById("status").style.color = "#475569";

    document.getElementById("headerStatus").textContent =
        "● Lab Ready";
}


// DRAG FROM COMPONENT LIBRARY

document.querySelectorAll(".library-item").forEach(item => {

    item.addEventListener("dragstart", e => {

        if (item.dataset.type === "wire") {
            e.preventDefault();
            return;
        }

        e.dataTransfer.setData(
            "component-type",
            item.dataset.type
        );
    });
});


workspace.addEventListener("dragover", e => {
    e.preventDefault();
});


workspace.addEventListener("drop", e => {

    e.preventDefault();

    const type = e.dataTransfer.getData("component-type");

    if (!type || type === "wire") return;

    const rect = workspace.getBoundingClientRect();

    addComponent(
        type,
        e.clientX - rect.left - 50,
        e.clientY - rect.top - 40
    );
});


// INITIAL COMPONENTS

components = [];
wires = [];

drawWires();

document.getElementById("instruction").textContent =
    "Drag components from the Component Library into the workspace. Build the Ohm's Law circuit and connect the terminals.";

drawWires();
