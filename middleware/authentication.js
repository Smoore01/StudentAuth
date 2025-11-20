const jwt = require("jsonwebtoken");

const authToken = async (req, res, next) => {
    const authHeader = req.headers.authorization
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, msg: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const payload = jwt.verify(token, process.env.jwt_secret);

        req.user = {
            UserId: payload.userId,
            firstname: payload.firstname
        };

        next();
    } catch (error) {
        return res.status(403).json({ success: false, msg: 'Forbidden' });
    }
};

module.exports = authToken

