export const book = {
  title: "Me Before You",
  author: "Jojo Moyes",
  year: 2012,
  status: "Borrowed",
  getBookDetails() {
    return `Book: "${this.title}" by ${this.author} (${this.year}) - Status: ${this.status}`;
  }
};