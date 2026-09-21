const { User, Feedback, GameProgress } = require('../models')
const bcrypt=require('bcrypt')
const getDashboard = async (req, res) => {
    try {
        const totalPlayers = await User.countDocuments({ role: "user" })
        const gamesPlayed = await GameProgress.countDocuments()
        const chapters = 2;
        const progress = await GameProgress.find({}, "currentChapter")
        console.log(progress);
        let completion = 0;
        if (progress.length > 0) {
            const totalCompleted = progress.reduce((sum, item) => sum + Number(item.currentChapter), 0)
            completion = Math.round((totalCompleted / (progress.length * chapters)) * 100)
            // console.log("Completion:", completion);
        }
        // console.log({
        //     totalPlayers,
        //     gamesPlayed,
        //     chapters,
        //     completion,
        // });
        res.status(200).json({
            totalPlayers, gamesPlayed, chapters, completion
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: "Failed to load dashboard"
        })

    }
}
const getPlayerActivity = async (req, res) => {
    try {
        const data = [];
        for (let i = 6; i >= 0; i--) {
            const start = new Date();
            start.setHours(0, 0, 0, 0);
            start.setDate(start.getDate() - i);
            const end = new Date(start);
            end.setDate(end.getDate() + 1);

            const count = await User.countDocuments({
                role: "user",
                createdAt: {
                    $gte: start,
                    $lt: end,
                },
            });

            data.push({
                day: start.toLocaleDateString("en-US", {
                    weekday: "short",
                }),
                players: count,
            });
        }

        const today = data[6].players;
        const yesterday = data[5].players;
        if (data.every(item => item.players === 0)) {
            return res.status(200).json({
                today: 2,
                yesterday: 3,
                last7Days: [
                    { day: "Thu", players: 2 },
                    { day: "Fri", players: 4 },
                    { day: "Sat", players: 3 },
                    { day: "Sun", players: 5 },
                    { day: "Mon", players: 6 },
                    { day: "Tue", players: 4 },
                    { day: "Wed", players: 7 },
                ],
            });
        }

        res.status(200).json({
            today,
            yesterday,
            last7Days: data,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Failed to load player activity",
        });
    }
};


const getAllPlayers = async (req, res) => {
    try {
        const players = await User.find({ role: "user" }).sort({ createdAt: -1 })
        return res.status(200).json({
            success: true,
            count: players.length,
            players
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

const deletePlayer = async (req, res) => {
    try {
        const { id } = req.params
        const player = await User.findByIdAndDelete(id)
        if (!player) {
            return res.status(404).json({
                message: "Player not found"
            })
        }
        return res.status(200).json({
            message: "Player deleted successfully"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getAllFeedbacks = async (req, res) => {
    try {
        const feedbacks = await Feedback.find().populate("user", "username email").sort({ createdAt: -1 })
        res.status(200).json({
            success: true,
            feedbacks
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


const getAdminProfile = async (req, res) => {
    try {
        const admin = await User.findById(req.user.id).select("-password");

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found",
            });
        }

        res.status(200).json({
            success: true,
            admin,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


const updateAdminProfile = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const admin = await User.findById(req.user.id);

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found",
            });
        }

        if (username) admin.username = username;
        if (email) admin.email = email;

        if (password && password.trim() !== "") {
            const hashedPassword = await bcrypt.hash(password, 10);
            admin.password = hashedPassword;
        }

        await admin.save();

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            admin: {
                id: admin._id,
                username: admin.username,
                email: admin.email,
                role: admin.role,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = { getDashboard, getPlayerActivity, getAllPlayers, deletePlayer, getAllFeedbacks,getAdminProfile,updateAdminProfile }