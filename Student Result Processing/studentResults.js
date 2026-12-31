// results.js - Student Result Processing (Node.js)

const students = [
  { name: "Sony", marks: { math: 88, science: 82, english: 79 } },
  { name: "Ashu", marks: { math: 64, science: 71, english: 68 } },
  { name: "Raziya", marks: { math: 45, science: 52, english: 48 } },
  { name: "Harshitha", marks: { math: 35, science: 42, english: 31 } },
  { name: "Charitha", marks: { math: 92, science: 95, english: 89 } }
];

const SUBJECT_COUNT = 3;
const MAX_TOTAL = SUBJECT_COUNT * 100;

function calculateTotal(marks) {
  const values = Object.values(marks);
  return values.reduce((sum, score) => sum + score, 0);
}

function calculatePercentage(total) {
  return (total / MAX_TOTAL) * 100;
}

function calculateGrade(percentage) {
  if (percentage >= 75) return "A";
  if (percentage >= 60) return "B";
  if (percentage >= 40) return "C";
  return "Fail";
}

// 1. map: build result objects and attach 1-based index
const results = students.map((student, idx) => {
  const total = calculateTotal(student.marks);
  const percentage = calculatePercentage(total);
  const grade = calculateGrade(percentage);

  return {
    index: idx + 1,
    name: student.name,
    marks: student.marks,
    total,
    percentage: Number(percentage.toFixed(2)),
    grade,
    passed: grade !== "Fail"
  };
});

// Display all results (1-based index)
console.log("=== All Student Results ===");
results.map((r) => {
  console.log(
    `${r.index}. ${r.name} | Total: ${r.total}/${MAX_TOTAL} | ` +
      `Percentage: ${r.percentage}% | Grade: ${r.grade}`
  );
  return r;
});

// 2. filter: list students who passed (and re-number 1..N for display)
const passedStudents = results.filter((r) => r.passed);

console.log("\n=== Passed Students ===");
passedStudents.forEach((student, idx) => {
  console.log(`${idx + 1}. ${student.name} (${student.percentage}%, Grade ${student.grade})`);
});

// 3. reduce: compute class average percentage
const totalPercentageSum = results.reduce((acc, r) => acc + r.percentage, 0);
const classAverage = results.length ? totalPercentageSum / results.length : 0;

console.log(`\nClass Average Percentage: ${classAverage.toFixed(2)}%`);
