# Weather Comfort Analytics

A full-stack weather analytics application that retrieves real-time weather data for multiple cities, calculates a custom Comfort Index, ranks cities from most comfortable to least comfortable, and presents the results through a responsive web interface.

The application also includes server-side caching and Auth0-based authentication with multi-factor authentication.

---

## Overview

The application was developed as a full-stack solution with the following main responsibilities:

- Read city codes from `cities.json`
- Retrieve current weather data from OpenWeatherMap
- Calculate a custom Comfort Index from 0–100
- Rank cities based on their Comfort Index
- Cache weather responses on the server for 5 minutes
- Provide a cache-status/debug endpoint
- Provide a responsive desktop and mobile UI
- Protect the dashboard using Auth0 authentication
- Support login, logout and MFA
- Restrict access to authorized users

---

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
- In-memory server-side caching

### External Services

- OpenWeatherMap API
- Auth0

---

## Application Architecture

```text
                    ┌─────────────────────┐
                    │     Auth0           │
                    │ Authentication/MFA  │
                    └──────────┬──────────┘
                               │
                               ▼
┌──────────────────────────────────────────────────────┐
│                    React Frontend                    │
│                                                      │
│  Login → Authenticated Dashboard → Weather Rankings  │
└──────────────────────────┬───────────────────────────┘
                           │
                           │ HTTP + Access Token
                           ▼
┌──────────────────────────────────────────────────────┐
│                Express Backend                       │
│                                                      │
│  Auth Middleware                                     │
│       │                                              │
│       ▼                                              │
│  Weather Routes                                      │
│       │                                              │
│       ├── City Service                               │
│       ├── Weather Service                            │
│       └── Comfort Index                              │
│                           │                          │
│                           ▼                          │
│                 5-Minute In-Memory Cache             │
│                           │                          │
└───────────────────────────┼──────────────────────────┘
                            │
                            ▼
                  ┌───────────────────┐
                  │ OpenWeatherMap API│
                  └───────────────────┘
````

---

# Features

## 1. City Data Processing

The application reads city information from the root-level `cities.json` file.

The city codes are extracted and used to request weather information from OpenWeatherMap.

The application processes at least 10 cities as required by the assignment.

---

## 2. Weather Data Retrieval

The backend retrieves current weather information from OpenWeatherMap using the city ID.

The weather request uses metric units so temperatures are returned in Celsius and wind speed is returned in metres per second.

The backend extracts the following information:

* City ID
* City name
* Weather description
* Temperature
* Humidity
* Wind speed
* Cloudiness

The OpenWeatherMap API key is stored in an environment variable and is never exposed to the frontend.

---

# Comfort Index

## Objective

The Comfort Index is a custom score designed to represent how comfortable the current weather conditions are.

The final score is always constrained to a value between:

```text
0 – 100
```

A higher score represents more comfortable conditions.

The calculation is performed **on the backend**, rather than in the frontend.

---

## Formula

Four weather parameters are used:

| Parameter   | Weight | Ideal Value |
| ----------- | ------ | ----------- |
| Temperature | 40%    | 22°C        |
| Humidity    | 30%    | 50%         |
| Wind Speed  | 20%    | 3 m/s       |
| Cloudiness  | 10%    | 30%         |

Each parameter first produces an individual score from 0–100.

### Temperature Score

```text
Temperature Score =
max(0, 100 - |temperature - 22| × 5)
```

The ideal temperature is 22°C.

A penalty is applied as the temperature moves away from this value.

---

### Humidity Score

```text
Humidity Score =
max(0, 100 - |humidity - 50| × 2)
```

The ideal relative humidity is 50%.

Humidity values further from this point receive a larger penalty.

---

### Wind Score

```text
Wind Score =
max(0, 100 - |windSpeed - 3| × 15)
```

The ideal wind speed is 3 m/s.

Wind speed has a relatively strong penalty because stronger or unusually weak wind conditions can reduce perceived outdoor comfort.

---

### Cloudiness Score

```text
Cloudiness Score =
max(0, 100 - |cloudiness - 30|)
```

The selected ideal cloudiness is 30%.

Cloudiness has the smallest weight because it is treated as a secondary comfort factor compared with temperature, humidity and wind.

---

## Final Comfort Index

The individual scores are combined using a weighted average:

```text
Comfort Index =
    Temperature Score × 0.40
  + Humidity Score    × 0.30
  + Wind Score        × 0.20
  + Cloudiness Score  × 0.10
