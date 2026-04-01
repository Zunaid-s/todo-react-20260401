import React, { useState } from 'react';

function Inserter({ onAdd }) {
    const [todoText, setTodoText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (todoText.trim() !== '') {
            onAdd(todoText);
            setTodoText('');
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Enter message"
                    type="text"
                    value={todoText}
                    onChange={(e) => setTodoText(e.target.value)}/>
                <button type="submit">Add</button>
            </form>
        </div>
    );
}

export default Inserter;