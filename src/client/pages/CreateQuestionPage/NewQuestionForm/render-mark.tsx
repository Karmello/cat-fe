import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  n: number
  value?: number
  values?: number[]
}

const RenderMark = ({ n, value, values }: Props) => {
  const fontWeight = values?.includes(n) || value === n ? 'bold' : 'normal'

  return (
    <div className={globalStyles.text} style={{ fontWeight }}>
      {n}
    </div>
  )
}

export default RenderMark
