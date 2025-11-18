import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:3000"
})

/* ===========================
   USER SERVICES
=========================== */
export const getUsers = () => api.get("/users")
export const getUser = (id) => api.get(`/users/${id}`)
export const createUser = (data) => api.post("/users", data)
export const updateUser = (id, data) => api.put(`/users/${id}`, data)
export const deleteUser = (id) => api.delete(`/users/${id}`)

/* ===========================
   POST SERVICES
=========================== */
export const getPosts = () => api.get("/posts")
export const getPost = (id) => api.get(`/posts/${id}`)
export const createPost = (data) => api.post("/posts", data)
export const updatePost = (id, data) => api.put(`/posts/${id}`, data)
export const deletePost = (id) => api.delete(`/posts/${id}`)


