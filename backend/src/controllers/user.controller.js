const User = require('../../models/User');

const createUser = async (req, res) => {
  try {
    // 1. Get data from body
    const data = req.body;
    
    // 2. Validate data (middleware handles validation)

    // 3. Create user in database
    const newUser = new User({
      firstName: data.firstName,
      lastName: data.lastName,
      category: data.category || 'user'
    });

    const savedUser = await newUser.save();

    // 4. Return success response
    return res.status(201).json({ message: 'User created successfully', data: savedUser });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ message: 'Internal server error. Please try again later.' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    return res.status(200).json({ message: 'Users fetched successfully', data: users });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ message: 'Internal server error. Please try again later.' });
  }
};

const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.status(200).json({ message: 'User fetched successfully', data: user });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ message: 'Internal server error. Please try again later.' });
  }
};

const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body;
    const updatedUser = await User.findByIdAndUpdate(id, data, { new: true });
    if (!updatedUser) return res.status(404).json({ message: 'User not found' });
    return res.status(200).json({ message: 'User updated successfully', data: updatedUser });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ message: 'Internal server error. Please try again later.' });
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) return res.status(404).json({ message: 'User not found' });
    return res.status(200).json({ message: 'User deleted successfully', data: deletedUser });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ message: 'Internal server error. Please try again later.' });
  }
};

module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser };
