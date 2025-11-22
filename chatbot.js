function toggleChatbot() {
    let panel = document.getElementById("chatbotPanel");
    panel.style.display = panel.style.display === "flex" ? "none" : "flex";
}

function sendMessage() {
    let input = document.getElementById("chatInput");
    let message = input.value.trim();

    if (message === "") return;

    let chatBox = document.getElementById("chatMessages");

    // User message bubble
    let userMsg = `<div class="user-msg">${message}</div>`;
    chatBox.innerHTML += userMsg;

    // Bot typing animation
    let typing = `<div class="bot-msg" id="typing">Typing...</div>`;
    chatBox.innerHTML += typing;

    setTimeout(() => {
        document.getElementById("typing").remove();

        // Basic frontend bot responses
        let reply = getBotReply(message);

        let botMsg = `<div class="bot-msg">${reply}</div>`;
        chatBox.innerHTML += botMsg;

        chatBox.scrollTop = chatBox.scrollHeight;
    }, 800);

    input.value = "";
}

function getBotReply(msg) {
    msg = msg.toLowerCase();

    if (msg.includes("hi") || msg.includes("hello")) return "Hi! How can I assist you?";
    if (msg.includes("roadmap")) return "Sure! Go to the roadmap section and enter your career goal.";
    if (msg.includes("assessment")) return "Click on Assessment to start your skill test.";
    if (msg.includes("dashboard")) return "Dashboard shows your progress and info.";

    return "Sorry, I didn't understand that. Can you ask again?";
}
