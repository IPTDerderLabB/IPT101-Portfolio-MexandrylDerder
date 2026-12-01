import { book } from "./Book.js";
import { student } from "./student.js";

console.log("=== BOOK & BORROWER TRACKER ===");
console.log(book.getBookDetails());
console.log(student.getBorrowerInfo());
console.log(`${student.name} borrowed "${book.title}".`);