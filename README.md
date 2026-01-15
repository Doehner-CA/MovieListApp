# Movie List App

A full-stack movie collection management application built with React Native and Express.js.

## Tech Stack

- **Frontend**: React Native (Expo)
- **Backend**: Node.js, Express.js
- **Database**: SQLite

## Features

- View all movies in your collection
- Add new movies with title, year, genre, director, and language
- Edit existing movie details
- Delete individual movies
- Delete entire collection (with confirmation)
- Pull-to-refresh functionality

## Screenshots

![Screenshot1](./sc1.png)
![Screenshot2](./sc2.png)

## Getting Started

### Prerequisites

- Node.js
- npm
- Expo Go app (for mobile testing) or iOS Simulator

### Installation

1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/MovieListApp.git
cd MovieListApp
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

### Running the App

1. Start the backend server (runs on port 3001)
```bash
cd backend
npm start
```

2. In a new terminal, start the frontend
```bash
cd frontend
npm start
```

3. Press `i` for iOS Simulator or scan the QR code with Expo Go

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api` | Get all movies |
| POST | `/api` | Add new movie |
| GET | `/api/:id` | Get movie by ID |
| PUT | `/api/:id` | Update movie |
| DELETE | `/api/:id` | Delete movie |
| DELETE | `/api` | Delete all movies |
