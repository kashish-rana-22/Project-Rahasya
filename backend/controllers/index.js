const {signup,login}=require('./authController')
const {saveGame, loadGame,saveFeedback}=require('./gameController')
const {getDashboard,getPlayerActivity,getAllPlayers,deletePlayer,getAllFeedbacks,getAdminProfile,updateAdminProfile}=require('./adminController')
const {getChapters,addChapter,updateChapter,deleteChapter}=require('./chapterController.js')
module.exports={signup,login,saveGame,loadGame,getDashboard,getPlayerActivity,getAllPlayers,deletePlayer,saveFeedback,getAdminProfile,updateAdminProfile,getAllFeedbacks,getChapters,addChapter,updateChapter,deleteChapter}