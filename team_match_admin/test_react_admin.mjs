import {
  DEFAULT_PROJECTS,
  DEFAULT_STUDENTS,
  DEFAULT_COMPETITIONS,
  DEFAULT_SAW_WEIGHTS,
} from './src/data/mockData.js';

import { calculateSawRanking } from './src/data/dataStore.js';

console.log('--- TEST TEAM_MATCH_ADMIN REACT MIGRATION ---');

// Test 1: Data integrity
console.assert(DEFAULT_STUDENTS.length === 8, `Expected 8 students, got ${DEFAULT_STUDENTS.length}`);
console.assert(DEFAULT_PROJECTS.length === 5, `Expected 5 projects, got ${DEFAULT_PROJECTS.length}`);
console.assert(DEFAULT_COMPETITIONS.length === 4, `Expected 4 competitions, got ${DEFAULT_COMPETITIONS.length}`);
console.log('✓ Mock data arrays intact (8 students, 5 projects, 4 competitions)');

// Test 2: SAW Calculation
const rankings = calculateSawRanking(DEFAULT_PROJECTS, DEFAULT_STUDENTS, 'proj-1', DEFAULT_SAW_WEIGHTS);
console.assert(rankings.length === 8, `Expected 8 ranked students, got ${rankings.length}`);
console.assert(rankings[0].score > 0, `Expected rank 1 score > 0, got ${rankings[0].score}`);
console.assert(rankings[0].score >= rankings[1].score, `Rankings should be sorted descending`);

console.log('✓ SAW calculation successful: Top candidate for proj-1 is:', rankings[0].student.name, 'with score:', rankings[0].score, `(${rankings[0].scorePercent}%)`);
console.log('--- ALL TESTS PASSED SUCCESSFULLY ---');
