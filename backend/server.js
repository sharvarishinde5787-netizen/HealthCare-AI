


const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const { getAIResponse } = require("./ai");

const app = express();

app.use(cors());
app.use(express.json());


// Backend test
app.use(express.static(
    path.join(__dirname, "../public")
));


// Chatbot API
app.post("/api/chat", (req, res) => {

    try {
        const { message, language } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid question."
            });
        }

        const reply = getAIResponse(
            message,
            language || "en"
        );

        res.json({
            success: true,
            reply
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Unable to process your question."
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`HealthCare AI running on port ${PORT}`);
});
