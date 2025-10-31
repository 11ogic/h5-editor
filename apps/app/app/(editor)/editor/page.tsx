'use client';

/**
 * GrapesJS 编辑器页面
 * 
 * v2.0.0 布局说明：
 * - 移除全局顶部栏
 * - 四区域布局：左侧Tab (45px) + 左侧内容 (280px) + 画布 (auto) + 右侧栏 (240px)
 * - 画布区域内部有顶部栏 (35px)
 */

import { EditorLayout } from './components/editor-layout';
import './styles/editor.css';

export default function EditorPage() {
  return <EditorLayout />;
}
