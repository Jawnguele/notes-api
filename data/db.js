// The pretend database. Objects are shared, so a controller can change them in place.
export const db = {
  notes: [
    { id: 1, title: "Buy groceries", body: "Rice, tomatoes and onions", pinned: true, ownerId: null },
    { id: 2, title: "Class notes", body: "A route is a method plus a path", pinned: false, ownerId: null },
    { id: 3, title: "Call the bank", body: "Ask about the account form", pinned: false, ownerId: null },
  ],
  nextNoteId: 4,
  users: [],
  nextUserId: 1,
};
