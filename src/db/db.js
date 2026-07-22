const mongoose = require('mongoose');


async function connectDB() {
  await mongoose.connect("mongodb+srv://yt-admin:7TxHd339VBPnNVgR@backend-sherian-01.kyeglmx.mongodb.net/halley");

  console.log("MongoDB connected");
}

module.exports = connectDB