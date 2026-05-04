import axios from 'axios';


export class WeatherService {
    async getTemperatureByCity(city: string): Promise<number> {
        try{
            const response = await fetch(
                 `https://open-meteo.com`
            );
            const data = await response.json();
            return data.current_weather.temperature;
        } catch (error) {
            throw new Error('Não foi possível obter o clima da cidade informada.');
        }
  }
}