export type ArticleCtaData = {
  /** 标题 */
  title: string;
  /** 引导文案 */
  text: string;
  /** 链接文字 */
  linkLabel: string;
  /** 链接目标（默认指向 Services / 联系页） */
  href: string;
};

/**
 * 文章末尾 CTA 区块的统一配置（AC-BLOG-12-1、AC-BLOG-12-2）。
 * 修改此文件并重新构建后，所有文章详情页的 CTA 同步生效。
 */
export const articleCta: ArticleCtaData = {
  title: "有合作或定制需求？",
  text: "如果这篇文章对你有帮助，或者你正在考虑类似的项目，欢迎与我联系。",
  linkLabel: "查看合作方式",
  href: "/services",
};
