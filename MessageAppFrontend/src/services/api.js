import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api"
});

/*
Attach JWT to every request
*/
api.interceptors.request.use((config) => {

  const token = sessionStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;

});

/*
Handle expired sessions
*/
api.interceptors.response.use(
  (response) => response,
  (error) => {

    if (error.response && error.response.status === 401) {

      sessionStorage.removeItem("token");
      sessionStorage.removeItem("myName");

      console.log("Session expired. Redirecting to login.");

      window.location.href = "/";
    }

    return Promise.reject(error);
  }
);

export default api;