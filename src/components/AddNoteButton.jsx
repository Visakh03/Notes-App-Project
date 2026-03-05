function AddNoteButton({ addNote }) {
  return (
    <button
      onClick={addNote}
      className="bg-black text-white px-5 py-2 rounded-lg shadow-md hover:bg-gray-800 transition"
    >
      Add Note
    </button>
  );
}

export default AddNoteButton;