export type Member = {
  id: string
  name: string
  phone: string
  level: '普通' | '银卡' | '金卡' | '钻石'
  points: number
  joinedAt: string
}

export type Appointment = {
  id: string
  memberName: string
  service: string
  staff: string
  slot: string
  status: '待确认' | '已确认' | '已完成' | '已取消'
}

export type Order = {
  id: string
  memberName: string
  amount: number
  channel: '小程序' | '门店' | '电话'
  createdAt: string
  status: '待支付' | '已支付' | '退款中' | '已关闭'
}

export type Employee = {
  id: string
  name: string
  role: string
  department: string
  phone: string
  status: '在职' | '休假' | '离职'
}

export const members: Member[] = [
  {
    id: 'M001',
    name: '陈思远',
    phone: '138****2103',
    level: '金卡',
    points: 3280,
    joinedAt: '2024-06-12',
  },
  {
    id: 'M002',
    name: '林晓薇',
    phone: '159****8876',
    level: '银卡',
    points: 1520,
    joinedAt: '2025-01-08',
  },
  {
    id: 'M003',
    name: '王浩然',
    phone: '186****4451',
    level: '钻石',
    points: 8920,
    joinedAt: '2023-11-22',
  },
  {
    id: 'M004',
    name: '赵雨桐',
    phone: '177****0092',
    level: '普通',
    points: 320,
    joinedAt: '2026-03-01',
  },
]

export const appointments: Appointment[] = [
  {
    id: 'A2026041001',
    memberName: '陈思远',
    service: '深度护理套餐',
    staff: '李芳',
    slot: '2026-04-10 14:00',
    status: '已确认',
  },
  {
    id: 'A2026041002',
    memberName: '林晓薇',
    service: '基础咨询',
    staff: '周敏',
    slot: '2026-04-10 15:30',
    status: '待确认',
  },
  {
    id: 'A2026040908',
    memberName: '王浩然',
    service: 'VIP 定制',
    staff: '张磊',
    slot: '2026-04-09 10:00',
    status: '已完成',
  },
  {
    id: 'A2026040803',
    memberName: '赵雨桐',
    service: '体验课',
    staff: '李芳',
    slot: '2026-04-08 16:00',
    status: '已取消',
  },
]

export const orders: Order[] = [
  {
    id: 'O20260410001',
    memberName: '陈思远',
    amount: 1280,
    channel: '小程序',
    createdAt: '2026-04-10 09:21',
    status: '已支付',
  },
  {
    id: 'O20260409015',
    memberName: '王浩然',
    amount: 5680,
    channel: '门店',
    createdAt: '2026-04-09 18:02',
    status: '已支付',
  },
  {
    id: 'O20260408042',
    memberName: '林晓薇',
    amount: 399,
    channel: '小程序',
    createdAt: '2026-04-08 11:45',
    status: '待支付',
  },
  {
    id: 'O20260407008',
    memberName: '赵雨桐',
    amount: 199,
    channel: '电话',
    createdAt: '2026-04-07 14:30',
    status: '已关闭',
  },
]

export const employees: Employee[] = [
  {
    id: 'E01',
    name: '李芳',
    role: '高级顾问',
    department: '客服部',
    phone: '内线 801',
    status: '在职',
  },
  {
    id: 'E02',
    name: '周敏',
    role: '预约专员',
    department: '运营部',
    phone: '内线 802',
    status: '在职',
  },
  {
    id: 'E03',
    name: '张磊',
    role: '店长',
    department: '门店',
    phone: '内线 900',
    status: '休假',
  },
  {
    id: 'E04',
    name: '刘洋',
    role: '财务',
    department: '财务部',
    phone: '内线 603',
    status: '在职',
  },
]

export function statsSummary() {
  const revenue = orders
    .filter((o) => o.status === '已支付')
    .reduce((s, o) => s + o.amount, 0)
  return {
    memberCount: members.length,
    appointmentToday: appointments.filter((a) => a.slot.startsWith('2026-04-10'))
      .length,
    orderPending: orders.filter((o) => o.status === '待支付').length,
    revenueMonth: revenue,
    trend: [
      { label: '周一', value: 12 },
      { label: '周二', value: 19 },
      { label: '周三', value: 15 },
      { label: '周四', value: 22 },
      { label: '周五', value: 28 },
      { label: '周六', value: 35 },
      { label: '周日', value: 24 },
    ],
  }
}
