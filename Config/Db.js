const { default: mongoose } = require("mongoose");
const dotenv = require("dotenv").config();

async function DB() {
    try {
       await mongoose.connect(process.env.MONGO_URI);
       console.log("DB is connected"); 
    } catch (error) {
        console.log(error);
        console.log("Db connnection fild");
    }
}


module.exports = DB;