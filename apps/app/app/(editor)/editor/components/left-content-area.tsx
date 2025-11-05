'use client';

/**
 * 左侧内容区组件
 * 
 * 宽度: 280px
 * 功能: 根据左侧 Tab 切换显示不同内容
 * - 组件库面板 (Blocks)
 * - 图层面板 (Layers)
 * - 全局样式面板 (Global Styles)
 * - 图床面板 (Assets)
 */

import { BlocksPanel } from './blocks-panel';

interface LeftContentAreaProps {
  activeTab: string;
  editor: any | null;
}

export function LeftContentArea({ activeTab, editor }: LeftContentAreaProps) {
  // 根据 activeTab 渲染不同的标题
  const getTitleByTab = () => {
    switch (activeTab) {
      case 'blocks':
        return '组件库';
      case 'layers':
        return '图层';
      case 'styles':
        return '全局样式';
      case 'assets':
        return '图床';
      default:
        return '组件库';
    }
  };

  return (
    <div className="left-content-area">
      {/* 内容区顶栏 - 35px */}
      <div className="content-header">
        <h3 className="content-title">{getTitleByTab()}</h3>
      </div>

      {/* 内容区主体 */}
      <div className="content-body">
        {activeTab === 'blocks' && <BlocksPanel editor={editor} />}
        
        {activeTab === 'layers' && (
          <div className="layers-panel">
            <p className="placeholder-text">图层面板 - 待实现</p>
          </div>
        )}
        
        {activeTab === 'styles' && (
          <div className="styles-panel">
            <p className="placeholder-text">全局样式面板 - 待实现</p>
          </div>
        )}
        
        {activeTab === 'assets' && (
          <div className="assets-panel">
            <p className="placeholder-text">图床面板 - 待实现</p>
          </div>
        )}
      </div>
    </div>
  );
}


