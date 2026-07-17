const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(
            "mongodb+srv://kashif_6833_db:%40kashif12345@cluster0345.azatq8d.mongodb.net/college?retryWrites=true&w=majority&appName=Cluster0345"
        );

        console.log("✅ Database connected successfully");
    } catch (err) {
        console.log("❌ MongoDB Error:", err.message);
    }
}

module.exports = connectDB;