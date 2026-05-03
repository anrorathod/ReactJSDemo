import API from "./axios";

 
export const loginUser = (data, config = {}) =>
  API.post("/User/login", data, config);

export const registerUser = (data) => API.post("/User/register", data);

//export const categoriesList = () => API.get("/Category");
