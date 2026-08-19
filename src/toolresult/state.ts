/**
 * 每次会话的"内容替换"状态占位符。
 * 记录工具结果被预算替换（例如溢出写入磁盘、内容被 preview 取代）后的会话级状态。
 * 当前 TUI 仅实例化并持有它（replacementStateRef），尚未读取具体字段；
 * 保留此类以便后续 compact 流程接入内容替换追踪。
 */
export class ContentReplacementState {}
