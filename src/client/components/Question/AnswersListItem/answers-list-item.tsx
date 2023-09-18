import classNames from 'classnames'

import { Form, Header } from 'client/semantic-imports'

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
          <Header className={globalStyles.text} as="h4" content={index + 1 + '.'} />
        </div>
        <div className={styles.contentCell}>
          <Header className={globalStyles.text} as="h4" content={content} />
        </div>
        <div className={styles.rightCell}>
          {count && <Header className={globalStyles.text} as="h4" content={count.item} />}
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
            <Header className={globalStyles.text} as="h4" content={count.total} />
          </div>
        </div>
      ) : null}
    </>
  )
}

export default AnswersListItem
