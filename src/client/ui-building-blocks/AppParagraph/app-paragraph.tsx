import classNames from 'classnames'

import { AppDivider, AppPlaceHolder } from 'client/ui-building-blocks'

import { TextColor, TextDecoration, Size } from '..'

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
  highlightOnHover?: boolean
  dataTestId?: string
  onClick?: (e) => void
}

const AppParagraph = (props: AppParagraphProps) => {
  const {
    text,
    size = 'medium',
    marginBottom = false,
    color = 'primary',
    decoration,
    centered = false,
    loading = false,
    disabled = false,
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
            styles[size],
            styles[color],
            centered && classes.centeredText,
            !disabled && highlightOnHover && styles.highlightOnHover,
            decoration && styles[decoration],
            !disabled && onClick && styles.pointer,
            loading && styles.loading,
            disabled && styles.disabled
          )}
          onClick={onClick}
          data-testid={dataTestId}
        >
          {!loading ? text : '...'}
        </p>
      </AppPlaceHolder>
      {marginBottom && (
        <AppDivider size={marginBottom === true ? 'medium' : marginBottom} />
      )}
    </>
  )
}

export default AppParagraph
