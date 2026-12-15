"use strict";

const questions = [
  { topic: "fundamentals", question: "What distinguishes a sequential circuit from a purely combinational circuit?", choices: ["Its output can depend on stored state as well as current inputs.", "It cannot use logic gates.", "Its output depends only on current inputs."], answer: 0, explanation: "A sequential circuit retains information about previous activity as state." },
  { topic: "fundamentals", question: "For an active-high NOR SR latch, which inputs hold an established state?", choices: ["S = 1, R = 1", "S = 0, R = 0", "S = 1, R = 0"], answer: 1, explanation: "Both low inputs leave the feedback to retain the previous state; 11 is forbidden." },
  { topic: "fundamentals", question: "What is the effect of S = 1, R = 0 on an active-high NOR latch?", choices: ["Reset Q to 0", "Hold the existing state", "Set Q to 1"], answer: 2, explanation: "The active-high set input asserts the Q output." },
  { topic: "flipflops", question: "What does an ideal rising-edge D flip-flop do at a rising edge?", choices: ["Copies D to Q", "Always toggles Q", "Copies Q to D"], answer: 0, explanation: "At the active edge the next state is the value of D sampled at that edge." },
  { topic: "flipflops", question: "For a JK flip-flop, what happens at an active edge when J = K = 1?", choices: ["It holds.", "It toggles.", "It always resets."], answer: 1, explanation: "J = K = 1 selects toggle; Q becomes the complement of its previous value." },
  { topic: "flipflops", question: "Why are setup and hold requirements important?", choices: ["They specify how to label a diagram.", "Violating them can lead to metastability or unreliable sampling.", "They ensure an asynchronous input never changes."], answer: 1, explanation: "Data must be stable around the sampling edge for the device's specified timing window." },
  { topic: "design", question: "What does a JK excitation table tell a designer?", choices: ["Which J and K values can produce a desired state transition", "The IC's supply voltage", "Only the output delay"], answer: 0, explanation: "The excitation table maps a present and desired next state to allowable input values." },
  { topic: "design", question: "When is an unused state safe to treat as a don't-care in minimisation?", choices: ["Always, regardless of the specification", "Only when its behaviour is genuinely unconstrained", "Only when its code is all ones"], answer: 1, explanation: "If recovery from an unused state is required, encode the required transition rather than treating it as unconstrained." },
  { topic: "design", question: "For a D flip-flop, how is its D input obtained from a desired state table?", choices: ["D equals the complement of every input.", "D equals that flip-flop's desired next-state bit.", "D is always 1."], answer: 1, explanation: "A D flip-flop has Q⁺ = D at the active edge." },
  { topic: "generators", question: "A two-bit binary up counter is in state 01. What is its next state?", choices: ["00", "10", "11"], answer: 1, explanation: "The binary count order is 00, 01, 10, 11, then 00." },
  { topic: "generators", question: "In a synchronous counter, how are the state flip-flops clocked?", choices: ["From a shared clock", "Only by their own asynchronous clear inputs", "One after another exclusively from the previous Q output"], answer: 0, explanation: "Synchronous state elements share a clock; combinational logic determines their next inputs." },
  { topic: "generators", question: "A cleared four-bit SIPO register receives serial bits 1, then 0, then 1 at Q₀. What is Q₃Q₂Q₁Q₀?", choices: ["1010", "0101", "0011"], answer: 1, explanation: "The states after the three edges are 0001, 0010 and 0101." },
  { topic: "detectors", question: "What can a Mealy machine's output depend on?", choices: ["Present state and current input", "Present state only", "The supply voltage only"], answer: 0, explanation: "A Mealy output is a function of state and current input; a Moore output depends on state alone." },
  { topic: "detectors", question: "How many overlapping occurrences of 101 appear in 10101?", choices: ["One", "Two", "Three"], answer: 1, explanation: "The first and third bit positions each start a match; the middle 1 is shared." },
  { topic: "detectors", question: "In the overlapping 101 detector, which state follows a detected match?", choices: ["The state representing prefix 1", "The state representing prefix 10", "An undefined state"], answer: 0, explanation: "The last 1 of the match can start a new 101, so the useful prefix is 1." }
];

