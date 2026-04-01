// 近期社团活动数据
const ACTIVITIES = [
  { id: 'a1', clubId: 1, clubName: '极客工坊', title: '24h Hackathon 创客马拉松', date: '11月16-17日', location: '创新楼 A301', type: 'competition', hot: true, participants: 120 },
  { id: 'a2', clubId: 4, clubName: '回声乐团', title: '「冬日回响」原创音乐会', date: '12月1日 19:00', location: '大学生活动中心', type: 'performance', hot: true, participants: 500 },
  { id: 'a3', clubId: 12, clubName: '汉服研习社', title: '冬至传统节日雅集', date: '12月22日 14:00', location: '桂花园', type: 'cultural', hot: true, participants: 80 },
  { id: 'a4', clubId: 6, clubName: '萤火虫志愿者协会', title: '山区小学冬季支教招募', date: '1月15-22日', location: '云南省丽江市', type: 'volunteer', hot: false, participants: 30 },
  { id: 'a5', clubId: 13, clubName: 'AI 研习社', title: 'GPT时代的AI应用开发工坊', date: '11月23日 14:00', location: '理科楼 B205', type: 'workshop', hot: true, participants: 60 },
  { id: 'a6', clubId: 14, clubName: '街舞社 BOOM', title: '校园街舞Battle大赛', date: '12月8日 18:00', location: '体育馆副馆', type: 'competition', hot: true, participants: 200 },
  { id: 'a7', clubId: 9, clubName: '光影社', title: '「镜头下的校园」短片展映', date: '11月30日 19:00', location: '报告厅', type: 'performance', hot: false, participants: 150 },
  { id: 'a8', clubId: 2, clubName: '水彩星球', title: '秋日校园户外写生', date: '11月10日 9:00', location: '东湖公园', type: 'workshop', hot: false, participants: 25 },
  { id: 'a9', clubId: 10, clubName: '棋盘骑士', title: '年度桌游嘉年华', date: '12月14日 13:00', location: '学生活动中心', type: 'social', hot: true, participants: 100 },
  { id: 'a10', clubId: 5, clubName: '言之有理辩论社', title: '新生杯辩论赛决赛', date: '11月24日 14:00', location: '模拟法庭', type: 'competition', hot: false, participants: 80 },
];

export const ACTIVITY_TYPE_MAP = {
  competition: { label: '赛事', color: '#EF4444', icon: '🏆' },
  performance: { label: '演出', color: '#8B5CF6', icon: '🎭' },
  cultural: { label: '文化', color: '#F59E0B', icon: '🏮' },
  volunteer: { label: '公益', color: '#10B981', icon: '💚' },
  workshop: { label: '工坊', color: '#3B82F6', icon: '🔧' },
  social: { label: '社交', color: '#EC4899', icon: '🎉' },
};

export default ACTIVITIES;
