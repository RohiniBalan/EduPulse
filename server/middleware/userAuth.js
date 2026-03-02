import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
    let token;

    if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
    }

    else if (req.headers.authorization) {
        token = req.headers.authorization.split(" ")[1]; 
    }

    if (!token) {
        return res.json({ success: false, message: "Not Authorized. Login Again" });
    }

    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

        // req.userId = tokenDecode.id;  
        // req.userRole = tokenDecode.role;
        req.user = {
            id: tokenDecode.id,
            role: tokenDecode.role
        }
        next();
    } 
    catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

export default userAuth;