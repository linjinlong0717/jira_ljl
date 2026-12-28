import { useMemo } from "react";
import { useProject } from "utils/project";
import { useUrlQueryParam } from "utils/url";

export const useProjectSearchParams = () => {
  const [param, setParam] = useUrlQueryParam(["name", "personId"]);
  return [
    useMemo(
      () => ({ ...param, personId: Number(param.personId) || undefined }),
      [param],
    ),
    setParam,
  ] as const;
};

export const useProjectsQueryKey = () => {
  const [params] = useProjectSearchParams();
  return ["projects", params];
};

export const useProjectModal = () => {
  const [{ projectCreate, editingProjectId }, setProjectModalParams] =
    useUrlQueryParam(["projectCreate", "editingProjectId"]);
  const { data: editingProject, isLoading } = useProject(
    Number(editingProjectId),
  );

  const open = () => {
    setProjectModalParams({
      projectCreate: true,
      editingProjectId: undefined,
    });
  };
  const close = () => {
    setProjectModalParams({
      projectCreate: undefined,
      editingProjectId: undefined,
    });
  };
  const startEdit = (id: number) => {
    setProjectModalParams({
      projectCreate: undefined,
      editingProjectId: id,
    });
  };

  return {
    projectModalOpen: projectCreate === "true" || Boolean(editingProjectId),
    open,
    close,
    startEdit,
    editingProject,
    isLoading,
  } as const;
};
