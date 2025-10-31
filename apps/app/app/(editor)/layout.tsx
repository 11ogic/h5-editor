import { auth, currentUser } from "@repo/auth/server";
import { secure } from "@repo/security";
import type { ReactNode } from "react";
import { env } from "@/env";
import { NotificationsProvider } from "../(authenticated)/components/notifications-provider";

type EditorLayoutProperties = {
  readonly children: ReactNode;
};

/**
 * 编辑器路由组布局
 * - 需要用户登录
 * - 使用全屏布局，不包含全局侧边栏
 * - 保留必要的 Provider（通知、认证等）
 */
const EditorLayout = async ({ children }: EditorLayoutProperties) => {
  // 安全检查
  if (env.ARCJET_KEY) {
    await secure(["CATEGORY:PREVIEW"]);
  }

  // 验证用户登录
  const user = await currentUser();
  const { redirectToSignIn } = await auth();

  if (!user) {
    return redirectToSignIn();
  }

  return (
    <NotificationsProvider userId={user.id}>
      {/* 编辑器使用全屏布局，不包含侧边栏 */}
      {children}
    </NotificationsProvider>
  );
};

export default EditorLayout;

