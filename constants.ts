import { OrderEntry } from './types';

const generateData = (): OrderEntry[] => {
  const sources = ['微信小程序', '百度推广', '老客户转介绍', '58同城'];
  const statuses = ['待接单', '服务中', '已完成', '已取消', '待支付'];
  const projects = ['空调清洗', '疏通下水', '水电维修', '家电回收', '开锁换锁'];
  const scalping = ['是', '否'];
  
  return Array.from({ length: 20 }).map((_, i) => ({
    id: i + 1,
    orderNo: `20231217${(1000 + i).toString()}`,
    creationTime: `2023-12-17 10:${(10 + i).toString().padStart(2, '0')}:00`,
    mobile: `138${Math.floor(Math.random() * 100000000).toString().padStart(8, '0')}`,
    project: projects[i % projects.length],
    status: statuses[i % statuses.length],
    region: ['北京市朝阳区', '上海市浦东新区', '广州市天河区', '深圳市南山区'][i % 4],
    address: `${['建国路', '南京路', '天河路', '深南大道'][i % 4]}${100 + i}号`,
    detailSummary: '客户要求尽快上门',
    source: sources[i % sources.length],
    workerMobile: `139${Math.floor(Math.random() * 100000000).toString().padStart(8, '0')}`,
    customerName: ['张三', '李四', '王五', '赵六', '钱七'][i % 5],
    customerRemark: i % 3 === 0 ? '请带鞋套' : '',
    isScalping: scalping[i % 2],
    cancelReason: i % statuses.length === 3 ? '客户改变主意' : '',
    cancelDetail: i % statuses.length === 3 ? '无需服务' : '',
  }));
};

export const MOCK_ORDER_DATA: OrderEntry[] = generateData();