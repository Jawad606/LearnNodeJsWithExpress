export const authorizedRole = (roles) => {
  return (req, res, next) => {
    console.log("User Role:", req.user ? req.user.role : "No user info");
    if (!req.user || !roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ message: "Forbidden: You don't have enough permissions" });
    }
    next();
  };
};
