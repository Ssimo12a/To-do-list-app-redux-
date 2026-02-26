import React from 'react';
import { useSelector, useDispatch } from 'react-redux';  // 1. Les 2 hooks : lire (useSelector) + écrire (useDispatch)
import { setFilter } from '../features/tasks/tasksSlice';
import Task from './Task';

const ListTask = () => {
  const tasks = useSelector(state => state.tasks.tasks);  // 2. Lit le tableau tasks
  const filter = useSelector(state => state.tasks.filter);  // 3. Lit le filtre actuel
  const dispatch = useDispatch();  // 4. Pour envoyer setFilter (CORRIGÉ !)

  // 5. Logique filtre (comme expliqué avant)
  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'pending') return !task.isDone;
    return true;
  });

  return (
    <div>
      {/* 6. Boutons filtre */}
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => dispatch(setFilter('all'))} style={{marginRight: '10px'}}>Toutes</button>
        <button onClick={() => dispatch(setFilter('done'))} style={{marginRight: '10px'}}>Faites</button>
        <button onClick={() => dispatch(setFilter('pending'))}>Pas faites</button>
        <p>Filtre actuel : {filter}</p>
      </div>
      {/* 7. Liste filtrée */}
      <div>
        {filteredTasks.map(task => (
          <Task key={task.id} task={task} />
        ))}
        {filteredTasks.length === 0 && <p>Aucune tâche</p>}
      </div>
    </div>
  );
};

export default ListTask;
