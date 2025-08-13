import { useState } from "react";
import "./App.css";

function App() {
    const [todolist, setTodolist] = useState([]);
    const [input, setInput] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(null);

    function AddOrUpdateTodo() {
        if (!input) return alert("Todo is required");

        if (isEditing) {
            const copy = [...todolist];
            copy[currentIndex] = input;
            setTodolist(copy);
            setIsEditing(false);
            setCurrentIndex(null);
        } else {
            setTodolist([...todolist, input]);
        }
        setInput("");
    }

    function editTodo(index) {
        setInput(todolist[index]);
        setIsEditing(true);
        setCurrentIndex(index);
    }

    function deleteTodo(index) {
        const copy = [...todolist];
        copy.splice(index, 1);
        setTodolist(copy);
    }
    return (
<div>
        <div className="container">
            <img className="illustration" src="/images/pushing boy.png" alt="Thinking boy" />
            <div className="app">
                <div className="header">
                    <h2>Today</h2>
                    <p>📅18 Jun 2019, Tuesday</p>
                </div>

                <div className="search-bar">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Input a Todo"
                    />
                    <button className="serchbtn" onClick={AddOrUpdateTodo}>
                        {isEditing ? "Update" : "Add"}
                    </button>
                </div>

                <div className="todo-list">
                    {todolist.map((todo, index) => (
                        <div className="todo-card" key={index}>
                            <div className="todo-text">{todo}</div>
                            <div className="todo-actions">
                                <button onClick={() => editTodo(index)}>✏️</button>
                                <button onClick={() => deleteTodo(index)}>🗑️</button>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="add-task-btn">+ Add new task</button>
            </div>
        </div>
</div>
);
}
export default App;