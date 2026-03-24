/* Button 组件
   Normal: bg #3eceb6（--button-background-normal）
   Press:  bg #3eceb6 + rgba(0,0,0,0.2) 遮罩
   圆角: 19.568px，内边距: 24.46px
   文字: 29.353px，颜色: --text-heading
*/

interface ButtonProps {
  isPressed: boolean
  onClick?: () => void
  onMouseDown?: () => void
  onMouseUp?: () => void
  onMouseLeave?: () => void
}

export default function Button({
  isPressed,
  onClick,
  onMouseDown,
  onMouseUp,
  onMouseLeave,
}: ButtonProps) {
  return (
    <button
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        padding: '24.46px',
        borderRadius: 19.568,
        border: 'none',
        cursor: 'pointer',
        background: isPressed
          ? 'linear-gradient(90deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.2) 100%), linear-gradient(90deg, var(--button-background-normal, #3eceb6) 0%, var(--button-background-normal, #3eceb6) 100%)'
          : 'var(--button-background-normal, #3eceb6)',
        transition: 'background 0.1s',
        flexShrink: 0,
      }}
      onClick={onClick}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseLeave}
    >
      <span
        style={{
          fontSize: 29.353,
          fontFamily: "'PingFang SC', 'Noto Sans SC', sans-serif",
          fontWeight: 400,
          color: 'var(--text-heading, #000)',
          whiteSpace: 'nowrap',
          lineHeight: 'normal',
        }}
      >
        确认
      </span>
    </button>
  )
}
