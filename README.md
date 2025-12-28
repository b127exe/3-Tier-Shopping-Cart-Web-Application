# 3-Tier Application

A full-stack Shopping Cart(MartX) application with Flask backend and React.js frontend.

## Architecture

- **Backend**: Python Flask REST API
- **Frontend**: React.js
- **Database**: MySQL

## Project Structure
```
project/
├── backend/          # Flask API
│   ├── venv/
│   ├── database/
│   │   └── migration.py
│   ├── models/
│   │   └── category.py
│   │   └── order.py
│   │   └── product.py
│   ├── connection.py
│   └── requirements.txt
└── frontend/         # React app
```

## Setup Instructions

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Create and activate virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure database connection in `connection.py`

5. Run database migration:
```bash
python -m database.migration

# Also in development mode adjust your react frontend origins in main.py CORS
```

6. Start Flask server:
```bash
python main.py
```

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

## Screenshots

### Home Page
![Home Page](screenshots/home.png)
![Shopping Cart](screenshots/cart.png)

## Technologies Used

**Backend:**
- Python Flask
- MySQL
- REST API

**Frontend:**
- React.js
- Axios/Fetch API