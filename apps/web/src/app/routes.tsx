import type { ReactElement } from "react";
import { EpiphaniesView } from "../modules/epiphanies/EpiphaniesView";
import { TodosView } from "../modules/todos/TodosView";
import { WatchView } from "../modules/watch/WatchView";

export type RouteKey = "home" | "todos" | "epiphanies" | "watch";

export const routes: Record<Exclude<RouteKey, "home">, { title: string; element: ReactElement }> = {
  todos: { title: "Todos", element: <TodosView /> },
  epiphanies: { title: "Epiphanies", element: <EpiphaniesView /> },
  watch: { title: "To Watch", element: <WatchView /> }
};
