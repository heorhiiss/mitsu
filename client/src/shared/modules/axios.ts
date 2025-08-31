import axios from 'axios';
import { API_PATH } from '../constants/general';

export const axiosInstance = axios.create({
  baseURL: API_PATH,
});
