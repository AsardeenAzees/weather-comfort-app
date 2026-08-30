
# Weather Comfort Analytics

A full-stack weather analytics application built for the Fidenz Trainee Software Engineer assessment.

The application fetches current weather data for a set of cities, calculates a custom Comfort Index for each city, ranks the cities based on the score, and displays the results through a responsive React interface.

Authentication and API access are handled using Auth0.

![Login Page](image.png)

![Weather Analytics Dashboard](image-1.png)

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Auth0 React SDK
- Lucide React

### Backend
- Node.js
- Express
- TypeScript
- Axios

### External Services
- OpenWeatherMap API
- Auth0

## Project Structure

```text
weather-comfort-app/
│
├── client/
│   └── src/
│       ├── components/
│       ├── services/
│       ├── types/
│       ├── App.tsx
│       └── main.tsx
│
├── server/
│   └── src/
│       ├── cache/
│       ├── middleware/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       └── server.ts
│
├── cities.json
├── .gitignore
└── README.md
````

## How it works

The application follows this flow:

```text
cities.json
    ↓
City IDs
    ↓
Backend requests weather data
    ↓
OpenWeatherMap API
    ↓
Weather data
    ↓
Comfort Index calculation
    ↓
Sort cities by score
    ↓
Authenticated React dashboard
```

The Comfort Index calculation is performed on the backend. The frontend only receives the processed result and displays it.

---

## Comfort Index

The Comfort Index is a score between 0 and 100.

A higher score means the current weather conditions are considered more comfortable according to the scoring model used in this application.

I used four weather parameters:

| Parameter   | Weight |
| ----------- | -----: |
| Temperature |    40% |
| Humidity    |    30% |
| Wind Speed  |    20% |
| Cloudiness  |    10% |

The selected ideal values are:

* Temperature: 22°C
* Humidity: 50%
* Wind Speed: 3 m/s
* Cloudiness: 30%

Each parameter is first converted into a score from 0 to 100 based on how close the current value is to its selected ideal value.

The final score is then calculated as a weighted combination of those individual scores.

```text
Comfort Index =
    Temperature Score × 0.40
  + Humidity Score    × 0.30
  + Wind Score        × 0.20
  + Cloudiness Score  × 0.10
```

The final value is limited to the range 0–100.

### Why these parameters?

I chose these four parameters because they are available directly in the OpenWeatherMap response and together give a reasonable representation of general outdoor comfort.

Temperature has the highest weight because it has the biggest direct effect on how comfortable the weather feels.

Humidity is given the second-highest weight because the same temperature can feel very different depending on the humidity.

Wind speed has a smaller influence. Moderate wind can be comfortable in warm conditions, while strong wind can make conditions less comfortable.

Cloudiness has the lowest weight because I considered it less important than the other three factors for the overall comfort score.

The values and weights are not intended to represent a scientific or medical comfort model. They are a simple, explainable scoring model created for this application.

---

## Ranking

After calculating the Comfort Index for each city, the backend sorts the results in descending order:

```text
Highest Comfort Score
        ↓
     Rank #1
        ↓
     Rank #2
        ↓
       ...
        ↓
Lowest Comfort Score
```

The API response contains the rank together with the weather information and Comfort Index.

For each city the application displays:

* City name
* Weather description
* Temperature
* Comfort score
* Rank
* Humidity
* Wind speed
* Cloudiness

---

## Weather Data

The backend reads the city IDs from `cities.json` and requests the current weather information from OpenWeatherMap.

The OpenWeatherMap API key is kept on the backend and is loaded through environment variables.

The frontend does not directly call OpenWeatherMap.

This keeps the external API key away from the browser and keeps the weather-data processing in one place.

---

## Caching

Weather data is cached on the server for 5 minutes.

The cache is maintained per city.

The request flow is:

```text
Request
   ↓
Check cache
   ↓
Cache HIT ─────→ Return cached weather
   │
   └── Cache MISS
          ↓
    Call OpenWeatherMap
          ↓
      Store result
          ↓
      Return result
```

This avoids making an external OpenWeatherMap request every time the dashboard is refreshed.

For this assignment I used an in-memory cache because the application is running as a single backend process and the requirement is relatively small.

### Cache status

A cache status endpoint is also available:

```http
GET /api/weather/cache
```

It returns the cache status for the configured city IDs, for example:

```json
{
  "cityId": "4930956",
  "status": "HIT"
}
```

The endpoint also reports the configured cache duration.

### Cache trade-off

The main limitation of the current approach is that the cache exists only in the server process memory.

If the server restarts, the cached data is lost.

It also would not work as a shared cache if the application was running across multiple backend instances.

For a larger production deployment, I would replace the in-memory cache with something such as Redis.

---

## Authentication

Auth0 is used to protect the application.

Unauthenticated users are shown the login screen and cannot access the weather dashboard.

After authentication, the frontend obtains an Auth0 access token and uses it when calling the protected backend API.

The backend validates the access token before allowing access to the weather endpoints.

The application currently supports:

* Login
* Logout
* Protected dashboard
* Protected weather API
* Auth0 MFA
* Dark mode

The Auth0 configuration is kept in environment variables.

---

## Environment Variables

### Backend

Create:

```text
server/.env
```

Example:

```env
PORT=5000
OPENWEATHER_API_KEY=your_openweathermap_api_key

