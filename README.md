# Fitness Tester & Personalized Health Recommendation App (Backend)

Production-ready backend for a MERN app with AI recommendations, meal image analysis, and progress tracking.

## Backend Folder Structure

```text
src/
  config/
    cloudinary.js
    db.js
    env.js
    redis.js
  controllers/
    authController.js
    dietController.js
    mealController.js
    progressController.js
    userController.js
  docs/swagger.js
  jobs/
    mealProcessor.js
    queues.js
    worker.js
  middleware/
    authMiddleware.js
    errorHandler.js
    rateLimiter.js
    upload.js
    validate.js
  models/
    DietScore.js
    Meal.js
    ProgressLog.js
    Recommendation.js
    User.js
    UserProfile.js
  api/v1/
    index.js
    routes/
      authRoutes.js
      dietRoutes.js
      mealRoutes.js
      progressRoutes.js
      userRoutes.js
  services/
    aiService.js
    dietService.js
    healthService.js
    tokenService.js
    visionService.js
  utils/
    appError.js
    asyncHandler.js
    healthCalculations.js
  validators/
    authValidators.js
    profileValidators.js
  app.js
  server.js
```

## Implemented APIs (v1)

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/user/profile`
- `PUT /api/v1/user/profile` (multipart + Cloudinary)
- `POST /api/v1/diet/recommendations`
- `GET /api/v1/diet/recommendations/latest`
- `POST /api/v1/diet/score` (Redis cached)
- `POST /api/v1/meals/upload` (Bull queue job)
- `GET /api/v1/meals/:id`
- `POST /api/v1/progress`
- `GET /api/v1/progress`

## Health Engine

Real calculations are used for:
- BMI
- TDEE (Mifflin-St Jeor + activity factor)
- Ideal Weight (Devine formula)

## Queue + Async Meal Analysis

- `BullMQ` queue: `meal-analysis`
- Worker process analyzes uploaded meal images using Vision API
- Output: `on-track` / `off-track`

## AI Integration

- OpenAI (`gpt-4o-mini`) integration for structured JSON recommendations
- Claude API fallback integration supported

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy and configure env:
   ```bash
   cp .env.example .env
   ```
3. Start API:
   ```bash
   npm run dev
   ```
4. Start worker in another terminal:
   ```bash
   npm run worker
   ```

## Frontend Code & Repository

Frontend code is now maintained only in the separate repository **`ajaysiriki/Fitness-Tracker-Frontend`** (not inside this backend repo).

Frontend implementation must be maintained in a **separate repository** (`ajaysiriki/Fitness-Tracker-Frontend`) so backend and frontend can be deployed independently.

- This repository now includes a dedicated handoff/setup guide: **`FRONTEND_REPO_SETUP.md`**
- The guide contains: repo bootstrap steps, dependency list, suggested React structure, API integration pattern, and local run flow for both repos.

## Frontend (Separate Repository) Blueprint

Create in **`ajaysiriki/Fitness-Tracker-Frontend`**.

### Recommended Frontend Structure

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
  utils/
    pwa.js
  App.jsx
  main.jsx
```

### Backend Connection Example

- Set frontend env:
  - `VITE_API_BASE_URL=http://localhost:5000/api/v1`
- Centralized Axios:
  ```js
  import axios from 'axios';

  const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
  });

  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  export default api;
  ```

For end-to-end test steps, see **`FRONTEND_REPO_SETUP.md`** section "How to test it".


For cloning into Cursor IDE, use:

```bash
git clone https://github.com/ajaysiriki/Fitness-tracker-backend.git
git clone https://github.com/ajaysiriki/Fitness-Tracker-Frontend.git
```

## Local Development (Both Repos)

1. Start backend API on `http://localhost:5000`
2. Start Bull worker for meal analysis
3. Start React app on `http://localhost:5173`
4. Frontend calls backend via `VITE_API_BASE_URL`

---

This backend is structured for scalable production deployment (Render/Railway/Fly + Mongo Atlas + Redis Cloud + Cloudinary).
