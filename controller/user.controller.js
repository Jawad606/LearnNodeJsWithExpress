import * as UserService from "../service/user.service.js";

// insert user
export const insertUser = async (req, res) => {
  try {
    const { result, token, refreshToeken } = await UserService.insertUser(req);
    
    // Set access token in httpOnly cookie (expires in 15 minutes)
    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000 // 15 minutes
    });
    
    // Set refresh token in httpOnly cookie (expires in 7 days)
    res.cookie("refreshToken", refreshToeken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
    
    res.success({ user: result }, "User inserted successfully", 201);
  } catch (error) {
    res.error(error.message, "Error inserting user", 500);
  }
};
