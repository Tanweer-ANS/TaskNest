"use client";

import { useEffect, useState } from "react";

type Props = {
    onAdd: () => void;
};

export default function AddTodo({ onAdd }: Props) {
    const [title, setTitle] = useState("");
    const [types, setTypes] = useState<any[]>([]);
    const [typeId, setTypeId] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchTypes = async () => {
            const token = localStorage.getItem("token");

            const res = await fetch("/api/todotypes", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            //   const data = await res.json();

            //   // ✅ FIX: always read data.types
            //   setTypes(data.types || []);

            //   if (data.types?.length > 0) {
            //     setTypeId(data.types[0]._id);
            //   }
            const data = await res.json();

            if (Array.isArray(data.types)) {
                setTypes(data.types);
                setTypeId(data.types[0]?._id || "");
            } else {
                setTypes([]);
            }



        };

        fetchTypes();
    }, []);

    const createTodo = async () => {
        if (!title.trim() || !typeId) return;

        setLoading(true);
        const token = localStorage.getItem("token");

        const res = await fetch("/api/todos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                title,
                todoTypeId: typeId,
            }),
        });

        setLoading(false);

        if (!res.ok) {
            const err = await res.json();
            console.error("Create todo failed:", err);
            return;
        }

        setTitle("");
        onAdd();
    };

    return (
        <div className="bg-gray-800 p-4 rounded-xl space-y-3">
            <h2 className="text-lg font-semibold">Create Todo</h2>

            <div className="flex flex-col sm:flex-row gap-3">
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="What needs to be done?"
                    className="flex-1 p-2 rounded bg-gray-700 text-white"
                />

                <select
                    value={typeId}
                    onChange={(e) => setTypeId(e.target.value)}
                    className="p-2 rounded bg-gray-700 text-white"
                >
                    <option value="">Select type</option>

                    {types.map((type) => (
                        <option key={type._id} value={type._id}>
                            {type.name}
                        </option>
                    ))}
                </select>

                <button
                    onClick={createTodo}
                    disabled={loading}
                    className="bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-50"
                >
                    {loading ? "Adding..." : "Add"}
                </button>
            </div>
        </div>
    );
}
