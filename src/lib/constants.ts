/** 应用配置常量 */

/** API 速率限制：同一IP最小请求间隔（毫秒） */
export const RATE_LIMIT_MS = 3000;

/** 速率限制Map最大条目数，超过后清理 */
export const RATE_LIMIT_MAX_ENTRIES = 10000;

/** 输入字段最大字符数 */
export const MAX_INPUT_LENGTH = 2000;

/** 类目字段最大字符数 */
export const MAX_CATEGORY_LENGTH = 200;

/** AI API 请求超时时间（毫秒） */
export const AI_TIMEOUT_MS = 30000;

/** AI 模型 */
export const AI_MODEL = "claude-sonnet-4-20250514";

/** AI 最大输出 token */
export const AI_MAX_TOKENS = 1500;

/** 支持的目标市场白名单 */
export const VALID_MARKETS = ["美国", "欧洲", "日本", "东南亚", "全球"] as const;

/** 支持的销售平台白名单 */
export const VALID_PLATFORMS = ["Amazon", "Shopify", "eBay", "Walmart", "AliExpress"] as const;

export type TargetMarket = (typeof VALID_MARKETS)[number];
export type Platform = (typeof VALID_PLATFORMS)[number];
