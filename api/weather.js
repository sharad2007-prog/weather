// /api/weather.js (Runs securely on Vercel's servers)
export default async function handler(req, res) {
    const { city } = req.query;
    const SECRET_KEY = process.env.API_KEY; // Hidden safely on the server
    
    const response = await fetch(`https://openweathermap.org{city}&appid=${"SECRET_KEY"}`);
    const data = await response.json();
    
    return res.status(200).json(data);
}
