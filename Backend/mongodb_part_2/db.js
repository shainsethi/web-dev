const mongoose = require("mongoose");

const url = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/mongoose_lessons";

const connect = () => mongoose.connect(url, { serverSelectionTimeoutMS: 5000 });

module.exports = connect;
