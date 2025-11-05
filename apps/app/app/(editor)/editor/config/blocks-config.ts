/**
 * GrapesJS Blocks 配置
 * 
 * 参考文档：
 * - https://grapesjs.com/docs/getting-started.html#add-blocks
 * - https://grapesjs.com/docs/modules/Blocks.html
 * 
 * 注意：根据开发规范，不在配置中直接写入 HTML/SVG
 * 复杂的 HTML 模板应提取到 templates/ 目录
 */

export interface BlockConfig {
  id: string;
  label: string;
  category?: string;
  content: string | object;
  media?: string;
  attributes?: Record<string, any>;
  select?: boolean;
  activate?: boolean;
}

/**
 * 基础组件 Blocks
 */
export const basicBlocks: BlockConfig[] = [
  {
    id: 'section',
    label: '区块',
    category: '基础组件',
    content: {
      type: 'section',
      components: [
        {
          tagName: 'h2',
          type: 'text',
          content: '这是一个标题',
          style: { padding: '10px' },
        },
        {
          tagName: 'p',
          type: 'text',
          content: '这是一段文本内容，可以自由编辑。',
          style: { padding: '10px' },
        },
      ],
      style: {
        padding: '20px',
        'min-height': '100px',
        'background-color': '#f5f5f5',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M2 20h20v2H2v-2zm2-8h2v7H4v-7zm5 0h2v7H9v-7zm4 0h2v7h-2v-7zm5 0h2v7h-2v-7z"/></svg>',
  },
  {
    id: 'text',
    label: '文本',
    category: '基础组件',
    content: {
      type: 'text',
      content: '双击编辑文本',
      style: { padding: '10px' },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9.6,14l1.3-3.6h2.3L14.4,14H16l-3.7-10h-0.6L8,14H9.6z M12,5.7L13.7,10h-3.4L12,5.7z"/></svg>',
  },
  {
    id: 'image',
    label: '图片',
    category: '基础组件',
    content: {
      type: 'image',
      style: {
        width: '100%',
        'max-width': '400px',
      },
    },
    select: true,
    activate: true,
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21,3H3C2,3,1,4,1,5v14c0,1.1,0.9,2,2,2h18c1,0,2-1,2-2V5C23,4,22,3,21,3z M5,17l3.5-4.5l2.5,3l3.5-4.5l4.5,6H5z"/></svg>',
  },
  {
    id: 'link',
    label: '链接',
    category: '基础组件',
    content: {
      type: 'link',
      content: '点击此链接',
      style: {
        display: 'inline-block',
        padding: '5px 10px',
        color: '#3b82f6',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3.9,12c0-1.71,1.39-3.1,3.1-3.1h4V7H7C4.24,7,2,9.24,2,12s2.24,5,5,5h4v-1.9H7C5.29,15.1,3.9,13.71,3.9,12z M8,13h8v-2H8V13z M17,7h-4v1.9h4c1.71,0,3.1,1.39,3.1,3.1s-1.39,3.1-3.1,3.1h-4V17h4c2.76,0,5-2.24,5-5S19.76,7,17,7z"/></svg>',
  },
  {
    id: 'button',
    label: '按钮',
    category: '基础组件',
    content: {
      type: 'link',
      content: '点击按钮',
      attributes: { href: '#' },
      style: {
        display: 'inline-block',
        padding: '10px 20px',
        'background-color': '#3b82f6',
        color: '#ffffff',
        'border-radius': '4px',
        'text-decoration': 'none',
        'text-align': 'center',
        cursor: 'pointer',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19,3H5C3.9,3,3,3.9,3,5v14c0,1.1,0.9,2,2,2h14c1.1,0,2-0.9,2-2V5C21,3.9,20.1,3,19,3z M17,13h-4v4h-2v-4H7v-2h4V7h2v4h4V13z"/></svg>',
  },
  {
    id: 'container',
    label: '容器',
    category: '布局组件',
    content: {
      type: 'container',
      droppable: true,
      style: {
        padding: '20px',
        'min-height': '100px',
        border: '2px dashed #ddd',
      },
      components: [
        {
          tagName: 'p',
          type: 'text',
          content: '将组件拖入此容器',
          style: {
            'text-align': 'center',
            color: '#999',
          },
        },
      ],
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20,3H4C2.9,3,2,3.9,2,5v14c0,1.1,0.9,2,2,2h16c1.1,0,2-0.9,2-2V5C22,3.9,21.1,3,20,3z M20,19H4V5h16V19z"/></svg>',
  },
  {
    id: 'row',
    label: '行容器',
    category: '布局组件',
    content: {
      type: 'row',
      droppable: true,
      style: {
        display: 'flex',
        'justify-content': 'flex-start',
        'align-items': 'stretch',
        'flex-wrap': 'nowrap',
        padding: '10px',
        'min-height': '75px',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3,3v18h18V3H3z M11,19H5V5h6V19z M19,19h-6V5h6V19z"/></svg>',
  },
  {
    id: 'column',
    label: '列容器',
    category: '布局组件',
    content: {
      type: 'column',
      droppable: true,
      style: {
        'flex-grow': '1',
        'flex-basis': '100%',
        padding: '10px',
        'min-height': '75px',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M11,3H3v18h8V3z M21,3h-8v18h8V3z"/></svg>',
  },
];

/**
 * 媒体组件 Blocks
 */
export const mediaBlocks: BlockConfig[] = [
  {
    id: 'video',
    label: '视频',
    category: '媒体组件',
    content: {
      type: 'video',
      src: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
      style: {
        width: '100%',
        'max-width': '640px',
        height: 'auto',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M10,16.5V7.5L16,12M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/></svg>',
  },
  {
    id: 'map',
    label: '地图',
    category: '媒体组件',
    content: {
      type: 'map',
      style: {
        width: '100%',
        height: '400px',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M15,19L9,16.89V5L15,7.11M20.5,3C20.44,3 20.39,3 20.34,3L15,5.1L9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21C3.55,21 3.61,21 3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3Z"/></svg>',
  },
];

/**
 * 表单组件 Blocks
 */
export const formBlocks: BlockConfig[] = [
  {
    id: 'form',
    label: '表单',
    category: '表单组件',
    content: {
      type: 'form',
      components: [
        {
          type: 'label',
          content: '姓名',
        },
        {
          type: 'input',
          attributes: { type: 'text', placeholder: '请输入姓名' },
        },
        {
          type: 'button',
          content: '提交',
          attributes: { type: 'submit' },
        },
      ],
      style: {
        padding: '20px',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/></svg>',
  },
  {
    id: 'input',
    label: '输入框',
    category: '表单组件',
    content: {
      type: 'input',
      attributes: { type: 'text', placeholder: '请输入内容' },
      style: {
        width: '100%',
        padding: '10px',
        border: '1px solid #ddd',
        'border-radius': '4px',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5Z"/></svg>',
  },
  {
    id: 'textarea',
    label: '文本域',
    category: '表单组件',
    content: {
      type: 'textarea',
      attributes: { placeholder: '请输入多行文本' },
      style: {
        width: '100%',
        padding: '10px',
        border: '1px solid #ddd',
        'border-radius': '4px',
        'min-height': '100px',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z"/></svg>',
  },
  {
    id: 'select',
    label: '下拉选择',
    category: '表单组件',
    content: {
      type: 'select',
      components: [
        { type: 'option', content: '选项 1' },
        { type: 'option', content: '选项 2' },
        { type: 'option', content: '选项 3' },
      ],
      style: {
        width: '100%',
        padding: '10px',
        border: '1px solid #ddd',
        'border-radius': '4px',
      },
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3,5H21V7H3V5M3,11H21V13H3V11M3,17H21V19H3V17Z"/></svg>',
  },
  {
    id: 'checkbox',
    label: '复选框',
    category: '表单组件',
    content: {
      type: 'checkbox',
      attributes: { type: 'checkbox' },
      components: [
        {
          tagName: 'label',
          content: ' 我同意条款',
          style: { 'margin-left': '5px' },
        },
      ],
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M19,5V19H5V5H19M10,17L6,13L7.41,11.58L10,14.17L16.59,7.58L18,9"/></svg>',
  },
  {
    id: 'radio',
    label: '单选框',
    category: '表单组件',
    content: {
      type: 'radio',
      attributes: { type: 'radio', name: 'radio-group' },
      components: [
        {
          tagName: 'label',
          content: ' 选项',
          style: { 'margin-left': '5px' },
        },
      ],
    },
    media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7Z"/></svg>',
  },
];

/**
 * 所有 Blocks 配置
 */
export const allBlocks: BlockConfig[] = [
  ...basicBlocks,
  ...mediaBlocks,
  ...formBlocks,
];

