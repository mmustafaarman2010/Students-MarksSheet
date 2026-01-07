
var Name = prompt("Please Enter Your Full Name.");
var RollNumber = prompt("Please Enter Your Roll Number.");
var Marks = Number(prompt("Please Enter Your Marks (0-100)."));

var contentDiv = document.getElementById("content");
var output = "";


if (Marks > 100 || Marks < 0 || isNaN(Marks)) {
    output = `<h2 style="color:red;">Invalid Input!</h2><p>Please enter marks between 0 and 100.</p>`;
} 
else if (Marks === 100) {
    output = `
        <div class="data-row"><strong>Name:</strong> ${Name}</div>
        <div class="data-row"><strong>Roll No:</strong> ${RollNumber}</div>
        <div class="data-row"><strong>Total Marks:</strong> ${Marks}</div>
        <div class="congrats">🌟 CONGRATULATIONS! 🌟<br>You achieved full marks!</div>
    `;
} 
else {
    var grade = "";
    var color = "";
    var failMessage = "";

    if (Marks >= 90) { grade = "A+"; color = "#28a745"; }
    else if (Marks >= 80) { grade = "A"; color = "#28a745"; }
    else if (Marks >= 70) { grade = "B"; color = "#007bff"; }
    else if (Marks >= 60) { grade = "C"; color = "#fd7e14"; }
    else if (Marks >= 50) { grade = "D"; color = "#6f42c1"; }
    else { 
        grade = "FAIL"; 
        color = "#dc3545"; 
        failMessage = "<p style='color:#dc3545;'>You need practice because you failed.</p>";
    }

    output = `
        <div class="data-row"><strong>Name:</strong> ${Name}</div>
        <div class="data-row"><strong>Roll No:</strong> ${RollNumber}</div>
        <div class="data-row"><strong>Total Marks:</strong> ${Marks}</div>
        <div class="grade" style="color: ${color}">Grade: ${grade}</div>
        ${failMessage}
    `;
}

contentDiv.innerHTML = output;