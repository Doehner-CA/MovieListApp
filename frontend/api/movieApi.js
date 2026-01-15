const API_URL = 'http://localhost:3001/api';

// GET /api - get all movies
export async function getAllMovies() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch movies');
  }
  return response.json();
}

// GET /api/:id - get single movie by ID
export async function getMovie(id) {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch movie');
  }
  return response.json();
}

// POST /api/ - create new movie
export async function createMovie(movie) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(movie),
  });
  if (!response.ok) {
    throw new Error('Failed to create movie');
  }
  return response.json();
}

// PUT /api/:id - update movie by ID
export async function updateMovie(id, movie) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(movie),
  });
  if (!response.ok) {
    throw new Error('Failed to update movie');
  }
  return response.json();
}

// DELETE /api/:id - delete movie by ID
export async function deleteMovie(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete movie');
  }
  return response.json();
}

// DELETE /api/ - delete entire collection
export async function deleteAllMovies() {
  const response = await fetch(API_URL, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete collection');
  }
  return response.json();
}
