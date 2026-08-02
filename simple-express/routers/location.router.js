import express from "express";
import db from '../db/index.js';
import { Location } from '../models/location.model.js'; 

export const router = express.Router();

router.get('/', (req, res) => {
    return res.status(200).json({ data: db.data.locations });
});

router.get('/:id', (req, res) => {
    return res.status(200).json({data: db.data.locations.find((item) => item.id === req.params.id)});
});

router.post('/', async (req, res) => {
    const {lat, lng, userId } = req.body;
    const locObj = new Location(lat, lng, userId);

    db.data.locations.push(locObj.toJSON())
    await db.write();

    res.status(201).json({ data: locObj.toJSON() });
});

router.put('/:id', async (req, res) => {
    const location = db.data.locations.find((item) => item.id === req.params.id);
    const lat = req.body?.lat || false;;
    const lng = req.body?.lng || false;

    let updateLat = location.lat;
    let updateLng = location.lng;
    const userId = location.userId;

    if (lat) {
        updateLat = lat
    }

    if (lng) {
        updateLng = lng;
    }

    const locObj = new Location(updateLat, updateLng, userId);

    const index = db.data.locations.findIndex((item) => item.id === req.params.id);
    db.data.locations[index] = locObj.toJSON();
    await db.write();

    return res.status(200).json({data: locObj.toJSON()});
});

router.delete('/:id', async (req, res) => {
    const index = db.data.locations.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({message: "User not found"});
    }

    db.data.locations.splice(index, 1);

    await db.write();

    res.status(204).json({message: "Location delteted"})
});