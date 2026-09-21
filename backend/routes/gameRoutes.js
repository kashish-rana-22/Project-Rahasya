const express=require('express')
const router=express.Router()
const {saveGame,loadGame,saveFeedback}=require('../controllers')
const {authMiddleware}=require('../middleware')

router.post("/save",authMiddleware,saveGame)
router.get("/load",authMiddleware,loadGame)

router.post("/feedback",authMiddleware,saveFeedback)

module.exports=router