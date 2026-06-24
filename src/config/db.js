const sqlite3 = require("sqlite3");
const { open } = require("sqlite");


const connectDB = async () => {

    const db = await open({
        filename: "./database.sqlite",
        driver: sqlite3.Database
    });


    console.log("SQLite connected");

    return db;
};


module.exports = connectDB;