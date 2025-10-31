/**
 * GrapesJS 编辑器类型定义
 * 
 * 用于 TypeScript 类型检查和 IDE 智能提示
 */

/**
 * Tab 项类型
 */
export interface TabItem {
  id: string;
  label: string;
  icon: string;
}

/**
 * 设备类型
 */
export type DeviceType = 'desktop' | 'tablet' | 'mobile';

/**
 * 设备配置
 */
export interface DeviceConfig {
  id: DeviceType;
  name: string;
  width: string;
}

/**
 * 编辑器配置
 */
export interface EditorConfig {
  height?: string;
  width?: string;
  storageManager?: boolean | object;
  fromElement?: boolean;
  canvas?: {
    styles?: string[];
    scripts?: string[];
  };
  deviceManager?: {
    devices?: DeviceConfig[];
  };
  panels?: {
    defaults?: any[];
  };
  plugins?: string[];
  pluginsOpts?: Record<string, any>;
}

/**
 * GrapesJS 编辑器实例类型（简化版）
 */
export interface GrapesJSEditor {
  // Canvas API
  Canvas: {
    getConfig: () => any;
    getElement: () => HTMLElement;
    getFrameEl: () => HTMLIFrameElement;
    getWindow: () => Window;
    getDocument: () => Document;
    getBody: () => HTMLBodyElement;
    getRect: () => DOMRect;
    hasFocus: () => boolean;
    scrollTo: (el: HTMLElement | any, opts?: any) => void;
    setZoom: (value: number, opts?: any) => void;
    getZoom: () => number;
    setCoords: (x: number, y: number, opts?: any) => void;
    getCoords: () => { x: number; y: number };
    refresh: (opts?: any) => void;
    getSpots: (spotProps?: any) => any[];
    addSpot: (props: any, opts?: any) => any;
    removeSpots: (spotProps?: any) => any[];
  };

  // Device Manager
  setDevice: (device: string) => void;
  getDevice: () => string;

  // Undo Manager
  UndoManager: {
    undo: () => void;
    redo: () => void;
    hasUndo: () => boolean;
    hasRedo: () => boolean;
  };

  // Commands
  Commands: {
    run: (commandName: string, options?: any) => void;
    stop: (commandName: string, options?: any) => void;
    add: (commandName: string, command: any) => void;
  };

  // Content
  getHtml: () => string;
  getCss: () => string;
  getJs: () => string;
  getComponents: () => any;
  setComponents: (components: any) => void;

  // Events
  on: (event: string, callback: (...args: any[]) => void) => void;
  off: (event: string, callback: (...args: any[]) => void) => void;

  // Lifecycle
  destroy: () => void;
}


