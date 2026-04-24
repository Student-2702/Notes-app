import mongoose from "mongoose";
import React from "react";


const notesSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    tags: [String]

}, { timestamps: true });

const Note = mongoose.model("Note", notesSchema);

export default Note;