AUTH0_DOMAIN=your_auth0_domain
AUTH0_AUDIENCE=your_auth0_api_identifier
```

Do not commit the actual `.env` file to GitHub.

### Frontend

Create:

```text
client/.env
```

Example:

```env
VITE_AUTH0_DOMAIN=your_auth0_domain
VITE_AUTH0_CLIENT_ID=your_auth0_client_id
VITE_AUTH0_AUDIENCE=your_auth0_api_identifier
```

The actual environment values are not included in this repository.

---

## Running the project locally

### 1. Clone the repository

```bash
git clone https://github.com/AsardeenAzees/weather-comfort-app.git

cd weather-comfort-app
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Configure the backend `.env` file as described above.

Start the backend:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 3. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

Configure the frontend `.env` file.

Start the frontend:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

### 4. Run Comfort Index tests

```bash
cd server
npm test
```

Backend typecheck:

```bash
cd server
npm run typecheck
```

Frontend lint and production build:

```bash
cd client
npm run lint
npm run build
```

---

## API

### Get weather rankings

```http
GET /api/weather
```

This endpoint:

1. Reads the configured city IDs.
2. Gets weather data.
3. Uses the cache when available.
4. Calculates the Comfort Index.
5. Sorts the cities by score.
6. Returns the ranked results.

### Check cache status

```http
GET /api/weather/cache
```

This endpoint is mainly useful for checking whether the server is returning cached data or requesting fresh data.

### Get temperature forecast

```http
GET /api/weather/:cityId/forecast
```

This endpoint returns the OpenWeatherMap 5-day / 3-hour forecast for a configured city. The frontend uses these real forecast temperatures to draw the per-city trend graph.

The forecast response is cached on the server for 5 minutes, using the same in-memory cache as current weather.

---

## Bonus features

### Dark mode

The dashboard and login screen support light and dark themes.

Theme preference is stored in the browser and follows the system color scheme until the user chooses a theme with the toggle in the header (or on the login screen).

### Comfort Index unit tests

The existing Comfort Index calculation is covered by unit tests. The tests assert the current scoring behaviour (weights, ideal values, rounding, and clamping) and do not change the formula.

Run the tests from the backend folder:

```bash
cd server
npm test
```

### Frontend sorting and filtering

City cards can be searched, filtered, and sorted on the frontend without changing the backend ranking.

Available controls:

* Search by city name
* Sort by comfort rank, comfort score, temperature, or name
* Filter by weather condition
* Minimum comfort score

Backend ranks stay on each card. The summary card still shows the overall #1 city from the API.

### Temperature trend graph

Each city card shows a 5-day temperature trend.

The graph uses the OpenWeatherMap forecast API through the backend. No mock temperature data is used.

---

## Responsive UI

The dashboard was built using Tailwind CSS and is designed to work across desktop and mobile screen sizes.

The layout changes based on the available screen width rather than using a separate mobile page.

The main dashboard contains:

* Header
* Best-ranked city summary
* City ranking cards
* Comfort scores
* Weather information
* Sort and filter controls
* Temperature trend graph per city
* Dark mode
* Refresh action
* Loading state
* Error state

---

## Design Decisions and Trade-offs

### Backend calculation

The Comfort Index is calculated on the backend instead of the frontend.

This keeps the scoring logic in one place and prevents the frontend from having to reproduce the calculation.

It also makes the API response useful for other clients in the future.

### Simple scoring model

I chose a weighted scoring model instead of a more complicated algorithm.

The main reason was to keep the result understandable.

For any city, it is possible to look at the temperature, humidity, wind and cloudiness values and understand how they contribute to the final score.

A more advanced model could produce a more realistic comfort measurement, but it would also make the calculation harder to explain and maintain.

### In-memory cache

The in-memory cache keeps the implementation simple and is enough for the current single-server application.

A distributed cache would be more appropriate for a production system with multiple backend instances.

---

## Known Limitations

There are a few limitations in the current implementation.

### In-memory cache

Cached values are lost when the backend process restarts.

### Single-server design

The cache is local to the backend process, so multiple server instances would not share cached values.

### Fixed Comfort Index values

The ideal weather values and weights are fixed in the current implementation.

Different users may have different opinions about what comfortable weather means.

### Current weather plus short-range forecast

Rankings still use current weather conditions. Temperature trend graphs use the OpenWeatherMap 5-day / 3-hour forecast, not historical observations.

### OpenWeatherMap dependency

The application depends on the availability and rate limits of the OpenWeatherMap API.

---

## Possible Improvements

If this were continued beyond the assessment, I would consider:

* Redis for distributed caching
* More configurable Comfort Index preferences
* Historical weather observations
* Production deployment
* CI/CD pipeline

---

## Repository

GitHub:

[https://github.com/AsardeenAzees/weather-comfort-app](https://github.com/AsardeenAzees/weather-comfort-app)
