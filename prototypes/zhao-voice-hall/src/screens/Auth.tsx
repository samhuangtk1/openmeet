import { actions, useAppState } from '../state/store'

export function Splash() {
  return (
    <div className="splash" onClick={() => actions.finishSplash()} role="button" tabIndex={0}>
      <div>
        <div className="brand-mark">
          <svg viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="26" r="11" stroke="#2EE6A6" strokeWidth="3" />
            <path
              d="M16 46c5-9 11-13 16-13s11 4 16 13"
              stroke="#F5C56B"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="32" cy="26" r="3" fill="#2EE6A6" />
            <path d="M44 18c4 1 7 4 8 8" stroke="#5BB8FF" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <h1 className="brand-title">赵总语音厅</h1>
        <p className="brand-sub">听见声音，遇见故事</p>
        <p className="dim" style={{ fontSize: 12 }}>
          轻触进入
        </p>
      </div>
    </div>
  )
}

export function Login() {
  const s = useAppState()
  return (
    <div className="auth">
      <div className="hero-copy">
        <p className="badge teal">语音社交 · 高保真原型</p>
        <h1>欢迎回来</h1>
        <p>本机一键登录，快速进入大厅发现热门语音房、派单厅与点唱厅。</p>
      </div>
      <div className="auth-actions">
        <label className="agree">
          <input
            type="checkbox"
            checked={s.agreed}
            onChange={(e) => actions.setAgreed(e.target.checked)}
          />
          <span>
            我已阅读并同意 <span className="link">《用户协议》</span> 与{' '}
            <span className="link">《隐私政策》</span>
          </span>
        </label>
        <button className="btn btn-primary btn-block" onClick={() => actions.login()} type="button">
          本机号码一键登录
        </button>
        <button className="btn btn-ghost btn-block" onClick={() => actions.login()} type="button">
          验证码登录
        </button>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 4 }}>
          {['微信', 'QQ', 'Apple'].map((t) => (
            <button key={t} className="pill" type="button" onClick={() => actions.login()}>
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Onboarding() {
  const s = useAppState()
  return (
    <div className="auth">
      <div className="hero-copy">
        <h1>完善资料</h1>
        <p>头像、昵称与性别用于房间互动展示。性别选定后不可修改。</p>
      </div>
      <div>
        <div style={{ display: 'grid', placeItems: 'center', marginBottom: 18 }}>
          <img className="avatar xl" src={s.me.avatar} alt="avatar" />
          <button className="pill" style={{ marginTop: 10 }} type="button">
            拍照 / 相册上传
          </button>
        </div>
        <div className="field">
          <label>昵称</label>
          <input
            value={s.nicknameDraft}
            onChange={(e) => actions.setNickname(e.target.value)}
            placeholder="自定义或随机昵称"
          />
        </div>
        <div className="field">
          <label>性别</label>
          <div className="gender-row">
            {(['男', '女'] as const).map((g) => (
              <button
                key={g}
                type="button"
                className={`gender-card ${s.genderDraft === g ? 'active' : ''}`}
                onClick={() => actions.setGender(g)}
              >
                <div style={{ fontSize: 28, marginBottom: 6 }}>{g === '男' ? '♂' : '♀'}</div>
                {g}
              </button>
            ))}
          </div>
        </div>
        <button
          className="btn btn-primary btn-block"
          onClick={() => actions.completeProfile()}
          type="button"
        >
          进入首页
        </button>
      </div>
    </div>
  )
}
