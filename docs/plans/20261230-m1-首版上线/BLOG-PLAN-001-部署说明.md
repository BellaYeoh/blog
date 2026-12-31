# 部署说明 · BLOG-PLAN-001 · 2026-12-30（2026-12-31 修订）

> 适用基线：2026-12-31（站点已上线：`https://blog-beta-ten-2gq7ipyfl6.vercel.app`；M01~M07 本机验证全绿；已撤除商业相关内容（LTP-001 v1.4）；REQ-BLOG-17 改用 Vercel 默认域名 HTTPS 验收（LTP-001 v1.5）；代码已推送 GitHub `main`，首个提交 `387cb1b`，最新 `c7c541e`；**giscus App 已安装，待取 `categoryId`**）
> 代码仓库与提交：GitHub `https://github.com/BellaYeoh/blog.git`（`main` 分支，首个提交 `387cb1b`）；本地 `/Users/bellayeoh/Documents/study/blog` 已 git init 并关联 `origin`
> 关联：[BLOG-PLAN-001 v1.3](./BLOG-PLAN-001-M1首版上线.md) · [BLOG-LTP-001 v1.5](../../long-term/001-blog/BLOG-LTP-001-个人博客搭建.md)
> 角色：Ops 上线准备（M08）；按专家卡边界，以下线上操作均由**用户执行或授权**，Ops 只给步骤与验证口径。

---

## 〇、需要你提供 / 操作的配置与账号（上线前清单）

> 你已确认：GitHub、Vercel、域名都具备。下面是你需要**实际提供给我的值**或**在你账号侧完成的操作**。

