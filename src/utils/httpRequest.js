import axios from "axios";

const httpRequest = axios.create({
    baseURL: "https://api01.f8team.dev/api",
    withCredentials: false,
});

httpRequest.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

httpRequest.interceptors.response.use(
    (res) => res.data,
    (err) => Promise.reject(err.response?.data || err)
);

export default httpRequest;
