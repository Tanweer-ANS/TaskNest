export function groupTodosByType(todos: any[]) {
  return todos.reduce((groups: any, todo) => {
    const typeName = todo.typeId.name;

    if (!groups[typeName]) {
      groups[typeName] = {
        color: todo.typeId.color,
        items: [],
      };
    }

    groups[typeName].items.push(todo);
    return groups;
  }, {});
}
