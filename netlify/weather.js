export default async (req) => {

    try {

        const url = new URL(req.url);

        const city = url.searchParams.get("city");

        const latitude = url.searchParams.get("lat");

        const longitude = url.searchParams.get("lon");


        // Get API key from Netlify Environment Variable

        const API_KEY =
            process.env.OPENWEATHER_API_KEY;


        if (!API_KEY) {

            return new Response(
                JSON.stringify({
                    message: "API key is not configured"
                }),
                {
                    status: 500,
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );
        }


        let apiURL;


        // ===============================
        // Search by City
        // ===============================

        if (city) {

            apiURL =
                `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        }


        // ===============================
        // Search by Current Location
        // ===============================

        else if (latitude && longitude) {

            apiURL =
                `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;

        }


        // ===============================
        // No City / Location
        // ===============================

        else {

            return new Response(
                JSON.stringify({
                    message: "City or location is required"
                }),
                {
                    status: 400,
                    headers: {
                        "Content-Type": "application/json"
                    }
                }
            );
        }


        // Call OpenWeatherMap

        const response =
            await fetch(apiURL);


        const data =
            await response.json();


        // Send result to frontend

        return new Response(
            JSON.stringify(data),
            {
                status: response.status,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );


    } catch (error) {

        console.error(error);

        return new Response(
            JSON.stringify({
                message: "Server error"
            }),
            {
                status: 500,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );
    }
};