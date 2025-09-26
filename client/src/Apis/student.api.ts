import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllStudent = createAsyncThunk("student/getall", async () => {
  const response = await axios.get(`http://localhost:8080/students`);
  return response.data;
});
export const deleteStudent = createAsyncThunk(
  "student/delete",
  async (id: string) => {
    await axios.delete(`http://localhost:8080/students/${id}`);
    return id;
  }
);
