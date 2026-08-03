import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { client } from '../../api/client';

const initialState = [];

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const response = await client.get('/fakeApi/users')
  return response.data
});

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder
        .addCase(fetchUsers.pending, (state, action) => {
            // Optionally handle loading state
        })
        .addCase(fetchUsers.fulfilled, (state, action) => {
            return action.payload;
        })
        .addCase(fetchUsers.rejected, (state, action) => {
            // Optionally handle error state
        });
    },
});

export default usersSlice.reducer;