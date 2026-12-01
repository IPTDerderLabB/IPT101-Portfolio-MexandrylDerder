export const student = {
  studentId: "2025-6716",
  name: "Mexandryl Derder",
  course: "BSIT 2",
  getBorrowerInfo() {
    return `Borrower: ${this.name} (ID: ${this.studentId}, Course: ${this.course})`;
  }
};