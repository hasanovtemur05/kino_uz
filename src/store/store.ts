import { configureStore } from '@reduxjs/toolkit';
// import counterSlice from './features/counter/counterSlice';
import userSlice from './features/user/userClise';
// import userInfoSlice from './features/userInfo/userInfoSlice';
// import quizResultSlice from '@/store/features/QuizResult/QuizResultSlice';
// import authSlice from '@/store/features/auth/authSlice';
// import similarVacanciesSlice from '@/store/features/vacancy/similarVacanciesSlice';
// import donationSlice from '@/store/features/donation/donationSlice';
// import leaderSlice from '@/store/features/selectedLeader/selectedLeaderSlice';
// import modulesSlice from '@/store/features/courseModule/courseModuleSlice';
// import currentLessonSlice from '@/store/features/currentLesson/currentLesson';
// import leaderboardSlice from '@/store/features/leaderboard/leaderboardSlice';
// import authModalSlice from '@/store/features/authModal/authModalSlice';
// import otherUserSlice from '@/store/features/otherUser/otherUserSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
    //   counter: counterSlice,
      user: userSlice,
    //   auth: authSlice,
    //   userInfo: userInfoSlice,
    //   quizResult: quizResultSlice,
    //   similarVacancies: similarVacanciesSlice,
    //   donation: donationSlice,
    //   leader: leaderSlice,
    //   modules: modulesSlice,
    //   currentLesson: currentLessonSlice,
    //   leaderboard: leaderboardSlice,
    //   authModal: authModalSlice,
    //   otherUser: otherUserSlice,
    },
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
