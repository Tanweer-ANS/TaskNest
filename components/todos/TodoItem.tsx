"use client";

type Props = {
  todo: any;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
}: Props) {
  return (
    <div className="flex items-center justify-between bg-gray-800 p-3 rounded-lg">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo._id, !todo.completed)}
        />
        <span
          className={`${
            todo.completed
              ? "line-through text-gray-500"
              : "text-white"
          }`}
        >
          {todo.title}
        </span>

        <span
          className="text-xs px-2 py-1 rounded"
          style={{
            backgroundColor: todo.typeId.color,
          }}
        >
          {todo.typeId.name}
        </span>
      </div>

      <button
        onClick={() => onDelete(todo._id)}
        className="text-red-400 hover:text-red-500"
      >
        ✕
      </button>
    </div>
  );
}
