"use client";

import Header from "./components/Header";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";

export default function Home() {
  const [todo, setTodo] = useState({ title: "", desc: "" });
  const [todosList, setTodosList] = useState<any[]>([]);

  // Browser se todos load karna
  useEffect(() => {
    if (typeof window !== "undefined") {
      let todos = localStorage.getItem("todos");
      if (todos) {
        setTodosList(JSON.parse(todos));
      }
    }
  }, []);

  // Add Todo
  const addTodo = () => {
    if (!todo.title || !todo.desc) {
      alert("Please fill in both fields");
      return;
    }

    let updatedTodos = [...todosList, todo];
    setTodosList(updatedTodos);

    if (typeof window !== "undefined") {
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
    }

    setTodo({ title: "", desc: "" });
  };

  // Delete Todo
  const deleteTodo = (index: number) => {
    let updatedTodos = todosList.filter((_, i) => i !== index);
    setTodosList(updatedTodos);

    if (typeof window !== "undefined") {
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
    }
  };

  // Input change handler
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTodo({ ...todo, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="p-8">
          <div className="my-2 font-semibold text-3xl">My Todo App</div>
        </section>

        {/* Add Todo Form */}
        <section className="text-gray-600 body-font">
          <div className="container px-5 py-10 mx-auto">
            <h1 className="mb-4 text-black text-2xl font-bold">Add a Todo</h1>
            <div className="bg-gray-100 rounded-lg p-8 flex flex-col md:ml-auto w-full">
              <div className="relative mb-4">
                <label htmlFor="title" className="leading-7 text-sm text-gray-600">
                  Todo Title
                </label>
                <input
                  onChange={onChange}
                  value={todo.title}
                  type="text"
                  id="title"
                  name="title"
                  className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 py-1 px-3"
                />
              </div>
              <div className="relative mb-4">
                <label htmlFor="desc" className="leading-7 text-sm text-gray-600">
                  Todo Text
                </label>
                <input
                  onChange={onChange}
                  value={todo.desc}
                  type="text"
                  id="desc"
                  name="desc"
                  className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 py-1 px-3"
                />
              </div>
              <button
                onClick={addTodo}
                className="text-white bg-indigo-500 py-2 px-8 rounded hover:bg-indigo-600 w-fit"
              >
                Add Todo
              </button>
            </div>
          </div>
        </section>

        {/* Todo List */}
        <section className="p-8">
          <h2 className="text-xl font-bold mb-4">Your Todos</h2>
          {todosList.length === 0 ? (
            <p className="text-gray-500">No todos yet!</p>
          ) : (
            <ul className="space-y-3">
              {todosList.map((t, index) => (
                <li
                  key={index}
                  className="bg-white shadow p-4 rounded border border-gray-200 flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-semibold text-lg">{t.title}</h3>
                    <p className="text-gray-600">{t.desc}</p>
                  </div>
                  <button
                    onClick={() => deleteTodo(index)}
                    className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
