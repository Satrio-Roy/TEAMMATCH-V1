// Node test script to verify data-store and SAW engine logic
const fs = require('fs');
const path = require('path');

// Mock localStorage and window
const store = {};
global.localStorage = {
  getItem: (key) => store[key] || null,
  setItem: (key, val) => { store[key] = val.toString(); },
  removeItem: (key) => { delete store[key]; }
};
global.window = {};

// Load data-store.js
const code = fs.readFileSync(path.join(__dirname, 'assets', 'js', 'data-store.js'), 'utf-8');
eval(code);

const dataStore = global.window.tmDataStore;
console.log('Testing DataStore Initialization...');
if (!dataStore) throw new Error('DataStore failed to instantiate');

const projects = dataStore.getProjects();
console.log(`Loaded ${projects.length} projects.`);
if (projects.length < 4) throw new Error('Expected at least 4 projects');

const students = dataStore.getStudents();
console.log(`Loaded ${students.length} students.`);
if (students.length < 6) throw new Error('Expected at least 6 students');

const competitions = dataStore.getCompetitions();
console.log(`Loaded ${competitions.length} competitions.`);
if (competitions.length < 3) throw new Error('Expected at least 3 competitions');

console.log('Testing Competition CRUD (Detail, Update, Delete)...');
const c1 = dataStore.getCompetitionById('comp-1');
if (!c1 || c1.title !== 'Gemastik XIX 2026') throw new Error('Failed to find comp-1');
console.log(`Found comp-1: ${c1.title}, organizer: ${c1.organizer}`);

// Test Update
dataStore.updateCompetition('comp-1', { targetTeams: 7 });
const c1Updated = dataStore.getCompetitionById('comp-1');
if (c1Updated.targetTeams !== 7) throw new Error('Competition update targetTeams failed');
console.log(`Updated comp-1 targetTeams to ${c1Updated.targetTeams}`);

// Test Add and Delete
const tempComp = dataStore.addCompetition({
  title: 'Lomba Test Otomatis',
  category: 'Software Development',
  deadline: '2027-01-01',
  organizer: 'Politeknik Test',
  status: 'Aktif'
});
console.log(`Added temp competition: ${tempComp.id}`);
dataStore.deleteCompetition(tempComp.id);
if (dataStore.getCompetitionById(tempComp.id)) throw new Error('Competition deletion failed');
console.log('Competition deletion test passed.');

console.log('Testing getProjectById with rich details...');
const p5Detail = dataStore.getProjectById('proj-5');
if (!p5Detail) throw new Error('Failed to find proj-5');
if (!p5Detail.owner || !p5Detail.owner.name) throw new Error('Owner details missing on proj-5');
console.log(`proj-5 Owner: ${p5Detail.owner.name}, Target Programs: ${p5Detail.targetPrograms.join(', ')}`);

console.log('Testing SAW Ranking Calculation...');
const rankings = dataStore.calculateSawRanking('proj-1');
console.log(`Top candidate for proj-1: ${rankings[0].student.name} with score ${rankings[0].score}`);
if (!rankings || rankings.length === 0) throw new Error('SAW ranking returned empty list');
if (rankings[0].score < rankings[1].score) throw new Error('SAW ranking is not sorted descending');

console.log('Testing Project Status Update...');
dataStore.updateProjectStatus('proj-5', 'approved');
const p5 = dataStore.getProjects().find(p => p.id === 'proj-5');
if (p5.status !== 'approved') throw new Error('Status update failed');

console.log('Testing Student Assignment / Intervention...');
const assignResult = dataStore.assignStudentToProject('proj-1', 'student-3', 'Backend API');
if (!assignResult) throw new Error('Assignment failed');
const p1 = dataStore.getProjects().find(p => p.id === 'proj-1');
const s3Member = p1.members.find(m => m.id === 'student-3');
if (!s3Member) throw new Error('Member not found in project after assignment');

console.log('Testing Project Deletion / Take Down (Judol/Pelanggaran)...');
const deleted = dataStore.deleteProject('proj-1', 'Judi Online (Judol) / Konten Terlarang');
if (!deleted) throw new Error('Failed to delete project');
if (dataStore.getProjects().find(p => p.id === 'proj-1')) throw new Error('Deleted project still exists');
const s3AfterDelete = dataStore.getStudents().find(s => s.id === 'student-3');
if (s3AfterDelete.statusTeam !== 'Belum Ada Tim' || s3AfterDelete.activeProjectId !== null) {
  throw new Error('Student status was not reset after project deletion');
}
console.log('Project deletion test passed with student status successfully reset.');

console.log('ALL TEST CHECKS PASSED SUCCESSFULLY!');

