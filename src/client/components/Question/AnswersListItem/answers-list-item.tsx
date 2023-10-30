import { useTranslation } from 'react-i18next'
import classNames from 'classnames'

import { Form } from 'client/semantic-imports'

import {
  AppButtonGroup,
  AppChip,
  AppDivider,
  AppHeader,
  AppParagraph,
} from 'client/ui-building-blocks'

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
    percentage: number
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
        <div
          className={styles.background}
          style={{ width: (count?.percentage || 0) + '%' }}
        />
        <div className={styles.cellsContainer}>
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
        </div>
        {count?.percentage ? (
          <div>
            <AppDivider size="S2" />
            <AppButtonGroup rightAligned>
              <AppChip text={count.item} variant="secondary" size="S1" />
              <AppChip text={count.percentage + '%'} variant="secondary" size="S1" />
            </AppButtonGroup>
          </div>
        ) : null}
      </div>
      <AppDivider size="S2" />
      {count && last ? (
        <>
          <AppDivider />
          <div className={classNames(styles.table, styles.summary)}>
            <div className={styles.cellsContainer}>
              <div className={styles.leftCell} />
              <div className={styles.contentCell}>
                <AppParagraph text={t('question.content.total')} />
              </div>
              <div className={styles.rightCell}>
                <AppParagraph text={count.total} />
              </div>
            </div>
          </div>
          {ranking && (
            <div className={classNames(styles.table, styles.summary)}>
              <div className={styles.cellsContainer}>
                <div className={styles.leftCell} />
                <div className={styles.contentCell}>
                  <AppParagraph text={t('question.content.average')} />
                </div>
                <div className={styles.rightCell}>
                  <AppParagraph text={count.average} />
                </div>
              </div>
            </div>
          )}
        </>
      ) : null}
    </>
  )
}

export default AnswersListItem
