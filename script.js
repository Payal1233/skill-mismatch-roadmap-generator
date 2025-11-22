// Switch pages
function showPage(pageID) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageID).classList.add('active');
}

function generateRoadmap() {
    let goal = document.getElementById("goalInput").value.trim();
    let industry = document.getElementById("industryInput").value.trim();

    if (goal === "" || industry === "") {
        alert("Please fill all fields.");
        return;
    }
 // ⭐ SAVE TO LOCAL STORAGE (FOR PROFILE PAGE)
    localStorage.setItem("careerGoal", goal);
    localStorage.setItem("careerIndustry", industry);

    let roadmapHTML = `
        <h2>Your Personalized ${goal} Roadmap</h2>

        <div class="timeline">

            <div class="step-card">
                <div class="step-icon">📘</div>
                <h3>Step 1: Learn Basics</h3>
                <p>Start with the fundamental concepts required for becoming a strong ${goal} in ${industry}.</p>
            </div>

            <div class="step-card">
                <div class="step-icon">🧪</div>
                <h3>Step 2: Practice Intermediate Skills</h3>
                <p>Work on exercises and small tasks to improve your practical knowledge.</p>
            </div>

            <div class="step-card">
                <div class="step-icon">🛠️</div>
                <h3>Step 3: Learn Advanced Tools</h3>
                <p>Master advanced tools, frameworks, and industry-required technologies for ${goal} roles.</p>
            </div>

            <div class="step-card">
                <div class="step-icon">📂</div>
                <h3>Step 4: Build Projects</h3>
                <p>Create strong portfolio projects that showcase your skills clearly.</p>
            </div>

            <div class="step-card">
                <div class="step-icon">🚀</div>
                <h3>Step 5: Job Ready</h3>
                <p>Prepare resume, polish portfolio, and start applying confidently.</p>
            </div>

        </div>
    `;

    const box = document.getElementById("roadmapResult");
box.innerHTML = roadmapHTML;
box.classList.add("show");
}



// Chatbot
function toggleChatbot() {
    const box = document.getElementById("chatbox");
    box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function sendChat() {
    let text = document.getElementById("chatInput").value;
    if (!text) return;

    let chatBody = document.getElementById("chatBody");
    chatBody.innerHTML += `<p><strong>You:</strong> ${text}</p>`;
    chatBody.innerHTML += `<p><strong>Bot:</strong> This is a dummy chatbot reply.</p>`;

    document.getElementById("chatInput").value = "";
    
}

