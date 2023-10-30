import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { AppDivider, AppHeader, AppParagraph } from 'client/ui-building-blocks'
import { Form } from 'client/semantic-imports'

import styles from './answers-list-item.module.scss'

type Props = {
  index: number
  ranking?: boolean
  last?: boolean
  disabled?: boolean
  marked?: boolean
  highlightOnHover?: boolean
  editMode?: boolean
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
  editMode,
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
          editMode && styles.editMode,
          !disabled && onClick ? styles.pointer : undefined
        )}
        onClick={onItemClick}
      >
        <div className={styles.leftCell}>
          {checkBox && (
            <Form.Checkbox
              className={styles.checkBox}
              disabled={disabled}
              {...checkBox}
              onClick={e => {
                e.stopPropagation()
                onItemClick?.()
              }}
            />
          )}
          {!ranking && !checkBox && <AppParagraph text={index + 1 + '.'} />}
        </div>
        <div className={styles.contentCell}>
          <AppHeader text={content} />
        </div>
        {count && (
          <div className={styles.rightCell}>
            <AppParagraph text={count.item} />
          </div>
        )}
      </div>
      {count && last ? (
        <>
          <AppDivider />
          <div className={classNames(styles.table, styles.summary)}>
            <div className={styles.leftCell} />
            <div className={styles.contentCell}>
              <AppParagraph text={t('question.content.total')} />
            </div>
            <div className={styles.rightCell}>
              <AppParagraph text={count.total} />
            </div>
          </div>
          {ranking && (
            <div className={classNames(styles.table, styles.summary)}>
              <div className={styles.leftCell} />
              <div className={styles.contentCell}>
                <AppParagraph text={t('question.content.average')} />
              </div>
              <div className={styles.rightCell}>
                <AppParagraph text={count.average} />
              </div>
            </div>
          )}
        </>
      ) : null}
    </>
  )
}

export default AnswersListItem
