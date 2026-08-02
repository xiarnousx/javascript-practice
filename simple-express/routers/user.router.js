import express from "express";
import db from '../db/index.js';
import { User } from '../models/user.model.js';

export const router = express.Router();

router.get('/',  (req, res) => {
    res.status(200).json({ data: User.find() });
});

// Get /users/:id

router.get('/:id', (req, res) => {
    res.status(200).json({data: User.find(req.params.id)});
});

// POST /users
router.post('/', async (req, res) => {
    const payload = req.body;
    const userObj = new User(payload.name, payload.age);
    db.data.locations.push(userObj.toJSON());

    await db.write();

    res.status(201).json({ data: userObj.toJSON() });
});

// PUT /users/:id

router.put('/:id', async (req, res) => {
    const index = db.data.users.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({message: "User not found"});
    }

    db.data.users[index] = {...db.data.users[index], ...req.body};

    await db.write();

    res.status(200).json({data: db.data.users[index]});
});

// DELETE /users/:id
router.delete('/:id', async (req, res) => {
    const index = db.data.users.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({message: "User not found"});
    }

    db.data.users.splice(index, 1);

    await db.write();

    return res.status(200).json({message: "User deleted"});
});

