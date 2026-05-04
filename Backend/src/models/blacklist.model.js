const mongoose = require("mongoose")

const blacklisttTokenSchema = new mongoose.Schema({
    token:{
        type: String,
        required:[true,"token is required to be added in blacklist"]
    }
},{
    timestamps: true
})

const tokenBlacklistModel = mongoose.model("blacklistTokens",blacklisttTokenSchema)

module.exports = tokenBlacklistModel