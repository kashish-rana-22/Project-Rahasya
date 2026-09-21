const express=require('express')
const router=express.Router()

const { getAllPlayers,deletePlayer,getAllFeedbacks,getDashboard, getPlayerActivity,getChapters,addChapter,updateChapter,deleteChapter, getAdminProfile, updateAdminProfile } = require("../controllers");
const {authMiddleware,isAdmin}=require('../middleware')

router.get('/dashboard',authMiddleware,isAdmin,getDashboard)
router.get('/player-activity',authMiddleware,isAdmin,getPlayerActivity)

router.get('/players',authMiddleware,isAdmin,getAllPlayers)
router.delete('/player/:id',authMiddleware,isAdmin,deletePlayer)

router.get("/chapters", authMiddleware, isAdmin, getChapters);

router.post("/chapters", authMiddleware, isAdmin, addChapter);
router.put("/chapters/:id", authMiddleware, isAdmin, updateChapter);
router.delete("/chapters/:id", authMiddleware, isAdmin, deleteChapter);
router.get('/feedbacks',authMiddleware,isAdmin,getAllFeedbacks)

router.get('/profile',authMiddleware,isAdmin,getAdminProfile)
router.put('/profile',authMiddleware,isAdmin,updateAdminProfile)

module.exports=router