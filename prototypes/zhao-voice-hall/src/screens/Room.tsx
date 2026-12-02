import { gifts, users } from '../data/mock'
import { actions, useAppState } from '../state/store'
import { Avatar } from '../components/ui'

export function Room() {
  const s = useAppState()
  const room = s.rooms.find((r) => r.id === s.currentRoomId)
  if (!room) return null

  const hostSeats = s.seats.filter((x) => x.role === 'host')
  const guestSeats = s.seats.filter((x) => x.role === 'guest')

  return (
    <div className="screen room-screen">
      <div className="room-header">
        <button className="icon-btn" type="button" onClick={() => actions.leaveRoom()}>
          ×
        </button>
        <div className="info">
          <h2>
            {room.name} · {room.category}
          </h2>
          <p>
            ID {room.id} · 热度 {room.heat.toLocaleString()} · {room.online}在线
            {room.password ? ' · 🔒已锁房' : ''}
          </p>
        </div>
        <button className="pill" type="button" onClick={() => actions.toggleFollowRoom()}>
          {room.followed ? '已关注' : '+ 关注'}
        </button>
        <button className="icon-btn" type="button" onClick={() => actions.hangRoom()} title="挂起">
          ↓
        </button>
      </div>

      <div className="section" style={{ paddingTop: 0, paddingBottom: 4 }}>
        <div className="pill" style={{ maxWidth: '100%', whiteSpace: 'normal' }}>
          公告：{room.announcement}
        </div>
      </div>

      <div className="seats">
        {hostSeats.map((seat) => (
          <SeatBtn key={seat.index} seat={seat} />
        ))}
        {guestSeats.map((seat) => (
          <SeatBtn key={seat.index} seat={seat} />
        ))}
      </div>

      {(s.isHosting || s.roleMode === 'host') && (
        <div style={{ padding: '0 14px 8px', display: 'flex', gap: 8 }}>
          <button className="pill gold active" type="button" onClick={() => actions.openHostTools()}>
            房主工具
          </button>
          <button className="pill" type="button" onClick={() => actions.hostAction('pk')}>
            发起 PK
          </button>
          <button className="pill" type="button" onClick={() => actions.hostAction('lottery')}>
            抽奖
          </button>
        </div>
      )}

      <div className="room-chat">
        {s.roomChat.map((m) => (
          <div
            key={m.id}
            className={`chat-bubble ${m.type === 'system' || m.type === 'join' ? 'system' : ''} ${m.type === 'gift' ? 'gift' : ''}`}
          >
            {m.user && <span className="who">{m.user.name}</span>}
            {m.gift && <span style={{ marginRight: 6 }}>{m.gift}</span>}
            {m.text}
          </div>
        ))}
      </div>

      <div className="room-dock">
        <input
          className="room-input"
          placeholder="说点什么…"
          value={s.roomInput}
          onChange={(e) => actions.setRoomInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && actions.sendRoomChat()}
        />
        <div className="dock-actions">
          <button
            className={`dock-btn ${s.onMic ? 'on' : ''}`}
            type="button"
            onClick={() => actions.requestMic()}
            title="上/下麦"
          >
            {s.onMic ? '麦' : '申'}
          </button>
          <button
            className={`dock-btn ${s.micOn ? 'on' : ''}`}
            type="button"
            onClick={() => actions.toggleMic()}
            title="麦克风"
          >
            {s.micOn ? '开' : '闭'}
          </button>
          <button
            className={`dock-btn ${s.speakerOn ? 'on' : ''}`}
            type="button"
            onClick={() => actions.toggleSpeaker()}
            title="听筒"
          >
            {s.speakerOn ? '声' : '静'}
          </button>
          <button className="dock-btn gift" type="button" onClick={() => actions.openGift()}>
            礼
          </button>
        </div>
      </div>

      {s.giftOpen && <GiftSheet />}
      {s.userCardId && <UserCard id={s.userCardId} />}
    </div>
  )
}

function SeatBtn({
  seat,
}: {
  seat: {
    index: number
    role: 'host' | 'guest'
    user?: { id: string; name: string; avatar: string }
    muted: boolean
    locked: boolean
    speaking?: boolean
  }
}) {
  return (
    <button
      className={`seat ${seat.role === 'host' ? 'host' : ''}`}
      type="button"
      onClick={() => actions.requestMic(seat.index)}
    >
      <div
        className={`seat-avatar ${seat.speaking && !seat.muted ? 'speaking' : ''} ${seat.locked && !seat.user ? 'locked' : ''} ${seat.muted ? 'muted' : ''}`}
      >
        {seat.user ? (
          <img src={seat.user.avatar} alt={seat.user.name} />
        ) : seat.locked ? (
          '锁'
        ) : (
          '+'
        )}
      </div>
      {seat.role === 'host' && <div className="seat-tag">主持</div>}
      <div className="seat-name">
        {seat.user?.name ?? (seat.locked ? '已锁定' : `${seat.index}号麦`)}
      </div>
    </button>
  )
}

