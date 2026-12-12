import type { AnnouncementState } from '../types/announcement';

const key = 'cw-3-notice-read';
const item = {
  id: 'cw-3-local', type: 'info', priority: 1, title: '独立版的账号和项目',
  summary: '首次使用时添加账号，或为同一项目创建独立实例。',
  content: '每个平台都有独立的账号页。先选择平台并添加账号，再在对应页面查看额度。\n\n如果想保留当前客户端的登录，在 Codex → 应用多开 里创建独立实例，随后在新实例中打开同一个项目目录。先确认上一项任务已停止，再继续修改文件。切换默认账号会影响客户端，请先保存工作。\n\n程序使用单独的数据目录，不会自动迁移其他管理工具中的账号。此消息随应用一同安装。',
  targetVersions: '*', popup: false, createdAt: '2026-12-12T00:00:00+08:00',
};
export async function getAnnouncementState(): Promise<AnnouncementState> {
  return { announcements: [item], unreadIds: localStorage.getItem(key) ? [] : [item.id], popupAnnouncement:null };
}
export async function markAnnouncementAsRead(id:string): Promise<void> {
  if (id===item.id) localStorage.setItem(key,'1');
}
export async function markAllAnnouncementsAsRead(): Promise<void> { await markAnnouncementAsRead(item.id); }
export async function forceRefreshAnnouncements(): Promise<AnnouncementState> { return getAnnouncementState(); }
