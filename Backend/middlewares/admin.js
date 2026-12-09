import jwt from "jsonwebtoken"


function adminMiddleware(req, res, next) {
  const token = req.headers.token;
  const decodedToken = jwt.verify(token, process.env.JWT_SECRET)

  if (!decodedToken) {
    res.status.json({
      message: "invalid credentials"
    })
  } else {
    req.adminId = decodedToken.id;
    res.status.json({
      message: "Done",
    })
    next();
  }
}

export {adminMiddleware}