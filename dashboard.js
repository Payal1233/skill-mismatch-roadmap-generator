// ===================== USER DATA LOADING =====================

// Load username from localStorage
document.getElementById("username").innerText =
    localStorage.getItem("username") || "User";

// Load progress from assessment
let progress = localStorage.getItem("assessmentProgress") || 0;
document.getElementById("progressFill").style.width = progress + "%";


// ===================== NAVIGATION =====================
function gotoRoadmap() {
    window.location.href = "index.html#roadmap";
}

function gotoAssessment() {
    window.location.href = "assessment.html";
}

function logout() {
    localStorage.clear();
    window.location.href = "auth.html";
}


// ===================== AI SUGGESTION SYSTEM =====================

function generateSuggestions() {
    let goal = localStorage.getItem("careerGoal");
    let industry = localStorage.getItem("careerIndustry");
    let score = localStorage.getItem("assessmentProgress");

    let box = document.getElementById("aiSuggestText");

    // If nothing saved yet
    if (!goal && !industry && !score) {
        box.innerText = "Complete your roadmap & assessment to get personalized AI suggestions!";
        return;
    }

    let suggestions = "";

    // ---- Based on Goal ----
    if (goal) {
        suggestions += `⭐ Since your goal is **${goal}**, start improving your foundation and build small projects.\n\n`;
    }

    // ---- Based on Industry ----
    if (industry) {
        suggestions += `🏢 The **${industry} industry** demands practical skills. Focus on tools used most in this field.\n\n`;
    }

    // ---- Based on Score ----
    if (score) {
        let s = Number(score);

        if (s >= 90) {
            suggestions += "🔥 Excellent performance! You are ready for advanced learning and real projects.\n";
        } else if (s >= 60) {
            suggestions += "👍 Good work! Improve weak areas and practice more problems.\n";
        } else {
            suggestions += "🔧 Your basics need improvement. Revise fundamentals and practice daily.\n";
        }
    }

    box.innerText = suggestions;
}

// Call automatically
generateSuggestions();

