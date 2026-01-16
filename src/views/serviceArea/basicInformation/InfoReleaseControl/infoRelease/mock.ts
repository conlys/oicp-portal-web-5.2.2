export interface InfoReleaseItem {
  id: string;
  number: string; // 发布信息编号
  title: string; // 信息标题
  infoType?: string; // 信息类型
  content?: string; // 信息内容
  type: string; // 设备类型
  channel: string; // 发布渠道
  creatorTime: string; // 发布时间
  time: string; // 发布时长/截止时间
  timeData: string; // 发布时长/截止时间
  status: string; // 发布状态
  creater: string; // 创建者
}

/**
 * 列表/详情页演示数据
 */
export const infoReleaseMockList: InfoReleaseItem[] = [
  {
    id: '1',
    number: 'FWTB0001',
    title: '国庆服务区限流通知',
    infoType: '通知',
    content: '国庆期间（10.1-10.7）本服务区将实行限流管理，高峰时段（10:00-16:00）预计接待车辆上限500辆，建议错峰出行。限流管理措施：1. 高峰时段入口将实行车辆分流，每小时放行100辆；2. 服务区内设置临时停车位200个，满位后暂停进入；3. 可通过服务区APP查询实时车位状态。',
    type: '大屏',
    channel: '大屏展示',
    creatorTime: '2025-12-30 12:12:12',
    time: '2026-01-30 12:12:12',
    timeData: '31天15小时30分钟',
    status: '已发布',
    creater: '张三',
  },
  {
    id: '2',
    number: 'FWTB0002',
    title: '服务区设施维护通知',
    infoType: '公告',
    content: '服务区部分设施维护中，卫生间及加油站区域暂停使用，预计3小时后恢复正常，给您带来不便敬请谅解。',
    type: '情报板',
    channel: '情报板展示',
    creatorTime: '2025-12-30 12:12:12',
    time: '2026-01-30 12:12:12',
    timeData: '31天15小时30分钟',
    status: '待发布',
    creater: '李四',
  },
  {
    id: '3',
    number: 'FWTB0003',
    title: '临时闭区通知',
    infoType: '紧急通知',
    content: '因突发情况，服务区临时闭区，请提前规划路线，绕行至前方20公里处备用服务区。',
    type: '移动端',
    channel: '移动端展示',
    creatorTime: '2025-12-30 12:12:12',
    time: '2026-01-30 12:12:12',
    timeData: '31天15小时30分钟',
    status: '已下架',
    creater: '王五',
  },
  {
    id: '4',
    number: 'FWTB0004',
    title: '服务区餐饮优惠活动',
    infoType: '活动通知',
    content: '本服务区餐厅即日起推出满30减5优惠活动，咖啡买一送一，活动持续至本月底，欢迎各位司乘人员到店体验。',
    type: '大屏',
    channel: '大屏展示',
    creatorTime: '2025-12-29 09:05:36',
    time: '2026-01-29 09:05:36',
    timeData: '30天08小时20分钟',
    status: '已发布',
    creater: '赵六',
  },
  {
    id: '5',
    number: 'FWTB0005',
    title: '油品调价温馨提示',
    infoType: '温馨提示',
    content: '今日24时起，92号汽油上调0.12元/升，95号汽油上调0.13元/升，柴油上调0.11元/升，敬请知悉。',
    type: '情报板',
    channel: '情报板展示',
    creatorTime: '2025-12-28 15:20:10',
    time: '2026-01-28 15:20:10',
    timeData: '29天11小时15分钟',
    status: '已发布',
    creater: '孙七',
  },
  {
    id: '6',
    number: 'FWTB0006',
    title: '雨雪天气安全提示',
    infoType: '预警通知',
    content: '未来12小时辖区内将出现中到大雨，部分路段有积水及团雾，请注意减速慢行，保持安全车距，谨慎驾驶。',
    type: '移动端',
    channel: '移动端展示',
    creatorTime: '2025-12-27 10:18:45',
    time: '2026-01-27 10:18:45',
    timeData: '28天07小时50分钟',
    status: '已发布',
    creater: '周八',
  },
  {
    id: '7',
    number: 'FWTB0007',
    title: '充电桩新增完成公告',
    infoType: '公告',
    content: '本服务区新增10台新能源汽车快充桩，支持国标快充协议，充电效率提升50%，即日起正式投入使用。',
    type: '大屏',
    channel: '大屏展示',
    creatorTime: '2025-12-26 14:30:22',
    time: '2026-01-26 14:30:22',
    timeData: '27天13小时40分钟',
    status: '已发布',
    creater: '吴九',
  },
  {
    id: '8',
    number: 'FWTB0008',
    title: '服务区商品补货通知',
    infoType: '通知',
    content: '服务区超市饮用水、方便面等刚需商品已完成全面补货，备货充足，可满足过往司乘人员采购需求。',
    type: '情报板',
    channel: '情报板展示',
    creatorTime: '2025-12-25 08:45:50',
    time: '2026-01-25 08:45:50',
    timeData: '26天09小时25分钟',
    status: '待发布',
    creater: '郑十',
  },
  {
    id: '9',
    number: 'FWTB0009',
    title: '春节期间营业时间调整',
    infoType: '重要通知',
    content: '2026年春节（2.10-2.17）期间，服务区餐厅营业时间调整为6:00-24:00，超市全天营业，加油站正常供应油品。',
    type: '移动端',
    channel: '移动端展示',
    creatorTime: '2025-12-24 16:10:33',
    time: '2026-01-24 16:10:33',
    timeData: '25天15小时10分钟',
    status: '已下架',
    creater: '张三',
  },
  {
    id: '10',
    number: 'FWTB0010',
    title: '服务区防疫措施升级',
    infoType: '通知',
    content: '根据最新防疫要求，服务区公共区域每2小时消杀一次，进入室内区域请规范佩戴口罩，感谢您的配合与理解。',
    type: '大屏',
    channel: '大屏展示',
    creatorTime: '2025-12-23 11:22:16',
    time: '2026-01-23 11:22:16',
    timeData: '24天06小时35分钟',
    status: '待发布',
    creater: '李四',
  },
];

export function getInfoReleaseById(id?: string | string[]) {
  if (!id) return undefined;
  const realId = Array.isArray(id) ? id[0] : id;
  return infoReleaseMockList.find(x => x.id === realId);
}

