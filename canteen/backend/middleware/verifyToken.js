module.exports = (req, res, next) => {
    // In a full production implementation, this would verify a JWT or session token.
    // For now, we will extract the username from headers or fallback to a default user.
    const authHeader = req.headers.authorization;
    let username = "admin"; // default fallback for local development

    if (authHeader && authHeader.startsWith("Bearer ")) {
        username = authHeader.split(" ")[1];
    } else if (req.headers["x-username"]) {
        username = req.headers["x-username"];
    }

    req.user = { username };
    next();
};
