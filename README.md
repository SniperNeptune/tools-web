# IT工具箱

<p align="center">
  专为开发者和IT从业者打造的实用在线工具集合。<a href="https://it-tools.tech">立即体验！</a>
</p>

## 功能与路线图

请在 [Issues](https://github.com/SniperNeptune/tools-web/issues) 中查看计划实现的功能。

有好的工具想法？欢迎提交 [功能请求](https://github.com/SniperNeptune/tools-web/issues/new/choose)！

## 自托管

适用于家庭实验室的自托管方案

**从 Docker Hub 拉取：**

```sh
docker run -d --name it-tools --restart unless-stopped -p 8080:80 corentinth/it-tools:latest
```

**从 GitHub Packages 拉取：**

```sh
docker run -d --name it-tools --restart unless-stopped -p 8080:80 ghcr.io/corentinth/it-tools:latest
```

**其他方案：**

- [Cloudron](https://www.cloudron.io/store/tech.ittools.cloudron.html)
- [Tipi](https://www.runtipi.io/docs/apps-available)
- [Unraid](https://unraid.net/community/apps?q=it-tools)

## 贡献

### 推荐 IDE 设置

[VSCode](https://code.visualstudio.com/) 并安装以下扩展：

- [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)（并禁用 Vetur）
- [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [i18n Ally](https://marketplace.visualstudio.com/items?itemName=lokalise.i18n-ally)

推荐设置：

```json
{
  "editor.formatOnSave": false,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "i18n-ally.localesPaths": ["locales", "src/tools/*/locales"],
  "i18n-ally.keystyle": "nested"
}
```

### `.vue` 导入的 TypeScript 类型支持

TypeScript 默认无法处理 `.vue` 导入的类型信息，因此我们使用 `vue-tsc` 替代 `tsc` CLI 进行类型检查。在编辑器中，需要 [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin) 来让 TypeScript 语言服务识别 `.vue` 类型。

如果觉得独立 TypeScript 插件不够快，Volar 还实现了性能更优的 [Take Over Mode](https://github.com/johnsoncodehk/volar/discussions/471#discussioncomment-1361669)。启用步骤：

1. 禁用内置 TypeScript 扩展
   1. 在 VSCode 命令面板中运行 `Extensions: Show Built-in Extensions`
   2. 找到 `TypeScript and JavaScript Language Features`，右键选择 `Disable (Workspace)`
2. 在命令面板中运行 `Developer: Reload Window` 重新加载 VSCode 窗口

### 项目设置

```sh
pnpm install
```

### 开发模式编译与热重载

```sh
pnpm dev
```

### 生产环境类型检查、编译与压缩

```sh
pnpm build
```

### 运行单元测试 [Vitest](https://vitest.dev/)

```sh
pnpm test
```

### 代码检查 [ESLint](https://eslint.org/)

```sh
pnpm lint
```

### 创建新工具

要创建新工具，可以使用脚手架脚本，运行：

```sh
pnpm run script:create:tool my-tool-name
```

它会在 `src/tools` 中创建一个包含正确文件的目录，并在 `src/tools/index.ts` 中添加导入。你只需将导入的工具添加到合适的分类中并开发该工具。

## 贡献者

感谢所有贡献者！

[![contributors](https://contrib.rocks/image?repo=corentinth/it-tools&refresh=1)](https://github.com/corentinth/it-tools/graphs/contributors)

## 致谢

由 [Corentin Thomasset](https://corentin.tech?utm_source=it-tools&utm_medium=readme) 用 ❤️ 开发。

本项目使用 [vercel.com](https://vercel.com) 持续部署。

贡献者图表由 [contrib.rocks](https://contrib.rocks/preview?repo=corentinth/it-tools) 生成。

## 许可证

本项目基于 [GNU GPLv3](LICENSE) 许可证开源。
