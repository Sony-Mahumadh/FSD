// Import the custom module
const { calculateFine } = require("./fineCalculator");

const returns = [
  { student: "Sony", book: "Clean Code", dueDate: "2026-12-10", returnDate: "2026-12-15" },
  { student: "Ashu", book: "You Don't Know JS", dueDate: "2026-12-12", returnDate: "2026-12-12" },
  { student: "Harshitha", book: "Database Systems", dueDate: "2026-12-18", returnDate: "2026-12-16" },
  { student: "Raziya", book: "Operating Systems", dueDate: "2026-12-01", returnDate: "2026-12-09" }
];

const records = returns.map((entry) => {
  const result = calculateFine(entry.dueDate, entry.returnDate);
  return {
    student: entry.student,
    book: entry.book,
    dueDate: result.dueDate,
    returnDate: result.returnDate,
    lateDays: result.lateDays,
    fineINR: `₹${result.fine}`,
    fineAmount: result.fine
  };
});

console.log("=== LIBRARY FINE RECORDS ===");
console.table(
  records.map(({ fineAmount, ...displayRow }) => displayRow)
);

const totalDues = records.reduce((sum, r) => sum + r.fineAmount, 0);
console.log(`Total Dues Collected: ₹${totalDues}`);
