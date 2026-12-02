import { useSyncExternalStore } from 'react'
import {
  buildSeats,
  gifts,
  me as defaultMe,
  rooms as defaultRooms,
  threads as defaultThreads,
  feed as defaultFeed,
  users as allUsers,
  type ChatMessage,
  type FeedPost,
  type Room,
  type RoomCategory,
  type Seat,
  type User,
} from '../data/mock'

export type Screen =
  | 'splash'
  | 'login'
  | 'onboarding'
  | 'home'
  | 'square'
  | 'messages'
  | 'profile'
  | 'room'
  | 'rankings'
  | 'wallet'
  | 'dress'
  | 'guild'
  | 'settings'
  | 'chat'
  | 'host'
  | 'search'
  | 'admin'

export type Toast = { id: number; text: string }
export type FloatGift = { id: number; text: string; icon: string }
export type Marquee = { id: number; text: string; tone: 'red' | 'yellow' | 'blue' } | null

type State = {
  screen: Screen
  stack: Screen[]
  authed: boolean
  agreed: boolean
  profileDone: boolean
  me: User
  nicknameDraft: string
  genderDraft: '男' | '女' | ''
  category: RoomCategory
  homeTab: '推荐' | '关注'
  squareTab: '广场' | '关注'
  rooms: Room[]
  feed: FeedPost[]
  threads: typeof defaultThreads
  currentRoomId: string | null
  seats: Seat[]
  roomChat: { id: string; type: string; text: string; user?: User; gift?: string }[]
  chatPeerId: string | null
  chatMessages: ChatMessage[]
  micOn: boolean
  speakerOn: boolean
  onMic: boolean
  diamonds: number
  coins: number
  toast: Toast | null
  floatGift: FloatGift | null
  marquee: Marquee
  giftOpen: boolean
  giftTargetId: string | null
  userCardId: string | null
  passwordPrompt: string | null
  passwordInput: string
  roleMode: 'user' | 'host' | 'admin'
  chatInput: string
  roomInput: string
  searchQuery: string
  isHosting: boolean
}

let toastTimer: ReturnType<typeof setTimeout> | null = null
let giftTimer: ReturnType<typeof setTimeout> | null = null
let marqueeTimer: ReturnType<typeof setTimeout> | null = null
let idSeq = 1

const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((l) => l())
}

function showToast(text: string) {
  state = { ...state, toast: { id: idSeq++, text } }
  emit()
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    state = { ...state, toast: null }
    emit()
  }, 1800)
}

function showGiftFloat(icon: string, text: string) {
  state = { ...state, floatGift: { id: idSeq++, icon, text } }
  emit()
  if (giftTimer) clearTimeout(giftTimer)
  giftTimer = setTimeout(() => {
    state = { ...state, floatGift: null }
    emit()
  }, 2200)
}

function showMarquee(text: string, tone: 'red' | 'yellow' | 'blue') {
  state = { ...state, marquee: { id: idSeq++, text, tone } }
  emit()
  if (marqueeTimer) clearTimeout(marqueeTimer)
  marqueeTimer = setTimeout(() => {
    state = { ...state, marquee: null }
    emit()
  }, 4500)
}

let state: State = {
  screen: 'splash',
  stack: [],
  authed: false,
  agreed: false,
  profileDone: false,
  me: { ...defaultMe },
  nicknameDraft: defaultMe.name,
  genderDraft: '',
  category: '全部',
  homeTab: '推荐',
  squareTab: '广场',
  rooms: defaultRooms.map((r) => ({ ...r })),
  feed: defaultFeed.map((p) => ({ ...p })),
  threads: defaultThreads.map((t) => ({ ...t })),
  currentRoomId: null,
  seats: [],
  roomChat: [],
  chatPeerId: null,
  chatMessages: [],
  micOn: false,
  speakerOn: true,
  onMic: false,
  diamonds: 1680,
  coins: 320,
  toast: null,
  floatGift: null,
  marquee: {
    id: 0,
    text: '【全服】老K 在 星光派单厅 送出 城堡，点击围观',
    tone: 'yellow',
  },
  giftOpen: false,
  giftTargetId: null,
  userCardId: null,
  passwordPrompt: null,
  passwordInput: '',
  roleMode: 'user',
  chatInput: '',
  roomInput: '',
  searchQuery: '',
  isHosting: false,
}

