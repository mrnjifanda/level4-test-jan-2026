const User = require('../models/user');

const createUser = async (req, res) => {
	try {
		const { firstName, lastName, category } = req.body;
		const user = new User({ firstName, lastName, category });
		await user.save();
		res.status(201).json({
            message: "User registered successfully !!!"
        });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const getUsers = async (req, res) => {
	try {
		const users = await User.find().sort({ createdAt: -1 });
		res.json(users);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const getUserById = async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		if (!user) return res.status(404).json({ error: 'User not found' });
		res.json(user);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const updateUser = async (req, res) => {
	try {
		const updates = req.body;
		const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
		if (!user) return res.status(404).json({ error: 'User not found' });
		res.json(user);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

const deleteUser = async (req, res) => {
	try {
		const user = await User.findByIdAndDelete(req.params.id);
		if (!user) return res.status(404).json({ error: 'User not found' });
		res.json({ message: 'User deleted' });
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};

module.exports = { createUser, getUsers, getUserById, updateUser, deleteUser };
