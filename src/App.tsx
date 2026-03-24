import './styles/variables.css'
import './App.css'
import { useState } from 'react'
import Switch from './components/Switch'
import Button from './components/Button'
import Checkbox from './components/Checkbox'

export default function App() {
  const [isDark, setIsDark] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [email, setEmail] = useState('')
  const [isPressed, setIsPressed] = useState(false)

  const handleThemeToggle = (checked: boolean) => {
    setIsDark(checked)
    if (checked) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <div className="page">
      {/* 主内容卡片 */}
      <div className="card">
        {/* 介绍区域 */}
        <div className="section intro-section">
          <h1 className="heading">海鹚科技介绍</h1>
          <p className="body-text">
            近期，高铁"熊孩子"事件频出，公众对此关注度颇高。近日，著名作家苏小懒在乘坐广州至珠海的动车时，孩子安静坐着，却被乘务员两次提醒管好孩子。此后，她在社交平台发文说明了事情，表示感觉被冒犯，明确表态反对区别对待，并呼吁公众对婴幼儿家庭要有包容度，此言论一出引来网友热议。
          </p>
        </div>

        {/* Email 区域 */}
        <div className="section email-section">
          <h2 className="heading">Email</h2>
          <div className="input-box">
            <input
              className="input"
              type="email"
              placeholder="填写邮件"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="remember-row">
            <Checkbox checked={rememberMe} onChange={setRememberMe} />
            <span className="remember-label">记住我</span>
          </div>
        </div>

        {/* 确认按钮 */}
        <Button
          isPressed={isPressed}
          onMouseDown={() => setIsPressed(true)}
          onMouseUp={() => setIsPressed(false)}
          onMouseLeave={() => setIsPressed(false)}
          onClick={() => console.log('确认', { email, rememberMe })}
        />
      </div>

      {/* 主题切换卡片 */}
      <div className="card theme-card">
        <div className="theme-row">
          <span className="heading theme-label">{isDark ? 'light' : 'dark'}</span>
          <Switch checked={isDark} onChange={handleThemeToggle} />
        </div>
      </div>
    </div>
  )
}
