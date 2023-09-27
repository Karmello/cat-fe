import classNames from 'classnames'

import { Form } from 'client/semantic-imports'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './answers-list-item.module.scss'

type Props = {
  index: number
  last?: boolean
  disabled?: boolean
  marked?: boolean
  highlightOnHover?: boolean
  content: string
  checkBox?: {
    value: number
    checked: boolean
  }
  count?: {
    item: string
    total: string
  }
  onClick?: () => void
}

const AnswersListItem = ({
  index,
  last,
  disabled,
  marked,
  highlightOnHover,
  content,
  checkBox,
  count,
  onClick,
}: Props) => {
  const onItemClick = () => {
    if (disabled) {
      return
    }
    onClick?.()
  }
  return (
    <>
      <div
        className={classNames(
          styles.table,
          highlightOnHover && !disabled && styles.tableHovered,
          marked && styles.marked,
          !disabled && onClick ? styles.pointer : undefined
        )}
        onClick={onItemClick}
      >
        <div className={styles.rowNoCell}>
          <p className={globalStyles.text}>{index + 1 + '.'}</p>
        </div>
        <div className={styles.contentCell}>
          <p className={globalStyles.text}>{content}</p>
        </div>
        <div className={styles.rightCell}>
          {count && <p className={globalStyles.text}>{count.item}</p>}
          {checkBox && (
            <Form.Checkbox
              disabled={disabled}
              {...checkBox}
              onClick={e => {
                e.stopPropagation()
                onItemClick?.()
              }}
            />
          )}
        </div>
      </div>
      {count && last ? (
        <div className={styles.table}>
          <div className={styles.rowNoCell} />
          <div className={styles.contentCell} />
          <div className={styles.rightCell}>
            <p className={globalStyles.text}>{count.total}</p>
          </div>
        </div>
      ) : null}
    </>
  )
}

export default AnswersListItem
