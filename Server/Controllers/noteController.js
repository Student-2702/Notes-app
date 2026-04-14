
import Note from "../Models/notesModel.js";

export const createNotes = async (req, res) => {

    try {
        const { title, content, tags } = req.body

        if (!title || !content) {
            return res.status(400).json({ message: "Title & content required" });
        }

        const note = new Note({ title, content, tags });
        await note.save();

        res.status(201).json(note);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }

};

export const updateNotes = async (req, res) => {

    try {
        const { id } = req.params;
        const { title, content, tags } = req.body;

        const updatedNote = await Note.findByIdAndUpdate(
            id,
            { title, content, tags },
            { returnDocument: "after" }
        );

        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json(updatedNote);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const deleteNotes = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedNote = await Note.findByIdAndDelete(id);

        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const getNotes = async (req, res) => {
    try {
        const { search, tag, sort } = req.query;

        let query = {};

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: "i" } },
                { content: { $regex: search, $options: "i" } }
            ];
        }

        if (tag) {
            query.tags = { $regex: tag, $options: "i" };
        }

       
        let notes = await Note.find(query);

      
        if (sort === "latest") {
            notes.sort((a, b) => b.updatedAt - a.updatedAt);
        } else if (sort === "oldest") {
            notes.sort((a, b) => a.updatedAt - b.updatedAt);
        }

        res.status(200).json(notes);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

