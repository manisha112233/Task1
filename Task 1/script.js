function showAlert() {

    alert("Welcome to My Web Page");

    showDateTime();
}

function showDateTime() {

    let now = new Date();

    document.getElementById("datetime").innerHTML =
        "Current Date & Time: " + now;
}