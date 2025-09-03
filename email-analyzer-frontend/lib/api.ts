import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:1000", // backend URL
});

export async function fetchEmails() {
  const res = await API.get("/emails");
  return res.data;
}

export async function processEmails() {
  const res = await API.post("/emails/process");
  return res.data;
}
