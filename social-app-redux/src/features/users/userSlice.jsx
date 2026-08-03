import { createSlice } from '@reduxjs/toolkit'

const initialState = [
  { id: '0', name: 'Ihab' },
  { id: '1', name: 'John' },
  { id: '2', name: 'Jane' },
];

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
});

export default usersSlice.reducer;