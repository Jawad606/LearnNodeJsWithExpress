import User from "../models/user.schema.js";

export class UserRepository {
  async insertUser(userData) {
    try {
      const user = new User(userData);
      const result = await user.save();
      return result;
    } catch (error) {
      throw error;
    }
  }
}
