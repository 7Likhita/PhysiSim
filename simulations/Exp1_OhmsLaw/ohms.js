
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


// DRAG COMPONENTS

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
        "Wire connected. Connect the main circuit in series and the voltmeter across the resistor.";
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


// TERMINAL HELPERS

function getTerminalWireCount(terminal) {

    return wires.filter(w =>
        w.a === terminal || w.b === terminal
    ).length;
}


function getMainTerminalWireCount(terminal) {

    return wires.filter(w => {

        if (w.a !== terminal && w.b !== terminal) return false;

        const other = w.a === terminal ? w.b : w.a;
        const otherComponent = other.closest(".component");

        return otherComponent &&
            otherComponent.dataset.type !== "voltmeter";

    }).length;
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
            c.dataset.type !== "voltmeter" &&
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


// VALIDATE VOLTMETER CONNECTION

function validateVoltmeter(voltmeter, resistor) {

    const terminals = [...voltmeter.querySelectorAll(".terminal")];

    if (terminals.length !== 2) {
        return "Voltmeter must have two terminals.";
    }

    for (const terminal of terminals) {

        if (getTerminalWireCount(terminal) !== 1) {
            return "Connect both voltmeter terminals.";
        }
    }

    const connectedSides = [];

    for (const terminal of terminals) {

        const wire = wires.find(w =>
            w.a === terminal || w.b === terminal
        );

        const otherTerminal = wire.a === terminal ? wire.b : wire.a;
        const otherComponent = otherTerminal.closest(".component");

        if (otherComponent !== resistor) {
            return "Connect the voltmeter directly across the test resistor.";
        }

        connectedSides.push(otherTerminal.dataset.side);
    }

    if (
        connectedSides[0] === connectedSides[1] ||
        connectedSides[0] === undefined ||
        connectedSides[1] === undefined
    ) {
        return "Connect the voltmeter to opposite resistor terminals.";
    }

    return null;
}


// VALIDATE MAIN CIRCUIT

function validateMainCircuit(mainComponents, resistor) {

    for (const component of mainComponents) {

        const terminals = [...component.querySelectorAll(".terminal")];

        if (component.dataset.type === "junction") {

            const connectedCount = terminals.filter(
                terminal => getMainTerminalWireCount(terminal) === 1
            ).length;

            if (connectedCount !== 2) {
                return "Connect exactly two junction terminals in the main circuit.";
            }

            continue;
        }

        if (terminals.length !== 2) {
            return "A main circuit component has an incorrect terminal count.";
        }

        for (const terminal of terminals) {

            const count = component === resistor
                ? getMainTerminalWireCount(terminal)
                : getTerminalWireCount(terminal);

            if (count !== 1) {
                return `Connect both terminals of ${componentData[component.dataset.type].name} correctly.`;
            }
        }
    }

    const battery = mainComponents.find(c =>
        c.dataset.type === "battery"
    );

    const result = bfs(battery);

    if (result.visited.size !== mainComponents.length) {
        return "Some main circuit components are disconnected.";
    }

    const invalidPath = mainComponents.some(component =>
        getNeighbors(component).filter(c =>
            mainComponents.includes(c)
        ).length !== 2
    );

    if (invalidPath) {
        return "Invalid main circuit. Connect all components in one continuous series loop.";
    }

    return null;
}


// RUN OHM'S LAW SIMULATION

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

    const ammeters = components.filter(c =>
        c.dataset.type === "ammeter"
    );

    const voltmeters = components.filter(c =>
        c.dataset.type === "voltmeter"
    );

    const junctions = components.filter(c =>
        c.dataset.type === "junction"
    );

    if (batteries.length !== 1) {
        showStatus("Add exactly one battery.", "error");
        return;
    }

    if (resistors.length !== 1) {
        showStatus("Add exactly one test resistor (10 Ω).", "error");
        return;
    }

    if (rheostats.length !== 1) {
        showStatus("Add exactly one rheostat (5 Ω).", "error");
        return;
    }

    if (keys.length !== 1) {
        showStatus("Add exactly one electrical key.", "error");
        return;
    }

    if (ammeters.length !== 1) {
        showStatus("Add exactly one ammeter in series.", "error");
        return;
    }

    if (voltmeters.length !== 1) {
        showStatus("Add exactly one voltmeter across the resistor.", "error");
        return;
    }

    if (keys[0].dataset.closed !== "true") {
        showStatus("Close the electrical key before running.", "error");
        return;
    }

    // Reject unexpected components.
    const allowedTypes = [
        "battery", "resistor", "rheostat",
        "key", "ammeter", "voltmeter", "junction"
    ];

    if (components.some(c =>
        !allowedTypes.includes(c.dataset.type)
    )) {
        showStatus("Remove unsupported components from this experiment.", "error");
        return;
    }

    const mainComponents = components.filter(c =>
        c.dataset.type !== "voltmeter"
    );

    const battery = batteries[0];
    const resistor = resistors[0];

    const voltmeterError = validateVoltmeter(
        voltmeters[0],
        resistor
    );

    if (voltmeterError) {
        showStatus(voltmeterError, "error");
        return;
    }

    const circuitError = validateMainCircuit(
        mainComponents,
        resistor
    );

    if (circuitError) {
        showStatus(circuitError, "error");

        const result = bfs(battery);

        document.getElementById("bfs").textContent =
            "BFS traversal: " + result.order.join(" → ");

        return;
    }

    const result = bfs(battery);

    calculateReadings(result);
}


