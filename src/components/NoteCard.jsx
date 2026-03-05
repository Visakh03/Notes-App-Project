import { useState } from "react";

function NoteCard({ note, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(note.text);

  const handleSave = () => {
    onEdit(note.id, text);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex flex-col space-y-3">

      {isEditing ? (
        <textarea
          className="border rounded-lg p-2"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      ) : (
        <p className="text-gray-800">{note.text}</p>
      )}

      <div className="flex gap-2">

        {isEditing ? (
          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-3 py-1 rounded-md"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-500 text-white px-3 py-1 rounded-md"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => onDelete(note.id)}
          className="bg-red-500 text-white px-3 py-1 rounded-md"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default NoteCard;