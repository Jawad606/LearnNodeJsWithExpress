//  insert user
import CryptoJS from "crypto-js";
import { UserRepository } from "../repository/user.repository.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";

export const insertUser = async (req) => {
  try {
    const userData = req.body;
    const encryptedPassword = CryptoJS.AES.encrypt(
      userData.password,
      process.env.SECRET_KEY
    ).toString();
    userData.password = encryptedPassword;

    const result = await new UserRepository().insertUser(userData);
    const token = generateAccessToken(result);
    const refreshToeken = generateRefreshToken(result);
    return { result, token, refreshToeken };
  } catch (error) {
    throw error;
  }
};
