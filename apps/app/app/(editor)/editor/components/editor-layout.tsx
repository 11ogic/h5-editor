'use client';

/**
 * 编辑器主布局组件
 * 
 * 布局结构（从左到右）：
 * 1. LeftSidebarTabs (45px) - 左侧边栏 Tab 切换
 * 2. LeftContentArea (280px) - 左侧内容区
 * 3. CanvasArea (auto) - 画布区域（包含顶部栏 35px）
 * 4. RightSidebar (240px) - 右侧边栏
 */

import { useState } from 'react';
import { LeftSidebarTabs } from './left-sidebar-tabs';
import { LeftContentArea } from './left-content-area';
import { CanvasArea } from './canvas-area';
import { RightSidebar } from './right-sidebar';

export function EditorLayout() {
  const [activeTab, setActiveTab] = useState<string>('blocks');
  const [editor, setEditor] = useState<any>(null);

  // 处理 Tab 切换
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    console.log('🔄 切换 Tab:', tabId);
  };

  return (
    <div className="editor-container">
      {/* 左侧边栏 Tab 区域 - 45px */}
      <LeftSidebarTabs 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
      />

      {/* 左侧内容区域 - 280px */}
      <LeftContentArea 
        activeTab={activeTab} 
        editor={editor} 
      />

      {/* 画布区域 - 自适应 */}
      <CanvasArea onEditorReady={setEditor} />

      {/* 右侧边栏 - 240px */}
      <RightSidebar />
    </div>
  );
}

