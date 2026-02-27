// import { RootState } from '@/store/store';
// import { UserProfileType } from '@/types/Profile';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../store';


interface UserState {
  user: unknown | null;
  isLoading: boolean;
}

const initialState: UserState = {
  user: null,
  isLoading: true,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<unknown>) => {
      state.user = action.payload;
      state.isLoading = false;
    },
    resetUser: (state) => {
      state.user = null;
      state.isLoading = true;
    },
  },
});

export const { setUser, resetUser } = userSlice.actions;
export const selectUser = (state: RootState) => state.user.user;
export const selectUserLoading = (state: RootState) => state.user.isLoading;
export default userSlice.reducer;
