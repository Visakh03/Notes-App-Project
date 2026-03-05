import { useState, useEffect } from "react";
import NoteInput from "./components/NoteInput";
import NotesList from "./components/NotesList";

export default function App() {
  const [notes, setNotes] = useState([]);

  // Load saved notes
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  // Save notes when state changes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (text) => {
    if (!text.trim()) return;

    const newNote = {
      id: Date.now(),
      text: text,
    };

    setNotes((prev) => [...prev, newNote]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const editNote = (id, newText) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, text: newText } : note
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans">

      {/* Header */}
      <header className="bg-black text-white p-6 shadow-md">
        <h1 className="text-2xl font-semibold">Notes App</h1>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        <NoteInput addNote={addNote} />
        <NotesList
          notes={notes}
          deleteNote={deleteNote}
          editNote={editNote}
        />
      </main>

    </div>
  );
}