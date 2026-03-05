import NoteCard from "./NoteCard";

function NotesList({ notes, deleteNote, editNote }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onDelete={deleteNote}
          onEdit={editNote}
        />
      ))}

    </div>
  );
}

export default NotesList;