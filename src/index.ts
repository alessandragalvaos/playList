import express from 'express';
import { getPlaylistByCity } from './controller/playlistController';

const app = express();
const PORT = 3000;

app.use(express.json());

// Rota principal do desafio
app.get('/suggest', getPlaylistByCity);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});