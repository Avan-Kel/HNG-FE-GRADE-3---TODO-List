// // convex/functions/mutations.ts
// import { mutation } from "convex/server";
// import { v } from "convex/values";

// export const addTodo = mutation({
//   args: {
//     title: v.string(),
//     description: v.optional(v.string()),
//     dueDate: v.optional(v.number()),
//   },
//   handler: async ({ db }, { title, description, dueDate }) => {
//     const now = Date.now();
//     // compute max order + 1 so new items appear at end
//     const max = await db
//       .query("todos")
//       .collect()
//       .then(items => (items.length ? Math.max(...items.map(i => i.order ?? 0)) + 1 : 0));
//     return await db.insert("todos", {
//       title,
//       description,
//       dueDate,
//       completed: false,
//       order: max,
//       createdAt: now,
//     });
//   },
// });

// export const toggleComplete = mutation({
//   args: { id: v.id("todos") },
//   handler: async ({ db }, { id }) => {
//     const todo = await db.get(id);
//     if (!todo) throw new Error("Todo not found");
//     return await db.patch(id, { completed: !todo.completed, updatedAt: Date.now() });
//   },
// });

// export const updateTodo = mutation({
//   args: { id: v.id("todos"), data: v.any() },
//   handler: async ({ db }, { id, data }) => {
//     data.updatedAt = Date.now();
//     return await db.patch(id, data);
//   },
// });

// export const deleteTodo = mutation({
//   args: { id: v.id("todos") },
//   handler: async ({ db }, { id }) => {
//     await db.delete(id);
//     return true;
//   },
// });

// export const reorderTodos = mutation({
//   args: { updates: v.array(v.object({ id: v.id("todos"), order: v.number() })) },
//   handler: async ({ db }, { updates }) => {
//     for (const u of updates) {
//       await db.patch(u.id, { order: u.order, updatedAt: Date.now() });
//     }
//     return true;
//   },
// });
