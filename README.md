# HabitForge

A full-stack, gamified habit-tracking application that helps users build consistency through streaks, XP, levels, achievements, badges, analytics, and Premium features.

## Features

### Habit Management

- Create, view, edit, and archive habits
- Habit metadata: title, description, category, icon, color, and frequency
- Daily and Weekly habit frequencies
- Search, filter, and sort habits
- Secure user-specific habit access

### Check-ins and Streaks

- Daily habits can be completed once per day
- Weekly habits can be completed once per week
- Duplicate check-ins are prevented at both API and database levels
- Each habit maintains its own current streak and longest streak
- Changing a habit from Daily to Weekly, or vice versa, resets that habit’s streak safely

### Gamification

- Each successful check-in gives `10 XP`
- User level is calculated from XP
- Badge triggers:
  - `First Step` — earn at least 10 XP
  - `Beginner` — reach Level 5
  - `Streak Master` — maintain a 7-period streak
- Achievement triggers:
  - `100 XP Reached`
  - `7 Day Streak`
  - `Level 5 Reached`
- Completion celebration, XP feedback, toast notifications, and completed-button state

### Dashboard and Analytics

- Current streak, total habits, XP, level, and daily progress
- Recent activity feed
- Weekly completion chart
- Monthly completion chart
- Premium 365-day GitHub-style activity heatmap
- CSV export with completion counts and habit streak details

### Premium Features

- Free users can create up to 5 active habits
- Premium users can create unlimited habits
- CSV export is Premium-only
- Yearly heatmap analytics are Premium-only
- Premium heatmap API is protected by backend middleware

## Technology Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Recharts
- Lucide React
- React Hot Toast

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- json2csv

## Project Structure

```text
HabitForge/
├── backend/
│   ├── server.js
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── seed/
│       └── utils/
│
└── frontend/
    └── src/
        ├── api/
        ├── components/
        ├── context/
        ├── pages/
        ├── routes/
        └── services/
```

## Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd habitforge-gamified-habit-tracker-main
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend
npm install
```

## Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
ANALYTICS_TIMEZONE=Asia/Kolkata
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

## Run Locally

### Start backend

```bash
cd backend
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### Start frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Demo Data

A demo database seeder is available at:

```text
backend/src/seed/demoUserSeeder.js
```

Run it from the `backend` folder:

```bash
npm run seed
```

Demo credentials:

```text
Email: demo@habitforge.com
Password: demo123
```

The seeder creates:

- A Premium demo user
- Five sample habits
- Approximately three months of completion-history data
- Data suitable for dashboard charts and heatmap testing

## Streak Calculation Algorithm

HabitForge calculates streaks per habit.

### Daily Habit

- First completion sets streak to `1`
- If the previous completion was yesterday, streak increases by `1`
- If one or more days were missed, streak resets to `1`
- A Daily habit cannot be completed more than once on the same day

### Weekly Habit

- The week starts on Monday
- First completion sets streak to `1`
- Completing the habit in the following week increases streak by `1`
- Missing one or more weeks resets streak to `1`
- A Weekly habit cannot be completed more than once in the same week

### Completion History

`HabitLog` is the authoritative history collection. Each log stores:

- User ID
- Habit ID
- Exact completion timestamp
- Normalized completion date
- Daily or Weekly period key

The period key prevents duplicate check-ins. Examples:

```text
daily-2026-08-08
weekly-2026-08-03
```

### Timezone Handling

The project uses `ANALYTICS_TIMEZONE`, with `Asia/Kolkata` as the default, for analytics aggregation and chart dates.

For consistent streak and analytics behavior in production, deploy the backend with the same intended timezone as `ANALYTICS_TIMEZONE`.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/auth/profile` | Get logged-in user profile |

### Habits

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/habits` | Get active habits |
| POST | `/api/habits` | Create a habit |
| PUT | `/api/habits/:id` | Update a habit |
| DELETE | `/api/habits/:id` | Archive a habit |
| PATCH | `/api/habits/:id/complete` | Complete a habit |
| GET | `/api/habits/export` | Export habits as CSV — Premium only |

### Dashboard and Analytics

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard` | Dashboard summary |
| GET | `/api/dashboard/analytics` | Weekly and monthly analytics |
| GET | `/api/dashboard/analytics/heatmap` | Yearly heatmap — Premium only |

## Premium Access Rules

| Feature | Free User | Premium User |
|---|---:|---:|
| Active habits | Up to 5 | Unlimited |
| Weekly/monthly charts | Yes | Yes |
| CSV export | No | Yes |
| 365-day heatmap | No | Yes |

## Deployment Checklist

Before deployment:

- Add production MongoDB Atlas connection string
- Set secure `JWT_SECRET`
- Set `VITE_API_URL` to deployed backend URL
- Set `ANALYTICS_TIMEZONE`
- Deploy backend to Render, Railway, or a similar Node.js hosting service
- Deploy frontend to Vercel or Netlify
- Configure CORS for the deployed frontend URL
- Test login, check-in, CSV export, free-user limits, and Premium heatmap

## Future Improvements

- Real payment gateway integration
- Avatar upload
- Password reset
- Friends and leaderboard
- Push notifications and reminders
- Automated backend and frontend tests
- User-selectable timezone
- PWA/mobile app support

## Author

**Akanksha Dharamkar**  
Final-Year Computer Engineering Student  
Web Development Intern