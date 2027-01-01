import { useProjectIdInUrl } from "screens/Kanban/utils";

export const useEpicSearchParams = () => ({ projectId: useProjectIdInUrl() });
export const useEpicsQueryKey = () => ["epics", useEpicSearchParams()];
