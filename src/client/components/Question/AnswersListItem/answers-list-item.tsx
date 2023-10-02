import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { Form, Divider } from 'client/semantic-imports'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './answers-list-item.module.scss'

type Props = {
  index: number
  ranking?: boolean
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
    average?: string
  }
  onClick?: () => void
}

const AnswersListItem = ({
  index,
  ranking,
  last,
  disabled,
  marked,
  highlightOnHover,
  content,
  checkBox,
  count,
  onClick,
}: Props) => {
  const { t } = useTranslation()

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
          {!ranking && <p className={globalStyles.text}>{index + 1 + '.'}</p>}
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
        <>
          <Divider hidden />
          <div className={classNames(styles.table, styles.summary)}>
            <div className={styles.rowNoCell} />
            <div className={styles.contentCell}>
              <p className={globalStyles.text}>{t('question.content.total')}</p>
            </div>
            <div className={styles.rightCell}>
              <p className={globalStyles.text}>{count.total}</p>
            </div>
          </div>
          {ranking && (
            <div className={classNames(styles.table, styles.summary)}>
              <div className={styles.rowNoCell} />
              <div className={styles.contentCell}>
                <p className={globalStyles.text}>{t('question.content.average')}</p>
              </div>
              <div className={styles.rightCell}>
                <p className={globalStyles.text}>{count.average}</p>
              </div>
            </div>
          )}
        </>
      ) : null}
    </>
  )
}

export default AnswersListItem
