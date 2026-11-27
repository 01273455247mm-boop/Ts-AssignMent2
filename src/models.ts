export class User {
  public readonly Id: number;
  public name: string;
  public email: string;
  public Phone: string;
  protected _age: number;
  private Password: string;
  private readonly notebooks: NoteBook[] = [];

  constructor(
    Id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    this.Id = Id;
    this.name = name;
    this.email = email;
    this.Phone = phone;
    this.Password = password;
    this._age = 0;
    this.age = age;
  }

  public get age(): number {
    return this._age;
  }

  public set age(value: number) {
    if (!Number.isInteger(value) || value < 18 || value > 60) {
      throw new Error("Age must be a whole number between 18 and 60.");
    }
    this._age = value;
  }

  public getPassword(): string {
    return this.Password;
  }

  public setPassword(newPassword: string): void {
    if (newPassword.trim().length < 6) {
      throw new Error("Password must contain at least 6 characters.");
    }
    this.Password = newPassword;
  }

  public addNotebook(notebook: NoteBook): void {
    if (!this.notebooks.includes(notebook)) {
      this.notebooks.push(notebook);
    }
  }

  public removeNotebook(notebook: NoteBook): boolean {
    const index = this.notebooks.indexOf(notebook);
    if (index === -1) {
      return false;
    }
    this.notebooks.splice(index, 1);
    return true;
  }

  public getNotebooks(): readonly NoteBook[] {
    return [...this.notebooks];
  }

  public displayInfo(): void {
    console.log({
      Id: this.Id,
      name: this.name,
      email: this.email,
      Phone: this.Phone,
      age: this.age,
    });
  }
}

export class Admin extends User {
  constructor(
    Id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    super(Id, name, email, password, phone, age);
  }

  public manageNotes(action: "add" | "remove", notebook: NoteBook, note: Note): boolean {
    if (action === "add") {
      notebook.addNote(note);
      return true;
    }
    return notebook.removeNote(note);
  }

  public displayInfo(): void {
    console.log("Admin:");
    super.displayInfo();
  }
}

export class Note {
  public readonly Id: number;
  public title: string;
  public tittle: string;
  public content: string;
  public readonly userId: number;
  public readonly author: User;

  constructor(Id: number, title: string, content: string, author: User) {
    this.Id = Id;
    this.title = title;
    this.tittle = title;
    this.content = content;
    this.author = author;
    this.userId = author.Id;
  }

  public preview(maxLength = 50): string {
    if (this.content.length <= maxLength) {
      return this.content;
    }
    return `${this.content.slice(0, maxLength).trim()}...`;
  }
}

export class NoteBook {
  private readonly notes: Note[] = [];

  public constructor(public readonly Id: number, public title: string) {}

  public addNote(note: Note): void {
    if (!this.notes.includes(note)) {
      this.notes.push(note);
    }
  }

  public removeNote(note: Note): boolean {
    const index = this.notes.indexOf(note);
    if (index === -1) {
      return false;
    }
    this.notes.splice(index, 1);
    return true;
  }

  public removeNoteById(Id: number): boolean {
    const index = this.notes.findIndex((note) => note.Id === Id);
    if (index === -1) {
      return false;
    }
    this.notes.splice(index, 1);
    return true;
  }

  public getNotes(): readonly Note[] {
    return [...this.notes];
  }
}

export class Storage<T> {
  private readonly items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public removeItem(item: T): boolean {
    const index = this.items.indexOf(item);
    if (index === -1) {
      return false;
    }
    this.items.splice(index, 1);
    return true;
  }

  public getAllItems(): readonly T[] {
    return [...this.items];
  }
}
