// 1. Composant pour ajouter tâche (input + bouton)
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';  // 2. useDispatch pour envoyer actions
import { addTask } from '../features/tasks/tasksSlice';

const AddTask = () => {
  const [description, setDescription] = useState('');  // 3. State local pour input
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description.trim()) {  // 4. Évite tâches vides
      dispatch(addTask(description.trim()));  // 5. Action → slice → state
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Nouvelle tâche..."
        style={{ padding: '10px', width: '300px', marginRight: '10px' }}
      />
      <button type="submit" style={{ padding: '10px 20px' }}>Ajouter</button>
    </form>
  );
};

export default AddTask;
