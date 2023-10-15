import classNames from 'classnames'

import styles from './app-paragraph.module.scss'

type AppParagraphProps = {
  text: string
  inverted?: boolean
}

const AppParagraph = (props: AppParagraphProps) => {
  const { text, inverted = false } = props

  return (
    <p className={classNames(styles.appParagraph, inverted && styles.inverted)}>{text}</p>
  )
}

export default AppParagraph
