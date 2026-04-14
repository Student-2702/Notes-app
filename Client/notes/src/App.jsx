import { useState, useEffect } from "react";
import {
  createNote,
  fetchNotes,
  deleteNotes,
  updateNotes,
} from "./Api/notesApi.js";

import NoteForm from "./Components/NoteForm";
import Filters from "./Components/Filters";
import NotesLists from "./Components/NotesLists";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    tag: "",
    sort: "",
  });
  const [editNote, seteditNote] = useState(null);

  const getNotes = async () => {
    const res = await fetchNotes(filters.search, filters.tag, filters.sort);
    setNotes(res.data);
  };

  useEffect(() => {
    getNotes();
  }, [filters]);

  const handleSubmit = async (data) => {
    if (editNote) {
      await updateNotes(editNote._id, data);
      seteditNote(null);
    } else {
      await createNote(data);
    }
    getNotes();
  };

  const handleDelete = async (id) => {
    await deleteNotes(id);
    getNotes();
  };

  return (
    <>
      <NoteForm
        onSubmit={handleSubmit}
        editNote={editNote}
        seteditNote={seteditNote}
      />

      <Filters filters={filters} setFilters={setFilters} />
      <NotesLists notes={notes} onEdit={seteditNote} onDelete={handleDelete} />
    </>
  );
}

export default App;
