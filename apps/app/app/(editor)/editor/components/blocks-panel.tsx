'use client';

/**
 * Blocks 面板组件
 * 
 * 显示 GrapesJS Block Manager 的组件库
 * 参考：https://grapesjs.com/docs/getting-started.html#add-blocks
 */

import { useEffect, useRef, useState } from 'react';

interface BlocksPanelProps {
  editor: any | null;
}

export function BlocksPanel({ editor }: BlocksPanelProps) {
  const blocksContainerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'regular' | 'symbols'>('regular');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!editor || !blocksContainerRef.current) return;

    // GrapesJS 会自动将 blocks 渲染到这个容器中
    // 在 editor-config.ts 中配置了 blockManager.appendTo
    console.log('✅ Blocks 面板已挂载');

    // 实现搜索过滤
    if (searchQuery) {
      const blocks = editor.BlockManager.getAll();
      blocks.forEach((block: any) => {
        // 安全检查：确保 block.view 和 block.view.el 存在
        if (block.view && block.view.el) {
          const label = block.get('label').toLowerCase();
          const shouldShow = label.includes(searchQuery.toLowerCase());
          block.view.el.style.display = shouldShow ? '' : 'none';
        }
      });
    } else {
      // 显示所有 blocks
      const blocks = editor.BlockManager.getAll();
      blocks.forEach((block: any) => {
        // 安全检查：确保 block.view 和 block.view.el 存在
        if (block.view && block.view.el) {
          block.view.el.style.display = '';
        }
      });
    }
  }, [editor, searchQuery]);

  return (
    <div className="blocks-panel">
      {/* 顶部固定区域 */}
      <div className="blocks-header">
        {/* Tab 切换 */}
        <div className="blocks-tabs">
          <button
            className={`blocks-tab ${activeTab === 'regular' ? 'active' : ''}`}
            onClick={() => setActiveTab('regular')}
          >
            Regular
          </button>
          <button
            className={`blocks-tab ${activeTab === 'symbols' ? 'active' : ''}`}
            onClick={() => setActiveTab('symbols')}
          >
            Symbols
          </button>
        </div>

        {/* 搜索框 */}
        <div className="blocks-search">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="blocks-search-input"
          />
        </div>
      </div>

      {/* Blocks 列表容器 */}
      <div className="blocks-body">
        {activeTab === 'regular' && (
          <div 
            ref={blocksContainerRef}
            id="blocks-container"
            className="blocks-list"
          >
            {!editor && (
              <div className="blocks-loading">
                <p>加载组件库中...</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'symbols' && (
          <div className="blocks-list">
            <div className="placeholder-text">
              Symbols 功能待实现
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

