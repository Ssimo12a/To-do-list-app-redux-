// 1. Configure le store global (source unique de vérité)
import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from '../features/tasks/tasksSlice';

export const store = configureStore({
  reducer: {
    tasks: tasksReducer  // tasks = state.tasks dans useSelector
  }
});
