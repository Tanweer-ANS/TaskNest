"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Sidebar from "@/components/layout/Sidebar";
import TodoItem from "@/components/todos/TodoItem";
import StatsCard from "@/components/dashboard/StatsCard";
import AddTodo from "@/components/todos/AddTodo";

import { groupTodosByType } from "@/lib/groupTodos";

export default function DashboardPage() {
  const router = useRouter();

  const [todos, setTodos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔐 Auth check + initial fetch
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    fetchTodos();
  }, [router]);

  // 📥 Fetch todos
  const fetchTodos = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const res = await fetch("/api/todos", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setTodos(data);
    } catch (error) {
      console.error("Failed to fetch todos", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Toggle completed
  const toggleTodo = async (id: string, completed: boolean) => {
    const token = localStorage.getItem("token");

    await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ completed }),
    });

    fetchTodos();
  };

  // ❌ Delete todo
  const deleteTodo = async (id: string) => {
    const token = localStorage.getItem("token");

    await fetch(`/api/todos/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchTodos();
  };

  // 📊 Stats
  const completedCount = todos.filter((t) => t.completed).length;
  const pendingCount = todos.length - completedCount;
  const groupedTodos = groupTodosByType(todos);

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      <Sidebar />

      <main className="flex-1 p-6 space-y-6">
        <h1 className="text-2xl font-bold">
          User Dashboard
        </h1>

        {/* ➕ Create Todo */}
        <AddTodo onAdd={fetchTodos} />

        {/* 📊 Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatsCard title="Total Todos" value={todos.length} />
          <StatsCard title="Completed" value={completedCount} />
          <StatsCard title="Pending" value={pendingCount} />
        </div>

        {/* 🔄 Loading */}
        {loading && (
          <p className="text-gray-400">
            Loading todos...
          </p>
        )}

        {/* 📭 Empty */}
        {!loading && todos.length === 0 && (
          <div className="text-center text-gray-400 mt-10">
            <p>No todos yet</p>
            <p className="text-sm mt-2">
              Create your first task to get started
            </p>
          </div>
        )}

        {/* 🗂️ Grouped Todos */}
        {!loading && todos.length > 0 && (
          <div className="space-y-6">
            {Object.entries(groupedTodos).map(
              ([typeName, group]: any) => (
                <div key={typeName}>
                  <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: group.color }}
                    />
                    {typeName}
                  </h2>

                  <div className="space-y-2">
                    {group.items.map((todo: any) => (
                      <TodoItem
                        key={todo._id}
                        todo={todo}
                        onToggle={toggleTodo}
                        onDelete={deleteTodo}
                      />
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </main>
    </div>
  );
}

