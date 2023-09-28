import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  n: number
  value?: number
  values?: number[]
}

const RenderMark = ({ n, value, values }: Props) => {
  const isSelected = values?.includes(n) || value === n

  const singleDigit = n < 10

  return (
    <div
      className={isSelected ? globalStyles.text : globalStyles.grayText}
      style={{
        fontWeight: isSelected ? 'bold' : 'normal',
        position: 'relative',
        left: singleDigit ? '-1.5px' : '-5.5px',
      }}
    >
      {singleDigit ? ' ' + n : n}
    </div>
  )
}

export default RenderMark
