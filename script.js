// Submit booking form ---------------------------------
document.getElementById("bookingForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    var data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        counselor: document.getElementById("counselor").value
    };

    const res = await fetch("http://localhost:3000/book", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });

    const result = await res.json();
    document.getElementById("successMsg").innerText = result.message;
});

// Self Assessment --------------------------------------
function submitAssessment() {
    let stress = document.getElementById("stress").value;

    if (stress <= 2) {
        document.getElementById("assessmentResult").innerText = "Your stress level is low!";
    } else if (stress <= 4) {
        document.getElementById("assessmentResult").innerText = "Moderate stress — practice relaxation.";
    } else {
        document.getElementById("assessmentResult").innerText = "High stress — consider talking to a counselor.";
    }
}
