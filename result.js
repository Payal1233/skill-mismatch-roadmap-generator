// Read progress (percentage) from localStorage, default 0
const percent = parseInt(localStorage.getItem("assessmentProgress")) || 0;
const user = JSON.parse(localStorage.getItem("user") || "{}");

// Elements
const percentageEl = document.getElementById("percentage");
const progressPath = document.getElementById("progressPath");
const levelText = document.getElementById("levelText");
const userName = document.getElementById("userName");
const strengthsList = document.getElementById("strengthsList");
const weakList = document.getElementById("weaknessList");
const recList = document.getElementById("recommendationsList");
const gotoRoad = document.getElementById("gotoRoadmap");
const gotoDash = document.getElementById("gotoDashboard");

// Show username
userName.innerText = user.username ? user.username : "Guest";

// Animate circle: convert percent (0-100) to stroke-dasharray value
function setCircle(p) {
  // SVG circle circumference mapping: 100% -> 100
  progressPath.setAttribute("stroke-dasharray", `${p},100`);
  percentageEl.textContent = `${p}%`;
}

// Decide level and suggestions based on percent
function analyze(p) {
  let level, strengths, weaknesses, recs;
  if (p >= 80) {
    level = "Advanced";
    strengths = ["Core concepts", "Problem solving", "Consistency"];
    weaknesses = ["System design depth", "Interview polish"];
    recs = ["Build advanced projects", "Contribute to open-source", "Mock interviews"];
  } else if (p >= 50) {
    level = "Intermediate";
    strengths = ["Basics & implementation", "Practical knowledge"];
    weaknesses = ["Advanced JS/algorithms", "Systematic testing"];
    recs = ["Work on intermediate projects", "Practice DS/algorithms", "Take timed tests"];
  } else {
    level = "Beginner";
    strengths = ["Motivation & basics"];
    weaknesses = ["Practical experience", "Advanced topics", "Speed"];
    recs = ["Follow structured courses", "Build small projects", "Daily practice"];
  }
  return {level, strengths, weaknesses, recs};
}

// populate UI
const data = analyze(percent);
levelText.innerText = data.level;
setCircle(percent);

// fill lists
function fillList(el, arr){
  el.innerHTML = "";
  arr.forEach(i => {
    const li = document.createElement("li");
    li.textContent = i;
    el.appendChild(li);
  });
}
fillList(strengthsList, data.strengths);
fillList(weakList, data.weaknesses);
fillList(recList, data.recs);

// button actions
gotoRoad.addEventListener("click", () => {
  window.location.href = "index.html#roadmap";
});
gotoDash.addEventListener("click", () => {
  window.location.href = "dashboard.html";
});

// Animate circle on load
let cur = 0;
const target = percent;
const t = setInterval(()=> {
  if (cur >= target) clearInterval(t);
  setCircle(cur);
  cur++;
}, 8);
