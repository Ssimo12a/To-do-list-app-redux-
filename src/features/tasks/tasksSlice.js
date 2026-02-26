// 1. Import createSlice de Redux Toolkit (comme ton compteur)
import { createSlice, nanoid } from '@reduxjs/toolkit';

// 2. État initial : tableau vide de tâches + filtre par défaut "all"
const initialState = {
  tasks: [],      // [{id: 'abc', description: 'Apprendre React', isDone: false}]
  filter: 'all'   // 'all', 'done', 'pending'
};

// 3. Slice = reducer + actions automatiques (principe Redux unidirectionnel)
const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // 4. Ajouter tâche : push nouvelle avec nanoid (unique ID)
    addTask: (state, action) => {
      state.tasks.push({
        id: nanoid(),     // ID unique auto
        description: action.payload,
        isDone: false
      });
    },
    // 5. Toggle fait/pas fait
    toggleTask: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    // 6. Modifier : remplace description par ID
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) task.description = description;
    },
    // 7. Changer filtre
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

// 8. Export actions (comme dispatch(increment()) dans ton compteur)
export const { addTask, toggleTask, editTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;
