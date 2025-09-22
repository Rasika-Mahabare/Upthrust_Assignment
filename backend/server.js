import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import fetch from "node-fetch";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 4000;

app.post("/run-workflow", async (req, res) => {
  const { prompt, action } = req.body;

  try {
    // Step 1: AI response (still mock for now)
    const aiResponse = `AI says: ${prompt}`;

    let apiResponse = "";

    // Step 2: Real API calls
    if (action === "weather") {
      const city = req.body.city || "Delhi"; // You can change or take from frontend
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_KEY}&units=metric`;

      const weatherRes = await fetch(url);
      const weatherData = await weatherRes.json();

      apiResponse = `Weather in ${city}: ${weatherData.weather[0].description}, ${weatherData.main.temp}°C`;
    } 
    else if (action === "news") {
      const query = encodeURIComponent(prompt);
      const url = `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&apiKey=${process.env.NEWSAPI_KEY}`;

      const newsRes = await fetch(url);
      const newsData = await newsRes.json();

      if (newsData.articles && newsData.articles.length > 0) {
        apiResponse = `Top News: ${newsData.articles[0].title}`;
      } else {
        apiResponse = "No news found.";
      }
    } 
    else if (action === "github") {
      // Simple GitHub API example (public)
      const query = encodeURIComponent(prompt);
      const url = "https://api.github.com/search/repositories?q=stars:%3E1&sort=stars";
      const gitRes = await fetch(url);
      const gitData = await gitRes.json();

      if(gitData.items && gitData.items.length > 0){
        apiResponse = `Top GitHub Repo: ${gitData.items[0].full_name} ⭐ Stars: ${gitData.items[0].stargazers_count}`;
    } 
    else {
      apiResponse = "Invalid action selected.";
    }
  }

    // Step 3: Final Response
    const finalResult = `${aiResponse} | ${apiResponse}`;

    res.json({
      ai_response: aiResponse,
      api_response: apiResponse,
      final_result: finalResult,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
