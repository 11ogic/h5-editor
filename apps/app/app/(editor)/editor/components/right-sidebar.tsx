'use client';

/**
 * 右侧边栏组件
 * 
 * 宽度: 240px
 * 包含:
 * - 顶部 Tab 切换 (35px)
 * - 内容区域（样式/属性）
 */

export function RightSidebar() {
  return (
    <div className="right-sidebar">
      {/* 顶部 Tab 切换 - 35px */}
      <div className="sidebar-tabs">
        <button className="sidebar-tab active">样式</button>
        <button className="sidebar-tab">属性</button>
      </div>

      {/* 内容区域 */}
      <div className="sidebar-content">
        <p className="placeholder-text">样式编辑器区域</p>
      </div>
    </div>
  );
}