| # | 事项 | 需要你提供 / 操作的具体内容 | 用于 | 状态 |
|---|---|---|---|---|
| U1 | GitHub 仓库 | 一个**公开仓库**（giscus 要求公开；仓库名自定，如 `blog`）。请提供 `owner/repo` 与仓库地址；把本地代码提交并 push 到 `main` 由你发起（或授权后由我执行） | 代码托管 · Vercel 自动部署（REQ-14）· giscus | ⬜ 待提供 |
| U2 | 自定义域名（**可选，M1 不需要**） | **默认走 Vercel 默认域名**：Vercel 会分配 `https://<project>.vercel.app`（自动 HTTPS），据此验收 REQ-BLOG-17（2026-12-31 用户确认方案 A）。以后想换自有域名再补：Vercel **Settings → Domains** 添加 → 按 Vercel 提示在 DNS 服务商加解析（根域名通常 A、www 通常 CNAME，**以控制台给出的值为准**）→ 把 `NEXT_PUBLIC_SITE_URL` 改成新域名并 Redeploy | REQ-17 HTTPS | ⬜ 可选（默认域名即可上线） |
| U3 | Vercel 账号侧 | 在 Vercel 控制台 **Add New → Project** 导入 U1 的 GitHub 仓库（Framework 自动识别 Next.js；Root Directory 保持仓库根；Build Command `npm run build`）。完成后告诉我项目地址（`https://<项目>.vercel.app`） | REQ-14 自动部署 | ⬜ 待提供 |
| U4 | Vercel 环境变量 | 在 Vercel 项目 **Settings → Environment Variables** 配置 §二 的变量（Production 环境）：建议填 `NEXT_PUBLIC_SITE_URL=https://<项目>.vercel.app`（不填也会自动回退到 Vercel 默认域名，代码已内置 `VERCEL_PROJECT_PRODUCTION_URL` 兜底）；要开评论区再配 4 个 giscus 变量。**不要把密钥值发在聊天里**，直接填在 Vercel 控制台即可 | REQ-05 / REQ-13 / REQ-17 | ⬜ 待配置 |
| U5 | giscus（可选，评论区） | **已完成**：仓库已转 public ✅、Discussions 已启用 ✅（2026-12-31 实测 `has_discussions: true`，默认分类 General / Announcements / Q&A / Ideas / Polls / Show and tell，直接用 **General**）、**giscus App 已安装到 `BellaYeoh/blog`** ✅（2026-12-31 用户确认）。**剩余 2 步**：① 取 `data-category-id`（方法见本节下方，⚠️ 别再用 `https://giscus.app/?…` 预填链接，参数会被重定向吞掉）；② 在 Vercel 填 4 个变量并 Redeploy。已知取值：`NEXT_PUBLIC_GISCUS_REPO=BellaYeoh/blog`、`NEXT_PUBLIC_GISCUS_REPO_ID=R_kgDOWokOAA`（已查得）、`NEXT_PUBLIC_GISCUS_CATEGORY=General`、`NEXT_PUBLIC_GISCUS_CATEGORY_ID=<待取>` | REQ-13 评论区 | 🔄 待取 categoryId + 配变量 |
| U6 | 站点素材（C-05） | 站点名、作者名、项目清单（名称、简介、Demo/仓库链接、技术要点）、是否修改占位文案（商业相关内容已撤除：无 Services / Hire Me 与文章 CTA，REQ-BLOG-11/12 作废） | data/*.ts 文案 · REQ-10 | ⬜ 待提供（缺省用占位） |
| U7 | 首发文确认 | Dev 已起草《我是如何用 Next.js + Vercel AI SDK + GitHub 搭建这个 AI 博客的》初稿（`posts/how-i-built-this-ai-blog.mdx`），发布前请确认是否修订 | REQ-18 | ⬜ 待确认 |

> **2026-12-31 变更**：站点已撤除 Services / Hire Me 与文章末尾 CTA（REQ-BLOG-11/12 作废，见 `BLOG-LTP-001` v1.4）；`/services` 返回 404；`data/services.ts` 与 `data/cta.ts` 已删除，站点配置仅剩 `data/site.ts`、`data/projects.ts`。项目清单为空时 `/projects` 显示「暂无项目」（可保持为空）。

**取 `data-category-id`（categoryId）的两种方法**（2026-12-31 实测：GitHub REST 不暴露仓库讨论分类列表，`GET /repos/{owner}/{repo}/discussions/categories` → 404；`GET /discussions` → 200 但空数组；只有 GraphQL 能拿到分类 ID）：

1. **giscus.app 页面（最省事，30 秒）**：
   - 打开 **https://giscus.app/zh-CN**（**不要**用 `https://giscus.app/?repo=...` 形式）。
     > ⚠️ 已知问题（2026-12-31 用户实测）：`giscus.app/?` 带查询参数访问会先做多语言协商并 **302 到 `https://giscus.app/zh-CN`，参数被全部丢弃**；`/zh-CN` 带参访问实测 200、不重定向。
   - 点「使用 GitHub 登录」（OAuth 授权）→ 登录后仓库下拉选 **`BellaYeoh/blog`**（装过 giscus App 才会出现）→ 分类下拉选 **`General`**。
   - 页面下方生成的 `<script>` 里复制 `data-category-id="DIC_…"`（同时可核对 `data-repo` / `data-repo-id` / `data-category` 三个值）。
2. **GitHub GraphQL（在你自己的终端跑，token 不外传、不进聊天）**：
   ```bash
   read -s GH_TOKEN && curl -s -H "Authorization: bearer $GH_TOKEN" https://api.github.com/graphql \
     -d '{"query":"query{repository(owner:\"BellaYeoh\",name:\"blog\"){discussionCategories(first:10){nodes{id name slug}}}}"}' | python3 -m json.tool
   ```
   输出里 `nodes[]` 的 `id`（形如 `DIC_kwDO…`）就是 categoryId，`name` 是分类名。
   > token 需 `public_repo`（或 `repo`）scope；fine-grained token 勾选 **Discussions: Read** 即可。在 <https://github.com/settings/tokens> 新建。

> 拿到 `DIC_…` 后，在 Vercel **Settings → Environment Variables**（Production）填 4 个变量 → **Redeploy** → 打开文章页发一条评论即可验证 AC-BLOG-13-2（评论区出现该评论 + 仓库 Discussions 生成对应讨论）。

---

## 一、需要重新部署的模块

| 模块 | 是否部署 | 说明 |
|---|---|---|
| 博客站点（Next.js 16） | 必须 | Vercel 静态/SSG 托管；无独立端口、无常驻进程、无数据库 |
| 代码改动 | 每次 push `main` | Vercel 自动构建并上线；失败则保留上一成功版本 |

## 二、配置变更（环境变量）

| 配置项 | 环境变量 | 示例 / 默认值 | 必填 | 说明 |
|---|---|---|---|---|
| 站点基础 URL | `NEXT_PUBLIC_SITE_URL` | 本地默认 `http://localhost:3000`；线上建议填 `https://<项目>.vercel.app`（或自有域名） | 生产建议填（不填自动回退 Vercel 默认域名） | 影响 `metadataBase`、sitemap、robots、`og:url`（AC-05-1/05-2/05-3/17-1） |
| giscus 仓库 | `NEXT_PUBLIC_GISCUS_REPO` | 形如 `owner/repo` | 否 | 缺任一 giscus 项 → 详情页不渲染评论区（AC-13-3） |
| giscus repo id | `NEXT_PUBLIC_GISCUS_REPO_ID` | giscus.app 提供 | 否 | 同上 |
| giscus 分类名 | `NEXT_PUBLIC_GISCUS_CATEGORY` | 如 `Comments` | 否 | 同上 |
| giscus category id | `NEXT_PUBLIC_GISCUS_CATEGORY_ID` | giscus.app 提供 | 否 | 同上 |

- **默认值安全性检查**：变量均为 `NEXT_PUBLIC_*`（浏览器可见），因此只放**非敏感** 的公开配置；本项目首版无任何 API Key / 密钥（AI 能力暂缓），不存在密钥泄漏面。
- 仓库根 `.env.example` 只列变量名（无值），本地开发可复制为 `.env.local`（已被 `.gitignore` 忽略）。
- 若 giscus 暂不配置：评论区不显示、页面不报错，可上线后再补配（改 Vercel 环境变量后 Redeploy 生效）。

**Vercel 控制台操作步骤（2026-12-31 实机界面）**：

1. 进入 **Environment Variables** 页面，上方标签有 `Projects | Shared | CI`——**选 `Projects` 标签并选中 blog 项目**；若停在 `Shared`（团队作用域），保存后还要手动 `Link to Projects` 才会作用到项目（容易漏）。
2. 点右上角 **Add Environment Variable**：
   - **Type 选 `Config`，不要选 `Secret`**（本项目全是 `NEXT_PUBLIC_*` 公开值；选 Secret 保存后不可查看，无法自查与排查）。
   - **Key 输入框可直接粘贴整块 `.env` 内容**（弹窗底部提示 "or paste .env contents in Key input"），Vercel 会自动拆成多个变量并填好 Value；不生效就点 **+ Add new variable** 逐行加。
   - **Environments 保持 `Production and Preview`**；Note / Link to Projects / Link to CI 留空。
   - 点 **Save**。
3. **必须 Redeploy**：`NEXT_PUBLIC_*` 是构建时内联进前端产物的，改环境变量不会让现有部署自动更新 → **Deployments → 最新部署右侧 `⋯` → Redeploy**。
4. 验证：打开文章页 → 滚到底部应出现评论区 → 首次会弹 GitHub OAuth 授权窗（正常）→ 发一条评论 → 仓库 Discussions 生成对应讨论 → AC-BLOG-13-2 通过。

## 三、SQL 变更

无（无数据库）。

## 四、推荐部署顺序

1. **GitHub**（已完成）：仓库 `https://github.com/BellaYeoh/blog.git`，`main` 分支已推送（首个提交 `387cb1b`，后续提交见 git log）。仓库当前为 Private；Vercel 导入私有仓库没问题，要开 giscus 需公开仓库或另建公开评论仓。
2. **Vercel**：Add New → Project 导入该仓库 → 确认 Framework = Next.js、Root Directory = 仓库根 → Settings → Environment Variables 填 `NEXT_PUBLIC_SITE_URL`（可留空自动用默认域名）与可选 giscus 4 项 → Deploy。首次部署成功后记下默认域名 `https://<项目>.vercel.app`。
3. **自定义域名（可选，M1 跳过）**：以后要自有域名再做——Settings → Domains 添加 → DNS 服务商按提示加解析 → 等待证书签发 → 把 `NEXT_PUBLIC_SITE_URL` 改成新域名并 Redeploy。
4. **giscus**（若启用）：按 U5 开启 Discussions 与分类，把 4 个值填入 Vercel 环境变量并 Redeploy。
5. **素材替换**（若 U6 已提供）：改 `data/site.ts` / `data/projects.ts` → push（自动重新部署）。

## 五、上线后验证

| 步骤 | 命令 | 期望 | 对应 AC |
|---|---|---|---|
| 1. 自动部署 | 对 `main` push 一个提交，看 Vercel Deployments | 自动触发构建，状态 Ready；线上域名访问到该提交内容 | AC-BLOG-14-1 |
| 2. 首页可访问 | `curl -sS -o /dev/null -w '%{http_code}\n' https://<站点域名>/`（M1 用 `https://<项目>.vercel.app`） | `200` | AC-BLOG-14-1 / 17-1 |
| 3. 文章详情 | `curl -sS https://<站点域名>/posts/how-i-built-this-ai-blog \| grep -c '我是如何用 Next.js'` | 输出 ≥ 1 | AC-BLOG-03-1 / 18-1 |
| 4. 构建失败保留旧版 | 推一个含构建错误的提交（之后 revert），看 Deployments | 本次部署 Error，线上仍可访问上一成功版本 | AC-BLOG-14-2 |
| 5. HTTPS | `curl -sSI https://<站点域名>/ \| head -1`；`echo \| openssl s_client -connect <站点域名>:443 -servername <站点域名> 2>/dev/null \| openssl x509 -noout -dates` | `HTTP/2 200`（或 `HTTP/1.1 200`）；证书有效期覆盖当前日期（Vercel 默认域名同样自动签发证书） | AC-BLOG-17-1 |
| 6. HTTP → HTTPS | `curl -sSI http://<站点域名>/ \| grep -iE '^(HTTP/\|location:)'` | 返回 3xx 且 `Location: https://<站点域名>/` | AC-BLOG-17-2 |
| 7. sitemap / robots | `curl -sS https://<站点域名>/sitemap.xml \| grep -c '<loc>https://<站点域名>'`；`curl -sS https://<站点域名>/robots.txt` | ≥ 2（首页 + 文章）；看到 `Sitemap: https://<站点域名>/sitemap.xml`（若未设 `NEXT_PUBLIC_SITE_URL`，应自动指向 Vercel 默认域名而非 localhost） | AC-BLOG-05-2 / 05-3 |
| 8. giscus 评论（若启用） | 打开任一文章详情页，滚动到评论区，用 GitHub 账号发一条评论 | 页面评论区显示该评论，对应 GitHub Discussions 生成一条讨论 | AC-BLOG-13-2 |
| 9. 密钥暴露面 | 浏览器打开文章页 → 查看源码 / 网络请求；或 `curl -sS https://<站点域名>/posts/how-i-built-this-ai-blog \| grep -cE 'sk-[A-Za-z0-9]{20,}'` | 无 API Key 等凭据；计数 `0` | AC-BLOG-16-2 |

> 验证记录格式：日期 / 执行人 / 环境（Vercel Production 或本机）/ 命令 + 实际输出摘要；由 Ops 记录后交 PM 签署 M08。

**上线后验证记录（2026-12-31）**

| AC | 环境 / 方式 | 实际结果 | 判定 |
|---|---|---|---|
| AC-BLOG-14-1 自动部署 | Vercel Production（外部链路取回线上 HTML） | push `c7c541e` 后线上首页 200，导航为「首页 / 标签 / 项目」、首发文可见；`og:url` 与 `/sitemap.xml` 均指向 `https://blog-beta-ten-2gq7ipyfl6.vercel.app`（未配 `NEXT_PUBLIC_SITE_URL` 时默认域名兜底生效） | ✅ 通过 |
| AC-BLOG-17-1 HTTPS | 同上 | HTTPS 请求成功取回 200 页面，TLS 握手与证书校验通过（Vercel 默认域名自动签发证书） | ✅ 通过 |
| AC-BLOG-17-2 http→https | 本机（`*.vercel.app` 链路超时） | 本机到 Vercel 连接超时（10~75s），无法从本机发起点验证 | ⬜ 待验（换可达网络执行步骤 6） |
| AC-BLOG-14-2 构建失败保留旧版 | — | 需推送一次含构建错误的提交再 revert | ⬜ 待验（等用户授权推坏提交） |
| AC-BLOG-13-2 giscus 评论 | Vercel Production（外部链路取回线上 HTML + GitHub REST 只读） | 环境变量已配并 Redeploy：前端产物内联 `repo=BellaYeoh/blog`、`repoId=R_kgDOWokOAA`、`category=General`、`categoryId=DIC_kwDOWokOAM4DO0rg`；线上文章页已渲染 `<section data-testid="comments">` 评论区区块；仓库 Discussions **#1** 已由 `giscus[bot]` 自动生成（分类 General，`node_id` 与环境变量一致，`html_url=https://github.com/BellaYeoh/blog/discussions/1`）→ widget → GitHub OAuth → GraphQL 链路打通；该讨论 `comments=0`、仅 2 个 reaction | ⬜ 待验（差一条带正文的用户评论：在线上文章页评论区输入文字提交 → 页面显示该评论且讨论下出现评论） |

## 六、回滚预案

- **触发条件**：上线后首页/文章页 5xx、构建产物异常、域名证书不可用。
- **步骤**：① Vercel 控制台 → Deployments → 选择上一个 Ready 的部署 → **Instant Rollback**（或 Redeploy）；② 若为新提交引入，`git revert` 后 push，触发自动构建回到旧版；③ 若为环境变量改动引起，改回原值后 Redeploy。
- **数据兼容性**：无数据库、无持久化状态；静态内容随代码回滚，无数据迁移问题。
- **备注**：giscus 评论数据存于 GitHub Discussions，不随站点回滚丢失。