function GiftSheet() {
  const s = useAppState()
  const targets = s.seats.filter((x) => x.user).map((x) => x.user!)
  return (
    <div className="sheet-mask" onClick={() => actions.closeGift()}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>礼物墙</h3>
          <span className="badge">💎 {s.diamonds}</span>
        </div>
        <div className="chips" style={{ padding: '0 0 12px' }}>
          {targets.map((u) => (
            <button
              key={u.id}
              className={`pill ${s.giftTargetId === u.id ? 'active gold' : ''}`}
              type="button"
              onClick={() => actions.setGiftTarget(u.id)}
            >
              {u.name}
            </button>
          ))}
        </div>
        <div className="gift-grid">
          {gifts.map((g) => (
            <button
              key={g.id}
              className="gift-item"
              type="button"
              onClick={() => actions.sendGift(g.id)}
            >
              <span className="ico">{g.icon}</span>
              <span className="nm">{g.name}</span>
              <span className="pr">{g.price}钻</span>
            </button>
          ))}
        </div>
        <p className="dim" style={{ fontSize: 11, margin: '12px 0 0' }}>
          普通 / 幸运礼盒 / 全服飘屏礼物 · 达到阈值触发红黄蓝飘屏
        </p>
      </div>
    </div>
  )
}

function UserCard({ id }: { id: string }) {
  const user = users.find((u) => u.id === id)
  if (!user) return null
  return (
    <div className="sheet-mask" onClick={() => actions.closeUserCard()}>
      <div className="user-card" onClick={(e) => e.stopPropagation()}>
        <Avatar user={user} size="xl" />
        <h3 style={{ margin: '10px 0 4px' }}>{user.name}</h3>
        <p className="muted" style={{ margin: 0, fontSize: 12 }}>
          ID {user.id} · {user.gender} · {user.region}
        </p>
        <div className="tags">
          {user.noble && <span className="badge">{user.noble}</span>}
          <span className="badge teal">财富 Lv.{user.wealthLevel}</span>
          <span className="badge rose">魅力 Lv.{user.charmLevel}</span>
          {user.tags?.map((t) => (
            <span className="pill" key={t}>
              {t}
            </span>
          ))}
        </div>
        <p className="muted" style={{ fontSize: 13 }}>
          {user.bio ?? '这个人很懒，还没有签名'}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 12 }}>
          <button className="btn btn-ghost" type="button" onClick={() => actions.openGift(user.id)}>
            送礼
          </button>
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => {
              actions.closeUserCard()
              actions.openChat(user.id)
            }}
          >
            私信
          </button>
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => {
              actions.closeUserCard()
              actions.go('profile')
            }}
          >
            主页
          </button>
        </div>
      </div>
    </div>
  )
}

export function HostTools() {
  const items = [
    { k: 'lockMic', t: '锁定麦位', d: '禁止用户自由上麦' },
    { k: 'muteAll', t: '全局闭麦', d: '一键静音麦上用户' },
    { k: 'unmuteAll', t: '解除闭麦', d: '恢复麦上发言' },
    { k: 'password', t: '设置密码', d: '锁房密码 1234' },
    { k: 'chatOff', t: '关闭公屏', d: '禁用弹幕发言' },
    { k: 'chatOn', t: '开启公屏', d: '恢复公屏互动' },
    { k: 'muteUser', t: '禁言用户', d: '房间内禁言（新增）' },
    { k: 'kick', t: '踢出房间', d: '临时驱逐用户' },
    { k: 'redpack', t: '发红包', d: '虚拟币红包玩法' },
    { k: 'lottery', t: '房间抽奖', d: '全员/仅麦上' },
    { k: 'pk', t: '跨房 PK', d: '礼物价值比拼' },
    { k: 'announce', t: '改公告', d: '名称/标题/公告' },
  ]
  return (
    <div className="screen">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={() => actions.back()}>
          ←
        </button>
        <h2>房主 / 房管工具</h2>
        <div style={{ width: 36 }} />
      </div>
      <p className="hint-banner">按方案：抱麦、踢麦、静音、锁麦、禁言、踢人、红包抽奖、PK 等均可点按模拟。</p>
      <div className="host-grid">
        {items.map((it) => (
          <button
            key={it.k}
            className="host-btn"
            type="button"
            onClick={() => actions.hostAction(it.k)}
          >
            <strong>{it.t}</strong>
            <span>{it.d}</span>
          </button>
        ))}
      </div>
      <div className="section">
        <button className="btn btn-primary btn-block" type="button" onClick={() => actions.back()}>
          返回房间
        </button>
      </div>
    </div>
  )
}
