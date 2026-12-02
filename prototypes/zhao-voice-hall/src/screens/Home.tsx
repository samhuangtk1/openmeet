import { banners, type RoomCategory } from '../data/mock'
import { actions, useAppState } from '../state/store'
import { BottomNav, Wave } from '../components/ui'

const cats: RoomCategory[] = ['全部', '扩列', '派对房', '点唱厅', 'pia戏', '开黑', '派单厅', '游戏房']

export function Home() {
  const s = useAppState()
  const list = s.rooms.filter((r) => {
    if (s.homeTab === '关注') return !!r.followed
    if (s.category !== '全部' && r.category !== s.category) return false
    return true
  })
  const reco = s.rooms.filter((r) => r.recommended).slice(0, 3)

  return (
    <div className="screen">
      <div className="topbar">
        <div>
          <div className="dim" style={{ fontSize: 12 }}>
            赵总语音厅
          </div>
          <h1>发现好声音</h1>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="icon-btn" type="button" onClick={() => actions.openRankings()}>
            榜
          </button>
          <button className="icon-btn" type="button" onClick={() => actions.openSearch()}>
            搜
          </button>
        </div>
      </div>

      {s.marquee && (
        <div className={`marquee ${s.marquee.tone}`} onClick={() => actions.tapMarquee()}>
          <span>{s.marquee.text}</span>
        </div>
      )}

      <div className="screen-scroll">
        <div className="banner-track">
          {banners.map((b) => (
            <div key={b.id} className={`banner ${b.tone}`}>
              <h3>{b.title}</h3>
              <p>{b.sub}</p>
            </div>
          ))}
        </div>

        <div className="chips">
          {(['推荐', '关注'] as const).map((t) => (
            <button
              key={t}
              className={`pill ${s.homeTab === t ? 'active' : ''}`}
              onClick={() => actions.setHomeTab(t)}
              type="button"
            >
              {t}
            </button>
          ))}
        </div>

        <div className="chips">
          {cats.map((c) => (
            <button
              key={c}
              className={`pill ${s.category === c ? 'active' : ''}`}
              onClick={() => actions.setCategory(c)}
              type="button"
            >
              {c}
            </button>
          ))}
        </div>

        {s.homeTab === '推荐' && (
          <div className="section">
            <div className="section-title">
              <span>推荐位</span>
              <span className="dim" style={{ fontSize: 12 }}>
                后台指定 / 魅力 TOP3
              </span>
            </div>
            <div className="reco-row">
              {reco.map((r) => (
                <button
                  key={r.id}
                  className="reco"
                  style={{ background: r.cover }}
                  type="button"
                  onClick={() => actions.enterRoom(r.id)}
                >
                  <strong>{r.name}</strong>
                  <span>{r.online} 在线</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="section">
          <div className="section-title">
            <span>{s.homeTab === '关注' ? '关注房间' : '热门房间'}</span>
            <span className="dim" style={{ fontSize: 12 }}>
              {list.length} 个
            </span>
          </div>
          <div className="room-grid">
            {list.map((r) => (
              <button
                key={r.id}
                className="room-card"
                type="button"
                onClick={() => actions.enterRoom(r.id)}
              >
                <div className="room-cover" style={{ background: r.cover }}>
                  {r.isLive && <span className="live">LIVE</span>}
                  <Wave />
                </div>
                <div className="room-meta">
                  <h4>{r.name}</h4>
                  <p>{r.title}</p>
                  <div className="row">
                    <span className="badge">{r.category}</span>
                    <span className="dim" style={{ fontSize: 11 }}>
                      热度 {r.heat.toLocaleString()} · {r.online}人
                    </span>
                  </div>
                </div>
              </button>
            ))}
            {list.length === 0 && (
              <p className="muted" style={{ textAlign: 'center', padding: 24 }}>
                暂无关注房间，去推荐里逛逛吧
              </p>
            )}
          </div>
        </div>
      </div>

      <BottomNav active="home" onChange={(k) => actions.go(k, false)} />
    </div>
  )
}

export function Search() {
  const s = useAppState()
  const q = s.searchQuery.trim()
  const list = s.rooms.filter(
    (r) => !q || r.id.includes(q) || r.name.includes(q) || r.title.includes(q),
  )
  return (
    <div className="screen">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={() => actions.back()}>
          ←
        </button>
        <h2>搜索房间</h2>
        <div style={{ width: 36 }} />
      </div>
      <div className="section">
        <input
          className="room-input"
          style={{ width: '100%', marginBottom: 14 }}
          placeholder="输入房间 ID / 名称"
          value={s.searchQuery}
          onChange={(e) => actions.setSearchQuery(e.target.value)}
        />
        <div className="room-grid">
          {list.map((r) => (
            <button
              key={r.id}
              className="room-card"
              type="button"
              onClick={() => actions.enterRoom(r.id)}
            >
              <div className="room-cover" style={{ background: r.cover }}>
                <Wave />
              </div>
              <div className="room-meta">
                <h4>{r.name}</h4>
                <p>
                  ID {r.id} · {r.category}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
