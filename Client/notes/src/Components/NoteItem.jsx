function NoteItem({ note, onEdit, onDelete }) {
  return (
    <div className="font-[Poppins] border-2 border-white p-4 flex flex-col  gap-2 rounded-md my-10 hover:scale-105 transition duration-00" >
      <p>
        <span className="font-semibold text-lg"> Title : </span>
        {note.title}
      </p>
      <p>
       
        <span className="font-semibold text-lg">Content : </span>
        {note.content}
      </p>
      <p>
       
        <span className="font-semibold text-lg">Tags : </span>
        {note.tags.join(", ")}
      </p>
      <p>
        
        <span className="font-semibold text-lg">Updated : </span>
        {new Date(note.updatedAt).toLocaleString()}
      </p>

      <div className = "flex gap-4 pt-4">
        <button className = "border-2 border-white w-25 py-2 rounded-md hover:bg-white hover:text-black transition-all duration-300 " onClick={() => onEdit(note)}>Edit</button>
        <button className = "border-2 border-white w-25 py-2 rounded-md hover:bg-white hover:text-black transition-all duration-300" onClick={() => onDelete(note._id)}>Delete</button>
      </div>
    </div>
  );
}

export default NoteItem;
