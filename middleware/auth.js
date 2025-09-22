import jwt from "jsonwebtoken";

function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(401).json({ message: "Token não fornecido" });
  }

  try {
    const decoded = jwt.verify(token, "secreta123");
    
    req.user = decoded;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido" });
  }
}

export default authMiddleware;