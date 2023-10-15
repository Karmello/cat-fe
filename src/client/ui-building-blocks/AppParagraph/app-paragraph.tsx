import classNames from 'classnames'

import styles from './app-paragraph.module.scss'

type AppParagraphProps = {
  text: string
  centered?: boolean
  underlined?: boolean
  inverted?: boolean
}

const AppParagraph = (props: AppParagraphProps) => {
  const { text, centered = false, underlined = false, inverted = false } = props

  return (
    <p
      className={classNames(
        styles.appParagraph,
        centered && styles.centered,
        underlined && styles.underlined,
        inverted && styles.inverted
      )}
    >
      {text}
    </p>
  )
}

export default AppParagraph
