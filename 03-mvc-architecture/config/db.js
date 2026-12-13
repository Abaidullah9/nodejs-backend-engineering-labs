
const mongoose = require('mongoose');
async function connectDB() {
    try {
        await mongoose.connect('mongodb://localhost:27017/mydb');
        console.log('DB Connected');
    } catch (err) {
        console.log(err);
    }
}
module.exports = { connectDB }