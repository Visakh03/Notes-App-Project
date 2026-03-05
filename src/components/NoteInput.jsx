import { useState } from "react";

function NoteInput({ addNote }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;

    addNote(text);
    setText("");
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex gap-3">

      <input
        type="text"
        placeholder="Write a note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
      />

      <button
        onClick={handleAdd}
        className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
      >
        Add
      </button>

    </div>
  );
}

export default NoteInput;