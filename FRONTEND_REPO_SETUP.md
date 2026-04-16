# Frontend Repository Setup (Separate Repo)

This backend repository is intentionally API-only. Frontend code must live in a separate repository:

- **Frontend repo**: `ajaysiriki/Fitness-Tracker-Frontend`
- **Backend repo**: `ajaysiriki/Fitness-tracker-backend`


## 1) Create the frontend repo

```bash
git clone https://github.com/ajaysiriki/Fitness-Tracker-Frontend.git
cd Fitness-Tracker-Frontend
npm create vite@latest . -- --template react
npm install
```

## 2) Install required frontend dependencies

```bash
npm install axios react-router-dom chart.js react-chartjs-2 framer-motion
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## 3) Suggested frontend folder structure

```text
src/
  api/
    axiosClient.js
    authApi.js
    userApi.js
    dietApi.js
    mealApi.js
    progressApi.js
  components/
    common/
      SkeletonCard.jsx
      ThemeToggle.jsx
    dashboard/
      HealthScoreCard.jsx
      DietScoreCard.jsx
      StreakBadge.jsx
    charts/
      WeightChart.jsx
  context/
    AuthContext.jsx
  hooks/
    useDarkMode.js
  layouts/
    AppLayout.jsx
  pages/
    LoginPage.jsx
    SignupPage.jsx
    DashboardPage.jsx
    ProfilePage.jsx
    RecommendationPage.jsx
    MealUploadPage.jsx
    ProgressPage.jsx
    InspirationPage.jsx
  router/
    AppRouter.jsx
  App.jsx
  main.jsx
```

## 4) Backend API connection contract

Set `.env` in frontend:

```bash
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Example `src/api/axiosClient.js`:

```js
import axios from 'axios';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
```

## 5) Run both repos locally

### Backend

```bash
cd Fitness-tracker-backend
cp .env.example .env
npm install
npm run dev
npm run worker
```

### Frontend

```bash
cd Fitness-Tracker-Frontend
npm run dev
```

- Frontend should run on `http://localhost:5173`
- Backend should run on `http://localhost:5000`
- Requests should target `http://localhost:5000/api/v1/*`

## 6) Create branch and push in frontend repo

```bash
cd /workspace/Fitness-Tracker-Frontend
git checkout -b feat/react-foundation
git add .
git commit -m "feat: bootstrap React frontend for fitness tracker"
git push -u origin feat/react-foundation
```

> Note: In this execution environment, direct GitHub clone/push can fail with `403` due to network restrictions.

## 7) How to test it

### Frontend unit smoke test

```bash
cd /workspace/Fitness-Tracker-Frontend
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173` and verify:

- Login and Signup screens load.
- Dashboard, Profile, Recommendations, Meals, Progress, Inspiration routes render.
- DevTools network requests target `VITE_API_BASE_URL`.

### Backend integration test

Start backend and worker:

```bash
cd /workspace/Fitness-tracker-backend
cp .env.example .env
npm install
npm run dev
npm run worker
```

Then in frontend, validate end-to-end:

- Register/Login returns JWT and stores token in localStorage.
- `GET /api/v1/user/profile` renders in Profile page.
- Recommendation generation calls `/api/v1/diet/recommendations`.
- Meal upload posts multipart form to `/api/v1/meals/upload`.
- Progress page can consume `/api/v1/progress`.

## 8) Clone both repos in Cursor IDE

Run these in your local machine terminal (with GitHub access):

```bash
# Backend
git clone https://github.com/ajaysiriki/Fitness-tracker-backend.git

# Frontend
git clone https://github.com/ajaysiriki/Fitness-Tracker-Frontend.git
```

Recommended branches:

- Backend: `feat/backend-api-hardening`
- Frontend: `feat/react-frontend-bootstrap`

If branches are not on remote yet, push with:

```bash
# In backend repo
git push -u origin feat/backend-api-hardening

# In frontend repo
git push -u origin feat/react-frontend-bootstrap
```
