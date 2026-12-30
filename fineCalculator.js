const dayjs = require("dayjs");

const FINE_PER_DAY = 5; // ₹5 per late day

function calculateFine(dueDate, returnDate) {
  const due = dayjs(dueDate).startOf("day");
  const returned = dayjs(returnDate).startOf("day");

  const diffDays = returned.diff(due, "day");
  const lateDays = diffDays > 0 ? diffDays : 0;
  const fine = lateDays * FINE_PER_DAY;

  return {
    dueDate: due.format("YYYY-MM-DD"),
    returnDate: returned.format("YYYY-MM-DD"),
    lateDays,
    fine
  };
}

// Export the module
module.exports = {
  FINE_PER_DAY,
  calculateFine
};
