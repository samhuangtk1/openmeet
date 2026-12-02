import { actions, useAppState } from './state/store'
import { Splash, Login, Onboarding } from './screens/Auth'
import { Home, Search } from './screens/Home'
import { Room, HostTools } from './screens/Room'
import { Square, Messages, Chat } from './screens/Social'
import {
  Profile,
  Rankings,
  Wallet,
  Dress,
  Guild,
  Settings,
  Admin,
} from './screens/Profile'

export default function App() {
  const s = useAppState()

  return (
    <div className="app-stage">
      <div className="phone">
        <div className="phone-notch" />
        {s.toast && <div className="toast">{s.toast.text}</div>}
        {s.floatGift && (
          <div className="float-gift">
            <span className="icon">{s.floatGift.icon}</span>
            <span>{s.floatGift.text}</span>
          </div>
        )}
        {renderScreen(s.screen)}
        {s.passwordPrompt && <PasswordModal />}
      </div>
    </div>
  )
}

function renderScreen(screen: string) {
  switch (screen) {
    case 'splash':
      return <Splash />
    case 'login':
      return <Login />
    case 'onboarding':
      return <Onboarding />
    case 'home':
      return <Home />
    case 'search':
      return <Search />
    case 'room':
      return <Room />
    case 'host':
      return <HostTools />
    case 'square':
      return <Square />
    case 'messages':
      return <Messages />
    case 'chat':
      return <Chat />
    case 'profile':
      return <Profile />
    case 'rankings':
      return <Rankings />
    case 'wallet':
      return <Wallet />
    case 'dress':
      return <Dress />
    case 'guild':
      return <Guild />
    case 'settings':
      return <Settings />
    case 'admin':
      return <Admin />
    default:
      return <Home />
  }
}

function PasswordModal() {
  const s = useAppState()
  return (
    <div className="modal">
      <div className="modal-card">
        <h3 style={{ marginTop: 0 }}>房间已上锁</h3>
        <p className="muted" style={{ fontSize: 13 }}>
          请输入房间密码后进入
        </p>
        <input
          className="room-input"
          style={{ width: '100%', margin: '12px 0' }}
          placeholder="房间密码"
          value={s.passwordInput}
          onChange={(e) => actions.setPasswordInput(e.target.value)}
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button className="btn btn-ghost" type="button" onClick={() => actions.cancelPassword()}>
            取消
          </button>
          <button className="btn btn-primary" type="button" onClick={() => actions.confirmPassword()}>
            进入
          </button>
        </div>
      </div>
    </div>
  )
}
