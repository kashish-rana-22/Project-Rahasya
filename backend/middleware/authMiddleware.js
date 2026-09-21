const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    console.log("AuthMiddleware running")
    console.log(req.headers.authorization)
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({message: "No token"});
        }
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid Token"
        });
    }
};

module.exports = authMiddleware;