let allAttendance = [];

function saveAttendance() {
  alert('Attendance Saved Successfully');
}
let currentUser = null;

function loadData() {
    let savedStudents = localStorage.getItem('ktss_students');
    let savedAttendance = localStorage.getItem('ktss_attendance');
    if(savedStudents) allStudents = JSON.parse(savedStudents);
    if(savedAttendance) allAttendance = JSON.parse(savedAttendance);
}