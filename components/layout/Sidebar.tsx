"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type TodoType = {
  _id: string;
  name: string;
  color: string;
};

export default function Sidebar() {
  const router = useRouter();

  const [types, setTypes] = useState<TodoType[]>([]);
  const [newTypeName, setNewTypeName] = useState("");
  const [newTypeColor, setNewTypeColor] = useState("#6366f1");
  const [creating, setCreating] = useState(false);

  // 🔄 Fetch todo types
  const fetchTypes = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/todotypes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      // backend returns array directly
      if (Array.isArray(data)) {
        setTypes(data);
      } else {
        setTypes([]);
      }
    } catch (err) {
      console.error("Failed to fetch todo types", err);
      setTypes([]);
    }
  };

  useEffect(() => {
    fetchTypes();
  }, []);

  // ➕ Create new todo type
  const createType = async () => {
    if (!newTypeName.trim()) return;

    try {
      setCreating(true);
      const token = localStorage.getItem("token");

      const res = await fetch("/api/todotypes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: newTypeName,
          color: newTypeColor,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        console.error("Create todo type failed:", text);
        return;
      }


      setNewTypeName("");
      fetchTypes(); // 🔄 refresh list
    } catch (err) {
      console.error("Error creating todo type", err);
    } finally {
      setCreating(false);
    }
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <aside className="w-64 bg-gray-800 p-4 flex flex-col justify-between text-white">
      <div>
        <h2 className="text-xl font-semibold mb-6">
          TaskNest
        </h2>

        <nav className="space-y-4">
          <p
            className="cursor-pointer hover:text-indigo-400"
            onClick={() => router.push("/dashboard")}
          >
            Dashboard
          </p>

          {/* 📂 Todo Types */}
          <div>
            {/* <p className="text-gray-400 text-sm mb-2">
              Todo Types
            </p> */}

            <div className="space-y-1">
              {types.map((type) => (
                <div
                  key={type._id}
                  className="flex items-center gap-2 text-sm cursor-pointer hover:text-indigo-400"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: type.color }}
                  />
                  {type.name}
                </div>
              ))}
            </div>

            {/* ➕ Add Todo Type */}
            <div className="mt-4 space-y-2">
              <input
                value={newTypeName}
                onChange={(e) => setNewTypeName(e.target.value)}
                placeholder="New type name"
                className="w-full p-2 rounded bg-gray-700 text-sm outline-none"
              />

              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={newTypeColor}
                  onChange={(e) => setNewTypeColor(e.target.value)}
                  className="w-10 h-10 rounded cursor-pointer"
                />

                <button
                  onClick={createType}
                  disabled={creating}
                  className="flex-1 bg-indigo-600 py-2 text-sm rounded hover:bg-indigo-700 disabled:opacity-50"
                >
                  {creating ? "Adding..." : "Add Type"}
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      <button
        onClick={logout}
        className="text-red-400 hover:text-red-500 text-sm"
      >
        Logout
      </button>
    </aside>
  );
}
