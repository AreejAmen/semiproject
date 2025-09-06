const mongoose = require('mongoose')

const SessionSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    token: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user','admin'],
        default: 'user'
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: '1h'   
    },
     expiry: {
     type: Date,
     required: true
}
})

const SessionData = mongoose.model('Sessions', SessionSchema)
module.exports = { SessionData }