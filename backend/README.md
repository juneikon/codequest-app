# CodeQuest Django Backend

A Django REST API backend for the CodeQuest coding learning platform.

## Setup Instructions

### Prerequisites
- Python 3.10+
- pip or poetry

### Installation

1. **Create a virtual environment:**
```bash
python -m venv venv
source venv/Scripts/activate  # On Windows: venv\Scripts\activate
```

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

3. **Create `.env` file:**
```bash
cp .env.example .env
```

4. **Run migrations:**
```bash
python manage.py makemigrations
python manage.py migrate
```

5. **Create a superuser (admin account):**
```bash
python manage.py createsuperuser
```

6. **Start the development server:**
```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/api/`

## API Endpoints

### Users
- `GET /api/users/` - List all users
- `POST /api/users/` - Create a new user
- `GET /api/users/{id}/` - Get user details
- `GET /api/users/me/` - Get current user profile
- `GET /api/users/leaderboard/` - Get top users by experience

### Lessons
- `GET /api/lessons/` - List all lessons
- `POST /api/lessons/` - Create a lesson
- `GET /api/lessons/{id}/` - Get lesson details
- `GET /api/lessons/?difficulty=beginner` - Filter by difficulty
- `GET /api/lessons/?category=python` - Filter by category

### Battles
- `GET /api/battles/` - List all battles
- `POST /api/battles/create_battle/` - Create a new battle
- `GET /api/battles/my_battles/` - Get current user's battles
- `GET /api/battles/{id}/` - Get battle details

### Progress
- `GET /api/progress/my_progress/` - Get current user's progress
- `POST /api/progress/lesson_completed/` - Mark a lesson as completed

## Admin Panel

Access the Django admin panel at `http://localhost:8000/admin/` with your superuser credentials.

## Database

The backend uses SQLite by default. To switch to PostgreSQL, update the `DATABASES` setting in `settings.py`.

## CORS Configuration

CORS is configured to allow requests from:
- `http://localhost:5173` (Frontend development server)
- `http://127.0.0.1:5173`
- `http://localhost:3000`
- `http://127.0.0.1:3000`

## Environment Variables

See `.env.example` for all available environment variables.
