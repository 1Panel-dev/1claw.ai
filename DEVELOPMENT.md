# 1Claw Landing Page - 开发指南

## 本地开发

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

浏览器会自动打开 http://localhost:3000

### 3. 开发注意事项

#### 组件开发
- 所有组件都在 `src/components/` 目录下
- 使用 TypeScript，确保类型安全
- 遵循 React Hooks 最佳实践

#### 样式规范
- 使用 Tailwind CSS utility classes
- 自定义样式写在 `src/index.css`
- 响应式优先：mobile-first 设计

#### 图标使用
```tsx
import { IconName } from 'lucide-react'

<IconName size={24} className="text-primary-600" />
```

## 自定义配置

### 修改主题色

编辑 `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: {
        // 修改这里的颜色值
        500: '#0ea5e9',
        600: '#0284c7',
      }
    }
  }
}
```

### 修改动画

编辑 `tailwind.config.js` 的 `animation` 和 `keyframes` 部分。

### 添加新的 Section

1. 在 `src/components/` 创建新组件
2. 在 `src/App.tsx` 中导入并使用
3. 在 `Navigation.tsx` 中添加导航链接

## 构建和部署

### 本地构建

```bash
npm run build
```

构建产物在 `dist/` 目录。

### 预览构建结果

```bash
npm run preview
```

### 部署到 Vercel

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

### 部署到 Netlify

1. 运行 `npm run build`
2. 上传 `dist/` 目录到 Netlify
3. 或者连接 Git 仓库自动部署

### 部署到 1Panel

1. 构建项目：`npm run build`
2. 将 `dist/` 目录内容上传到服务器
3. 在 1Panel 中配置静态网站，指向该目录
4. 配置域名和 SSL

## 常见问题

### Q: 如何修改页面内容？
A: 直接编辑对应的组件文件，保存后会自动热更新。

### Q: 如何添加新的图标？
A: 访问 https://lucide.dev/ 查找图标，然后从 `lucide-react` 导入。

### Q: 如何优化构建大小？
A:
- 移除未使用的组件和导入
- 使用动态导入 (lazy loading)
- 优化图片资源

### Q: 如何支持更多语言？
A: 可以集成 i18n 库，如 `react-i18next`。

## 性能优化建议

1. **图片优化**
   - 使用 WebP 格式
   - 实现懒加载
   - 使用适当的尺寸

2. **代码分割**
   ```tsx
   const Component = lazy(() => import('./Component'))
   ```

3. **减少重渲染**
   - 使用 `React.memo`
   - 使用 `useMemo` 和 `useCallback`

4. **CSS 优化**
   - 移除未使用的 Tailwind classes
   - 配置 PurgeCSS

## 开发工具推荐

- **VS Code 扩展**:
  - Tailwind CSS IntelliSense
  - ES7+ React/Redux/React-Native snippets
  - TypeScript Vue Plugin (Volar)

- **浏览器扩展**:
  - React Developer Tools
  - Tailwind CSS DevTools

## 代码规范

### TypeScript
- 启用严格模式
- 避免使用 `any`
- 为 props 定义接口

### React
- 使用函数组件
- 使用 Hooks
- 保持组件简洁

### CSS
- 优先使用 Tailwind utilities
- 避免内联样式
- 使用语义化的 class 名

## 更新日志

### v1.0.0 (2026-01-30)
- ✅ 初始版本
- ✅ 完成所有 8 个 section
- ✅ 响应式设计
- ✅ 动画效果

---

需要帮助？查看 [完整文档](https://docs.1claw.io) 或加入我们的 [Discord 社区](https://discord.gg/1claw)
