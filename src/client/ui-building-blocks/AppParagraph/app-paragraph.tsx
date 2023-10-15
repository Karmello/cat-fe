import classNames from 'classnames'

import { FONT_SIZE, Size } from 'client/utils'

import styles from './app-paragraph.module.scss'

type AppParagraphProps = {
  text: string
  size?: keyof typeof Size
  centered?: boolean
  underlined?: boolean
  inverted?: boolean
  lineThrough?: boolean
  secondary?: boolean
  dataTestId?: string
  onClick?: (e) => void
}

const AppParagraph = (props: AppParagraphProps) => {
  const {
    text,
    size = Size.M,
    centered = false,
    underlined = false,
    inverted = false,
    lineThrough = false,
    secondary = false,
    dataTestId,
    onClick,
  } = props

  return (
    <p
      className={classNames(
        styles.appParagraph,
        centered && styles.centered,
        underlined && styles.underlined,
        inverted && styles.inverted,
        lineThrough && styles.lineThrough,
        secondary && styles.secondary,
        onClick && styles.pointer
      )}
      style={{ fontSize: FONT_SIZE[size] }}
      onClick={onClick}
      data-testid={dataTestId}
    >
      {text}
    </p>
  )
}

export default AppParagraph
