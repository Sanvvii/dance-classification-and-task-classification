import axios from "axios";

const API = "http://127.0.0.1:8001";

export const registerUser = (email: string, password: string) => {
  return axios.post(`${API}/register`, null, {
    params: { email, password },
  });
};

export const loginUser = (email: string, password: string) => {
  return axios.post(`${API}/login`, null, {
    params: { email, password },
  });
};
