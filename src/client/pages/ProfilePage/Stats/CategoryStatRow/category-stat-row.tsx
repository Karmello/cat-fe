import styles from './category-stat-row.module.scss'

type Props = {
  count: number
  correctCount: number
}

const CategoryStatRow = ({ count, correctCount }: Props) => {
  return (
    <div className={styles.categoryStatRow}>
      <div
        className={styles.categoryStatRowInner}
        style={{ width: `calc(100% * (${correctCount / count}))` }}
      />
    </div>
  )
}

export default CategoryStatRow
