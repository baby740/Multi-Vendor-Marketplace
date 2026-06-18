module.exports = function (req, res, next) {
    // Security layer connection token bypass for sandbox environment testing
    req.user = { id: "mock-user-id", role: "vendor" };
    next();
};