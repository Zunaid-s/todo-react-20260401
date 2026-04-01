import React, { useState } from 'react';
import Viewer from './components/viewer';
import Inserter from './components/inserter';
import { getData, addData, deleteData } from './components/data';

function App() {
    const [todos, setTodos] = useState(getData());

    const handleAddTodo = (todoText) => {
        addData(todoText);
        setTodos([...getData()]);
    };

    const handleDeleteTodo = (id) => {
        deleteData(id);
        setTodos([...getData()]);
    };

    return (
        <div>
            <h1>Simple Todo application</h1>
            <Inserter onAdd={handleAddTodo} />
            <Viewer todos={todos} onDelete={handleDeleteTodo} />
        </div>
    );
}

export default App;