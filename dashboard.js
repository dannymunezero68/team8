function showPanel(panelName) {
  document.getElementById('dashboardPanel').classList.add('hidden');
  document.getElementById('studentsPanel').classList.add('hidden');
  document.getElementById('attendancePanel').classList.add('hidden');
  document.getElementById('reportsPanel').classList.add('hidden');

  document.getElementById(panelName + 'Panel').classList.remove('hidden');
}