import users from "../models/userModel.js";


export const getAllUsers = (req, res) => {
  res.json(users);
};


export const getUserById = (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  user ? res.json(user) : res.status(404).json({ message: "User not found" });
};
