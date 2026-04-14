import NoteItem from "./NoteItem";

function NotesList({ notes, onEdit, onDelete }) {
  return (
    <div className = "m-12 ">
      {notes.map((note) => (
        <NoteItem
          key={note._id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default NotesList;