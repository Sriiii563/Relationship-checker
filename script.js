document.getElementById("checkerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const scores = [...document.querySelectorAll(".score")].map(i => parseFloat(i.value));
  const persons = [...document.querySelectorAll(".person")].map(i => i.value || "Unknown");

  // Total score
  const total = scores.reduce((a, b) => a + b, 0).toFixed(2);

  // Status
  let status = "";
  if (total < 2.5) status = "Fragile";
  else if (total < 4) status = "Under-supported";
  else if (total < 5) status = "Functional but capped";
  else if (total < 6) status = "Strong & resilient";
  else status = "Highly buffered";

  // Dependency calculation
  const countMap = {};
  persons.forEach(p => countMap[p] = (countMap[p] || 0) + 1);
  const maxRoles = Math.max(...Object.values(countMap));
  const CI = (maxRoles / 7).toFixed(2);

  // Feedback rules
  let feedback = [];
  if (scores[1] < 0.5) feedback.push("Growth stagnation risk");
  if (scores[4] === 0) feedback.push("Emotional depth ceiling");
  if (CI > 0.45) feedback.push("High dependency concentration");
  if (scores[0] >= 0.75 && scores[3] >= 0.75) feedback.push("Identity stability present");

  document.getElementById("result").innerHTML = `
    <h3>Result</h3>
    <p><b>Total Score:</b> ${total} / 7</p>
    <p><b>Status:</b> ${status}</p>
    <p><b>Dependency Index:</b> ${CI}</p>
    <p><b>Insights:</b></p>
    <ul>${feedback.map(f => `<li>${f}</li>`).join("")}</ul>
  `;
});
