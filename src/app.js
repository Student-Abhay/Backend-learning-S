const express = require('express');
const multer = require('multer');
const postModel = require('./models/post.module');
const uploadFile = require("./services/storage.service")

const app = express();
app.use(express.json());


const upload = multer({ storage: multer.memoryStorage() })



/* note = {title, description} */
/*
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
*/



/* post = {image, caption} */
app.post('/create-post', upload.single("image"), async (req, res) => {

  console.log(req.body);
  console.log(req.file);

  const result = await uploadFile(req.file.buffer)

  const post = await postModel.create({
    image: result.url,
    caption: req.body.caption
  })


  return res.status(201).json({
    message: "Post created successfully",
    post
  })
})

module.exports = app;
