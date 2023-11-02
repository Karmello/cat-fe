import classNames from 'classnames'

import { Theme } from 'client/utils'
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
  theme?: Theme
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
    theme,
    dataTestId,
    onClick,
  } = props

  return (
    <>
      <AppPlaceHolder loading={loading} theme={theme}>
        <p
          className={classNames(
            styles.appParagraph,
            styles[size],
            styles[color],
            centered && classes.textCenter,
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
        <AppDivider size={marginBottom === true ? 'small' : marginBottom} />
      )}
    </>
  )
}

export default AppParagraph
