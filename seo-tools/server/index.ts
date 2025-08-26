import express from 'express';
import cors from 'cors';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { mockResults } from './mocks/mockResults';

const app = express();
const PORT = 5000;

app.use(cors());

app.get('/api/parse', (req, res) => {
  console.log('Получен запрос:', req.query);
  res.json(mockResults);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.get('/api/analyze', async (req, res) => {
  const { url } = req.query;

  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'URL обязателен' });
  }

  try {
    const { data } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      },
    });

    const $ = cheerio.load(data);

    // 🔹 Title
    const title = $('title').text().trim();

    // 🔹 Description
    const description = $('meta[name="description"]').attr('content') || '';

    // 🔹 Заголовки H1–H6
    const headings: Record<string, string[]> = {};
    for (let i = 1; i <= 6; i++) {
      headings[`h${i}`] = $(`h${i}`)
        .map((_, el) => $(el).text().trim())
        .get();
    }

    // 🔹 Простые проверки
    const checks = {
      titleLength: title.length,
      descriptionLength: description.length,
      titleMissing: !title,
      descriptionMissing: !description,
      multipleH1: headings.h1.length > 1,
    };

    res.json({
      title,
      description,
      headings,
      checks,
    });
  } catch (error) {
    console.error('Ошибка анализа:', error);
    res.status(500).json({ error: 'Не удалось загрузить страницу' });
  }
});

app.use(express.json()); // чтобы читать JSON body

interface IndexCheckResult {
  url: string;
  indexed: boolean;
  snippet?: string;
  error?: string;
}

app.post('/api/index-check', (req, res) => {
  const urls: string[] = req.body.urls;

  if (!urls || !Array.isArray(urls)) {
    return res.status(400).json({ error: 'Передайте массив URL в body' });
  }

  const results: IndexCheckResult[] = urls.map((url, i) => ({
    url,
    indexed: i % 2 === 0,
    snippet: i % 2 === 0 ? `Пример сниппета для ${url}` : undefined,
  }));

  res.json(results);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
