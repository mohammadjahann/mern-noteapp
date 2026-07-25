import type { RouteObject } from "react-router";
import HomePage from "./pages/HomePage";
import NoteDetailPage from "./pages/NoteDetailPage";
import CreatePage from "./pages/CreatePage";

export const Routes: RouteObject[] = [
    { path: '/', element: <HomePage /> },
    { path: '/note/:id', element: <NoteDetailPage /> },
    { path: '/create', element: <CreatePage /> }
]