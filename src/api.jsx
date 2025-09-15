import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/students',
  // headers for json requests will be set per-request
});

export default API;