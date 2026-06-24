const express = require("express");

const router = express.Router();


const protect = require("../middleware/auth.middleware");


const {

followUser,

unfollowUser,

getFollowers

}=require("../controllers/user.controller");



router.post(
    "/:id/follow",
    protect,
    followUser
);


router.delete(
    "/:id/follow",
    protect,
    unfollowUser
);



router.get(
    "/:id/followers",
    getFollowers
);



module.exports = router;