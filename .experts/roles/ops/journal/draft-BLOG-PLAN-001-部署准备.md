# journal · ops · draft-BLOG-PLAN-001-部署准备 · 2026-12-30

- 结论：产出 `docs/plans/20261230-m1-首版上线/BLOG-PLAN-001-部署说明.md`：U1~U7 用户需提供清单、环境变量表（5 项，`.env.example` 只列名）、无 SQL、部署顺序、上线后验证 9 步（含 curl 与对应 AC）、回滚预案（Vercel Instant Rollback / git revert）。Ops 不直接对线上执行变更：部署与线上验证由用户执行或授权后进行。
- 类型：更好的做法
- 经过：按 expert-ops 流程梳理 M08（REQ-BLOG-14/17）；giscus 四项值非敏感但统一让用户直接填 Vercel 控制台，不在聊天里粘贴；GitHub 仓库需 public 且开启 Discussions 才能用 giscus。
- 下次：上线后按部署说明 §五 逐条验证并把证据回填追溯矩阵 AC-13-2 / 14-1 / 14-2 / 17-1 / 17-2。
