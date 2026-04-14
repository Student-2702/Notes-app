import { useState, useEffect } from "react";

function NoteForm({ onSubmit, editNote, seteditNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title || "");
      setContent(editNote.content || "");
      setTags(editNote.tags?.join(",") || "");
    }
  }, [editNote]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      title,
      content,
      tags: tags.split(",").map((t) => t.trim()),
    };

    onSubmit(data);
    setTitle("");
    setContent("");
    setTags("");
  };
  return (
    <>

      <p className = "font-[Poppins] text-center py-10 text-xl md:text-3xl font-semibold ">Note Management System</p>
      <form onSubmit={handleSubmit} className="font-[Poppins] mx-12 flex flex-col md:flex-row  gap-4 lg:gap-6">
        <input
          type = "text"
          className = "focus:outline-none border-white border rounded-md p-3"
          required
          name="title"
          placeholder="Enter Note Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type= "text"
          className = " focus:outline-none border-white border rounded-md p-3"
          required
          name="content"
          placeholder="Enter Note Content...."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <input className = "focus:outline-none border-white border rounded-md p-3"
          type = "text"
          required
          name="tags"
          placeholder="Enter Note Tags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />

        <button className = "border-2 border-white w-30 py-2 rounded-md hover:bg-white hover:text-black transition-all duration-300">{editNote ? "Update Note" : "Add Note"}</button>
      </form>
    </>
  );
}

export default NoteForm;
