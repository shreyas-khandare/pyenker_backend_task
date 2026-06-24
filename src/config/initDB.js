const connectDB = require("./db");


const initDB = async () => {

    const db = await connectDB();


    await db.exec(`

        CREATE TABLE IF NOT EXISTS users (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            name TEXT NOT NULL,

            email TEXT UNIQUE NOT NULL,

            password TEXT NOT NULL,

            createdAt DATETIME DEFAULT CURRENT_TIMESTAMP

        );


        CREATE TABLE IF NOT EXISTS follows (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            followerId INTEGER NOT NULL,

            followingId INTEGER NOT NULL,


            UNIQUE(followerId, followingId),


            FOREIGN KEY(followerId) 
            REFERENCES users(id),


            FOREIGN KEY(followingId)
            REFERENCES users(id)

        );

    `);


    console.log("Tables created");

};


module.exports = initDB;