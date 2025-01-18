import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { Form } from 'client/semantic-imports'
import {
  AppChip,
  AppDivider,
  AppGroup,
  AppHeader,
  AppParagraph,
} from 'client/ui-building-blocks'

import styles from './question-answers-list-item.module.scss'

type Props = {
  last?: boolean
  disabled?: boolean
  marked?: boolean
  correct?: boolean
  highlightOnHover?: boolean
  editMode?: boolean
  content: string
  checkBox?: {
    value: number
    checked: boolean
  }
  count?: {
    item: string
    percentage: number
    total: string
  }
  onClick?: () => void
}

const QuestionAnswersListItem = ({
  last,
  disabled,
  marked,
  correct,
  highlightOnHover,
  editMode,
  content,
  checkBox,
  count,
  onClick,
}: Props) => {
  const { t } = useTranslation()

  const onItemClick = () => {
    if (disabled) return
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
        <div
          className={styles.background}
          style={{ width: (count?.percentage || 0) + '%' }}
        />
        <div className={styles.cellsContainer}>
          {checkBox && (
            <div className={styles.leftCell}>
              <Form.Checkbox
                className={styles.checkBox}
                disabled={disabled}
                {...checkBox}
                onClick={e => {
                  e.stopPropagation()
                  onItemClick?.()
                }}
              />
            </div>
          )}
          <div className={styles.contentCell}>
            <AppHeader text={content} />
          </div>
        </div>
        {count?.percentage || correct ? (
          <div>
            <AppDivider size="xsmall" />
            <AppGroup gapSize="xxsmall">
              {correct ? (
                <AppChip variant="success" text={t('question.content.correctAnswer')} />
              ) : null}
              {count.percentage ? (
                <AppChip text={`${count.item} (${count.percentage}%)`} />
              ) : null}
            </AppGroup>
          </div>
        ) : null}
      </div>
      <AppDivider size="xxsmall" />
      {count && last ? (
        <>
          <AppDivider size="xxsmall" />
          <div className={classNames(styles.table, styles.summary)}>
            <div className={styles.cellsContainer}>
              <div className={styles.contentCell}>
                <AppParagraph text={t('question.content.total')} size="small" />
              </div>
              <div className={styles.rightCell}>
                <AppParagraph text={count.total} size="small" />
              </div>
            </div>
          </div>
        </>
      ) : null}
    </>
  )
}

export default QuestionAnswersListItem
