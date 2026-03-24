/* Switch 组件
   尺寸: 80×44px（来自 Figma）
   开=yes: 品牌绿色 #3eceb6，圆点靠右
   开=no:  灰色 #c5c5c5，圆点靠左
*/

interface SwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  className?: string
}

export default function Switch({ checked, onChange, className }: SwitchProps) {
  return (
    <button
      className={className}
      style={{
        position: 'relative',
        display: 'block',
        width: 80,
        height: 44,
        border: 'none',
        background: 'transparent',
        padding: 0,
        cursor: 'pointer',
        flexShrink: 0,
      }}
      onClick={() => onChange(!checked)}
      aria-checked={checked}
      role="switch"
    >
      {/* 轨道 */}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 100,
          background: checked
            ? 'var(--color-icon-brand, #3eceb6)'
            : 'var(--color-icon-default2, #c5c5c5)',
          transition: 'background 0.25s',
        }}
      />
      {/* 圆点 */}
      <span
        style={{
          position: 'absolute',
          top: '18.18%',
          bottom: '18.18%',
          width: '35%',
          borderRadius: checked ? 16 : 100,
          background: 'var(--color-icon-white, #fff)',
          left: checked ? '55%' : '10%',
          right: checked ? '10%' : '55%',
          transition: 'left 0.25s, right 0.25s, border-radius 0.25s',
        }}
      />
    </button>
  )
}
