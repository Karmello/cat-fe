import classNames from 'classnames'

import { AppDivider, AppPlaceHolder } from 'client/ui-building-blocks'

import { TextColor, TextDecoration, HEADER, PARAGRAPH, Size } from '..'

import styles from './app-paragraph.module.scss'
import classes from '../classes.module.scss'

type AppParagraphProps = {
  text: string
  size?: Size
  marginBottom?: boolean | Size
  color?: TextColor
  decoration?: TextDecoration
  centered?: boolean
  loading?: boolean
  disabled?: boolean
  isHeader?: boolean
  highlightOnHover?: boolean
  dataTestId?: string
  onClick?: (e) => void
}

const AppParagraph = (props: AppParagraphProps) => {
  const {
    text,
    size = 'S3',
    marginBottom = false,
    color = 'primary',
    decoration,
    centered = false,
    loading = false,
    disabled = false,
    isHeader = false,
    highlightOnHover = false,
    dataTestId,
    onClick,
  } = props

  return (
    <>
      <AppPlaceHolder loading={loading}>
        <p
          className={classNames(
            styles.appParagraph,
            centered && classes.centeredText,
            styles[color],
            !disabled && highlightOnHover && styles.highlightOnHover,
            decoration && styles[decoration],
            !disabled && onClick && styles.pointer,
            loading && styles.loading,
            disabled && styles.disabled
          )}
          style={{
            fontSize: !isHeader ? PARAGRAPH.FONT_SIZE[size] : HEADER.FONT_SIZE[size],
            lineHeight: !isHeader
              ? PARAGRAPH.LINE_HEIGHT[size]
              : HEADER.LINE_HEIGHT[size],
          }}
          onClick={onClick}
          data-testid={dataTestId}
        >
          {!loading ? text : '...'}
        </p>
      </AppPlaceHolder>
      {marginBottom && <AppDivider size={marginBottom === true ? 'S3' : marginBottom} />}
    </>
  )
}

export default AppParagraph
