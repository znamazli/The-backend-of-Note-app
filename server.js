require("dotenv").config()
const express = require("express");
const mongoose=require("mongoose");
const Note=require("./models/mynote");
const app=express();
const port = process.env.PORT || 8080;
app.use(express.json());
mongoose.connect(process.env.MONGO_URI)
      .then(() => console.log("MongoDB-yə uğurla qoşuldu"))
      .catch((err) => console.error("MongoDB qoşulma xətası:",err));
app.get("/",(req,res)=> {
    res.send("Server işləyir");
})

app.listen(port, () => {
    console.log(`Server ${port} portunda işləyir`);
})

app.post("/api/notes",async (req,res) => {
    try {
        const newNote= new Note(req.body);
        const savedNote = await newNote.save();
        res.status(201).json(savedNote);
    }
    catch (err) {
        res.status(400).json({message: err.message})
    }
});

app.get("/api/notes", async (req,res) => {
    try {
        const notes= await Note.find();
        res.status(200).json(notes);
    }
    catch (err) {
        res.status(500).json({message: err.message})
    }
})

app.get("/api/notes/:id", async (req,res)=> {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({message: "Qeyd tapilmadi"})
        }
        res.status(200).json(note);
    } 
    catch (err) {
        res.status(500).json({message: err.message})
    }
})

app.put("/api/notes/:id", async (req, res) => {
  try {
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedNote) {
      return res.status(404).json({ message: "Qeyd tapılmadı" });
    }
    res.status(200).json(updatedNote);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.delete("/api/notes/:id", async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) {
      return res.status(404).json({ message: "Qeyd tapılmadı" });
    }
    res.status(200).json({ message: "Qeyd uğurla silindi" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});