// Vercel serverless function: /api/forecast
export default async function handler(req, res) {
    if (req.method !== "GET") {
        res.setHeader("Allow", "GET");
        return res.status(405).json({ message: "Method not allowed." });
    }

    const city = typeof req.query.city === "string" ? req.query.city.trim() : "";
    if (!city) {
        return res.status(400).json({ message: "Please provide a city name." });
    }

    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.error("Missing API_KEY environment variable.");
        return res.status(500).json({ message: "Weather service is not configured yet." });
    }

    try {
        const params = new URLSearchParams({
            q: city,
            units: "metric",
            appid: apiKey,
        });

        const forecastResponse = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?${params.toString()}`
        );
        const data = await forecastResponse.json();

        if (!forecastResponse.ok) {
            const status = forecastResponse.status === 404 ? 404 : 502;
            return res.status(status).json({
                message: forecastResponse.status === 404
                    ? "City not found. Check the spelling and try again."
                    : "Weather provider could not complete the forecast request.",
            });
        }

        return res.status(200).json(data);
    } catch (error) {
        console.error("Forecast API request failed:", error);
        return res.status(502).json({ message: "Unable to reach the forecast service." });
    }
}
