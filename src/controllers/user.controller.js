const connectDB = require("../config/db");



// FOLLOW USER

exports.followUser = async(req,res)=>{

try{

    const db = await connectDB();


    const followerId = req.user.id;

    const followingId = req.params.id;



    if(followerId == followingId){

        return res.status(400).json({
            message:"Cannot follow yourself"
        });

    }


    const exists = await db.get(
        `
        SELECT * FROM follows
        WHERE followerId=? 
        AND followingId=?
        `,
        [
            followerId,
            followingId
        ]
    );


    if(exists){

        return res.status(400).json({
            message:"Already following user"
        });

    }



    await db.run(

        `
        INSERT INTO follows
        (followerId,followingId)

        VALUES (?,?)
        `,

        [
            followerId,
            followingId
        ]

    );


    res.json({
        message:"Followed successfully"
    });


}
catch(error){

    res.status(500).json({
        error:error.message
    });

}

};




// UNFOLLOW


exports.unfollowUser = async(req,res)=>{


try{


    const db = await connectDB();


    await db.run(

        `
        DELETE FROM follows

        WHERE followerId=?
        AND followingId=?
        `,

        [
            req.user.id,
            req.params.id
        ]

    );


    res.json({
        message:"Unfollowed successfully"
    });



}
catch(error){

    res.status(500).json({
        error:error.message
    });

}


};



// GET FOLLOWERS


exports.getFollowers = async(req,res)=>{


try{


const db = await connectDB();



const followers = await db.all(

`
SELECT 
users.id,
users.name,
users.email

FROM follows

JOIN users

ON users.id = follows.followerId


WHERE follows.followingId=?

`,

[req.params.id]

);



res.json(followers);



}
catch(error){

res.status(500).json({
    error:error.message
});

}


};