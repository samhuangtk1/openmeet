import { actions, useAppState } from '../state/store'
import { Avatar, BottomNav } from '../components/ui'

const grads = [
  'linear-gradient(135deg,#2a4a5a,#122033)',
  'linear-gradient(135deg,#4a2a3a,#1a1020)',
  'linear-gradient(135deg,#2a3a2a,#101820)',
]

export function Square() {
  const s = useAppState()
  const posts =
    s.squareTab === '关注' ? s.feed.filter((p) => p.liked || p.user.id === 'u2') : s.feed

  return (
    <div className="screen">
      <div className="topbar">
        <h1>广场动态</h1>
        <button className="pill active" type="button" onClick={() => actions.go('square')}>
          发布
        </button>
      </div>
      <div className="chips">
        {(['广场', '关注'] as const).map((t) => (
          <button
            key={t}
            className={`pill ${s.squareTab === t ? 'active' : ''}`}
            type="button"
            onClick={() => actions.setSquareTab(t)}
          >
            {t}
          </button>
        ))}
        <button className="pill" type="button">
          #点唱日常
        </button>
        <button className="pill" type="button">
          #扩列
        </button>
        <button className="pill" type="button">
          #开黑上分
        </button>
      </div>
      <div className="screen-scroll">
        {posts.map((p) => (
          <article key={p.id} className="feed-card">
            <div className="feed-head">
              <Avatar user={p.user} />
              <div style={{ flex: 1 }}>
                <strong>{p.user.name}</strong>
                <div className="dim" style={{ fontSize: 11 }}>
                  {p.city} · {p.time}
                </div>
              </div>
              <span className="badge teal">{p.topic}</span>
            </div>
            <p className="feed-text">{p.text}</p>
            {p.images.length > 0 && (
              <div className="feed-images">
                {p.images.map((img, i) => (
                  <div
                    key={img}
                    className="feed-img"
                    style={{ background: grads[i % grads.length] }}
                  />
                ))}
              </div>
            )}
            <div className="feed-actions">
              <button type="button" onClick={() => actions.likePost(p.id)}>
                {p.liked ? '♥' : '♡'} {p.likes}
              </button>
              <span>💬 {p.comments}</span>
              <span>分享</span>
            </div>
          </article>
        ))}
      </div>
      <BottomNav active="square" onChange={(k) => actions.go(k, false)} />
    </div>
  )
}

export function Messages() {
  const s = useAppState()
  return (
    <div className="screen">
      <div className="topbar">
        <h1>消息</h1>
        <button className="icon-btn" type="button" onClick={() => actions.go('settings')}>
          ⚙
        </button>
      </div>
      <div className="section" style={{ paddingBottom: 8 }}>
        <div className="menu-list">
          <button className="menu-item" type="button">
            <span className="left">📢 系统通知</span>
            <span className="dim">平台公告 · 公会</span>
          </button>
          <button className="menu-item" type="button">
            <span className="left">❤ 互动通知</span>
            <span className="dim">点赞评论</span>
          </button>
        </div>
      </div>
      <div className="screen-scroll" style={{ paddingBottom: 90 }}>
        {s.threads.map((t) => (
          <button
            key={t.id}
            className="thread"
            type="button"
            onClick={() => actions.openChat(t.user.id)}
          >
            <Avatar user={t.user} />
            <div className="body">
              <h4>{t.user.name}</h4>
              <p>{t.last}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="dim" style={{ fontSize: 11, marginBottom: 6 }}>
                {t.time}
              </div>
              {t.unread > 0 && <span className="unread">{t.unread}</span>}
            </div>
          </button>
        ))}
      </div>
      <BottomNav active="messages" onChange={(k) => actions.go(k, false)} />
    </div>
  )
}

export function Chat() {
  const s = useAppState()
  const peer =
    s.threads.find((t) => t.user.id === s.chatPeerId)?.user ??
    s.feed.find((p) => p.user.id === s.chatPeerId)?.user

  return (
    <div className="screen chat-screen">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={() => actions.back()}>
          ←
        </button>
        <div style={{ textAlign: 'center', flex: 1 }}>
          <h2 style={{ margin: 0 }}>{peer?.name ?? '聊天'}</h2>
          <div className="dim" style={{ fontSize: 11 }}>
            {peer?.tags?.[0] ?? '好友'} · {peer?.region}
          </div>
        </div>
        <button className="icon-btn" type="button">
          ···
        </button>
      </div>
      <div className="messages">
        {s.chatMessages.map((m) => (
          <div key={m.id} className={`msg ${m.from === 'me' ? 'me' : m.from === 'system' ? 'system' : 'them'}`}>
            {m.text}
          </div>
        ))}
      </div>
      <div className="room-dock">
        <input
          className="room-input"
          placeholder="发送消息…"
          value={s.chatInput}
          onChange={(e) => actions.setChatInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && actions.sendChat()}
        />
        <div className="dock-actions">
          <button className="dock-btn" type="button">
            😊
          </button>
          <button className="dock-btn gift" type="button" onClick={() => actions.sendChat()}>
            送
          </button>
        </div>
      </div>
    </div>
  )
}
