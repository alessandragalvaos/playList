import { Request, Response } from 'express';
import { WeatherService } from '../service/weatherService';

const weatherService = new WeatherService();

// Lista mockada de músicas (para não precisar autenticar no Spotify)
const musicDatabase = {
  party: ['Levantou Poeira - Ivete Sangalo', 'Dançando - Agrada Gregos', 'Festa - Ivete'],
  pop: ['Blinding Lights - The Weeknd', 'Houdini - Dua Lipa', 'Flowers - Miley Cyrus'],
  rock: ['Back in Black - AC/DC', 'Psychosocial - Slipknot', 'Everlong - Foo Fighters'],
  classical: ['Symphony No. 5 - Beethoven', 'Clair de Lune - Debussy', 'The Four Seasons - Vivaldi']
};

export const getPlaylistByCity = async (req: Request, res: Response): Promise<any> => {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({ error: 'O parâmetro "city" é obrigatório.' });
  }

  try {
    const temperature = await weatherService.getTemperatureByCity(city as string);
    let genre = '';
    let playlist: string[] = [];
    
    if (temperature > 30) {
        genre = 'party';
        playlist = musicDatabase.party;
    } else if  (temperature >= 15 && temperature <=30) {
        genre = 'pop';
        playlist = musicDatabase.pop;
    } else if (temperature >= 10  && temperature < 14) {
        genre = 'rock';
        playlist = musicDatabase.rock;
    } else {
        genre = 'classical';
        playlist = musicDatabase.classical;
    } 
    return res.json({ city, temperature, genre, playlist });
    } catch (error) {
        return res.status(500).json({ error: 'Não foi possível obter a playlist para a cidade informada.' });
    }
};
