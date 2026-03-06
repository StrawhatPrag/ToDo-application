import React, { useEffect, useState } from "react";

const App = () => {
  const [todos, settodos] = useState(() => {
    const savedtodos = localStorage.getItem("todos");
    return savedtodos ? JSON.parse(savedtodos) : [];
  });

  function Handleaddtodo(newTodo) {
    console.log(newTodo);
    settodos((prevTodos) => [...prevTodos, newTodo]);
  }

  function Deletetodo(id) {
    settodos((prevTodos) =>
      prevTodos.filter((prevTodos) => prevTodos.id !== id)
    );
  }

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="flex flex-col items-center p-8 bg-gray-200 w-[50%] ml-[25%] mt-10">
      <h1 className="text-3xl font-bold text-blue-500 mb-6">TODO list</h1>
      <div className="bg-white rounded-xl shadow-md w-full p-6">
        <AddTodo onAddTodo={Handleaddtodo} />
        <DisplayTodo
          todos={todos}
          onDeleteTodo={Deletetodo}
          settodos={settodos}
        />
      </div>
    </div>
  );
};

export default App;

function AddTodo({ onAddTodo }) {
  const [description, setdescription] = useState("");
  const newtodo = { description, id: new Date() };

  return (
    <div className="flex items-center gap-2 mb-4">
      <input
        type="text"
        placeholder="Add Todo"
        onChange={(e) => setdescription(e.target.value)}
        value={description}
        className="grow border border-gray-300 rounded-lg px-3 py-2 outline-none focus: ring-2 focus: ring-blue-400"
      />
      <button
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition"
        onClick={() => {
          onAddTodo(newtodo);
          setdescription("");
        }}
      >
        ADD
      </button>
    </div>
  );
}

function DisplayTodo({ todos, onDeleteTodo, settodos }) {
  function Edittodo(id) {
    const description = prompt("Update your Todo");
    settodos((todos) =>
      todos.map((todo) => (todo.id === id ? { ...todo, description } : todo))
    );
  }
  return (
    <div>
      {todos.length > 0 ? (
        todos.map((todo) => {
          return (
            <div
              key={todo.id}
              className="flex justify-between items-center bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-lg mb-2 shadow-sm"
            >
              <span className="text-gray-700 font-medium">
                {todo.description}
              </span>
              <div className="flex gap-3 text-lg cursor-pointer">
                <span onClick={() => Edittodo(todo.id)}>🖋️</span>
                <span onClick={() => onDeleteTodo(todo.id)}>🗑️</span>
              </div>
            </div>
          );
        })
      ) : (
        <p className="text-center text-gray-700 italic">Empty</p>
      )}
    </div>
  );
}
