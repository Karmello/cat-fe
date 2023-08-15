import { Form, Header, Divider } from 'semantic-ui-react'
import classNames from 'classnames'

import { useQuestionContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './answers-list-item.module.scss'

type Props = {
  index: number
  disabled?: boolean
  leftCell?: {
    checkBox: {
      value: number
      checked: boolean
      onClick: () => void
    }
  }
  middleCell: {
    header: {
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

const AnswersListItem = ({ index, disabled, leftCell, middleCell, rightCell }: Props) => {
  const { currentQuestion } = useQuestionContext()

  const { options } = currentQuestion

  const isLast = index === options.length - 1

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
            content={options[index]}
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
