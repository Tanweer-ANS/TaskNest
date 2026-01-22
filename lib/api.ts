export async function fetchTodoTypes() {
    const token = localStorage.getItem("token");

    const res = await fetch("/api/todo-typrs", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return res.json();
}