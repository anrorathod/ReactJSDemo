import axios from "axios";
import { toast } from "react-toastify";
import NProgress from "nprogress";

// ✅ Optional config
NProgress.configure({
  showSpinner: false,
  trickleSpeed: 200,
});

// ✅ Create instance
const API = axios.create({
  baseURL: "http://demoapi.com/api",
  timeout: 10000,
});


// ===============================
// 🔵 REQUEST INTERCEPTOR
// ===============================
API.interceptors.request.use(
  (req) => {
    // ⏳ START LOADER
    NProgress.start();

    // ⏱️ Track time
    req.metadata = { startTime: new Date() };

    // 🔐 Attach token
    const token = localStorage.getItem("token");
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }

    return req;
  },
  (error) => {
    NProgress.done();
    return Promise.reject(error);
  }
);


// ===============================
// 🟢 RESPONSE INTERCEPTOR
// ===============================
API.interceptors.response.use(
  (response) => {
    // ✅ STOP LOADER
    NProgress.done();

    // ⏱️ Logging
    const duration =
      new Date() - response.config.metadata.startTime;

    // console.log("[API SUCCESS]", {
    //   url: response.config.url,
    //   status: response.status,
    //   duration: `${duration} ms`,
    // });

    if (response.data?.success === false) {
      toast.error(response.data?.error || "Request failed ❌", {
        toastId: response.config.url,
      });
      return Promise.reject(new Error(response.data?.error || "Request failed"));
    }
    NProgress.done();
    return response;
  },


// ===============================
// 🔴 ERROR INTERCEPTOR
// ===============================
  (error) => {
    NProgress.done(); // stop loader

    const status = error.response?.status;

    const message =
      error.config?.customErrorMessage ||
      error.response?.data?.message ||
      error.message ||
      "Something went wrong ❌";

    // 🔔 Toast
    toast.error(message, { toastId: message });

    // 🔐 Auto logout
    if (status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }

    // 🔴 Logging
    console.error("[API ERROR]", {
      url: error.config?.url,
      status,
      message,
    });

    return Promise.reject(error);
  }
);

export default API;