export type RoomCategory =
  | '全部'
  | '扩列'
  | '派对房'
  | '点唱厅'
  | 'pia戏'
  | '开黑'
  | '派单厅'
  | '游戏房'

export type User = {
  id: string
  name: string
  avatar: string
  gender: '男' | '女'
  region: string
  wealthLevel: number
  charmLevel: number
  noble?: string
  tags?: string[]
  bio?: string
  online?: boolean
}

export type Seat = {
  index: number
  role: 'host' | 'guest'
  user?: User
  muted: boolean
  locked: boolean
  speaking?: boolean
}

export type Room = {
  id: string
  name: string
  title: string
  category: Exclude<RoomCategory, '全部'>
  cover: string
  heat: number
  online: number
  announcement: string
  password?: string
  isLive: boolean
  hostId: string
  recommended?: boolean
  followed?: boolean
}

export type Gift = {
  id: string
  name: string
  price: number
  icon: string
  kind: 'normal' | 'lucky' | 'global'
}

export type FeedPost = {
  id: string
  user: User
  text: string
  images: string[]
  topic: string
  likes: number
  comments: number
  liked?: boolean
  city?: string
  time: string
}

export type ChatThread = {
  id: string
  user: User
  last: string
  unread: number
  time: string
}

export type ChatMessage = {
  id: string
  from: 'me' | 'them' | 'system'
  type: 'text' | 'gift' | 'system'
  text: string
  time: string
}

const avatars = [
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Ava&backgroundColor=0b1220',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Bo&backgroundColor=122033',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Coco&backgroundColor=1a1530',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Dee&backgroundColor=102418',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Echo&backgroundColor=241810',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Finn&backgroundColor=101828',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Gigi&backgroundColor=182018',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Halo&backgroundColor=201018',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Ivy&backgroundColor=142028',
  'https://api.dicebear.com/9.x/adventurer/svg?seed=Jay&backgroundColor=1c1428',
]

export const me: User = {
  id: 'u10086',
  name: '夜听风',
  avatar: avatars[0],
  gender: '男',
  region: '上海',
  wealthLevel: 28,
  charmLevel: 16,
  noble: '子爵',
  tags: ['扩列', '点唱', '深夜电台'],
  bio: '用声音交换故事，欢迎来房里坐坐。',
  online: true,
}

export const users: User[] = [
  me,
  { id: 'u2', name: '小满满', avatar: avatars[1], gender: '女', region: '杭州', wealthLevel: 42, charmLevel: 55, noble: '伯爵', tags: ['歌手', '点唱'], bio: '点歌请排队～', online: true },
  { id: 'u3', name: '阿哲', avatar: avatars[2], gender: '男', region: '深圳', wealthLevel: 61, charmLevel: 22, tags: ['开黑', '王者'], bio: '上分不坑，麦上指挥', online: true },
  { id: 'u4', name: '软软酱', avatar: avatars[3], gender: '女', region: '成都', wealthLevel: 19, charmLevel: 48, noble: '男爵', tags: ['陪玩', '扩列'], online: true },
  { id: 'u5', name: '老K', avatar: avatars[4], gender: '男', region: '北京', wealthLevel: 88, charmLevel: 31, noble: '侯爵', tags: ['老板', '派单'], online: true },
  { id: 'u6', name: '林夕', avatar: avatars[5], gender: '女', region: '广州', wealthLevel: 33, charmLevel: 67, tags: ['pia戏', '声优'], online: true },
  { id: 'u7', name: '大白', avatar: avatars[6], gender: '男', region: '武汉', wealthLevel: 12, charmLevel: 9, tags: ['游戏'], online: false },
  { id: 'u8', name: '南风', avatar: avatars[7], gender: '女', region: '南京', wealthLevel: 27, charmLevel: 40, tags: ['电台'], online: true },
  { id: 'u9', name: '橙子汽水', avatar: avatars[8], gender: '女', region: '苏州', wealthLevel: 15, charmLevel: 28, tags: ['扩列'], online: true },
  { id: 'u10', name: '壹号主持', avatar: avatars[9], gender: '男', region: '上海', wealthLevel: 50, charmLevel: 44, noble: '子爵', tags: ['主持', '派单厅'], online: true },
]

