const bcrypt = require("bcrypt");

const connectDB = require("../config/db");

const generateToken = require("../utils/generateToken");


// REGISTER

exports.register = async(req,res)=>{

    try{

        const {name,email,password}=req.body;


        const db = await connectDB();


        const existingUser = await db.get(
            "SELECT * FROM users WHERE email=?",
            [email]
        );


        if(existingUser){

            return res.status(400).json({
                message:"User already exists"
            });

        }


        const hashedPassword = await bcrypt.hash(password,10);


        const result = await db.run(

            `
            INSERT INTO users(name,email,password)
            VALUES(?,?,?)
            `,

            [
                name,
                email,
                hashedPassword
            ]

        );


        const token = generateToken(result.lastID);


        res.status(201).json({

            token

        });


    }
    catch(error){

        res.status(500).json({
            error:error.message
        });

    }

};



// LOGIN


exports.login = async(req,res)=>{

    try{


        const {email,password}=req.body;


        const db = await connectDB();


        const user = await db.get(

            "SELECT * FROM users WHERE email=?",

            [email]

        );


        if(!user){

            return res.status(400).json({
                message:"Invalid credentials"
            });

        }



        const isMatch = await bcrypt.compare(
            password,
            user.password
        );


        if(!isMatch){

            return res.status(400).json({
                message:"Invalid credentials"
            });

        }



        const token = generateToken(user.id);



        res.json({

            token

        });



    }
    catch(error){

        res.status(500).json({
            error:error.message
        });

    }


};