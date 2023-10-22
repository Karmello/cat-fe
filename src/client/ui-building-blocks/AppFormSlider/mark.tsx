type Props = {
  n: number
  value?: number
  values?: number[]
}

const Mark = ({ n, value, values }: Props) => {
  const isSelected = values?.includes(n) || value === n

  const singleDigit = n < 10

  return (
    <div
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

export default Mark
