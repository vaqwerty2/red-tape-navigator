import express from 'express';
import cors from 'cors';
import axios from 'axios';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
const delay = (ms) => new Promise(res => setTimeout(res, ms));

app.post('/api/chat', async (req, res) => {
  const { question, chatHistory = [] } = req.body || {};
  let retries = 3;

  while (retries > 0) {
    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: OPENAI_MODEL,
          messages: [
            { role: 'system', content: 'You are a helpful assistant for navigating Australian regulations. Be clear, cite levels of government, and note this is not legal advice.' },
            ...chatHistory,
            { role: 'user', content: question || '' }
          ],
          max_tokens: 500,
          temperature: 0.3,
        },
        {
          headers: {
            Authorization: `Bearer ${OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
          },
          timeout: 60000,
        }
      );

      const content = response?.data?.choices?.[0]?.message?.content ?? '';
      res.json({ message: content });
      return;
    } catch (error) {
      const status = error?.response?.status;
      if (status === 429) {
        const retryAfterHeader = error.response.headers['retry-after'];
        const retryAfter = Number(retryAfterHeader) || 5;
        console.log(`Rate limit exceeded. Retrying in ${retryAfter}s...`);
        await delay(retryAfter * 1000);
        retries--;
      } else {
        console.error('Error with OpenAI API:', error?.response?.data || error.message);
        res.status(500).send('Error processing your request');
        return;
      }
    }
  }

  res.status(429).send('Too many requests, please try again later.');
});

const port = process.env.PORT || 5001;
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
