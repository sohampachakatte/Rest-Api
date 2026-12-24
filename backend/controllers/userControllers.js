let users = require("../data/users");

// get all users
const getUsers = (req, res) => {
  res.status(200).json({
    success: true,
    message: "User fetched Successfully",
    data: users,
  });
};

// get single users

const getUserById = (req, res) => {
  const id = parseInt(req.params.id);

  const user = users.find((user) => (user.id = id));

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "user not found",
    });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
};

// create users

const createUser = (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || age === undefined) {
    return res.status(400).json({
      success: false,
      message: "please provide name , emai and age",
    });
  }

  const newUser = {
    id: users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1,
    name,
    email,
    age,
  };

  users.push(newUser);
  res.status(201).json({
    success: true,
    message: "user created successfully",
    data: newUser,
  });
};

// update user - put
const updateUser = (req, res) => {
  const id = parseInt(req.params.id);

  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  const { name, email, age } = req.body;

  if (!name || !email || age === undefined) {
    return res.status(400).json({
      success: false,
      message: "provide all user fields",
    });
  }

  users[index] = {
    id,
    name,
    email,
    age,
  };

  res.status(200).json({
    success: true,
    message: "User updated Successfully",
    data: users[index],
  });
};

// updae partial user - patch

const patchUser = (req, res) => {
  const id = parseInt(req.params.id);

  const users = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "user not found",
    });
  }

  Object.assign(user, req.body);

  res.status(200).json({
    success: true,
    message: "user partially Updated",
    data: user,
  });
};

const deleteUser = (res, req) => {
  const id = parseInt(req.params.id);

  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }
  const deletedUser = users.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "User deleted Successfully",
    data: deleteUser[0],
  });
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  patchUser,
  deleteUser,
};
