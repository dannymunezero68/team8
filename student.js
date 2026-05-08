let allStudents = [];

function addStudent() {
  let name = document.getElementById('studentFullName').value;
  let className = document.getElementById('studentClass').value;

  if (name === '' || className === '') {
    alert('Fill all fields');
    return;
  }

  allStudents.push({
    name: name,
    class: className    
  })

  alert('Student Added');
  showStudents();
}

function showStudents() {
  let output = '';

  for (let i = 0; i < allStudents.length; i++) {
    output += '<p>' + allStudents[i].name + ' - ' + allStudents[i].class + '</p>';
  }

  document.getElementById('studentsTable').innerHTML = output;
}
let currentUser = null;

function loadData() {
    let savedStudents = localStorage.getItem('ktss_students');
    let savedAttendance = localStorage.getItem('ktss_attendance');
    if(savedStudents) allStudents = JSON.parse(savedStudents);
    if(savedAttendance) allAttendance = JSON.parse(savedAttendance);
}   

