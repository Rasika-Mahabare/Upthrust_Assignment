Upthrust_Assignment 

Mini Workflow Automation project with React (frontend) and Node.js/Express (backend).
It connects with real-world APIs (Weather, News, GitHub) and shows results in a simple UI.
-----------------------------------------------------------------------------------------------------------------------------------------------------------------
Features
Get real-time Weather updates by city.
Fetch latest News headlines.
Search GitHub repositories.
Simple React frontend + Node.js backend.
-----------------------------------------------------------------------------------------------------------------------------------------------------------------
Tech Stack
Frontend: React (Create React App)
Backend: Node.js + Express
APIs Used: OpenWeather, NewsAPI, GitHub API
-----------------------------------------------------------------------------------------------------------------------------------------------------------------
Requirements
Node.js >= 16
NPM or Yarn
-----------------------------------------------------------------------------------------------------------------------------------------------------------------
Setup Instruction
1. Backend Setup

-Open your terminal and go inside the backend folder:
-cd backend

-Install dependencies:
-npm install

-Start the backend server:
-npm start

-Backend will run on http://localhost:5000
-----------------------------------------------------------------------------------------------------------------------------------------------------------------
2. Frontend Setup

-Open a new terminal and go inside the frontend folder:
-cd frontend

-Install dependencies:
-npm install

-Start the frontend:
-npm start


-Frontend will run on http://localhost:3000
-----------------------------------------------------------------------------------------------------------------------------------------------------------------
3. Environment Variables

-If your backend needs API keys or secrets, create a .env file inside the backend folder. Example:

NEWS_API_KEY=your_api_key_here
GITHUB_TOKEN=your_github_token_here
-----------------------------------------------------------------------------------------------------------------------------------------------------------------
Examples

1.Weather

Input: What's the weather in Mumbai?
Output:

AI Response: AI says: What's the weather in Mumbai?
API Response: Weather in Mumbai: scattered clouds, 29.4°C
Final Result: AI says: What's the weather in Mumbai? | Weather in Mumbai: scattered clouds, 29.4°C

2.News

Input: Show me today's sports news
Output:

AI Response: AI says: Show me today's sports news
API Response: Top News: India wins cricket match
Final Result: AI says: Show me today's sports news | Top News: India wins cricket match

3.GitHub

Input: MERN stack
Output:

AI Response: AI says: MERN stack
API Response: Top GitHub Repo: freeCodeCamp/freeCodeCamp ⭐ Stars: 428124
Final Result: AI says: MERN stack | Top GitHub Repo: freeCodeCamp/freeCodeCamp ⭐ S

-----------------------------------------------------------------------------------------------------------------------------------------------------------------
Deliverables

Backend: API implementation

Frontend: Simple form + result display 

Database (optional): persistence layer + /history endpoint

README.md with setup instructions 