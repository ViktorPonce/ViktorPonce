// check the role of the user
export const authorize = (...roles) => (req, res, next) => {

    // if the user's role doesn't allow operation, return 403
    if (!roles.includes(req.user.role)){
        return res.status(403).json( {
            message: "Access Denied"
        })
    }

    next();
}