import classNames from 'classnames'

import { TextColor, TextDecoration, FONT_SIZE, Size } from '..'

import styles from './app-paragraph.module.scss'

type AppParagraphProps = {
  text: string
  size?: keyof typeof Size
  color?: keyof typeof TextColor
  decoration?: keyof typeof TextDecoration
  centered?: boolean
  highlightOnHover?: boolean
  dataTestId?: string
  onClick?: (e) => void
}

const AppParagraph = (props: AppParagraphProps) => {
  const {
    text,
    size = Size.M,
    color = TextColor.primary,
    decoration,
    centered = false,
    highlightOnHover = false,
    dataTestId,
    onClick,
  } = props

  return (
    <p
      className={classNames(
        styles.appParagraph,
        centered && styles.centered,
        styles[color],
        highlightOnHover && styles.highlightOnHover,
        decoration && styles[decoration],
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
