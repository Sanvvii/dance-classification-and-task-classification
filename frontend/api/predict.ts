import axios from "axios";

const API = "http://127.0.0.1:8001";

const withOptionalUser = (file: File, userEmail?: string) => {
  const form = new FormData();
  form.append("file", file);
  if (userEmail) {
    form.append("user_email", userEmail);
  }
  return form;
};

export const predictAuto = (file: File, userEmail?: string) => {
  const form = withOptionalUser(file, userEmail);
  return axios.post(`${API}/predict/auto`, form);
};

export const predictDance = (file: File, userEmail?: string) => {
  const form = withOptionalUser(file, userEmail);
  return axios.post(`${API}/dance/`, form);
};

export const predictMudra = (file: File, userEmail?: string) => {
  const form = withOptionalUser(file, userEmail);
  return axios.post(`${API}/predict/mudra`, form);
};

export const predictPosture = (file: File, userEmail?: string) => {
  const form = withOptionalUser(file, userEmail);
  return axios.post(`${API}/posture/`, form);
};

export const fetchHistory = (email: string) =>
  axios.get(`${API}/history/${encodeURIComponent(email)}`);
