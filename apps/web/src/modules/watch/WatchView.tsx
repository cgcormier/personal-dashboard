import { ListModuleView } from "../shared/ListModuleView";

export function WatchView() {
  return (
    <ListModuleView
      title="To Watch"
      description="Movies, shows, and videos worth coming back to."
      endpoint="/api/watch"
      archiveLabel="Archive"
    />
  );
}
