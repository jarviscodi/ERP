import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { useDispatch } from "react-redux";

// ✅ Fetch Projects
export const fetchProjects = createAsyncThunk(
  "projects/fetch",
  async (_, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/project/getProject`);
      return fulfillWithValue(response.data.projects || []);
    } catch (error) {
      return rejectWithValue("Failed to fetch projects");
    }
  }
);

// ✅ Add Project
export const addProject = createAsyncThunk(
  "projects/add",
  async (projectData, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/project/addProject`, projectData);
      return fulfillWithValue(response.data.project);
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to add project");
    }
  }
);

// ✅ Delete Project
export const deleteProject = createAsyncThunk(
  "projects/delete",
  async ({ ProjectID }, { fulfillWithValue, rejectWithValue }) => {
    try {
      await axios.delete(`${process.env.REACT_APP_BASE_URL}/project/deleteProject`, {
        headers: { "Content-Type": "application/json" },
        data: { ProjectID },
      });
      return fulfillWithValue(ProjectID);
      
    } catch (error) {
      return rejectWithValue("Failed to delete project");
    }
  }
);

// ✅ Slice
const projectSlice = createSlice({
  name: "projects",
  initialState: {
    projects: [],
    loading: false,
    error: "",
    success: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Fetch
    builder.addCase(fetchProjects.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
    builder.addCase(fetchProjects.fulfilled, (state, { payload }) => {
      state.projects = payload;
      state.loading = false;
    });
    builder.addCase(fetchProjects.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Add
    builder.addCase(addProject.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
    builder.addCase(addProject.fulfilled, (state, { payload }) => {
      state.projects.push(payload);
      state.loading = false;
    });
    builder.addCase(addProject.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    // Delete
    builder.addCase(deleteProject.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
    builder.addCase(deleteProject.fulfilled, (state, { payload }) => {
      state.projects = state.projects.filter((proj) => proj.WorkOrderNo !== payload);
      state.loading = false;
    });
    builder.addCase(deleteProject.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
  },
});

export default projectSlice.reducer;

