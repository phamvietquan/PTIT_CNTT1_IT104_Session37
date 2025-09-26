import { createSlice } from "@reduxjs/toolkit";
import { deleteStudent, getAllStudent } from "../../Apis/student.api";
type Student = {
  id: string;
  name: string;
  age: number;
  grade: string;
};
type initialStateType = {
  status: "idle" | "pending" | "success" | "failed";
  data: Student[];
  error?: null | string;
};
const initialState: initialStateType = {
  status: "idle",
  data: [],
};
const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getAllStudent.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getAllStudent.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(getAllStudent.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "fail call api";
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.status = "success";
        state.data = state.data.filter((e) => e.id != action.payload);
      });
  },
});

export default studentSlice.reducer;
