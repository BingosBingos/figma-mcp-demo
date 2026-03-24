/* Checkbox 组件（choose）
   选中: 品牌绿色 #3eceb6 背景 + 白色勾
   未选: 灰色边框，白色背景
   尺寸: 40×40px（来自 Figma）
*/

interface CheckboxProps {
  checked: boolean
  onChange: (checked: boolean) => void
}

export default function Checkbox({ checked, onChange }: CheckboxProps) {
  return (
    <button
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={{
        position: 'relative',
        width: 32,
        height: 32,
        flexShrink: 0,
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        background: 'transparent',
      }}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {checked ? (
          /* 选中状态: 圆角矩形填充品牌色 + 白色勾 */
          <>
            <rect
              x="0.5"
              y="0.5"
              width="31"
              height="31"
              rx="5.5"
              fill="var(--checkbox-icon-selected, #3eceb6)"
            />
            <path
              d="M7 16.5L13 22.5L25 10"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : (
          /* 默认状态: 圆角矩形描边 */
          <rect
            x="0.5"
            y="0.5"
            width="31"
            height="31"
            rx="5.5"
            stroke="var(--checkbox-border, #c5c5c5)"
            strokeWidth="1"
            fill="transparent"
          />
        )}
      </svg>
    </button>
  )
}
