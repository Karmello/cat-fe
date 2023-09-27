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
          <div className={globalStyles.text}>{index + 1 + '.'}</div>
        </div>
        <div className={styles.contentCell}>
          <div className={globalStyles.text}>{content}</div>
        </div>
        <div className={styles.rightCell}>
          {count && <div className={globalStyles.text}>{count.item}</div>}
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
            <div className={globalStyles.text}>{count.total}</div>
          </div>
        </div>
      ) : null}
    </>
  )
}

export default AnswersListItem
