import { Admin, Note, NoteBook, Storage, User } from "./models";

const user = new User(
  1,
  "Ahmed Mohamed",
  "ahmed@example.com",
  "secret123",
  "01012345678",
  25,
);

const admin = new Admin(
  2,
  "Maha Ali",
  "maha@example.com",
  "admin123",
  "01098765432",
  30,
);

const personalNotebook = new NoteBook(1, "Personal Notes");
const workNotebook = new NoteBook(2, "Work Notes");

// Aggregation: users own notebooks that can exist independently.
user.addNotebook(personalNotebook);
user.addNotebook(workNotebook);

// Association: each note points to its author.
const note = new Note(
  101,
  "TypeScript OOP",
  "Practice classes, inheritance, composition, aggregation, association, and generics.",
  user,
);

// Composition: notebooks contain and manage notes.
personalNotebook.addNote(note);

console.log("User information:");
user.displayInfo();

console.log("\nAdmin information:");
admin.displayInfo();

console.log("\nUser notebooks:");
console.log(user.getNotebooks().map((notebook) => notebook.title));

console.log("\nNote preview:");
console.log(note.preview(35));

console.log("\nNotebook notes:");
console.log(personalNotebook.getNotes().map((item) => item.title));

admin.manageNotes("add", workNotebook, new Note(
  102,
  "Meeting",
  "Review Assignment 14 before submission.",
  admin,
));

const noteStorage = new Storage<Note>();
noteStorage.addItem(note);
console.log("\nGeneric storage:");
console.log(noteStorage.getAllItems().map((item) => item.title));
