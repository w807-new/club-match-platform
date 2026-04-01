// 每个社团的真人评论数据
// clubId -> comments array
const COMMENTS = {
  1: [
    { id: 'c1-1', user: '张同学', avatar: '🧑‍💻', major: '计算机科学 大三', date: '2025-09-15', content: '加入极客工坊是我大学最正确的决定！大二就跟着学长参加了 Hackathon，拿了全国二等奖，简历直接起飞。', rating: 5, likes: 42 },
    { id: 'c1-2', user: '李同学', avatar: '👩‍💻', major: '软件工程 大二', date: '2025-10-08', content: '每周的技术分享质量很高，从前端到AI都有涉及。社团氛围很好，学长学姐也很耐心带新人。', rating: 5, likes: 28 },
    { id: 'c1-3', user: '王同学', avatar: '🧑', major: '信息安全 大四', date: '2025-03-20', content: '作为老社员说一句，这里真的能学到东西，但节奏偏快，需要投入时间。适合有一定基础的同学。', rating: 4, likes: 15 },
  ],
  2: [
    { id: 'c2-1', user: '陈同学', avatar: '👩‍🎨', major: '工商管理 大一', date: '2025-10-12', content: '零基础入社，现在已经能画出像样的水彩了！每周六的写生活动特别治愈，画完还一起喝下午茶。', rating: 5, likes: 56 },
    { id: 'c2-2', user: '赵同学', avatar: '🧑‍🎨', major: '建筑学 大二', date: '2025-09-28', content: '画材真的免费提供，社团经费管理很透明。学期末的画展也办得很专业，可以当作品集用。', rating: 5, likes: 33 },
  ],
  3: [
    { id: 'c3-1', user: '刘同学', avatar: '🏊', major: '体育教育 大三', date: '2025-08-15', content: '去年参加了城市铁三，虽然成绩一般但整个过程超有成就感。教练很专业，训练计划科学合理。', rating: 5, likes: 20 },
    { id: 'c3-2', user: '吴同学', avatar: '🚴', major: '机械工程 大二', date: '2025-09-05', content: '强度确实大，每周三次训练。但体能提升肉眼可见，减了10斤还练出了腹肌哈哈。', rating: 4, likes: 35 },
  ],
  4: [
    { id: 'c4-1', user: '孙同学', avatar: '🎸', major: '汉语言文学 大二', date: '2025-10-01', content: '上学期音乐会我们乐队的原创歌曲拿了最佳人气奖！排练虽然辛苦，但站在台上的那一刻值了。', rating: 5, likes: 48 },
    { id: 'c4-2', user: '周同学', avatar: '🎹', major: '金融学 大一', date: '2025-10-18', content: '刚加入一个月，学会了基础的beat制作。社团的排练室设备很全，音响效果也好。', rating: 5, likes: 22 },
    { id: 'c4-3', user: '钱同学', avatar: '🎤', major: '新闻传播 大三', date: '2025-05-20', content: '合唱团方向也很棒，每学期有汇报演出。社团凝聚力很强，大家真的像一家人。', rating: 5, likes: 31 },
  ],
  5: [
    { id: 'c5-1', user: '郑同学', avatar: '📢', major: '法学 大三', date: '2025-09-10', content: '辩论真的能改变思维方式。省赛拿了最佳辩手后，面试、课堂发言都自信多了。', rating: 5, likes: 27 },
    { id: 'c5-2', user: '冯同学', avatar: '🎓', major: '哲学 大二', date: '2025-10-05', content: '训练强度不小，每周要准备辩题。但逻辑思维和临场应变能力提升巨大，推荐喜欢思辨的同学。', rating: 4, likes: 18 },
  ],
  6: [
    { id: 'c6-1', user: '林同学', avatar: '💛', major: '社会学 大一', date: '2025-10-20', content: '去山区支教了一周，孩子们的笑容让我觉得一切都值得。志愿时长也有官方认证，很规范。', rating: 5, likes: 65 },
    { id: 'c6-2', user: '何同学', avatar: '🌱', major: '环境科学 大二', date: '2025-09-18', content: '参加了社区环保项目，和居民一起做垃圾分类宣传。活动组织得很好，流程清晰。', rating: 5, likes: 40 },
    { id: 'c6-3', user: '高同学', avatar: '🤝', major: '公共管理 大三', date: '2025-04-12', content: '在这里认识了很多志同道合的朋友。项目多样，可以根据自己的时间选择参与。', rating: 4, likes: 29 },
  ],
  7: [
    { id: 'c7-1', user: '梁同学', avatar: '📱', major: '新闻传播 大二', date: '2025-10-10', content: '运营校园公众号半年，粉丝涨了2万。学到了从选题到排版的全流程，比课堂实用多了。', rating: 5, likes: 38 },
    { id: 'c7-2', user: '谢同学', avatar: '📊', major: '市场营销 大三', date: '2025-08-25', content: '行业大咖讲座质量很高，上次请到了某大厂的运营总监。实战经验对找实习帮助很大。', rating: 5, likes: 24 },
  ],
  8: [
    { id: 'c8-1', user: '宋同学', avatar: '📖', major: '中文系 大一', date: '2025-10-15', content: '每月读书会的讨论很有深度，上个月讨论《百年孤独》聊了三个小时意犹未尽。藏书也很丰富。', rating: 5, likes: 30 },
    { id: 'c8-2', user: '唐同学', avatar: '✍️', major: '历史学 大二', date: '2025-09-22', content: '写作工坊帮我提升了很多，投稿校刊成功了好几篇。氛围安静治愈，是学校里的世外桃源。', rating: 5, likes: 25 },
  ],
  9: [
    { id: 'c9-1', user: '许同学', avatar: '🎬', major: '数字媒体 大二', date: '2025-10-08', content: '拍了两部短片，都入围了校园影展。设备借用很方便，有 RED 和 BlackMagic 可以用。', rating: 5, likes: 32 },
    { id: 'c9-2', user: '韩同学', avatar: '🎥', major: '广告学 大三', date: '2025-07-15', content: '从编剧到导演到后期都能学到。社团出品的毕业季纪录片在B站拿了10万播放。', rating: 5, likes: 45 },
  ],
  10: [
    { id: 'c10-1', user: '冯同学', avatar: '🎮', major: '计算机 大一', date: '2025-10-22', content: '每周五桌游夜太快乐了！社恐如我也慢慢交到了朋友。阿瓦隆和剧本杀是保留节目。', rating: 5, likes: 52 },
    { id: 'c10-2', user: '陆同学', avatar: '🕹️', major: '电子信息 大二', date: '2025-09-30', content: '电竞战队打了校赛八强，虽然没进决赛但过程很开心。社团氛围是真的轻松无压力。', rating: 4, likes: 28 },
  ],
  11: [
    { id: 'c11-1', user: '姚同学', avatar: '💡', major: '国际经济 大三', date: '2025-09-12', content: '参加了 Enactus 世界杯中国赛区，和来自全球的大学生交流商业方案。视野一下子打开了。', rating: 5, likes: 22 },
    { id: 'c11-2', user: '沈同学', avatar: '📈', major: 'MBA预科 大二', date: '2025-10-05', content: '企业导师一对一指导我们的项目，学到了如何用商业思维解决社会问题。非常推荐。', rating: 5, likes: 19 },
  ],
  12: [
    { id: 'c12-1', user: '罗同学', avatar: '👘', major: '服装设计 大一', date: '2025-10-18', content: '中秋节的汉服游园会太美了！社团有很多朝代的汉服可以免费体验，拍照超出片。', rating: 5, likes: 68 },
    { id: 'c12-2', user: '潘同学', avatar: '🏮', major: '艺术史 大二', date: '2025-09-08', content: '不只是穿衣服拍照，还会学习礼仪、茶道、插花。真正了解传统文化的内涵。', rating: 5, likes: 41 },
  ],
  13: [
    { id: 'c13-1', user: '方同学', avatar: '🤖', major: '人工智能 大二', date: '2025-10-12', content: '论文精读会质量很高，每周精读一篇顶会论文。还有GPU算力可以跑实验，省了不少钱。', rating: 5, likes: 26 },
    { id: 'c13-2', user: '邓同学', avatar: '🧠', major: '数据科学 大三', date: '2025-08-20', content: '跟社团组队打了 Kaggle 比赛拿了银牌。氛围硬核但友好，适合想深入AI领域的同学。', rating: 5, likes: 34 },
  ],
  14: [
    { id: 'c14-1', user: '任同学', avatar: '💃', major: '舞蹈学 大一', date: '2025-10-25', content: '舞房设备很好，地板弹性够。学长教得很认真，一个月从零基础到能跳简单routine了。', rating: 5, likes: 39 },
    { id: 'c14-2', user: '杜同学', avatar: '🕺', major: '工业设计 大二', date: '2025-09-15', content: '校园晚会的演出太炸了！台下观众欢呼的感觉上瘾。平时排练累但很充实。', rating: 5, likes: 50 },
  ],
  15: [
    { id: 'c15-1', user: '程同学', avatar: '🌍', major: '国际关系 大三', date: '2025-09-20', content: '主办模联大会的经历让我学会了协调、谈判和公共演讲。英文水平也提升了一个档次。', rating: 5, likes: 21 },
    { id: 'c15-2', user: '袁同学', avatar: '🏛️', major: '英语 大二', date: '2025-10-02', content: '会前准备文件的过程很锻炼研究能力。虽然强度大，但收获远超预期。', rating: 4, likes: 16 },
  ],
};

export default COMMENTS;
