/**
 * GrapesJS 编辑器配置
 * 
 * 参考文档：
 * - https://grapesjs.com/docs/getting-started.html#start-from-the-canvas
 * - https://grapesjs.com/docs/api/canvas.html
 * - https://grapesjs.com/docs/getting-started.html#add-blocks
 */

import { allBlocks } from './blocks-config';

export const editorConfig = {
  // 容器配置
  height: '100%',
  width: '100%',
  
  // 存储管理器 - 暂时禁用
  storageManager: false,
  
  // 不从元素加载内容
  fromElement: false,
  
  // 画布配置
  canvas: {
    styles: [],
    scripts: [],
  },
  
  // Block Manager 配置
  blockManager: {
    appendTo: '#blocks-container',
    blocks: allBlocks,
  },
  
  // 设备管理器配置
  deviceManager: {
    devices: [
      {
        id: 'desktop',
        name: 'Desktop',
        width: '', // 默认宽度
      },
      {
        id: 'tablet',
        name: 'Tablet',
        width: '768px',
        widthMedia: '768px',
      },
      {
        id: 'mobile',
        name: 'Mobile',
        width: '375px',
        widthMedia: '480px',
      },
    ],
  },
  
  // 面板配置 - 禁用默认面板，我们使用自定义UI
  panels: {
    defaults: [],
  },
  
  // 插件配置
  plugins: [],
  pluginsOpts: {},
};

