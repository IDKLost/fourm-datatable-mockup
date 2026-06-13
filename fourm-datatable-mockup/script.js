function validateStudentId() {

    var studentId = document.getElementById("studentId").value;

    var year = studentId.substring(0, 4);

    if (year > 2015 && year <= 2026) {
        return true;
    }
    else {
        alert("Student ID year must be more than 2015 and less than or equal to 2026");
        return false;
    }
}

function validateEmail() {

    var email = document.getElementById("email").value;

    var atSymbol = email.indexOf("@");

    if (atSymbol != -1) {
        return true;
    }
    else {
        alert("Email must contain @ symbol");
        return false;
    }
}

function validateExtraSkills() {

    var injaz = document.getElementById("injaz").checked;
    var event = document.getElementById("event").checked;
    var sports = document.getElementById("sports").checked;

    if (injaz || event || sports) {
        return true;
    }
    else {
        alert("Please select at least one extra skill");
        return false;
    }
}

function validateForm() {

    if (!validateStudentId()) {
        return false;
    }

    if (!validateEmail()) {
        return false;
    }

    if (!validateExtraSkills()) {
        return false;
    }

    alert("Form Submitted Successfully");
    return true;
}