```

The result is rounded to the nearest integer and constrained to the range 0–100.

---

# Why These Weights?

The weighting was intentionally chosen to prioritize the factors that most directly affect perceived outdoor comfort.

### Temperature — 40%

Temperature has the largest influence because it is generally the most immediately noticeable weather factor.

A temperature significantly above or below the selected comfortable range should therefore have a strong effect on the final score.

### Humidity — 30%

Humidity strongly affects how temperature feels.

For example, high humidity can make warm conditions feel considerably less comfortable, while very low humidity can also reduce comfort.

Therefore, humidity receives the second-highest weight.

### Wind Speed — 20%

Wind can improve comfort in some warm conditions but can also make cool conditions feel colder.

It therefore has a meaningful influence without dominating the calculation.

### Cloudiness — 10%

Cloudiness is included as an additional environmental factor but receives the smallest weight.

This prevents cloudiness from overpowering the more important temperature, humidity and wind measurements.

---

# Design Trade-offs

The Comfort Index is intentionally a simple and explainable scoring model rather than a complex meteorological model.

### Simplicity vs. realism

A more advanced model could include additional variables such as:

* Visibility
* Atmospheric pressure
* Dew point
* Rainfall
* UV index
* Feels-like temperature

However, adding too many parameters would make the scoring model harder to understand and tune.

The selected model focuses on four readily available weather parameters while maintaining an easy-to-explain scoring system.

### Fixed ideal values vs. regional preferences

The current model uses fixed ideal values.

This makes the ranking deterministic and easy to compare across cities.

A production system could potentially make the ideal values configurable based on:

* Geographic region
* Season
* User preference
* Activity type

That would provide more personalized results but would also introduce additional complexity.

### Weighted scoring vs. complex machine learning

A weighted scoring model was selected instead of machine learning because the assignment requires a transparent custom metric.

Every score can be traced back to the underlying weather values and weights, making the result easy to explain and debug.

---

# Server-Side Caching

The application implements server-side in-memory caching for weather API responses.

Each city has its own cache entry.

The cache uses a:

```text
5-minute TTL
```

### Cache flow

```text
Request weather for city
          │
          ▼
     Check cache
       /       \
    HIT         MISS
     │            │
     ▼            ▼
 Return       Call OpenWeatherMap
 cached data        │
                    ▼
              Store response
              for 5 minutes
                    │
                    ▼
               Return data
```

When a valid cache entry exists, the backend returns the cached weather response instead of making another OpenWeatherMap request.

When the cache entry is missing or expired, a new request is made to OpenWeatherMap and the response is stored in the cache.

This reduces unnecessary external API requests and improves response efficiency.

---

## Cache Status Endpoint

A debug endpoint is provided to inspect the cache status for the configured cities.

The endpoint reports:

```text
HIT
MISS
```

and also exposes the configured cache duration.

This makes it possible to verify that the caching behaviour is working during development and testing.

---

# Authentication & Authorization

The application uses Auth0 for authentication.

Only authenticated users can access the weather dashboard.

The authentication flow includes:

* Auth0 login
* Auth0 logout
* Protected application dashboard
* Access token based API authorization
* Multi-factor authentication
* Restricted user access

The frontend stores the Auth0 configuration through environment variables rather than hard-coding credentials.

---

# Responsive UI

The frontend is implemented using React, TypeScript and Tailwind CSS.

The UI is designed for:

* Desktop screens
* Tablet screens
* Mobile screens

The weather ranking cards adapt their layout according to the available screen width.

The interface provides:

* Overall ranking summary
* City ranking cards
* Temperature
* Weather condition
* Comfort score
* Humidity
* Wind speed
* Cloudiness
* Rank position
* Refresh functionality

---

# Project Structure

```text
weather-comfort-app/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   │
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── cache/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── server.ts
│   │
│   ├── .env.example
│   └── package.json
│
├── cities.json
├── .gitignore
└── README.md
```

---

# Setup Instructions

## Prerequisites

Install:

* Node.js
* npm
* An OpenWeatherMap API key
* An Auth0 application configured for the frontend
* An Auth0 API configured for the backend

---

## 1. Clone the repository

```bash
git clone https://github.com/AsardeenAzees/weather-comfort-app.git