export function getState() {
  return state
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useAppState() {
  return useSyncExternalStore(subscribe, getState, getState)
}

function go(screen: Screen, push = true) {
  const stack = push ? [...state.stack, state.screen] : state.stack
  state = { ...state, screen, stack }
  emit()
}

function back() {
  const stack = [...state.stack]
  const prev = stack.pop() ?? (state.authed ? 'home' : 'login')
  state = { ...state, screen: prev, stack, giftOpen: false, userCardId: null }
  emit()
}

export const actions = {
  go,
  back,
  setAgreed(v: boolean) {
    state = { ...state, agreed: v }
    emit()
  },
  finishSplash() {
    go(state.authed ? (state.profileDone ? 'home' : 'onboarding') : 'login', false)
  },
  login() {
    if (!state.agreed) {
      showToast('请先勾选用户协议与隐私政策')
      return
    }
    state = { ...state, authed: true }
    go(state.profileDone ? 'home' : 'onboarding', false)
  },
  setNickname(v: string) {
    state = { ...state, nicknameDraft: v }
    emit()
  },
  setGender(v: '男' | '女') {
    state = { ...state, genderDraft: v }
    emit()
  },
  completeProfile() {
    if (!state.nicknameDraft.trim()) {
      showToast('请填写昵称')
      return
    }
    if (!state.genderDraft) {
      showToast('请选择性别（选定后不可修改）')
      return
    }
    state = {
      ...state,
      profileDone: true,
      me: { ...state.me, name: state.nicknameDraft.trim(), gender: state.genderDraft },
    }
    go('home', false)
    showToast('资料已完善，欢迎进入赵总语音厅')
  },
  setCategory(c: RoomCategory) {
    state = { ...state, category: c }
    emit()
  },
  setHomeTab(t: '推荐' | '关注') {
    state = { ...state, homeTab: t }
    emit()
  },
  setSquareTab(t: '广场' | '关注') {
    state = { ...state, squareTab: t }
    emit()
  },
  openRankings() {
    go('rankings')
  },
  openSearch() {
    go('search')
  },
  setSearchQuery(v: string) {
    state = { ...state, searchQuery: v }
    emit()
  },
  enterRoom(roomId: string) {
    const room = state.rooms.find((r) => r.id === roomId)
    if (!room) return
    if (room.password && state.passwordPrompt !== roomId) {
      state = { ...state, passwordPrompt: roomId, passwordInput: '' }
      emit()
      return
    }
    const seats = buildSeats(room)
    state = {
      ...state,
      currentRoomId: roomId,
      seats,
      roomChat: [
        { id: 'm1', type: 'system', text: '欢迎来到语音厅，请文明互动' },
        { id: 'm2', type: 'join', text: `${state.me.name} 进入了房间` },
        { id: 'm3', type: 'chat', user: seats[0].user, text: '欢迎新人～点歌/派单请看公告' },
      ],
      passwordPrompt: null,
      passwordInput: '',
      micOn: false,
      onMic: false,
      giftOpen: false,
      isHosting: state.roleMode === 'host' || room.hostId === state.me.id,
    }
    go('room')
  },
  confirmPassword() {
    const room = state.rooms.find((r) => r.id === state.passwordPrompt)
    if (!room) return
    if (state.passwordInput !== room.password) {
      showToast('房间密码错误')
      return
    }
    const id = room.id
    state = { ...state, passwordPrompt: null }
    actions.enterRoom(id)
  },
  setPasswordInput(v: string) {
    state = { ...state, passwordInput: v }
    emit()
  },
  cancelPassword() {
    state = { ...state, passwordPrompt: null, passwordInput: '' }
    emit()
  },
  leaveRoom() {
    state = {
      ...state,
      currentRoomId: null,
      seats: [],
      onMic: false,
      micOn: false,
      giftOpen: false,
      userCardId: null,
    }
    go('home', false)
  },
  hangRoom() {
    showToast('房间已挂起，可随时返回')
    state = { ...state, currentRoomId: null, giftOpen: false }
    go('home', false)
  },
  toggleFollowRoom() {
    if (!state.currentRoomId) return
    state = {
      ...state,
      rooms: state.rooms.map((r) =>
        r.id === state.currentRoomId ? { ...r, followed: !r.followed } : r,
      ),
    }
    const r = state.rooms.find((x) => x.id === state.currentRoomId)
    showToast(r?.followed ? '已关注房间' : '已取消关注')
  },
  toggleMic() {
    if (!state.onMic) {
      showToast('请先上麦')
      return
    }
    const next = !state.micOn
    state = {
      ...state,
      micOn: next,
      seats: state.seats.map((s) =>
        s.user?.id === state.me.id
          ? { ...s, muted: !next, speaking: next }
          : s,
      ),
    }
    emit()
    showToast(next ? '麦克风已开启' : '已闭麦')
  },
  toggleSpeaker() {
    state = { ...state, speakerOn: !state.speakerOn }
    emit()
    showToast(state.speakerOn ? '听筒已开启' : '房间已静音')
  },
  requestMic(seatIndex?: number) {
    if (state.onMic) {
      // leave mic
      state = {
        ...state,
        onMic: false,
        micOn: false,
        seats: state.seats.map((s) =>
          s.user?.id === state.me.id ? { ...s, user: undefined, speaking: false, muted: false } : s,
        ),
        roomChat: [
          ...state.roomChat,
          { id: `sys-${idSeq++}`, type: 'system', text: `${state.me.name} 下麦了` },
        ],
      }
      emit()
      showToast('已下麦')
      return
    }
    const target =
      typeof seatIndex === 'number'
        ? state.seats.find((s) => s.index === seatIndex)
        : state.seats.find((s) => s.role === 'guest' && !s.user && !s.locked)
    if (!target) {
      showToast('暂无空麦位')
      return
    }
    if (target.locked) {
      showToast('该麦位已锁定')
      return
    }
    if (target.user) {
      state = { ...state, userCardId: target.user.id }
      emit()
      return
    }
    state = {
      ...state,
      onMic: true,
      micOn: true,
      seats: state.seats.map((s) =>
        s.index === target.index ? { ...s, user: state.me, speaking: true, muted: false } : s,
      ),
      roomChat: [
        ...state.roomChat,
        { id: `sys-${idSeq++}`, type: 'system', text: `${state.me.name} 上麦了` },
      ],
    }
    emit()
    showToast(`已上麦 · ${target.role === 'host' ? '主持位' : `${target.index} 号麦`}`)
  },
  openGift(targetId?: string) {
    state = {
      ...state,
      giftOpen: true,
      giftTargetId: targetId ?? state.seats[0]?.user?.id ?? null,
    }
    emit()
  },
  closeGift() {
    state = { ...state, giftOpen: false }
    emit()
  },
  setGiftTarget(id: string) {
    state = { ...state, giftTargetId: id }
    emit()
  },
  sendGift(giftId: string) {
    const gift = gifts.find((g) => g.id === giftId)
    if (!gift) return
    if (state.diamonds < gift.price) {
      showToast('钻石不足，请先充值')
      go('wallet')
      return
    }
    const target =
      state.seats.find((s) => s.user?.id === state.giftTargetId)?.user ??
      state.seats[0]?.user
    state = {
      ...state,
      diamonds: state.diamonds - gift.price,
      giftOpen: false,
      roomChat: [
        ...state.roomChat,
        {
          id: `g-${idSeq++}`,
          type: 'gift',
          user: state.me,
          text: `送给 ${target?.name ?? '麦上嘉宾'} ${gift.name}`,
          gift: gift.icon,
        },
      ],
    }
    emit()
    showGiftFloat(gift.icon, `${state.me.name} → ${target?.name ?? ''} ${gift.name}`)
    if (gift.kind === 'global') {
      showMarquee(
        `【全服】${state.me.name} 在房间送出 ${gift.name}，点击围观`,
        gift.price > 2000 ? 'red' : 'yellow',
      )
    }
  },
  setRoomInput(v: string) {
    state = { ...state, roomInput: v }
    emit()
  },
  sendRoomChat() {
    const text = state.roomInput.trim()
    if (!text) return
    state = {
      ...state,
      roomInput: '',
      roomChat: [
        ...state.roomChat,
        { id: `c-${idSeq++}`, type: 'chat', user: state.me, text },
      ],
    }
    emit()
  },
  openUserCard(id: string) {
    state = { ...state, userCardId: id }
    emit()
  },
  closeUserCard() {
    state = { ...state, userCardId: null }
    emit()
  },
  openHostTools() {
    go('host')
  },
  hostAction(kind: string) {
    const map: Record<string, string> = {
      lockMic: '已锁定空麦位',
      muteAll: '已全局闭麦',
      unmuteAll: '已解除全局闭麦',
      password: '房间密码已设置为 1234',
      chatOff: '公屏已关闭',
      chatOn: '公屏已开启',
      redpackOff: '红包功能已禁用',
      kick: '已踢出违规用户（模拟）',
      muteUser: '已禁言用户（模拟）',
      lottery: '抽奖已发起：麦上 3 人中奖',
      redpack: '已发送 100 钻红包 ×10',
      pk: '已发起房间 PK，倒计时 5:00',
      announce: '公告已更新',
    }
    if (kind === 'password') {
      state = {
        ...state,
        rooms: state.rooms.map((r) =>
          r.id === state.currentRoomId ? { ...r, password: '1234' } : r,
        ),
      }
    }
    if (kind === 'lockMic') {
      state = {
        ...state,
        seats: state.seats.map((s) => (!s.user && s.role === 'guest' ? { ...s, locked: true } : s)),
      }
    }
    showToast(map[kind] ?? '操作成功')
    emit()
  },
  likePost(id: string) {
    state = {
      ...state,
      feed: state.feed.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p,
      ),
    }
    emit()
  },
  openChat(peerId: string) {
    const peer =
      state.threads.find((t) => t.user.id === peerId)?.user ??
      state.seats.find((s) => s.user?.id === peerId)?.user ??
      state.feed.find((p) => p.user.id === peerId)?.user ??
      allUsers.find((u) => u.id === peerId)
    const threads = state.threads.some((t) => t.user.id === peerId)
      ? state.threads.map((t) => (t.user.id === peerId ? { ...t, unread: 0 } : t))
      : peer
        ? [
            {
              id: `c-${peer.id}`,
              user: peer,
              last: '新会话',
              unread: 0,
              time: '刚刚',
            },
            ...state.threads,
          ]
        : state.threads
    state = {
      ...state,
      chatPeerId: peerId,
      threads,
      chatMessages: [
        {
          id: '1',
          from: 'them',
          type: 'text',
          text: peer ? `嗨，我是${peer.name}` : '你好呀',
          time: '10:21',
        },
        { id: '2', from: 'me', type: 'text', text: '你好，刚才听你声音很好听', time: '10:22' },
        { id: '3', from: 'them', type: 'text', text: '晚上来厅里坐坐～', time: '10:22' },
        { id: '4', from: 'system', type: 'system', text: '请注意防诈骗，勿私下交易', time: '' },
      ],
      chatInput: '',
    }
    go('chat')
  },
  setChatInput(v: string) {
    state = { ...state, chatInput: v }
    emit()
  },
  sendChat() {
    const text = state.chatInput.trim()
    if (!text) return
    state = {
      ...state,
      chatInput: '',
      chatMessages: [
        ...state.chatMessages,
        { id: `cm-${idSeq++}`, from: 'me', type: 'text', text, time: '刚刚' },
      ],
    }
    emit()
  },
  recharge(amount: number, pay: number) {
    state = { ...state, diamonds: state.diamonds + amount }
    emit()
    showToast(`充值成功 +${amount} 钻石（模拟支付 ¥${pay}）`)
  },
  setRoleMode(mode: 'user' | 'host' | 'admin') {
    state = { ...state, roleMode: mode }
    emit()
    showToast(mode === 'user' ? '已切换为普通用户视角' : mode === 'host' ? '已切换为主播/房主视角' : '已切换为后台管理预览')
  },
  openAdmin() {
    go('admin')
  },
  logout() {
    state = {
      ...state,
      authed: false,
      profileDone: false,
      screen: 'login',
      stack: [],
      currentRoomId: null,
    }
    emit()
  },
  tapMarquee() {
    const room = state.rooms.find((r) => r.id === '10003')
    if (room) actions.enterRoom(room.id)
  },
}
