const express = require('express');
const noteModel = require("./models/note.model");

const app = express();
app.use(express.json());

/* note = {title, description} */

app.post("/notes", async (req, res) => {
    
  const data = req.body
  noteModel.create({
    title: data.title,
    description: data.description
  })

  res.status(201).json({
    message: "Note created successfully"
  })

})


app.get("/notes", async (req, res) => {

  const notes = await noteModel.findOne({

    title: "test_title_4"

  })

  res.status(200).json({
    message: "Notes fetched successfully",
    notes: notes
  })

})

module.exports = app;
