import React from 'react';

export function Viewer({ todos, onDelete }) {

    return (
        <div>
            <h1>Todo List</h1>
            <ul>
                {todos.map((todo) => (
                    <div key={todo.id}>
                        <input
                            type="checkbox"
                            onChange={() => onDelete(todo.id)}
                        />
                        <li id={todo.id} style={{ display: 'inline', marginLeft: '10px' }}>
                            {todo.task}
                        </li>
                        <br />
                    </div>
                ))}
            </ul>
        </div>
    );
}

export default Viewer;