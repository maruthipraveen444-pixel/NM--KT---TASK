const fs = require("fs");

const filePath = "libraryData.json";

// Read Data
function readData() {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
}

// Write Data
function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// ADD Many Books at Once
function addManyBooks(newBooks) {
  const books = readData();
  newBooks.forEach(book => {
    books.push(book);
  });
  writeData(books);
  console.log(`\n✓ ${newBooks.length} books added successfully.`);
}

// VIEW All Books
function viewBooks() {
  const books = readData();
  console.log("\n📚 --- ALL BOOK RECORDS ---");
  books.forEach((b, i) => {
    console.log(
      `${i + 1}. "${b.title}" | ${b.author} | ${b.isbn} | ${b.category} | ${
        b.available ? "✅ Available" : "❌ Not Available"
      }`
    );
  });
  console.log(`📊 Total Books: ${books.length}`);
}

// DELETE Many Books by Title
function deleteManyBooks(titles) {
  let books = readData();
  const initialCount = books.length;
  titles.forEach(title => {
    books = books.filter(b => b.title !== title);
  });
  writeData(books);
  console.log(`\n🗑️  ${initialCount - books.length} books deleted.`);
}

// UPDATE Many Books Availability
function updateManyBooksAvailability(titles, available) {
  let books = readData();
  let updatedCount = 0;
  titles.forEach(title => {
    const book = books.find(b => b.title === title);
    if (book) {
      book.available = available;
      updatedCount++;
    }
  });
  writeData(books);
  console.log(`\n🔄 ${updatedCount} books updated to ${available ? "Available" : "Not Available"}.`);
}

// MAIN PROGRAM EXECUTION
console.log("🚀 LIBRARY MANAGEMENT SYSTEM - NM IBM KT Task 3\n");
console.log("============================================================\n");

// STEP 1: VIEW initial books
viewBooks();

// STEP 2: ADD 8 new books at once
addManyBooks([
  { "title": "Network Security Essentials", "author": "William Stallings", "isbn": "9780133370430", "category": "Security", "available": true },
  { "title": "Web Technologies", "author": "Uttam K. Roy", "isbn": "9780199457701", "category": "Web Development", "available": true },
  { "title": "Cloud Computing", "author": "Thomas Erl", "isbn": "9780133387520", "category": "Cloud", "available": false },
  { "title": "Big Data Analytics", "author": "Seema Acharya", "isbn": "9788126556867", "category": "Big Data", "available": true },
  { "title": "Cyber Security", "author": "Ninoslav Marina", "isbn": "9789351102434", "category": "Security", "available": false },
  { "title": "Machine Learning Yearning", "author": "Andrew Ng", "isbn": "9781690535196", "category": "Machine Learning", "available": true },
  { "title": "Hands-On Machine Learning", "author": "Aurélien Géron", "isbn": "9781492032632", "category": "Machine Learning", "available": true },
  { "title": "Deep Learning", "author": "Ian Goodfellow", "isbn": "9780262035613", "category": "Deep Learning", "available": false }
]);

// STEP 3: VIEW after adding
viewBooks();

// STEP 4: UPDATE 3 books to "Not Available"
updateManyBooksAvailability([
  "Cloud Computing",
  "Cyber Security", 
  "Deep Learning"
], false);

// STEP 5: VIEW updated list
viewBooks();

// STEP 6: DELETE 2 books
deleteManyBooks([
  "Network Security Essentials",
  "Web Technologies"
]);

// STEP 7: FINAL VIEW
viewBooks();

console.log("\n✅ LIBRARY MANAGEMENT SYSTEM - Program completed successfully!\n");
console.log("📁 All changes saved to libraryData.json");
