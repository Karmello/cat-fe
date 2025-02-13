import classNames from 'classnames'

import { Progress } from 'client/semantic-imports'
import { getLocalLastUserConfig } from 'client/services'
import { DEFAULT_THEME } from 'client/utils'

import AppParagraph from '../AppParagraph/app-paragraph'

import './app-progress-bar.scss'

type Props = {
  total: number
  value: number
  label?: string
  loading?: boolean
}

const AppProgressBar = ({ total = 0, value = 0, label = '', loading = false }: Props) => {
  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <div
      className={classNames(
        'appProgressBar',
        value === 0 && 'noBackground',
        currentTheme
      )}
    >
      {label ? <AppParagraph size="small" text={label} marginBottom="xxsmall" /> : null}
      <Progress
        total={total}
        value={value}
        progress={loading ? false : 'ratio'}
        indicating={total !== value}
        success={total > 0 && total === value}
        size="large"
      />
    </div>
  )
}

export default AppProgressBar
