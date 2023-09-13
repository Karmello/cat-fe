import { Form, Header, Divider } from 'semantic-ui-react'
import classNames from 'classnames'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './answers-list-item.module.scss'

type Props = {
  index: number
  disabled?: boolean
  isLast?: boolean
  leftCell?: {
    checkBox: {
      value: number
      checked: boolean
      onClick: () => void
    }
  }
  middleCell: {
    marked?: boolean
    onClick?: () => void
    header: {
      content: string
    }
  }
  rightCell?: {
    header: {
      content: string
      summaryContent: string
    }
  }
}

const AnswersListItem = ({
  index,
  disabled,
  isLast,
  leftCell,
  middleCell,
  rightCell,
}: Props) => {
  return (
    <>
      <div className={styles.table}>
        <div className={styles.leftCell}>
          {leftCell?.checkBox ? (
            <Form.Checkbox disabled={disabled} {...leftCell?.checkBox} />
          ) : (
            <Header
              className={globalStyles.text}
              as="h4"
              content={index + 1 + '.'}
              disabled={disabled}
            />
          )}
        </div>
        <div
          className={classNames(
            styles.middleCell,
            middleCell.marked && styles.middleCellMarked,
            middleCell.onClick ? styles.pointer : undefined
          )}
          onClick={middleCell.onClick}
        >
          <Header
            className={globalStyles.text}
            as="h4"
            content={middleCell.header.content}
            disabled={disabled}
          />
        </div>
        {rightCell ? (
          <div className={styles.rightCell}>
            <Header
              className={globalStyles.text}
              as="h4"
              disabled={disabled}
              content={rightCell.header.content}
            />
          </div>
        ) : null}
      </div>
      {rightCell && isLast ? (
        <>
          <Divider />
          <div className={styles.table}>
            <div className={styles.leftCell} />
            <div className={styles.middleCell} />
            <div className={styles.rightCell}>
              <Header
                className={globalStyles.text}
                as="h4"
                disabled={disabled}
                content={rightCell.header.summaryContent}
              />
            </div>
          </div>
        </>
      ) : null}
    </>
  )
}

export default AnswersListItem
