window.onload = function () {

    loadProfile();
};

function loadProfile() {
    // USER DETAILS
    document.getElementById("pName").innerText =
        localStorage.getItem("username") || "Unknown User";

    document.getElementById("pEmail").innerText =
        localStorage.getItem("email") || "Not Provided";

    // ROADMAP DATA
    document.getElementById("pGoal").innerText =
        localStorage.getItem("careerGoal") || "Not Set";

    document.getElementById("pIndustry").innerText =
        localStorage.getItem("careerIndustry") || "Not Set";

    // ASSESSMENT SCORE
    let score = localStorage.getItem("assessmentProgress") || 0;
    document.getElementById("pScore").innerText = score + "%";

    // BADGE LOGIC
    let badge = "Beginner";
    if (score >= 80) badge = "Expert";
    else if (score >= 40) badge = "Intermediate";

    document.getElementById("pBadge").innerText = badge;
}


// ⭐ OPEN EDIT POPUP
function openEdit() {
    document.getElementById("editPopup").style.display = "flex";

    // PRE-FILL VALUES
    document.getElementById("editName").value =
        localStorage.getItem("username") || "";

    document.getElementById("editEmail").value =
        localStorage.getItem("email") || "";

    document.getElementById("editGoal").value =
        localStorage.getItem("careerGoal") || "";

    document.getElementById("editIndustry").value =
        localStorage.getItem("careerIndustry") || "";
}


// ⭐ CLOSE POPUP
function closeEdit() {
    document.getElementById("editPopup").style.display = "none";
}


// ⭐ SAVE PROFILE DATA
function saveProfile() {

    let newName = document.getElementById("editName").value;
    let newEmail = document.getElementById("editEmail").value;
    let newGoal = document.getElementById("editGoal").value;
    let newIndustry = document.getElementById("editIndustry").value;

    // SAVE TO LOCAL STORAGE
    localStorage.setItem("username", newName);
    localStorage.setItem("email", newEmail);
    localStorage.setItem("careerGoal", newGoal);
    localStorage.setItem("careerIndustry", newIndustry);

    closeEdit();
    loadProfile(); // refresh UI
}
function uploadPic(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Read image as Base64
    const reader = new FileReader();
    reader.onload = function () {
        const imgData = reader.result;

        // Save to localStorage
        localStorage.setItem("profilePic", imgData);

        // Update UI instantly
        document.getElementById("profilePic").src = imgData;
    };

    reader.readAsDataURL(file);
}

// Load saved picture on page load
window.onload = function () {
    loadProfile();

    let savedPic = localStorage.getItem("profilePic");
    if (savedPic) {
        document.getElementById("profilePic").src = savedPic;
    }
};
