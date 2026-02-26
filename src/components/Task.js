// 1. Composant unique par tâche (props = une tâche du state)
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../features/tasks/tasksSlice';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);  // 2. Mode édition (double-clic)
  const [editText, setEditText] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => dispatch(toggleTask(task.id));  // 3. Toggle fait/pas fait
  const handleEdit = () => {
    if (editText.trim()) {
      dispatch(editTask({ id: task.id, description: editText.trim() }));  // 4. Sauvegarde édition
    }
    setIsEditing(false);
  };

  return (
    <div style={{
      padding: '10px',
      margin: '5px 0',
      border: '1px solid #ccc',
      borderRadius: '5px',
      display: 'flex',
      alignItems: 'center',
      textDecoration: task.isDone ? 'line-through' : 'none'  // 5. Barré si fait
    }}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={handleToggle}
        style={{ marginRight: '10px' }}
      />
      {isEditing ? (  // 6. Mode édition : input
        <>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleEdit}  // 7. Sauvegarde sur perte focus
            onKeyDown={(e) => e.key === 'Enter' && handleEdit()}  // Enter aussi
            autoFocus
            style={{ flex: 1, padding: '5px' }}
          />
        </>
      ) : (  // 8. Mode normal : texte + double-clic
        <span
          onDoubleClick={() => setIsEditing(true)}
          style={{ flex: 1, cursor: 'pointer' }}
        >
          {task.description}
        </span>
      )}
    </div>
  );
};

export default Task;
