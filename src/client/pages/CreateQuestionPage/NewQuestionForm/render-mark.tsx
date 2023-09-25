import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  n: number
  value?: number
  values?: number[]
}

const RenderMark = ({ n, value, values }: Props) => {
  const isSelected = values?.includes(n) || value === n

  return (
    <div
      className={isSelected ? globalStyles.text : globalStyles.grayText}
      style={{ fontWeight: isSelected ? 'bold' : 'normal' }}
    >
      {n}
    </div>
  )
}

export default RenderMark
