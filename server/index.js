const express = require('express');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

app.post('/api/purplecow', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).send('URL is required');
  }

  try {
    const response = await axios.get(url);
    const html = response.data;
    const purpleHtml = html.replace(/<body/g, '<body style="background-color: purple;"');
    res.send(purpleHtml);
  } catch (error) {
    res.status(500).send('Error fetching the URL');
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
