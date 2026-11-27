"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = exports.NoteBook = exports.Note = exports.Admin = exports.User = void 0;
class User {
    constructor(Id, name, email, password, phone, age) {
        this.notebooks = [];
        this.Id = Id;
        this.name = name;
        this.email = email;
        this.Phone = phone;
        this.Password = password;
        this._age = 0;
        this.age = age;
    }
    get age() {
        return this._age;
    }
    set age(value) {
        if (!Number.isInteger(value) || value < 18 || value > 60) {
            throw new Error("Age must be a whole number between 18 and 60.");
        }
        this._age = value;
    }
    getPassword() {
        return this.Password;
    }
    setPassword(newPassword) {
        if (newPassword.trim().length < 6) {
            throw new Error("Password must contain at least 6 characters.");
        }
        this.Password = newPassword;
    }
    addNotebook(notebook) {
        if (!this.notebooks.includes(notebook)) {
            this.notebooks.push(notebook);
        }
    }
    removeNotebook(notebook) {
        const index = this.notebooks.indexOf(notebook);
        if (index === -1) {
            return false;
        }
        this.notebooks.splice(index, 1);
        return true;
    }
    getNotebooks() {
        return [...this.notebooks];
    }
    displayInfo() {
        console.log({
            Id: this.Id,
            name: this.name,
            email: this.email,
            Phone: this.Phone,
            age: this.age,
        });
    }
}
exports.User = User;
class Admin extends User {
    constructor(Id, name, email, password, phone, age) {
        super(Id, name, email, password, phone, age);
    }
    manageNotes(action, notebook, note) {
        if (action === "add") {
            notebook.addNote(note);
            return true;
        }
        return notebook.removeNote(note);
    }
    displayInfo() {
        console.log("Admin:");
        super.displayInfo();
    }
}
exports.Admin = Admin;
class Note {
    constructor(Id, title, content, author) {
        this.Id = Id;
        this.title = title;
        this.tittle = title;
        this.content = content;
        this.author = author;
        this.userId = author.Id;
    }
    preview(maxLength = 50) {
        if (this.content.length <= maxLength) {
            return this.content;
        }
        return `${this.content.slice(0, maxLength).trim()}...`;
    }
}
exports.Note = Note;
class NoteBook {
    constructor(Id, title) {
        this.Id = Id;
        this.title = title;
        this.notes = [];
    }
    addNote(note) {
        if (!this.notes.includes(note)) {
            this.notes.push(note);
        }
    }
    removeNote(note) {
        const index = this.notes.indexOf(note);
        if (index === -1) {
            return false;
        }
        this.notes.splice(index, 1);
        return true;
    }
    removeNoteById(Id) {
        const index = this.notes.findIndex((note) => note.Id === Id);
        if (index === -1) {
            return false;
        }
        this.notes.splice(index, 1);
        return true;
    }
    getNotes() {
        return [...this.notes];
    }
}
exports.NoteBook = NoteBook;
class Storage {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index === -1) {
            return false;
        }
        this.items.splice(index, 1);
        return true;
    }
    getAllItems() {
        return [...this.items];
    }
}
exports.Storage = Storage;
