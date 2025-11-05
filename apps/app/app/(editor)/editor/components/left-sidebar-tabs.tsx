'use client';

/**
 * 左侧边栏 Tab 组件
 * 
 * 宽度: 45px
 * 功能: 切换左侧内容区显示的内容
 * Tab 列表:
 * - 组件库 (Blocks)
 * - 图层 (Layers)
 * - 全局样式 (Global Styles)
 * - 图床 (Assets)
 */

interface LeftSidebarTabsProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export function LeftSidebarTabs({ activeTab, onTabChange }: LeftSidebarTabsProps) {
  const tabs = [
    { id: 'blocks', label: '组件库', icon: '📦' },
    { id: 'layers', label: '图层', icon: '📑' },
    { id: 'styles', label: '全局样式', icon: '🎨' },
    { id: 'assets', label: '图床', icon: '🖼️' },
  ];

  return (
    <div className="left-sidebar-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
          title={tab.label}
          onClick={() => onTabChange(tab.id)}
        >
          <span className="tab-icon">{tab.icon}</span>
        </button>
      ))}
    </div>
  );
}


