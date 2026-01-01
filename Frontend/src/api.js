import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8081/api/events',
  timeout: 5000,
  auth: {
    username: 'admin',
    password: 'password123'
  }
});

export const getAllEvents = (page = 0, size = 10, sortBy = 'id', sortDir = 'asc') => 
  api.get('', { params: { page, size, sortBy, sortDir } });

export const createEvent = (event) => api.post('', event);
export const updateEvent = (id, event) => api.put(`/${id}`, event);
export const deleteEvent = (id) => api.delete(`/${id}`);