export const rooms: Room[] = [
  { id: '10001', name: '满满点唱厅', title: '深夜点歌·温柔女声', category: '点唱厅', cover: 'linear-gradient(135deg,#1a3a4a,#0d1b2a)', heat: 12890, online: 326, announcement: '点歌请 @满满，文明听歌～', isLive: true, hostId: 'u2', recommended: true, followed: true },
  { id: '10002', name: '王者冲分厅', title: '星耀局缺打野', category: '开黑', cover: 'linear-gradient(135deg,#2a1f3d,#121826)', heat: 9860, online: 188, announcement: '麦上沟通战术，禁喷子', isLive: true, hostId: 'u3', recommended: true },
  { id: '10003', name: '星光派单厅', title: '老板派单·达人试音', category: '派单厅', cover: 'linear-gradient(135deg,#3d2a1a,#1a1210)', heat: 15220, online: 412, announcement: '主持人在线，派单请说明游戏与预算', isLive: true, hostId: 'u10', recommended: true, followed: true },
  { id: '10004', name: '扩列交友局', title: '温柔扩列·找搭子', category: '扩列', cover: 'linear-gradient(135deg,#1a2d3d,#0f1724)', heat: 6720, online: 156, announcement: '进房先自我介绍哦', isLive: true, hostId: 'u4' },
  { id: '10005', name: '午夜派对', title: '嗨聊不尬场', category: '派对房', cover: 'linear-gradient(135deg,#2d1a3a,#15101f)', heat: 8450, online: 203, announcement: '欢迎老板，礼物刷起来', isLive: true, hostId: 'u5', followed: true },
  { id: '10006', name: '声临其境', title: '今日剧本：雨夜车站', category: 'pia戏', cover: 'linear-gradient(135deg,#1a2438,#0c1420)', heat: 5340, online: 97, announcement: '麦上演员请带耳机', isLive: true, hostId: 'u6' },
  { id: '10007', name: '谁是卧底', title: 'Sud 小游戏开黑', category: '游戏房', cover: 'linear-gradient(135deg,#1f3328,#101820)', heat: 4210, online: 64, announcement: '麦上参与，观众围观', isLive: true, hostId: 'u7' },
  { id: '10008', name: '南风电台', title: '睡前树洞·轻声慢聊', category: '派对房', cover: 'linear-gradient(135deg,#1a2233,#0e1522)', heat: 3890, online: 112, announcement: '小声说话，温柔陪伴', isLive: true, hostId: 'u8', followed: true },
]

export const gifts: Gift[] = [
  { id: 'g1', name: '小心心', price: 1, icon: '💗', kind: 'normal' },
  { id: 'g2', name: '棒棒糖', price: 5, icon: '🍭', kind: 'normal' },
  { id: 'g3', name: '玫瑰', price: 10, icon: '🌹', kind: 'normal' },
  { id: 'g4', name: '奶茶', price: 20, icon: '🧋', kind: 'normal' },
  { id: 'g5', name: '幸运礼盒', price: 50, icon: '🎁', kind: 'lucky' },
  { id: 'g6', name: '跑车', price: 520, icon: '🏎️', kind: 'normal' },
  { id: 'g7', name: '城堡', price: 1314, icon: '🏰', kind: 'global' },
  { id: 'g8', name: '火箭', price: 3344, icon: '🚀', kind: 'global' },
]

export const feed: FeedPost[] = [
  { id: 'p1', user: users[1], text: '今晚点唱厅继续营业，想听什么留言～新歌练了一首《晴天》', images: [], topic: '#点唱日常', likes: 128, comments: 36, city: '杭州', time: '12分钟前', liked: false },
  { id: 'p2', user: users[3], text: '找一个温柔的长期搭子，晚上可以一起听歌聊天 ✨', images: ['grad1'], topic: '#扩列', likes: 86, comments: 22, city: '成都', time: '1小时前' },
  { id: 'p3', user: users[5], text: '剧本排练花絮：雨夜车站那段特别上头，欢迎来房里听我们完整演一遍', images: ['grad2', 'grad3'], topic: '#pia戏', likes: 204, comments: 51, city: '广州', time: '3小时前', liked: true },
  { id: 'p4', user: users[2], text: '星耀冲分局还差一个辅助，麦上沟通，不坑不喷', images: [], topic: '#开黑上分', likes: 45, comments: 18, city: '深圳', time: '昨天' },
]

export const threads: ChatThread[] = [
  { id: 'c1', user: users[1], last: '晚上来我厅点歌呀～', unread: 2, time: '刚刚' },
  { id: 'c2', user: users[4], last: '[礼物] 跑车', unread: 0, time: '昨天' },
  { id: 'c3', user: users[8], last: '互关成功，交个朋友吧', unread: 1, time: '周一' },
]

export const banners = [
  { id: 'b1', title: '周星争霸赛', sub: '魅力榜 TOP10 赢座驾', tone: 'gold' as const },
  { id: 'b2', title: '派单达人认证', sub: '接单升级解锁特权', tone: 'teal' as const },
  { id: 'b3', title: '新人礼包', sub: '首充双倍钻石', tone: 'rose' as const },
]

export const charmRank = users.slice().sort((a, b) => b.charmLevel - a.charmLevel)
export const wealthRank = users.slice().sort((a, b) => b.wealthLevel - a.wealthLevel)

export function buildSeats(room: Room): Seat[] {
  const host = users.find((u) => u.id === room.hostId) ?? users[1]
  const guests = users.filter((u) => u.id !== host.id && u.id !== me.id).slice(0, 5)
  const seats: Seat[] = [
    { index: 0, role: 'host', user: host, muted: false, locked: false, speaking: true },
  ]
  for (let i = 1; i <= 8; i++) {
    const u = guests[i - 1]
    seats.push({
      index: i,
      role: 'guest',
      user: u,
      muted: i === 3,
      locked: i === 8,
      speaking: i === 2,
    })
  }
  return seats
}

export const roomChatSeed = [
  { id: 'm1', type: 'system' as const, text: '欢迎来到语音厅，请文明互动' },
  { id: 'm2', type: 'join' as const, text: '橙子汽水 进入了房间' },
  { id: 'm3', type: 'chat' as const, user: users[4], text: '老板好，今天想听甜歌' },
  { id: 'm4', type: 'gift' as const, user: users[4], text: '送给 小满满 一朵玫瑰', gift: '🌹' },
  { id: 'm5', type: 'chat' as const, user: users[1], text: '谢谢老板～下一首给你点' },
]
