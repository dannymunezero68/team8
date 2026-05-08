// FILE: script.js
// KTSS Attendance System with Browser Storage (localStorage)

let allStudents = [];
let allAttendance = [];
let systemUsers = [
    { username: "danny", password: "admin123" }
];
let currentUser = null;


/* =========================
   LOAD SAVED DATA
========================= */
function loadData() {
    let savedStudents = localStorage.getItem("ktss_students");
    let savedAttendance = localStorage.getItem("ktss_attendance");

    if (savedStudents) {
        allStudents = JSON.parse(savedStudents);
    }

    if (savedAttendance) {
        allAttendance = JSON.parse(savedAttendance);
    }
}


/* =========================
   SAVE DATA
========================= */
function saveData() {
    localStorage.setItem(
        "ktss_students",
        JSON.stringify(allStudents)
    );

    localStorage.setItem(
        "ktss_attendance",
        JSON.stringify(allAttendance)
    );
}


/* =========================
   LOGIN
========================= */
function handleLogin(e) {
    e.preventDefault();

    let username = document.getElementById("loginUser").value;
    let password = document.getElementById("loginPass").value;

    if (
        username === "danny" &&
        password === "admin123"
    ) {
        currentUser = username;

        document.getElementById("loginScreen").classList.add("hidden");
        document.getElementById("mainSystem").classList.remove("hidden");

        showPanel("dashboard");
    } else {
        alert("Wrong Username or Password");
    }
}


/* =========================
   LOGOUT
========================= */
function doLogout() {
    currentUser = null;

    document.getElementById("loginScreen").classList.remove("hidden");
    document.getElementById("mainSystem").classList.add("hidden");

    document.getElementById("loginUser").value = "";
    document.getElementById("loginPass").value = "";
}


/* =========================
   SHOW PANEL
========================= */
function showPanel(panelName) {
    let panels = [
        "dashboardPanel",
        "studentsPanel",
        "attendancePanel",
        "reportsPanel"
    ];

    for (let i = 0; i < panels.length; i++) {
        document.getElementById(panels[i]).classList.add("hidden");
    }

    document.getElementById(panelName + "Panel").classList.remove("hidden");
}


/* =========================
   ADD STUDENT
========================= */
function addStudent() {
    let name = document.getElementById("studentFullName").value;
    let className = document.getElementById("studentClass").value;

    if (name === "" || className === "") {
        alert("Please fill all fields");
        return;
    }

    allStudents.push({
        name: name,
        class: className
    });

    saveData();

    document.getElementById("studentFullName").value = "";
    document.getElementById("studentClass").value = "";

    showStudents();
    updateDashboard();

    alert("Student Added Successfully");
}


/* =========================
   SHOW STUDENTS
========================= */
function showStudents() {
    let output = "";

    for (let i = 0; i < allStudents.length; i++) {
        output +=
            "<p>" +
            allStudents[i].name +
            " - " +
            allStudents[i].class +
            "</p>";
    }

    document.getElementById("studentsTable").innerHTML = output;
}


/* =========================
   SAVE ATTENDANCE
========================= */
function saveAttendance() {
    let today = new Date().toISOString().split("T")[0];

    allAttendance.push({
        date: today,
        totalStudents: allStudents.length
    });

    saveData();

    alert("Attendance Saved Successfully");
}


/* =========================
   DASHBOARD
========================= */
function updateDashboard() {
    document.getElementById("totalStudents").innerHTML =
        allStudents.length;
}


/* =========================
   START SYSTEM
========================= */
function init() {
    loadData();

    let loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", handleLogin);
    }

    showStudents();
    updateDashboard();
}

init();