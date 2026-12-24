import { Button, Drawer } from "antd";
import React, { memo } from "react";
import {
  projectListActions,
  selectProjectModalOpen,
} from "./project-list.slice";
import { useDispatch, useSelector } from "react-redux";

const ProjectModal = memo(() => {
  const dispatch = useDispatch();
  const projectModalOpen = useSelector(selectProjectModalOpen);
  return (
    <Drawer
      onClose={() => dispatch(projectListActions.closeProjectModal())}
      open={projectModalOpen}
      width={"100%"}
    >
      <h1>Project Modal</h1>
      <Button onClick={() => dispatch(projectListActions.closeProjectModal())}>
        关闭
      </Button>
    </Drawer>
  );
});

export default ProjectModal;
