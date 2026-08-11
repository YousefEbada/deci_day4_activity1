const cards = [
  {
    id: 1,
    text: "Some students submit their assigned tasks late.",
    answer: "Symptom"
  },
  {
    id: 2,
    text: "Group members are sometimes unsure who is responsible for each task.",
    answer: "Possible Cause"
  },
  {
    id: 3,
    text: "Some students do not check the project deadline regularly.",
    answer: "Contributing Factor"
  },
  {
    id: 4,
    text: "Several groups finish their projects after the deadline.",
    answer: "Symptom"
  },
  {
    id: 5,
    text: "Tasks are not always divided clearly at the beginning.",
    answer: "Possible Cause"
  },
  {
    id: 6,
    text: "Students have different schedules outside school.",
    answer: "Contributing Factor"
  },
  {
    id: 7,
    text: "Some students do not know what they should work on next.",
    answer: "Possible Cause"
  },
  {
    id: 8,
    text: "The final projects are sometimes incomplete.",
    answer: "Symptom"
  }
];

const symptoms = [
  "Some students submit their assigned tasks late.",
  "Several groups finish their projects after the deadline.",
  "The final projects are sometimes incomplete."
];

const causes = [
  {
    cause: "Group members are sometimes unsure who is responsible for each task.",
    symptom: "Some students submit their assigned tasks late."
  },
  {
    cause: "Tasks are not always divided clearly at the beginning.",
    symptom: "The final projects are sometimes incomplete."
  },
  {
    cause: "Some students do not know what they should work on next.",
    symptom: "Several groups finish their projects after the deadline."
  }
];

const cardsContainer = document.getElementById("cardsContainer");

cards.forEach(card => {

  const div = document.createElement("div");

  div.className = "problem-card";

  div.innerHTML = `
    <p>${card.text}</p>

    <select data-id="${card.id}">
      <option value="">Choose category</option>
      <option value="Symptom">Symptom</option>
      <option value="Possible Cause">Possible Cause</option>
      <option value="Contributing Factor">Contributing Factor</option>
    </select>
  `;

  cardsContainer.appendChild(div);
});

function updateProgress() {

  const selects = document.querySelectorAll(".problem-card select");

  let completed = 0;

  selects.forEach(select => {
    if (select.value !== "") completed++;
  });

  document.getElementById("progressText").textContent =
    `${completed} / ${cards.length} classified`;

  document.getElementById("progressFill").style.width =
    `${(completed / cards.length) * 100}%`;
}

document.querySelectorAll("select").forEach(select => {
  select.addEventListener("change", updateProgress);
});

document.getElementById("checkClassification")
  .addEventListener("click", () => {

    let score = 0;

    cards.forEach(card => {

      const select =
        document.querySelector(`select[data-id="${card.id}"]`);

      const parent = select.closest(".problem-card");

      parent.classList.remove("correct", "wrong");

      if (select.value === card.answer) {
        parent.classList.add("correct");
        score++;
      } else {
        parent.classList.add("wrong");
      }
    });

    const result =
      document.getElementById("classificationResult");

    result.className =
      score === cards.length
        ? "result success"
        : "result error";

    result.textContent =
      `You got ${score} / ${cards.length} correct.`;

    if (score === cards.length) {
      document.getElementById("successMessage").style.display = "block";
    }
  });


// CONNECTIONS

const connectionsContainer =
  document.getElementById("connectionsContainer");

causes.forEach((item, index) => {

  const row = document.createElement("div");

  row.className = "connection-row";

  row.innerHTML = `
    <div class="problem-card">
      <strong>Possible Cause</strong>
      <p>${item.cause}</p>
    </div>

    <div class="arrow">→</div>

    <select data-cause="${index}">
      <option value="">Choose symptom</option>
      ${symptoms.map((symptom, i) =>
        `<option value="${i}">${symptom}</option>`
      ).join("")}
    </select>
  `;

  connectionsContainer.appendChild(row);
});

document.getElementById("checkConnections")
  .addEventListener("click", () => {

    let score = 0;

    causes.forEach((item, index) => {

      const select =
        document.querySelector(
          `select[data-cause="${index}"]`
        );

      const selectedIndex = Number(select.value);

      if (symptoms[selectedIndex] === item.symptom) {
        score++;
      }
    });

    const result =
      document.getElementById("connectionResult");

    result.className =
      score === causes.length
        ? "result success"
        : "result error";

    result.textContent =
      `You correctly connected ${score} / ${causes.length} causes.`;
  });


// PROBLEM STATEMENT

document.getElementById("generateStatement")
  .addEventListener("click", () => {

    const group =
      document.getElementById("affectedGroup").value.trim();

    const situation =
      document.getElementById("situation").value.trim();

    const effect =
      document.getElementById("effect").value.trim();

    const output =
      document.getElementById("statementOutput");

    if (!group || !situation || !effect) {

      output.style.display = "block";

      output.innerHTML =
        "⚠️ Please complete all three parts.";

      return;
    }

    output.style.display = "block";

    output.innerHTML = `
      <strong>Your Problem Statement:</strong>
      <p>
        ${group} are affected because ${situation},
        which leads to ${effect}.
      </p>
    `;
  });