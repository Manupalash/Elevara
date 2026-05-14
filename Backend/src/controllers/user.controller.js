const userModel = require("../models/user.model");
const { encrypt } = require("../utils/crypto.utils");

/**
 * @description Update the Gemini API Key for the logged-in user
 */
async function updateGeminiApiKey(req, res) {
    const { apiKey } = req.body;
    
    if (!apiKey) {
        return res.status(400).json({
            message: "API Key is required"
        });
    }

    try {
        const encryptedKey = encrypt(apiKey);
        const user = await userModel.findByIdAndUpdate(
            req.user.id,
            { geminiApiKey: encryptedKey },
            { new: true }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Gemini API Key updated successfully"
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: "Failed to update API Key"
        });
    }
}

module.exports = { updateGeminiApiKey };
