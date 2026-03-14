// import jwt from "jsonwebtoken";

// const authMiddleware = (req, res, next) => {
//   try {
//     // Authorization header check
//     const authHeader = req.headers.authorization;

//     if (!authHeader) {
//       return res.status(401).json({ message: "No token provided" });
//     }

//     // Token extract (Bearer TOKEN)
//     const token = authHeader.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({ message: "Invalid token format" });
//     }

//     // Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Attach user info to request
//     req.user = decoded;

//     next();
//   } catch (error) {
//     return res.status(401).json({ message: "Invalid or expired token" });
//   }
// };


// export default authMiddleware;
// import jwt from "jsonwebtoken";

// const authMiddleware = (req, res, next) => {
//   try {
//     // Authorization header check
//     const authHeader = req.headers.authorization;

//     if (!authHeader) {
//       return res.status(401).json({ message: "No token provided" });
//     }

//     // Token extract (Bearer TOKEN)
//     const token = authHeader.split(" ")[1];

//     if (!token) {
//       return res.status(401).json({ message: "Invalid token format" });
//     }

//     // Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Attach user info to request
//     req.user = decoded;

//     // 👇 YE IMPORTANT ADD KIYA HAI
//     req.userId = decoded.id || decoded._id;

//     next();

//   } catch (error) {
//     console.log(error);
//     return res.status(401).json({ message: "Invalid or expired token" });
//   }
// };

// export default authMiddleware;
import jwt from "jsonwebtoken";

const authMiddleware = (req,res,next)=>{

try{

const authHeader = req.headers.authorization;

if(!authHeader){
return res.status(401).json({message:"No token provided"});
}

const token = authHeader.split(" ")[1];

const decoded = jwt.verify(token,process.env.JWT_SECRET);

req.userId = decoded.id;

next();

}catch(err){

return res.status(401).json({
message:"Invalid or expired token"
});

}

};

export default authMiddleware;