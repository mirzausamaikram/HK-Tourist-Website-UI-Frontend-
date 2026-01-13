// For Contact Us page
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // Check name length
    if (name.length < 2) {
        alert("Name must be at least 2 letters!");
        return false;
    }
    // Check email format
    if (!email.includes("@")) {
        alert("Please enter a valid email!");
        return false;
    }
    // Check message length
    if (message.length < 5) {
        alert("Message must be at least 5 letters!");
        return false;
    }

    alert("Thanks, " + name + "! We’ll get back to you soon!");
    return true;
}

// For Validate Form page
function validateTripForm() {
    let fullName = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let age = document.getElementById("age").value;
    let tourCode = document.getElementById("tourCode").value;
    let activity = document.querySelector('input[name="activity"]:checked');
    let district = document.getElementById("district").value;
    let months = document.getElementById("months").selectedOptions;
    let comments = document.getElementById("comments").value;

    // Name check
    if (fullName.length < 3) {
        alert("Full name must be at least 3 letters!");
        return false;
    }
    // Email check
    if (!email.includes("@")) {
        alert("Please enter a valid email!");
        return false;
    }
    // Age check
    if (age < 18 || age > 100) {
        alert("Age must be between 18 and 100!");
        return false;
    }
    // Tour code regex check
    let codePattern = /^[A-Z]{2}[0-9]{3}$/;
    if (!codePattern.test(tourCode)) {
        alert("Tour code must be 2 letters followed by 3 numbers (e.g., HK123)!");
        return false;
    }
    // Activity check
    if (!activity) {
        alert("Please select a favorite activity!");
        return false;
    }
    // District check
    if (!district) {
        alert("Please select a district!");
        return false;
    }
    // Months check
    if (months.length === 0) {
        alert("Please select at least one month!");
        return false;
    }
    // Comments check
    if (comments.length < 5) {
        alert("Comments must be at least 5 letters!");
        return false;
    }

    alert("Plan submitted, " + fullName + "! Your trip to " + district + " is ready!");
    return true;
}