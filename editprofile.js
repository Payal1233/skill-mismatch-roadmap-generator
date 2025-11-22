// Load existing values from localStorage
window.onload = function () {
    document.getElementById("editName").value = localStorage.getItem("username") || "";
    document.getElementById("editEmail").value = localStorage.getItem("email") || "";
    document.getElementById("editGoal").value = localStorage.getItem("careerGoal") || "";
    document.getElementById("editIndustry").value = localStorage.getItem("careerIndustry") || "";
};

// Save updated values
function saveProfile() {
    let name = document.getElementById("editName").value.trim();
    let email = document.getElementById("editEmail").value.trim();
    let goal = document.getElementById("editGoal").value.trim();
    let industry = document.getElementById("editIndustry").value.trim();

    if (!name || !email || !goal || !industry) {
        alert("Please fill all fields.");
        return;
    }

    localStorage.setItem("username", name);
    localStorage.setItem("email", email);
    localStorage.setItem("careerGoal", goal);
    localStorage.setItem("careerIndustry", industry);

    alert("Profile Updated Successfully!");

    window.location.href = "profile.html";
}
