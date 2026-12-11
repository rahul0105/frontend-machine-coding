import React, { useState, type FormEvent } from "react";

// 1. Define the TypeScript interface for a Todo item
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

  // 2. Add a new todo with a unique ID
  const handleAddTodo = (e: FormEvent) => {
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

  // 3. Toggle the completed state when checkbox is clicked
  const handleToggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // Optional: Delete a todo item
  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // 4. Filter todos based on the active filter button
  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "incomplete") return !todo.completed;
    return true;
  });

  //adding a clear button to clear all todos
  const handleClearTodos = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  //X no of todos left to complete
  const itemsLeft = todos.filter((todo) => !todo.completed).length;

  // remove only completed todos
  const completedCount = todos.length - itemsLeft;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todo List</h1>

      {/* Input Form */}
      <form onSubmit={handleAddTodo} style={styles.form}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Add a new task..."
          style={styles.input}
        />
        <button type="submit" style={styles.addButton}>
          Add
        </button>
      </form>

      {/* Filter Buttons */}
      <div style={styles.filterGroup}>
        {(["all", "incomplete", "completed"] as FilterType[]).map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              ...styles.filterButton,
              ...(filter === type ? styles.activeFilter : {}),
            }}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Todo List */}
      <ul style={styles.list}>
        {filteredTodos.length === 0 ? (
          <li style={styles.emptyState}>No tasks found.</li>
        ) : (
          filteredTodos.map((todo) => (
            <li key={todo.id} style={styles.listItem}>
              <label style={styles.label}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleTodo(todo.id)}
                  style={styles.checkbox}
                />
                <span
                  style={{
                    ...styles.todoText,
                    textDecoration: todo.completed ? "line-through" : "none",
                    color: todo.completed ? "#888" : "#222",
                  }}
                >
                  {todo.text}
                </span>
              </label>
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                style={styles.deleteButton}
                aria-label="Delete task"
              >
                ✕
              </button>
            </li>
          ))
        )}
      </ul>
      <span
        style={{ display: "block", marginTop: "16px", textAlign: "center" }}
      >
        {itemsLeft} task{itemsLeft !== 1 ? "s" : ""} left
      </span>
      <button
        style={{
          ...styles.filterButton,
          ...(completedCount === 0 ? styles.filterButtonDisabled : {}),
        }}
        onClick={handleClearTodos}
        disabled={completedCount === 0}
      >
        Clear Completed
      </button>
    </div>
  );
}

// Inline styles for zero-dependency copy-pasting
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: "450px",
    margin: "40px auto",
    padding: "24px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  },
  title: {
    margin: "0 0 20px",
    fontSize: "24px",
    textAlign: "center",
    color: "#111",
  },
  form: {
    display: "flex",
    gap: "8px",
    marginBottom: "16px",
  },
  input: {
    flex: 1,
    padding: "10px 12px",
    fontSize: "16px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    outline: "none",
  },
  addButton: {
    padding: "10px 18px",
    fontSize: "16px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 500,
  },
  filterGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    marginBottom: "16px",
  },
  filterButton: {
    padding: "6px 12px",
    fontSize: "14px",
    backgroundColor: "#f3f4f6",
    color: "#374151",
    border: "1px solid #e5e7eb",
    borderRadius: "6px",
    cursor: "pointer",
  },
  filterButtonDisabled: {
    backgroundColor: "#e5e7eb",
    color: "#9ca3af",
    cursor: "not-allowed",
  },
  activeFilter: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    borderColor: "#2563eb",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 8px",
    borderBottom: "1px solid #eee",
  },
  label: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
    flex: 1,
  },
  checkbox: {
    width: "18px",
    height: "18px",
    cursor: "pointer",
  },
  todoText: {
    fontSize: "16px",
    transition: "color 0.2s ease",
  },
  deleteButton: {
    background: "none",
    border: "none",
    color: "#ef4444",
    fontSize: "16px",
    cursor: "pointer",
    padding: "4px 8px",
  },
  emptyState: {
    textAlign: "center",
    color: "#888",
    padding: "20px 0",
  },
};
