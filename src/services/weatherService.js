/**
 * Weather Service using Open-Meteo API
 * Fetches live weather for Ongole, Andhra Pradesh (QIS College location)
 */

export async function getWeatherGreeting() {
    const hour = new Date().getHours();
    let timeGreeting = "Good day!";
    if (hour >= 5 && hour < 12) timeGreeting = "Good morning! 🌅";
    else if (hour >= 12 && hour < 17) timeGreeting = "Good afternoon! ☀️";
    else if (hour >= 17 && hour < 21) timeGreeting = "Good evening! 🌆";
    else timeGreeting = "Good evening! 🌙";

    let weatherNote = "";

    try {
        const res = await fetch(
            'https://api.open-meteo.com/v1/forecast?latitude=15.5057&longitude=80.0499&current_weather=true',
            { signal: AbortSignal.timeout(3500) }
        );
        if (res.ok) {
            const data = await res.json();
            const temp = Math.round(data.current_weather?.temperature);
            const code = data.current_weather?.weathercode;

            if (code === 0) {
                weatherNote = `It's a clear sunny day in Ongole (${temp}°C)! ☀️`;
            } else if ([1, 2, 3].includes(code)) {
                weatherNote = `It's a pleasant day with soft clouds in Ongole (${temp}°C)! 🌤️`;
            } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
                weatherNote = `It seems to be rainy in Ongole today (${temp}°C)! 🌧️ Stay dry and safe!`;
            } else if ([95, 96, 99].includes(code)) {
                weatherNote = `Looks like there is stormy/rainy weather in Ongole today (${temp}°C)! ⛈️ Stay safe!`;
            } else if ([45, 48].includes(code)) {
                weatherNote = `It's a misty day in Ongole (${temp}°C)! 🌫️`;
            } else {
                weatherNote = `Weather in Ongole is currently ${temp}°C 🌤️`;
            }
        }
    } catch (e) {
        console.warn("Weather API fetch fallback:", e);
    }

    let userName = "";
    try {
        const rawMemory = localStorage.getItem('qis_user_personal_memory');
        if (rawMemory) {
            const parsed = JSON.parse(rawMemory);
            if (parsed.name) userName = ` ${parsed.name}`;
        }
    } catch (e) { }

    const greetingPrefix = weatherNote ? `${timeGreeting}${userName}! ${weatherNote}` : `${timeGreeting}${userName}!`;
    return `నమస్కారం! ${greetingPrefix}\n\nI am **Chakri AI**, your friendly AI companion who knows everything in the world! 🌟\n\nI am here to help you in any way possible — whether it's solving code, answering college queries, analyzing images & files, or just having a great conversation. What can I do for you today, my friend?`;
}
