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

export function LeftSidebarTabs() {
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
          className={`tab-item ${tab.id === 'blocks' ? 'active' : ''}`}
          title={tab.label}
        >
          <span className="tab-icon">{tab.icon}</span>
        </button>
      ))}
    </div>
  );
}

