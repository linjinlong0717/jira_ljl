import { useQuery } from "react-query";
import { useHttp } from "./http";
import { Kanban } from "types/kanban";

export const usekanbans = (param?: Partial<Kanban>) => {
  const client = useHttp();

  return useQuery<Kanban[]>(["kanbans", param], () =>
    client("kanbans", { data: param }),
  );
};
