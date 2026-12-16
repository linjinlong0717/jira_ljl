import React, { memo } from "react";
import { Link } from "react-router-dom";
import { Routes, Route, Navigate } from "react-router";
import KanbanScreen from "screens/Kanban";
import EpicScreen from "screens/epic";

const ProjectScreen = memo(() => {
  return (
    <div>
      <h1>ProjectScreen</h1>
      <Link to={"kanban"}>看板</Link>
      <Link to={"epic"}>任务组</Link>
      <Routes>
        {/*projects/:projectId/kanban*/}
        <Route path={"/kanban"} element={<KanbanScreen />}></Route>
        {/*projects/:projectId/epic*/}
        <Route path={"/epic"} element={<EpicScreen />}></Route>
        <Route index element={<Navigate to="kanban" replace />} />
      </Routes>
    </div>
  );
});

export default ProjectScreen;
