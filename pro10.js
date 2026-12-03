const express = require('express');
const axios = require('axios');

const app = express();

app.use(express.json());

app.post('/send-data', async (req, res) => {

    try {

        const data = {
            name: "Ravi",
            course: "BCA",
            status: "Completed"
        };

        const response = await axios.post(
            'http://localhost:5678/webhook-test/student-data',
            data
        );

        res.json({
            message: "Data sent successfully to n8n",
            response: response.data
        });

    } catch (error) {

        console.log(error.message);

        res.status(500).json({
            message: "Error sending data to n8n"
        });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});