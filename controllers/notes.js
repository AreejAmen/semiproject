const { NoteData } = require("../models/note");
const { getCurrentUser } = require("../utiles/auth"); //


const GetAllNotes = async (req, res) => {
  try {
    const current = await getCurrentUser(req, res);
    if (!current) return;

    const notes = await NoteData.find({ ownerUsername: current.user.username });
    return res.json(notes);
  } catch (err) {
    console.error("GetAllNotes error:", err);
    return res.status(500).json({ error: "Server error in GetAllNotes" });
  }
};


const GetNoteById = async (req, res) => {
  try {
    const current = await getCurrentUser(req, res);
    if (!current) return;

    const note = await NoteData.findOne({
      _id: req.params.id,
      ownerUsername: current.user.username,
    });
    if (!note) return res.status(404).json({ error: "Note not found" });
    return res.json(note);
  } catch (err) {
    console.error("GetNoteById error:", err);
    return res.status(500).json({ error: "Server error in GetNoteById" });
  }
};


const AddNote = async (req, res) => {
  try {
    const current = await getCurrentUser(req, res);
    if (!current) return;

    const { title, content, category } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required" });
    }

    const newNote = new NoteData({
      title,
      content,
      category: category || null,
      ownerUsername: current.user.username, 
    });

    await newNote.save();
    return res.status(201).json(newNote);
  } catch (err) {
    console.error("AddNote error:", err);
    return res.status(500).json({ error: "Server error in AddNote" });
  }
};


const UpdateNote = async (req, res) => {
  try {
    const current = await getCurrentUser(req, res);
    if (!current) return;

    const updatedNote = await NoteData.findOneAndUpdate(
      { _id: req.params.id, ownerUsername: current.user.username },
      req.body,
      { new: true }
    );

    if (!updatedNote) return res.status(404).json({ error: "Note not found" });
    return res.json(updatedNote);
  } catch (err) {
    console.error("UpdateNote error:", err);
    return res.status(500).json({ error: "Server error in UpdateNote" });
  }
};


const UpdateNoteWithOneThing = async (req, res) => {
  try {
    const current = await getCurrentUser(req, res);
    if (!current) return;

    const updatedNote = await NoteData.findOneAndUpdate(
      { _id: req.params.id, ownerUsername: current.user.username },
      req.body,
      { new: true }
    );

    if (!updatedNote) return res.status(404).json({ error: "Note not found" });
    return res.json(updatedNote);
  } catch (err) {
    console.error("UpdateNoteWithOneThing error:", err);
    return res.status(500).json({ error: "Server error in UpdateNoteWithOneThing" });
  }
};


const DeleteNote = async (req, res) => {
  try {
    const current = await getCurrentUser(req, res);
    if (!current) return;

    const deletedNote = await NoteData.findOneAndDelete({
      _id: req.params.id,
      ownerUsername: current.user.username,
    });

    if (!deletedNote) return res.status(404).json({ error: "Note not found" });
    return res.json({ message: "Note deleted successfully" });
  } catch (err) {
    console.error("DeleteNote error:", err);
    return res.status(500).json({ error: "Server error in DeleteNote" });
  }
};

module.exports = {
  GetAllNotes,
  GetNoteById,
  AddNote,
  UpdateNote,
  UpdateNoteWithOneThing,
  DeleteNote,
};