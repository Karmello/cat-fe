import { Form, Header } from 'semantic-ui-react'
import classNames from 'classnames'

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
  return (
    <>
      <div
        className={classNames(
          styles.table,
          highlightOnHover && !disabled && styles.tableHovered,
          styles.border,
          marked && styles.marked,
          onClick ? styles.pointer : undefined
        )}
        onClick={onClick}
      >
        <div className={styles.rowNoCell}>
          <Header
            className={globalStyles.text}
            as="h4"
            content={index + 1 + '.'}
            disabled={disabled}
          />
        </div>
        <div className={styles.contentCell}>
          <Header
            className={globalStyles.text}
            as="h4"
            content={content}
            disabled={disabled}
          />
        </div>
        <div className={styles.rightCell}>
          {count && (
            <Header
              className={globalStyles.text}
              as="h4"
              disabled={disabled}
              content={count.item}
            />
          )}
          {checkBox && (
            <Form.Checkbox
              disabled={disabled}
              {...checkBox}
              onClick={e => {
                e.stopPropagation()
                onClick?.()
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
            <Header
              className={globalStyles.text}
              as="h4"
              disabled={disabled}
              content={count.total}
            />
          </div>
        </div>
      ) : null}
    </>
  )
}

export default AnswersListItem
