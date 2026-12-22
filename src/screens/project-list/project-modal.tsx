import { Button, Drawer } from "antd";
import React, { memo } from "react";

const ProjectModal = memo(
  (props: { projectModalOpen: boolean; onClose: () => void }) => {
    return (
      <Drawer
        onClose={props.onClose}
        open={props.projectModalOpen}
        width={"100%"}
      >
        <h1>Project Modal</h1>
        <Button onClick={props.onClose}>关闭</Button>
      </Drawer>
    );
  },
);

export default ProjectModal;
