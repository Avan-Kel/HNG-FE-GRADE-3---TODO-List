import { ConvexReactClient } from 'convex/react';


// Replace with your deployed Convex URL (or local dev URL while testing)
export const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL || 'https://your-convex-url.convex.dev');


/* --------------------
File: src/types/todo.ts
-------------------- */
export type Todo = {
_id: string; // Convex id field name may vary, adjust if needed
title: string;
description?: string;
dueDate?: number;
completed: boolean;
order: number;
createdAt: number;
updatedAt?: number;
};