let allStudents = [];
let allAttendance = [];

let systemUsers = [
    { username: 'danny', password: 'admin123' }
];

let currentUser = null;


// ===================== SAFE DATA LOAD =====================
function loadData() {
    try {
        let savedStudents = localStorage.getItem('ktss_students');
        let savedAttendance = localStorage.getItem('ktss_attendance');

        allStudents = savedStudents ? JSON.parse(savedStudents) : [];
        allAttendance = savedAttendance ? JSON.parse(savedAttendance) : [];
    } catch (e) {
        console.error("Error loading data:", e);
        allStudents = [];
        allAttendance = [];
    }
}


// ===================== SAFE SAVE =====================
function saveData() {
    localStorage.setItem('ktss_students', JSON.stringify(allStudents));
    localStorage.setItem('ktss_attendance', JSON.stringify(allAttendance));
}


// ===================== PANEL SYSTEM =====================
function showPanel(panelName) {
    let panels = ['dashboardPanel', 'studentsPanel', 'attendancePanel', 'reportsPanel'];

    panels.forEach(id => {
        let el = document.getElementById(id);
        if (el) el.classList.add('hidden');
    });

    let target = document.getElementById(panelName + 'Panel');
    if (target) target.classList.remove('hidden');

    if (panelName === 'dashboard') updateDashboard();
    if (panelName === 'students') displayStudentsList();
    if (panelName === 'attendance') loadAttendanceForm();
    if (panelName === 'reports') displayAllReports();
}


// ===================== LOGIN =====================
function handleLogin(e) {
    e.preventDefault();

    let username = document.getElementById('loginUser')?.value;
    let password = document.getElementById('loginPass')?.value;

    let user = systemUsers.find(u =>
        u.username === username && u.password === password
    );

    if (user) {
        currentUser = username;

        document.getElementById('loginScreen')?.classList.add('hidden');
        document.getElementById('mainSystem')?.classList.remove('hidden');

        document.querySelectorAll('[id^="loggedUser"]').forEach(el => {
            el.innerText = currentUser;
        });

        showPanel('dashboard');
    } else {
        alert("Invalid login");
    }
}


// ===================== LOGOUT =====================
function doLogout() {
    currentUser = null;

    document.getElementById('loginScreen')?.classList.remove('hidden');
    document.getElementById('mainSystem')?.classList.add('hidden');
}


// ===================== STUDENTS =====================
function handleStudentSubmit(e) {
    e.preventDefault();

    let name = document.getElementById('studentFullName')?.value;
    let className = document.getElementById('studentClass')?.value;
    let roll = document.getElementById('studentRoll')?.value;
    let section = document.getElementById('studentSection')?.value;

    if (!name || !className || !roll || !section) {
        alert("Fill all fields");
        return;
    }

    allStudents.push({
        id: Date.now(),
        name,
        class: className,
        roll,
        section
    });

    saveData();
    displayStudentsList();
    updateDashboard();

    document.getElementById('addStudentForm')?.reset();

    alert("Student added");
}


// ===================== DISPLAY STUDENTS =====================
function displayStudentsList() {
    let table = document.getElementById('studentsTable');
    if (!table) return;

    if (allStudents.length === 0) {
        table.innerHTML = "<p>No students found</p>";
        return;
    }

    let html = `<table><tr>
        <th>Roll</th><th>Name</th><th>Class</th><th>Section</th><th>Action</th>
    </tr>`;

    allStudents.forEach((s, i) => {
        html += `<tr>
            <td>${s.roll}</td>
            <td>${s.name}</td>
            <td>${s.class}</td>
            <td>${s.section}</td>
            <td><button onclick="deleteStudent(${i})">Delete</button></td>
        </tr>`;
    });

    html += "</table>";
    table.innerHTML = html;
}


// ===================== DELETE STUDENT =====================
function deleteStudent(index) {
    if (confirm("Delete student?")) {
        allStudents.splice(index, 1);
        saveData();
        displayStudentsList();
        updateDashboard();
    }
}


// ===================== ATTENDANCE FORM =====================
function loadAttendanceForm() {
    let container = document.getElementById('attendanceForm');
    if (!container) return;

    if (allStudents.length === 0) {
        container.innerHTML = "<p>No students</p>";
        return;
    }

    let date = document.getElementById('attendanceDate')?.value;

    let html = "<table><tr><th>Roll</th><th>Name</th><th>Status</th></tr>";

    allStudents.forEach(s => {
        html += `<tr>
            <td>${s.roll}</td>
            <td>${s.name}</td>
            <td>
                <label><input type="radio" name="status_${s.id}" value="Present">P</label>
                <label><input type="radio" name="status_${s.id}" value="Absent">A</label>
                <label><input type="radio" name="status_${s.id}" value="Late">L</label>
            </td>
        </tr>`;
    });

    html += "</table>";
    container.innerHTML = html;
}


// ===================== SAVE ATTENDANCE =====================
function saveAttendance() {
    let date = document.getElementById('attendanceDate')?.value;
    if (!date) return alert("Select date");

    // remove old records for same date
    allAttendance = allAttendance.filter(a => a.date !== date);

    allStudents.forEach(s => {
        let selected = document.querySelector(`input[name="status_${s.id}"]:checked`);

        if (selected) {
            allAttendance.push({
                studentId: s.id,
                studentName: s.name,
                studentRoll: s.roll,
                studentClass: s.class,
                studentSection: s.section,
                date,
                status: selected.value
            });
        }
    });

    saveData();
    updateDashboard();
    alert("Attendance saved");
}


// ===================== DASHBOARD =====================
function updateDashboard() {
    let total = document.getElementById('totalStudents');
    if (total) total.innerText = allStudents.length;

    let today = new Date().toISOString().split('T')[0];

    let todayData = allAttendance.filter(a => a.date === today);

    document.getElementById('presentToday').innerText =
        todayData.filter(a => a.status === 'Present').length;

    document.getElementById('absentToday').innerText =
        todayData.filter(a => a.status === 'Absent').length;

    document.getElementById('lateToday').innerText =
        todayData.filter(a => a.status === 'Late').length;
}


// ===================== INIT SYSTEM =====================
function init() {
    loadData();

    document.getElementById('loginForm')?.addEventListener('submit', handleLogin);
    document.getElementById('addStudentForm')?.addEventListener('submit', handleStudentSubmit);

    document.getElementById('loginScreen')?.classList.remove('hidden');
    document.getElementById('mainSystem')?.classList.add('hidden');

    updateDashboard();
}

init();