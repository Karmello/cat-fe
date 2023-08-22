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
    header: {
      content: string
      marked?: boolean
      onClick?: () => void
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
        <div className={styles.middleCell}>
          <Header
            className={classNames(
              globalStyles.text,
              middleCell.header.marked
                ? styles.middleCellHeaderMarked
                : styles.middleCellHeader,
              middleCell.header.onClick ? styles.pointer : undefined
            )}
            as="h4"
            content={middleCell.header.content}
            disabled={disabled}
            onClick={middleCell.header.onClick}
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
