const BASE_URL = 'http://localhost:3000';

/**
 * Helper to handle standard headers and optional authorization tokens
 */
const getHeaders = (token = null) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

export const MovieAPI = {
  /**
   * Fetch all movies with optional filters, sorting, and pagination
   * Ex: MovieAPI.getAll({ page: 1, genre: 'Action' })
   */
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value);
      }
    });

    const response = await fetch(`${BASE_URL}/movies?${params.toString()}`, {
      method: 'GET',
      headers: getHeaders(),
    });

    if (!response.ok) throw new Error('Failed to fetch movies');
    return response.json(); // Returns { data, total, page, limit }
  },

  /**
   * Search movies using full-text search string
   */
  search: async (query) => {
    const response = await fetch(`${BASE_URL}/movies/search?q=${encodeURIComponent(query)}`, {
      method: 'GET',
      headers: getHeaders(),
    });

    if (!response.ok) throw new Error('Search failed');
    return response.json(); // Returns Movie[]
  },

  /**
   * Find a single movie's details by ID
   */
  getById: async (id) => {
    const response = await fetch(`${BASE_URL}/movies/${id}`, {
      method: 'GET',
      headers: getHeaders(),
    });

    if (!response.ok) throw new Error('Movie not found');
    return response.json(); // Returns single Movie object with ratings
  },

  /**
   * ADMIN ONLY: Trigger TMDB sync seeding pipeline
   * Expects the user's logged-in JWT token
   */
  seedFromTmdb: async (adminToken) => {
    const response = await fetch(`${BASE_URL}/movies/seed/tmdb`, {
      method: 'POST',
      headers: getHeaders(adminToken),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Unauthorized or Seeding Failed');
    }
    return response.json(); // Returns { message, count, movies }
  }
};