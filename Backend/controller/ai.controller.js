import { main } from '../service/ai.service.js';

export const controle = async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await main(prompt);

    res.status(200).json({
      response: response.text,
    });
  } catch (error) {
    console.error('❌ Controller Error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
