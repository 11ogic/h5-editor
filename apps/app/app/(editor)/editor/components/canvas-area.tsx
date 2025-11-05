'use client';

/**
 * 画布区域组件
 * 
 * 宽度: 自适应
 * 包含:
 * - 画布顶部栏 (35px)
 * - 画布主体区域 (GrapesJS 编辑器)
 * 
 * 参考：https://grapesjs.com/docs/api/canvas.html
 */

import { useState, useCallback } from 'react';
import { CanvasContainer } from './canvas-container';

type DeviceType = 'desktop' | 'tablet' | 'mobile';

interface CanvasAreaProps {
  onEditorReady?: (editor: any) => void;
}

export function CanvasArea({ onEditorReady }: CanvasAreaProps) {
  const [editor, setEditor] = useState<any>(null);
  const [currentDevice, setCurrentDevice] = useState<DeviceType>('desktop');

  // 处理编辑器就绪 - 使用 useCallback 避免无限循环
  const handleEditorReady = useCallback((editorInstance: any) => {
    setEditor(editorInstance);
    console.log('🎨 编辑器就绪', editorInstance);
    
    // 触发父组件回调
    if (onEditorReady) {
      onEditorReady(editorInstance);
    }
  }, [onEditorReady]);

  // 处理设备切换
  const handleDeviceChange = (device: DeviceType) => {
    if (!editor) return;
    
    setCurrentDevice(device);
    editor.setDevice(device === 'desktop' ? 'Desktop' : device === 'tablet' ? 'Tablet' : 'Mobile');
    console.log('📱 切换设备:', device);
  };

  // 处理撤销
  const handleUndo = () => {
    if (!editor) return;
    editor.UndoManager.undo();
  };

  // 处理重做
  const handleRedo = () => {
    if (!editor) return;
    editor.UndoManager.redo();
  };

  // 处理保存
  const handleSave = () => {
    if (!editor) return;
    const html = editor.getHtml();
    const css = editor.getCss();
    console.log('💾 保存', { html, css });
    // TODO: 实现保存逻辑
  };

  // 处理预览
  const handlePreview = () => {
    if (!editor) return;
    editor.Commands.run('preview');
  };

  return (
    <div className="canvas-area">
      {/* 画布顶部栏 - 35px */}
      <div className="canvas-top-bar">
        {/* 左区 - 代码编辑按钮 */}
        <div className="top-bar-left">
          <button className="code-btn">
            <span>&lt;/&gt;</span>
            <span>Code</span>
          </button>
        </div>

        {/* 中区 - 设备切换器 */}
        <div className="top-bar-center">
          <div className="device-selector">
            <button 
              className={`device-btn ${currentDevice === 'desktop' ? 'active' : ''}`}
              onClick={() => handleDeviceChange('desktop')}
            >
              Desktop ▼
            </button>
            <button 
              className={`device-btn ${currentDevice === 'tablet' ? 'active' : ''}`}
              onClick={() => handleDeviceChange('tablet')}
            >
              Tablet
            </button>
            <button 
              className={`device-btn ${currentDevice === 'mobile' ? 'active' : ''}`}
              onClick={() => handleDeviceChange('mobile')}
            >
              Mobile
            </button>
          </div>
        </div>

        {/* 右区 - 操作按钮组 */}
        <div className="top-bar-right">
          <button className="action-btn" title="撤销" onClick={handleUndo}>
            ←
          </button>
          <button className="action-btn" title="重做" onClick={handleRedo}>
            →
          </button>
          <button className="action-btn" title="历史">
            ⋮
          </button>
          <button className="action-btn" title="导出">
            ↓
          </button>
          <button className="action-btn" title="保存" onClick={handleSave}>
            💾
          </button>
          <button className="action-btn" title="预览" onClick={handlePreview}>
            👁
          </button>
        </div>
      </div>

      {/* 画布主体区域 - GrapesJS 编辑器 */}
      <div className="canvas-main">
        <CanvasContainer onEditorReady={handleEditorReady} />
      </div>
    </div>
  );
}

