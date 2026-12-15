"use strict";

const byId = (id) => document.getElementById(id);
const bit = (id) => Number(byId(id).value);
const renderHistory = (values) => values.slice(-12).join(" → ");

let latch = null;
function renderLatch(message) {
  byId("latch-result").textContent = `Q = ${latch === null ? "unknown" : latch}. ${message}`;
}
byId("latch-apply").addEventListener("click", () => {
  const s = bit("latch-s");
  const r = bit("latch-r");
  if (s && r) {
    latch = null;
    renderLatch("Forbidden inputs: release can leave the state indeterminate.");
  } else if (s) {
    latch = 1;
    renderLatch("Set.");
  } else if (r) {
    latch = 0;
    renderLatch("Reset.");
  } else {
    renderLatch(latch === null ? "Hold; set or reset to establish a known state." : "Holding the previous state.");
  }
});
byId("latch-reset").addEventListener("click", () => {
  latch = null;
  byId("latch-s").value = "0";
  byId("latch-r").value = "0";
  renderLatch("Apply set or reset.");
});

let flipFlop = 0;
let ffEdges = 0;
byId("ff-clock").addEventListener("click", () => {
  const old = flipFlop;
  if (byId("ff-type").value === "D") {
    flipFlop = bit("ff-d");
  } else {
    const j = bit("ff-j");
    const k = bit("ff-k");
    flipFlop = j && k ? 1 - old : j ? 1 : k ? 0 : old;
  }
  ffEdges += 1;
  byId("ff-result").textContent = `Edge ${ffEdges}: Q changed from ${old} to ${flipFlop}.`;
});
byId("ff-reset").addEventListener("click", () => {
  flipFlop = 0;
  ffEdges = 0;
  byId("ff-result").textContent = "Q = 0. No clock edges yet.";
});

let generator = [0, 0];
let genStates = ["00"];
let genEdges = 0;
byId("gen-clock").addEventListener("click", () => {
  const [q1, q0] = generator;
  generator = [q0, 1 - q1];
  genEdges += 1;
  genStates.push(generator.join(""));
  byId("gen-result").textContent = `Edge ${genEdges}: Q₁Q₀ = ${generator.join("")}.`;
  byId("gen-history").textContent = `Recent states: ${renderHistory(genStates)}`;
});
byId("gen-reset").addEventListener("click", () => {
  generator = [0, 0];
  genStates = ["00"];
  genEdges = 0;
  byId("gen-result").textContent = "Q₁Q₀ = 00. No clock edges yet.";
  byId("gen-history").textContent = "States: 00";
});

let shift = [0, 0, 0, 0];
let shiftStates = ["0000"];
let shiftEdges = 0;
byId("shift-clock").addEventListener("click", () => {
  shift = [shift[1], shift[2], shift[3], bit("shift-input")];
  shiftEdges += 1;
  shiftStates.push(shift.join(""));
  byId("shift-result").textContent = `Edge ${shiftEdges}: Q₃Q₂Q₁Q₀ = ${shift.join("")}.`;
  byId("shift-history").textContent = `Recent states: ${renderHistory(shiftStates)}`;
});
byId("shift-reset").addEventListener("click", () => {
  shift = [0, 0, 0, 0];
  shiftStates = ["0000"];
  shiftEdges = 0;
  byId("shift-result").textContent = "Q₃Q₂Q₁Q₀ = 0000. No clock edges yet.";
  byId("shift-history").textContent = "States: 0000";
});

let detectorState = "A";
let inputHistory = [];
let outputHistory = [];
const stateDescriptions = { A: "no prefix", B: "1", C: "10" };
function resetDetector() {
  detectorState = "A";
  inputHistory = [];
  outputHistory = [];
  byId("det-result").textContent = "State A (no prefix). No sampled output yet.";
  byId("det-history").textContent = "Input: — | Output: —";
}
byId("det-clock").addEventListener("click", () => {
  const input = bit("det-input");
  const old = detectorState;
  const output = Number(old === "C" && input === 1);
  if (old === "A") {
    detectorState = input ? "B" : "A";
  } else if (old === "B") {
    detectorState = input ? "B" : "C";
  } else {
    detectorState = input && byId("det-mode").value === "overlap" ? "B" : "A";
  }
  inputHistory.push(input);
  outputHistory.push(output);
  byId("det-result").textContent = `${old} → ${detectorState} (${stateDescriptions[detectorState]}). Sampled output = ${output}.`;
  byId("det-history").textContent = `Recent input: ${inputHistory.slice(-24).join("")} | Output: ${outputHistory.slice(-24).join("")}`;
});
byId("det-reset").addEventListener("click", resetDetector);
byId("det-mode").addEventListener("change", resetDetector);
