# Assignment 14 - TypeScript OOP

## Contents

- `src/models.ts`: implementation of all required classes.
- `src/index.ts`: executable demonstration.
- `UML.md`: UML class diagram and relationship explanations.

## Run

```powershell
npm install
npm start
```

## Requirements covered

- `User` base class with access modifiers and age validation.
- `Admin` inheritance and note-management method.
- `Note` association with its author through `author` and `userId`.
- `NoteBook` composition and note add/remove operations.
- User aggregation with multiple notebooks.
- Generic `Storage<T>` class.
