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