// OHM'S LAW CALCULATION

function calculateReadings(result) {

    const voltage = Number(
        document.getElementById("supplyVoltage").value
    );

    const resistor = components.find(c =>
        c.dataset.type === "resistor"
    );

    const rheostat = components.find(c =>
        c.dataset.type === "rheostat"
    );

    const resistance = Number(resistor.dataset.resistance);
    const rheostatResistance = Number(rheostat.dataset.resistance);

    if (
        !Number.isFinite(resistance) ||
        !Number.isFinite(rheostatResistance) ||
        resistance <= 0 ||
        rheostatResistance < 0
    ) {
        showStatus("Invalid resistance value.", "error");
        return;
    }

    // Total resistance in the series path.
    const totalResistance = resistance + rheostatResistance;

    // Ohm's Law: I = V / R(total)
    const current = voltage / totalResistance;

    // Voltage across the test resistor.
    const resistorVoltage = current * resistance;

    // Verify Ohm's Law: R = V / I
    const calculatedResistance = resistorVoltage / current;

    document.getElementById("resistanceReading").textContent =
        resistance.toFixed(2) + " Ω";

    document.getElementById("current").textContent =
        current.toFixed(3) + " A";

    document.getElementById("voltageReading").textContent =
        resistorVoltage.toFixed(2) + " V";

    document.getElementById("calculatedResistance").textContent =
        calculatedResistance.toFixed(2) + " Ω";

    document.getElementById("bfs").textContent =
        "BFS traversal: " + result.order.join(" → ");

    simulationCompleted = true;

    showStatus(
        "Ohm's Law circuit validated. Readings calculated successfully.",
        "success"
    );
}


// BATTERY SLIDER

document.getElementById("supplyVoltage").addEventListener("input", e => {

    const voltage = Number(e.target.value);

    document.getElementById("voltageValue").textContent =
        voltage + " V";

    if (simulationCompleted) {

        const battery = components.find(c =>
            c.dataset.type === "battery"
        );

        if (battery) {

            const result = bfs(battery);

            calculateReadings(result);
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

    document.getElementById("resistanceReading").textContent = "-- Ω";
    document.getElementById("current").textContent = "-- A";
    document.getElementById("voltageReading").textContent = "-- V";
    document.getElementById("calculatedResistance").textContent = "-- Ω";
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



// INITIAL WORKSPACE

components = [];
wires = [];

drawWires();

document.getElementById("instruction").textContent =
    "Drag components from the Component Library into the workspace. Build the Ohm's Law circuit and connect the terminals.";

drawWires();