cd weather-comfort-app
```

---

# 2. Configure the Backend

Navigate to the server:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```text
PORT=5000
OPENWEATHER_API_KEY=your_openweathermap_api_key
```

Do not commit the `.env` file to the repository.

The repository includes `.env.example` as a reference.

---

# 3. Configure the Frontend

Open another terminal and navigate to:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create a `.env` file containing the Auth0 configuration used by the application:

```text
VITE_AUTH0_DOMAIN=your_auth0_domain
VITE_AUTH0_CLIENT_ID=your_auth0_client_id
VITE_AUTH0_AUDIENCE=your_auth0_api_identifier
```

Replace the values with the corresponding Auth0 configuration.

---

# 4. Start the Backend

From the `server` directory:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

---

# 5. Start the Frontend

From the `client` directory:

```bash
npm run dev
```

Vite will provide the local frontend URL, normally:

```text
http://localhost:5173
```

Open the URL in a browser.

---

# API Endpoints

## Weather

```http
GET /api/weather
```

Returns the weather information, Comfort Index and ranking for all configured cities.

Example:

```text
http://localhost:5000/api/weather
```

---

## Cache Status

```http
GET /api/weather/cache-status
```

Returns the cache status for the configured cities.

Example:

```text
http://localhost:5000/api/weather/cache-status
```

---

# Error Handling

The backend returns an HTTP 500 response when weather processing fails.

The frontend provides:

* Loading state
* Error state
* Retry functionality
* Authentication state handling

If an authenticated API request fails because the session is no longer valid, the frontend can notify the user that the session needs to be refreshed.

---

# Security Considerations

* OpenWeatherMap API credentials are stored server-side.
* Secrets are provided through environment variables.
* Authentication is handled through Auth0.
* The weather dashboard is protected behind authentication.
* API access is protected using authentication middleware.
* `.env` files are excluded from source control.
* Auth0 access tokens are used for authorized API requests.

---

# Known Limitations

### In-memory cache

The current cache is stored in the backend process memory.

This means cached data is lost when the server restarts.

For a production-scale deployment, a distributed cache such as Redis could be used.

### Single-server cache

Because the cache is process-local, multiple backend instances would not share the same cache.

A shared cache would be more appropriate for horizontally scaled deployments.

### Fixed comfort model

The Comfort Index uses fixed ideal values and weights.

Different users or geographic regions may have different perceptions of comfortable weather.

### Current weather only

The application currently focuses on current weather conditions rather than historical or forecast data.

### External API dependency

Weather data depends on OpenWeatherMap availability and API limits.

---

# Future Improvements

The following features could be added in a future version:

* Redis-based distributed caching
* Automated unit tests for the Comfort Index
* Configurable comfort preferences
* Weather forecasts
* Historical weather trends
* Frontend filtering and sorting
* Weather trend graphs
* Dark mode
* Production deployment
* Automated CI/CD pipeline

---

# Assignment Requirements Covered

| Requirement                | Implementation              |
| -------------------------- | --------------------------- |
| Read city codes            | `cities.json`               |
| Minimum 10 cities          | Configured city list        |
| OpenWeatherMap integration | Backend weather service     |
| Custom Comfort Index       | Backend scoring utility     |
| Score 0–100                | Weighted scoring + clamping |
| City ranking               | Backend sorting             |
| Server-side caching        | 5-minute in-memory cache    |
| Cache status endpoint      | `/api/weather/cache-status` |
| Responsive UI              | React + Tailwind CSS        |
| Authentication             | Auth0                       |
| Authorization              | Protected API/dashboard     |
| MFA                        | Auth0 MFA                   |
| Login / Logout             | Implemented                 |
| Documentation              | This README                 |

---

## Author

**Asardeen Azees**

Full Stack Weather Analytics Assignment

Repository:

[https://github.com/AsardeenAzees/weather-comfort-app](https://github.com/AsardeenAzees/weather-comfort-app)

```