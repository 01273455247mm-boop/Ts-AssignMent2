# Assignment 14 - UML Class Diagram

```mermaid
classDiagram
    class User {
        +Id: number
        +name: string
        +email: string
        -password: string
        +Phone: string
        #age: number
        +displayInfo(): void
        +addNotebook(notebook: NoteBook): void
        +removeNotebook(notebook: NoteBook): boolean
        +getNotebooks(): readonly NoteBook[]
    }

    class Admin {
        +manageNotes(action, notebook, note): boolean
        +displayInfo(): void
    }

    class Note {
        +Id: number
        +title: string
        +content: string
        +userId: number
        +author: User
        +preview(maxLength): string
    }

    class NoteBook {
        +Id: number
        +title: string
        -notes: Note[]
        +addNote(note: Note): void
        +removeNote(note: Note): boolean
        +removeNoteById(Id: number): boolean
        +getNotes(): readonly Note[]
    }

    class Storage~T~ {
        -items: T[]
        +addItem(item: T): void
        +removeItem(item: T): boolean
        +getAllItems(): readonly T[]
    }

    User <|-- Admin : Inheritance
    User o-- "0..*" NoteBook : Aggregation - owns
    NoteBook *-- "0..*" Note : Composition - contains
    User "1" --> "0..*" Note : Association - authors
```

## Relationship identification

| Relationship | Classes | UML marker |
|---|---|---|
| Inheritance | `Admin` inherits `User` | Hollow triangle `<\|--` |
| Aggregation | `User` owns multiple `NoteBook` objects | Hollow diamond `o--` |
| Composition | `NoteBook` contains `Note` objects | Filled diamond `*--` |
| Association | `Note` references/has an author `User` | Directional arrow `-->` |
