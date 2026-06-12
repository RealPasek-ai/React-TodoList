import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      localStorage.setItem("todos-data", JSON.stringify([...todos, { id: Date.now(), text: input, completed: false }]))
      setInput("");
    }
  };

  useEffect(() => {
    const storedTodosData = localStorage.getItem("todos-data");
    if (storedTodosData) {
      setTodos(JSON.parse(storedTodosData));
    } else {
      localStorage.setItem("todos-data", JSON.stringify([]));
    }
  }, []);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-cyan-500 to-blue-500">
        <div className="bg-white shadow-lg rounded-3xl p-16">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            Today Todo List
          </h1>
          <div className="mb-4 flex">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              type="text"
              placeholder="Enter your new task"
              className="grow px-3 py-2 border rounded-l-lg focus:outline-none focus:ring-1 focus:ring-black"
            />
            <button
              onClick={addTodo}
              className="bg-black text-white px-4 py-2 rounded-r-lg cursor-pointer"
            >
              Add
            </button>
          </div>
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center p-3 rounded-lg bg-slate-100 border border-gray-200"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() =>
                    setTodos(
                      todos.map((t) =>(
                        t.id === todo.id
                          ? { ...t, completed: !t.completed }
                          : t
                      ))
                    )}
                  className="mr-2 h-5 w-5 text-black "
                />
                <span
                  className={
                    `grow ${todo.completed ? "line-through text-gray-500" : "text-black"}`
                  }
                >
                  {todo.text}
                </span>
                <button
                  onClick={() =>
                    setTodos(todos.filter((t) => t.id !== todo.id))
                  }
                  className="ml-2 border-none bg-red-500 text-white rounded-lg px-2 py-1 cursor-pointer "
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
