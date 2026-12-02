import { useState } from 'react'
import { charmRank, wealthRank, gifts } from '../data/mock'
import { actions, useAppState } from '../state/store'
import { Avatar, BottomNav } from '../components/ui'

export function Profile() {
  const s = useAppState()
  return (
    <div className="screen">
      <div className="profile-hero">
        <Avatar user={s.me} size="lg" />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h1 style={{ margin: 0, fontSize: 22 }}>{s.me.name}</h1>
            {s.me.noble && <span className="badge">{s.me.noble}</span>}
          </div>
          <p className="muted" style={{ margin: '4px 0 8px', fontSize: 12 }}>
            ID {s.me.id} · {s.me.gender} · {s.me.region}
          </p>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className="badge teal">财富 Lv.{s.me.wealthLevel}</span>
            <span className="badge rose">魅力 Lv.{s.me.charmLevel}</span>
            {s.me.tags?.slice(0, 2).map((t) => (
              <span className="pill" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="stat-row">
        <button className="stat" type="button">
          <strong>128</strong>
          <span>关注</span>
        </button>
        <button className="stat" type="button">
          <strong>356</strong>
          <span>粉丝</span>
        </button>
        <button className="stat" type="button">
          <strong>42</strong>
          <span>访客</span>
        </button>
      </div>

      <div className="role-switch">
        <span className="dim" style={{ fontSize: 12, alignSelf: 'center' }}>
          视角：
        </span>
        {([
          ['user', '用户'],
          ['host', '主播'],
          ['admin', '后台'],
        ] as const).map(([k, label]) => (
          <button
            key={k}
            className={`pill ${s.roleMode === k ? 'active' : ''}`}
            type="button"
            onClick={() => {
              actions.setRoleMode(k)
              if (k === 'admin') actions.openAdmin()
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="screen-scroll">
        <div className="menu-list" style={{ marginBottom: 12 }}>
          <button className="menu-item" type="button" onClick={() => actions.go('wallet')}>
            <span className="left">💎 我的钱包</span>
            <span className="dim">{s.diamonds} 钻 · {s.coins} 币</span>
          </button>
          <button className="menu-item" type="button" onClick={() => actions.go('dress')}>
            <span className="left">🎭 装扮中心</span>
            <span className="dim">头像框 / 座驾</span>
          </button>
          <button className="menu-item" type="button" onClick={() => actions.go('rankings')}>
            <span className="left">🏆 排行榜</span>
            <span className="dim">魅力 / 财富</span>
          </button>
          <button className="menu-item" type="button" onClick={() => actions.go('guild')}>
            <span className="left">🏰 我的公会</span>
            <span className="dim">邀请码入会</span>
          </button>
        </div>
        <div className="menu-list" style={{ marginBottom: 12 }}>
          <button className="menu-item" type="button">
            <span className="left">✅ 认证中心</span>
            <span className="dim">实名 / 技能</span>
          </button>
          <button className="menu-item" type="button" onClick={() => actions.go('settings')}>
            <span className="left">⚙ 设置</span>
            <span className="dim">隐私 / 通知</span>
          </button>
          {(s.roleMode === 'host' || s.isHosting) && (
            <button
              className="menu-item"
              type="button"
              onClick={() => actions.enterRoom('10003')}
            >
              <span className="left">🔴 进入我的厅（主播）</span>
              <span className="dim">开播管理</span>
            </button>
          )}
        </div>
        <p className="dim" style={{ textAlign: 'center', fontSize: 12, padding: '8px 16px 24px' }}>
          {s.me.bio}
        </p>
      </div>
      <BottomNav active="profile" onChange={(k) => actions.go(k, false)} />
    </div>
  )
}

export function Rankings() {
  const s = useAppState()
  const [tab, setTab] = useState<'charm' | 'wealth'>('charm')
  const list = tab === 'charm' ? charmRank : wealthRank
  return (
    <div className="screen">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={() => actions.back()}>
          ←
        </button>
        <h2>全局榜单</h2>
        <div style={{ width: 36 }} />
      </div>
      <div className="chips">
        <button
          className={`pill ${tab === 'charm' ? 'active' : ''}`}
          type="button"
          onClick={() => setTab('charm')}
        >
          魅力榜
        </button>
        <button
          className={`pill ${tab === 'wealth' ? 'active gold' : ''}`}
          type="button"
          onClick={() => setTab('wealth')}
        >
          财富榜
        </button>
        {['日榜', '周榜', '月榜'].map((t) => (
          <button key={t} className="pill" type="button">
            {t}
          </button>
        ))}
      </div>
      <div className="screen-scroll" style={{ paddingBottom: 24 }}>
        {list.map((u, i) => (
          <div key={u.id} className="rank-item">
            <div className={`rank-no ${i < 3 ? 'top' : ''}`}>{i + 1}</div>
            <Avatar user={u} />
            <div style={{ flex: 1 }}>
              <strong>{u.name}</strong>
              <div className="dim" style={{ fontSize: 11 }}>
                {u.noble ?? '普通用户'} · {u.region}
              </div>
            </div>
            <div style={{ color: tab === 'charm' ? 'var(--rose)' : 'var(--gold)', fontWeight: 700 }}>
              Lv.{tab === 'charm' ? u.charmLevel : u.wealthLevel}
            </div>
          </div>
        ))}
        <p className="dim" style={{ textAlign: 'center', fontSize: 12, padding: 16 }}>
          钻石余额 {s.diamonds} · 点击房间飘屏可跳转围观
        </p>
      </div>
    </div>
  )
}

export function Wallet() {
  const s = useAppState()
  const packs = [
    { d: 60, y: 6 },
    { d: 300, y: 30 },
    { d: 680, y: 68 },
    { d: 1280, y: 128 },
    { d: 3280, y: 328 },
    { d: 6480, y: 648 },
  ]
  return (
    <div className="screen">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={() => actions.back()}>
          ←
        </button>
        <h2>我的钱包</h2>
        <div style={{ width: 36 }} />
      </div>
      <div className="wallet-card">
        <div className="dim" style={{ fontSize: 12 }}>
          钻石余额
        </div>
        <div style={{ fontSize: 36, fontWeight: 700, margin: '6px 0 10px' }}>💎 {s.diamonds}</div>
        <div style={{ display: 'flex', gap: 16, fontSize: 13 }}>
          <span>金币 {s.coins}</span>
          <span className="dim">陪聊积分 86</span>
        </div>
      </div>
      <div className="section-title" style={{ padding: '0 16px' }}>
        <span>钻石充值</span>
        <span className="dim" style={{ fontSize: 12 }}>
          微信 / 支付宝（模拟）
        </span>
      </div>
      <div className="pack-grid">
        {packs.map((p) => (
          <button
            key={p.d}
            className="pack"
            type="button"
            onClick={() => actions.recharge(p.d, p.y)}
          >
            <strong>{p.d}</strong>
            <span className="muted">¥{p.y}</span>
          </button>
        ))}
      </div>
      <div className="section">
        <div className="menu-list">
          <button className="menu-item" type="button">
            <span className="left">收支明细</span>
            <span className="dim">消费 / 提现</span>
          </button>
          <button className="menu-item" type="button">
            <span className="left">金币兑换钻石</span>
            <span className="dim">主播收益</span>
          </button>
          <button className="menu-item" type="button">
            <span className="left">靓号商城</span>
            <span className="dim">敬请期待</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export function Dress() {
  const items = [
    { n: '星光头像框', p: 120, t: '头像框' },
    { n: '流光座驾', p: 520, t: '座驾' },
    { n: '进场烟花', p: 300, t: '进场特效' },
    { n: '金箔气泡', p: 80, t: '聊天气泡' },
    { n: '音波光圈', p: 150, t: '麦位光圈' },
    { n: '贵族铭牌', p: 200, t: '铭牌' },
  ]
  const s = useAppState()
  return (
    <div className="screen">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={() => actions.back()}>
          ←
        </button>
        <h2>装扮中心</h2>
        <span className="badge">💎 {s.diamonds}</span>
      </div>
      <div className="pack-grid">
        {items.map((it) => (
          <button
            key={it.n}
            className="pack"
            type="button"
            onClick={() => actions.go('wallet')}
            style={{ textAlign: 'left' }}
          >
            <div className="badge teal" style={{ marginBottom: 8 }}>
              {it.t}
            </div>
            <strong style={{ fontSize: 15, color: 'var(--text)' }}>{it.n}</strong>
            <div className="muted" style={{ marginTop: 6 }}>
              {it.p} 钻 / 7天
            </div>
          </button>
        ))}
      </div>
      <div className="section">
        <h3 style={{ marginTop: 0 }}>礼物预览</h3>
        <div className="gift-grid">
          {gifts.slice(0, 4).map((g) => (
            <div key={g.id} className="gift-item">
              <span className="ico">{g.icon}</span>
              <span className="nm">{g.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Guild() {
  return (
    <div className="screen">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={() => actions.back()}>
          ←
        </button>
        <h2>公会</h2>
        <div style={{ width: 36 }} />
      </div>
      <div className="wallet-card">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: 'linear-gradient(135deg,#2ee6a6,#f5c56b)',
            }}
          />
          <div>
            <h3 style={{ margin: 0 }}>星海公会</h3>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: 12 }}>
              ID G8821 · Lv.8 · 邀请码 ZHAO88
            </p>
          </div>
        </div>
      </div>
      <div className="menu-list" style={{ margin: '0 16px' }}>
        <button className="menu-item" type="button">
          <span className="left">成员管理</span>
          <span className="dim">128 人</span>
        </button>
        <button className="menu-item" type="button">
          <span className="left">公会榜单</span>
          <span className="dim">魅力 / 财富</span>
        </button>
        <button className="menu-item" type="button">
          <span className="left">签到</span>
          <span className="dim">今日未签</span>
        </button>
        <button className="menu-item" type="button">
          <span className="left">申请创建公会</span>
          <span className="dim">提交审核</span>
        </button>
      </div>
    </div>
  )
}

export function Settings() {
  return (
    <div className="screen">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={() => actions.back()}>
          ←
        </button>
        <h2>设置</h2>
        <div style={{ width: 36 }} />
      </div>
      <div className="menu-list" style={{ marginBottom: 12 }}>
        {['消息通知', '陌生人消息拦截', '聊天背景', '隐私设置', '清理缓存', '版本更新'].map(
          (t) => (
            <button key={t} className="menu-item" type="button">
              <span className="left">{t}</span>
              <span className="dim">›</span>
            </button>
          ),
        )}
      </div>
      <div className="menu-list" style={{ marginBottom: 12 }}>
        {['用户协议', '隐私协议', '意见反馈', '帮助与客服'].map((t) => (
          <button key={t} className="menu-item" type="button">
            <span className="left">{t}</span>
            <span className="dim">›</span>
          </button>
        ))}
      </div>
      <div className="section">
        <button className="btn btn-ghost btn-block" type="button" onClick={() => actions.logout()}>
          退出登录
        </button>
      </div>
    </div>
  )
}

export function Admin() {
  const cards = [
    { t: '数据看板', d: '实时在线、注册、充值消费统计' },
    { t: '用户管理', d: '检索、封号解封、实名与会员' },
    { t: '直播房间', d: '分类、推荐位、封禁与流水' },
    { t: '礼物管理', d: '飘屏阈值、幸运礼物、抽成' },
    { t: '道具商城', d: '头像框/座驾/气泡/光圈素材' },
    { t: '公会审核', d: '创建申请、封禁解散' },
    { t: '提现审核', d: '待审 / 通过 / 驳回' },
    { t: 'Banner 配置', d: '轮播图与跳转' },
    { t: '举报风控', d: '举报处理与三方风控' },
    { t: '分销推广', d: '邀请奖励与提成比例' },
  ]
  return (
    <div className="screen">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={() => actions.back()}>
          ←
        </button>
        <h2>平台后台预览</h2>
        <div style={{ width: 36 }} />
      </div>
      <p className="hint-banner">方案中的 PC 管理端能力一览（原型示意，非完整后台）。</p>
      <div className="admin-grid">
        {cards.map((c) => (
          <div key={c.t} className="admin-card">
            <h4>{c.t}</h4>
            <p>{c.d}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
