import React, { memo } from "react";
import { Popover, Typography, List, Divider } from "antd";
import styled from "@emotion/styled";
import { ButtonNoPadding } from "./lib";
import { useUsers } from "utils/user";

const UserPopover = memo(() => {
  const { data: users, refetch } = useUsers();

  const content = (
    <ContentContainer>
      <Typography.Text type={"secondary"}>组员列表</Typography.Text>
      <List>
        {users?.map((user) => (
          <List.Item key={user.id}>
            <List.Item.Meta title={user.name} />
          </List.Item>
        ))}
      </List>
      <Divider />
    </ContentContainer>
  );
  return (
    <Popover
      onOpenChange={() => refetch()}
      placement={"bottom"}
      content={content}
    >
      <span>组员</span>
    </Popover>
  );
});

export default UserPopover;

const ContentContainer = styled.div`
  min-width: 30rem;
`;
