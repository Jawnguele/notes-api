// The pretend database. Objects are shared, so a controller can change them in place.
export const db = {
  notes: [
    { id: 1, title: "Buy groceries", body: "Rice, tomatoes and onions", pinned: true },
    { id: 2, title: "Class notes", body: "A route is a method plus a path", pinned: false },
    { id: 3, title: "Call the bank", body: "Ask about the account form", pinned: false },
  ],
  nextNoteId: 4,
};
