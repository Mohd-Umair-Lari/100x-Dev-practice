const jwt = require("jsonwebtoken");
const secret = "course";

function auth(req, res, next) {
    const token = req.headers.authorization;

    const response = (() => { try { return jwt.verify(token, secret); } catch (e) { return null; } })();

    if (response) {
        req.userId = response.id;
        next();
    } else {
        res.status(403).json({
            message: "Incorrect creds"
        })
    }
}

module.exports = {
    auth,
    secret,
    jwt
}