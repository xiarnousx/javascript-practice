import mongoose from "mongoose";

const RequestSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add request title'],
        minlength: 10,
        maxlength: 100
    },

    description: {
        type: String,
        required: [true, 'Please add request description'],
        minlength: 10,
        maxlength: 255
    },

    status: {
        type: String,
        required: [true, 'Please add status'],
        enum: ['new', 'in-progress', 'done'],
        default: 'new'
    },
    owner: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true,
    }
}, {timestamps: true});

export default mongoose.model('Request', RequestSchema);