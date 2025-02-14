import { AppProgressBar } from 'client/ui-building-blocks'

import styles from './category-stat-row.module.scss'

type Props = {
  count: number
  correctCount: number
}

const CategoryStatRow = ({ count, correctCount }: Props) => {
  return (
    <AppProgressBar
      total={count}
      value={correctCount}
      progress="percent"
      indicating={false}
    />
  )
}

export default CategoryStatRow
