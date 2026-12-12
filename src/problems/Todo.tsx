import React, { useState, type FormEvent } from "react";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

type FilterType = "all" | "completed" | "incomplete";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState<string>("");
  const [filter, setFilter] = useState<FilterType>("all");

  const handleAddTodo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedText = inputText.trim();
    if (!trimmedText) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: trimmedText,
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);
    setInputText("");
  };

  const handleToggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "incomplete") return !todo.completed;
    return true;
  });

  const itemsLeft = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - itemsLeft;

  return (
    <div className="max-w-md mx-auto my-10 p-6 font-sans bg-white rounded-xl shadow-md border border-gray-100">
      <h1 className="mb-5 text-2xl font-bold text-center text-gray-900">
        Todo List
      </h1>

      {/* Input Form */}
      <form onSubmit={handleAddTodo} className="flex gap-2 mb-4">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 px-3 py-2.5 text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-4 py-2.5 text-base font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
        >
          Add
        </button>
      </form>

      {/* Filter Buttons */}
      <div className="flex justify-center gap-2 mb-4">
        {(["all", "incomplete", "completed"] as FilterType[]).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setFilter(type)}
            className={`px-3 py-1.5 text-sm font-medium rounded-md border transition-colors cursor-pointer ${
              filter === type
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200"
            }`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Todo List */}
      <ul className="divide-y divide-gray-200">
        {filteredTodos.length === 0 ? (
          <li className="py-6 text-center text-gray-400">No tasks found.</li>
        ) : (
          filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between py-3 px-2 hover:bg-gray-50 transition-colors"
            >
              <label className="flex items-center gap-3 cursor-pointer flex-1 min-w-0">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer shrink-0"
                />
                <span
                  className={`text-base break-words transition-colors ${
                    todo.completed
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {todo.text}
                </span>
              </label>
              <button
                type="button"
                onClick={() => handleDeleteTodo(todo.id)}
                aria-label="Delete task"
                className="ml-2 px-2 py-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors cursor-pointer shrink-0"
              >
                ✕
              </button>
            </li>
          ))
        )}
      </ul>

      {/* Footer Info & Clear Button */}
      <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100 text-sm text-gray-600">
        <span>
          {itemsLeft} task{itemsLeft !== 1 ? "s" : ""} left
        </span>
        <button
          type="button"
          onClick={handleClearCompleted}
          disabled={completedCount === 0}
          className={`px-3 py-1.5 rounded-md border font-medium transition-colors ${
            completedCount === 0
              ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
              : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 cursor-pointer"
          }`}
        >
          Clear Completed
        </button>
      </div>
    </div>
  );
}
