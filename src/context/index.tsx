import React, { ReactNode } from "react";
import { AuthProvider } from "./auth-context";
import { QueryClient, QueryClientProvider } from "react-query";
import { Provider } from "react-redux";
import { store } from "store";

// 为以后加更多 Provider 准备,所以这里封装一个AppProviders
export const AppProviders = ({ children }: { children: ReactNode }) => {
  return (
    // React Query负责发请求、保存结果、处理加载和失败，让组件只管展示数据
    <Provider store={store}>
      <QueryClientProvider client={new QueryClient()}>
        <AuthProvider>{children}</AuthProvider>
      </QueryClientProvider>
    </Provider>
  );
};
