import { Button, Drawer } from "antd";
import React, { memo } from "react";
import { useProjectModal } from "./utils";

const ProjectModal = memo(() => {
  const { projectModalOpen, close } = useProjectModal();
  return (
    <Drawer onClose={close} open={projectModalOpen} width={"100%"}>
      <h1>Project Modal</h1>
      <Button onClick={close}>关闭</Button>
    </Drawer>
  );
});

export default ProjectModal;