const revision = [
  { topic: "revision", question: "An active-low NAND SR latch has /S = 1 and /R = 1. What does it do?", choices: ["Holds its state", "Sets Q", "Enters its forbidden condition"], answer: 0, explanation: "For a NAND latch both active-low inputs deasserted means hold." },
  { topic: "revision", question: "A D flip-flop starts at Q = 0. D becomes 1, but no clock edge occurs. What is Q in the ideal edge-triggered model?", choices: ["0", "1", "It toggles repeatedly"], answer: 0, explanation: "Q holds until an active clock edge or an asynchronous control changes it." },
  { topic: "revision", question: "What J and K values toggle a JK flip-flop at its active edge?", choices: ["0, 0", "1, 1", "1, 0"], answer: 1, explanation: "J = K = 1 makes the next state the complement of the present state." },
  { topic: "revision", question: "Which D inputs produce the sequence 00 → 01 → 11 → 10 → 00?", choices: ["D₁ = Q₀ and D₀ = /Q₁", "D₁ = Q₁ and D₀ = Q₀", "D₁ = /Q₀ and D₀ = Q₁"], answer: 0, explanation: "Substituting each present state gives the required next-state bits." },
  { topic: "revision", question: "Which input makes the least-significant bit of a two-bit binary up counter toggle on every edge?", choices: ["D₀ = Q₀", "D₀ = /Q₀", "D₀ = 0"], answer: 1, explanation: "Feeding the complemented present state to D produces a toggle on each active edge." },
  { topic: "revision", question: "Why can a raw pushbutton be unsuitable as a single-step clock?", choices: ["Contact bounce can create multiple edges.", "A pushbutton always provides a perfect clock.", "A clock signal must be analogue."], answer: 0, explanation: "Mechanical contacts can bounce; debounce or use a suitable clock source." },
  { topic: "revision", question: "A 101 detector receives 10101. What is its sampled output in overlapping mode?", choices: ["00101", "00100", "10101"], answer: 0, explanation: "The third and fifth bits complete overlapping occurrences." },
  { topic: "revision", question: "How should a required unused-state recovery be handled during minimisation?", choices: ["Include the specified recovery in the state table.", "Always replace the unused state with don't-cares.", "Ignore the reset state."], answer: 0, explanation: "Required behaviour is a constraint, not a don't-care." },
  { topic: "revision", question: "Why does a four-stage synchronous shift register use the old Q values to calculate each next state?", choices: ["All stages sample together at the active edge.", "Each stage waits for the next physical button press.", "Its clock is permanently low."], answer: 0, explanation: "The next-state calculation represents values sampled at the common edge, before outputs propagate." },
  { topic: "revision", question: "Which evidence best supports a practical design?", choices: ["Only a photograph of the breadboard", "A state table, pin-assigned schematic, simulation and measured test results", "A claim that the circuit works"], answer: 1, explanation: "A complete design can be checked against predicted behaviour at each stage, including physical measurements." }
];

function renderQuiz(container, items, prefix) {
  container.replaceChildren();
  items.forEach((item, index) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "question";
    const legend = document.createElement("legend");
    legend.textContent = `${index + 1}. ${item.question}`;
    fieldset.append(legend);
    item.choices.forEach((choice, choiceIndex) => {
      const label = document.createElement("label");
      label.className = "quiz-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `${prefix}-${index}`;
      input.value = String(choiceIndex);
      label.append(input, document.createTextNode(` ${choice}`));
      fieldset.append(label);
    });
    const feedback = document.createElement("p");
    feedback.className = "feedback";
    fieldset.append(feedback);
    container.append(fieldset);
  });
}

function setupQuiz(form, container, summary, getItems, prefix) {
  function render() {
    renderQuiz(container, getItems(), prefix);
    summary.textContent = "";
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const items = getItems();
    let correct = 0;
    let answered = 0;
    items.forEach((item, index) => {
      const selected = form.querySelector(`input[name="${prefix}-${index}"]:checked`);
      const feedback = container.children[index].querySelector(".feedback");
      if (!selected) {
        feedback.textContent = "Not answered yet.";
        return;
      }
      answered += 1;
      const isCorrect = Number(selected.value) === item.answer;
      if (isCorrect) correct += 1;
      feedback.textContent = `${isCorrect ? "Correct." : `Not quite. Correct answer: ${item.choices[item.answer]}.`} ${item.explanation}`;
    });
    summary.textContent = `${correct} correct out of ${items.length}. ${items.length - answered} unanswered.`;
  });
  form.addEventListener("reset", () => {
    summary.textContent = "";
    container.querySelectorAll(".feedback").forEach((feedback) => { feedback.textContent = ""; });
  });
  render();
  return render;
}

const topic = document.getElementById("topic");
const renderTopic = setupQuiz(
  document.getElementById("topic-quiz"),
  document.getElementById("topic-questions"),
  document.getElementById("topic-summary"),
  () => questions.filter((question) => question.topic === topic.value),
  "topic"
);
topic.addEventListener("change", renderTopic);
setupQuiz(
  document.getElementById("revision-quiz"),
  document.getElementById("revision-questions"),
  document.getElementById("revision-summary"),
  () => revision,
  "revision"
);
