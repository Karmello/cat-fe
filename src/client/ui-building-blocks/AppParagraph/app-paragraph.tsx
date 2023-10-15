import classNames from 'classnames'

import { FONT_SIZE, Size } from 'client/utils'

import styles from './app-paragraph.module.scss'

type AppParagraphProps = {
  text: string
  size?: keyof typeof Size
  centered?: boolean
  underlined?: boolean
  inverted?: boolean
}

const AppParagraph = (props: AppParagraphProps) => {
  const {
    text,
    size = Size.M,
    centered = false,
    underlined = false,
    inverted = false,
  } = props

  return (
    <p
      className={classNames(
        styles.appParagraph,
        centered && styles.centered,
        underlined && styles.underlined,
        inverted && styles.inverted
      )}
      style={{ fontSize: FONT_SIZE[size] }}
    >
      {text}
    </p>
  )
}

export default AppParagraph
