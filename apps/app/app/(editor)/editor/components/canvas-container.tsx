'use client';

/**
 * 画布容器组件
 * 
 * 负责初始化和管理 GrapesJS 编辑器实例
 * 参考：https://grapesjs.com/docs/api/canvas.html
 */

import { useEffect, useRef } from 'react';
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';

import { editorConfig } from '../config/editor-config';
import { plugins, pluginsOpts } from '../config/plugins';

interface CanvasContainerProps {
  onEditorReady?: (editor: any) => void;
}

export function CanvasContainer({ onEditorReady }: CanvasContainerProps) {
  const editorRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // 初始化 GrapesJS 编辑器
    const editor = grapesjs.init({
      container: containerRef.current,
      ...editorConfig,
      plugins,
      pluginsOpts,
    });

    // 保存编辑器实例
    editorRef.current = editor;

    // 监听画布事件
    setupCanvasEvents(editor);

    // 触发回调
    if (onEditorReady) {
      onEditorReady(editor);
    }

    // 编辑器加载完成
    editor.on('load', () => {
      console.log('✅ GrapesJS 编辑器加载完成');
    });

    // 清理函数
    return () => {
      if (editorRef.current) {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 只在挂载时初始化一次

  return (
    <div 
      ref={containerRef}
      className="canvas-grapesjs-container"
      style={{ height: '100%', width: '100%' }}
    />
  );
}

/**
 * 设置画布事件监听
 * 参考：https://grapesjs.com/docs/api/canvas.html#available-events
 */
function setupCanvasEvents(editor: any) {
  // 拖拽相关事件
  editor.on('canvas:dragenter', (dataTransfer: DataTransfer) => {
    console.log('canvas:dragenter', dataTransfer);
  });

  editor.on('canvas:dragover', (dataTransfer: DataTransfer) => {
    // console.log('canvas:dragover', dataTransfer);
  });

  editor.on('canvas:drop', (dataTransfer: DataTransfer, result: any) => {
    console.log('canvas:drop', { dataTransfer, result });
  });

  // 画布坐标事件
  editor.on('canvas:coords', () => {
    const coords = editor.Canvas.getCoords();
    console.log('canvas:coords', coords);
  });

  // 画布缩放事件
  editor.on('canvas:zoom', () => {
    const zoom = editor.Canvas.getZoom();
    console.log('canvas:zoom', zoom);
  });

  // 画布刷新事件
  editor.on('canvas:refresh', (opts: any) => {
    console.log('canvas:refresh', opts);
  });

  // Frame 加载事件
  editor.on('canvas:frame:load', ({ window }: { window: Window }) => {
    console.log('✅ Frame loaded', window);
  });

  editor.on('canvas:frame:load:head', ({ window }: { window: Window }) => {
    console.log('✅ Frame head loaded', window);
  });

  editor.on('canvas:frame:load:body', ({ window }: { window: Window }) => {
    console.log('✅ Frame body loaded', window);
  });

  // Spot 相关事件
  editor.on('canvas:spot', () => {
    const spots = editor.Canvas.getSpots();
    console.log('canvas:spot', spots);
  });

  editor.on('canvas:spot:add', ({ spot }: { spot: any }) => {
    console.log('canvas:spot:add', spot);
  });

  editor.on('canvas:spot:update', ({ spot }: { spot: any }) => {
    console.log('canvas:spot:update', spot);
  });

  editor.on('canvas:spot:remove', ({ spot }: { spot: any }) => {
    console.log('canvas:spot:remove', spot);
  });
}

