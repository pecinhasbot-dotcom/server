const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

const API_KEY = 'atenaspay_live_06df42b37edf6cbbde62d21749c2eb353f37ded7d19e0b0f8043670559b048e4';
const API_URL = 'https://api.atenaspay.com/v1'; // Verifique a URL exata na documentação da Atenas

app.post('/create-pix', async (req, res) => {
    try {
        const { amount, name, cpf } = req.body;

        const response = await axios.post(`${API_URL}/pix/create`, {
            amount: amount,
            customer: {
                name: name,
                document: cpf
            }
        }, {
            headers: { 'Authorization': `Bearer ${API_KEY}` }
        });

        // Retorna os dados do PIX para o frontend
        res.json(response.data);
    } catch (error) {
        console.error('Erro AtenasPay:', error.response?.data || error.message);
        res.status(500).json({ error: 'Erro ao gerar PIX' });
    }
});

app.listen(3000, () => console.log('🚀 Servidor rodando na porta 3000'));
