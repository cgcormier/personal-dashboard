import { ListModuleView } from "../shared/ListModuleView";

export function EpiphaniesView() {
  return (
    <ListModuleView
      title="Epiphanies"
      description="Ideas and realizations that deserve a second look."
      endpoint="/api/epiphanies"
      primaryField="body"
      archiveLabel="Archive"
    />
  );
}
