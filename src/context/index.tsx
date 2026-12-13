import React, { ReactNode } from "react";
import { AuthProvider } from "./auth-context";

// 为以后加更多 Provider 准备,所以这里封装一个AppProviders
export const AppProviders = ({ children }: { children: ReactNode }) => {
  return <AuthProvider>{children}</AuthProvider>;
};
