'use client';

/**
 * 左侧内容区组件
 * 
 * 宽度: 280px
 * 功能: 根据左侧 Tab 切换显示不同内容
 * - 组件库面板
 * - 图层面板
 * - 全局样式面板
 * - 图床面板
 */

export function LeftContentArea() {
  return (
    <div className="left-content-area">
      {/* 内容区顶栏 - 35px (可选) */}
      <div className="content-header">
        <h3 className="content-title">组件库</h3>
      </div>

      {/* 内容区主体 */}
      <div className="content-body">
        <p className="placeholder-text">组件库内容区域</p>
      </div>
    </div>
  );
}

