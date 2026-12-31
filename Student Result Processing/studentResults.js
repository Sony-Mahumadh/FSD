// 1. Store details of at least five students in an array of objects
const students = [
  { name: "Sony", marks: { math: 85, science: 90, english: 78 } },
  { name: "Ashu", marks: { math: 68, science: 72, english: 65 } },
  { name: "Harshitha", marks: { math: 45, science: 50, english: 48 } },
  { name: "Raziya", marks: { math: 30, science: 35, english: 38 } },
  { name: "Charitha", marks: { math: 92, science: 88, english: 95 } }
];

// 2. Functions to calculate total, percentage, and grade
function calculateTotal(marks) {
  return marks.math + marks.science + marks.english;
}

function calculatePercentage(total, maxMarks = 300) {
  return (total / maxMarks) * 100;
}

function calculateGrade(percentage) {
  if (percentage >= 75) {
    return "A";
  } else if (percentage >= 60) {
    return "B";
  } else if (percentage >= 40) {
    return "C";
  } else {
    return "Fail";
  }
}

// 3. Use map() to compute and display all results
const processedResults = students.map((student) => {
  const total = calculateTotal(student.marks);
  const percentage = Number(calculatePercentage(total).toFixed(2));
  const grade = calculateGrade(percentage);

  return {
    name: student.name,
    total,
    percentage,
    grade
  };
});

console.log("=== ALL STUDENT RESULTS ===");
console.table(processedResults);

// 4. Use filter() to list the students who passed
const passedStudents = processedResults.filter((student) => student.grade !== "Fail");

console.log("\n=== STUDENTS WHO PASSED ===");
passedStudents.forEach((student) => {
  console.log(`${student.name} - ${student.percentage}% (Grade: ${student.grade})`);
});

// 5. Use reduce() to find the class average percentage
const totalClassPercentage = processedResults.reduce(
  (sum, student) => sum + student.percentage,
  0
);
const classAverage = (totalClassPercentage / processedResults.length).toFixed(2);

console.log(`\n=== CLASS AVERAGE ===`);
console.log(`Average Percentage: ${classAverage}%`);
