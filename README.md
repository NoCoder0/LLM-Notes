# LLM Notes

NoCoder0 的大模型推理技术笔记。围绕 Attention、并行计算与 KV Cache，用图解和具体例子串起计算原理与系统实现。

## 阅读入口

GitHub Pages 配置完成后，站点的默认地址为：

**<https://nocoder0.github.io/LLM-Notes/>**

本文档中的地址是默认发布目标；实际发布状态以仓库 **Settings → Pages** 和 **Actions** 的结果为准。

| 文章 | 版本 | 日期 | 源文件 |
| --- | --- | --- | --- |
| [从一个内存地址到远端 SSD：图解 DMA、RDMA、NVMe 与 MFlashKV 的数据通路](https://nocoder0.github.io/LLM-Notes/articles/rdma-nvme-mflashkv/) | 前五章正文 | 2026-12-10 | [HTML](docs/articles/rdma-nvme-mflashkv/index.html) |
| [从 GQA 到 GLM-5.3-Flash：KVCache 的结构演进与存储系统设计](https://nocoder0.github.io/LLM-Notes/articles/glm-5-3-flash-kv-cache/) | 前四章 | 2026-12-09 | [HTML](docs/articles/glm-5-3-flash-kv-cache/index.html) |
| [从 MLA 到 DeepSeek-V4.1-Flash：KVCache 的结构演进与存储系统设计](https://nocoder0.github.io/LLM-Notes/articles/deepseek-v4-1-flash-kv-cache/) | 前四章 | 2026-12-03 | [HTML](docs/articles/deepseek-v4-1-flash-kv-cache/index.html) |
| [从一次 Attention 到外部 KV Cache：读懂 TP、PCP 与 DCP](https://nocoder0.github.io/LLM-Notes/articles/tp-pcp-dcp-mla/) | V2 | 2026-12-01 | [HTML](docs/articles/tp-pcp-dcp-mla/index.html) |

## 启用 GitHub Pages

这个仓库使用直接发布的静态 HTML。页面不需要 Node.js、Jekyll 或自定义 GitHub Actions 构建工作流。

1. 打开仓库的 **Settings → Pages**。
2. 在 **Build and deployment → Source** 中选择 **Deploy from a branch**。
3. Branch 选择 **main**，目录选择 **/docs**。
4. 点击 **Save**，等待 GitHub 完成首次部署。
5. 在 Pages 设置页打开返回的站点地址，检查首页和文章。

发布根目录是 `docs/`，其中 `index.html` 为首页。`docs/.nojekyll` 用于跳过 Jekyll 处理。首次启用之后，提交到 `main` 的 `docs/` 变更会触发更新。

官方说明：[配置 GitHub Pages 发布源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 目录结构

| 路径 | 用途 |
| --- | --- |
| `docs/index.html` | 博客首页与文章入口 |
| `docs/assets/site.css` | 首页样式 |
| `docs/articles/rdma-nvme-mflashkv/` | 内存寻址、DMA、RDMA、NVMe 与 MFlashKV 数据通路（前五章正文、5.8 SPDK NVMe-oF 对比专题及后续四章大纲） |
| `docs/articles/glm-5-3-flash-kv-cache/` | GLM-5.3-Flash 的前四章、图表与交互演示（后四章大纲） |
| `docs/articles/deepseek-v4-1-flash-kv-cache/` | 从 MLA 到 DeepSeek-V4.1-Flash 的前四章、图表与样式 |
| `docs/articles/tp-pcp-dcp-mla/index.html` | TP、PCP、DCP 与 MLA KV Cache 图解 V2 |
| `docs/404.html` | 找不到页面时的返回入口 |
| `docs/.nojekyll` | 禁用 Jekyll 处理 |

## 后续添加文章

1. 在 `docs/articles/` 下新建简短、稳定的英文目录，例如 `kv-cache-offload/`。
2. 将文章保存为该目录下的 `index.html`；如需外部资源，可放在文章目录内。
3. 在 `docs/index.html` 的文章区域增加入口，并在本 README 的文章表及 `docs/sitemap.xml` 中补充记录。
4. 提交到 `main`，在 Pages 部署完成后检查文章链接、图片和交互。

首页链接使用 `articles/<slug>/`，文章返回首页使用 `../../`。这是项目站点，默认路径包含 `/LLM-Notes/`；除 404 页固定的返回入口外，优先使用相对路径，避免从 `/articles/` 或 `/assets/` 开始的站点根路径。

TP、PCP、DCP 与 MLA 一文的图片、公式和交互资源已经内嵌在 HTML 中。修改正文时，请一并核对相关图示、章节锚点与交互说明。
