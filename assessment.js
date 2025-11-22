function goBack() {
    window.location.href = "dashboard.html";
}

// SCORE CALCULATION
function calculateScore() {
    let score = 0;

    let answers = document.querySelectorAll("input[type='radio']:checked");
    answers.forEach(ans => {
        if (ans.value === "correct") score++;
    });

    animateCircle(score);
    showPopup(score);

    let percent = score * 33; // 0, 33, 66, 99 approx

    // ⭐ SAVE PROGRESS FOR DASHBOARD
    localStorage.setItem("assessmentProgress", percent);

    // ⭐ REDIRECT TO RESULT PAGE
    setTimeout(() => {
        window.location.href = "result.html";
    }, 1500); // small delay so popup shows once
}

// CIRCLE ANIMATION
function animateCircle(score) {
    let percent = score * 33;
    let circle = document.querySelector(".circle");
    let value = document.getElementById("circleValue");

    let current = 0;

    let interval = setInterval(() => {
        current++;
        circle.style.background = `conic-gradient(#fff ${current}%, rgba(255,255,255,0.2) ${current}%)`;
        value.innerText = current + "%";

        if (current >= percent) clearInterval(interval);
    }, 20);
}

// POPUP
function showPopup(score) {
    document.getElementById("resultPopup").style.display = "flex";

    let title = document.getElementById("scoreTitle");
    let message = document.getElementById("scoreMessage");

    title.innerText = `Your Score: ${score}/3`;

    if (score === 3) {
        message.innerText = "Excellent! You are skill-strong 🔥⚡";
    } else if (score === 2) {
        message.innerText = "Good job! Keep learning 👍";
    } else {
        message.innerText = "Skill improvement needed 💪";
    }
}

function closePopup() {
    document.getElementById("resultPopup").style.display = "none";
}
localStorage.setItem("assessmentProgress", score * 33);
