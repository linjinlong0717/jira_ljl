import { useMemo } from "react";
import { useUrlQueryParam } from "utils/url";

export const useProjectSearchParams = () => {
  const [param, setParam] = useUrlQueryParam(["name", "personId"]);
  const searchParams = useMemo(
    () => ({ ...param, personId: Number(param.personId) || undefined }),
    [param],
  );

  return [searchParams, setParam] as const;
};
