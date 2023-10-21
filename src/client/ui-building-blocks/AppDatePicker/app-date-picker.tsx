import { ChangeEvent } from 'react'
import SemanticDatepicker from 'react-semantic-ui-datepickers'
import { SemanticDatepickerProps } from 'react-semantic-ui-datepickers/dist/types'
import { useTranslation } from 'react-i18next'

import { DATE_PICKER_LOCALES, DEFAULT_THEME } from 'client/utils'
import { getLocalLastUserConfig } from 'client/services'

import './app-date-picker.scss'

type AppDatePickerProps = {
  value: string
  minDate: Date
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

const AppDatePicker = (props: AppDatePickerProps) => {
  const { t, i18n } = useTranslation()

  const { value, minDate, onChange } = props

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  const handleChange = (
    e: ChangeEvent<HTMLInputElement>,
    data: SemanticDatepickerProps
  ) => {
    if (e) {
      const date = data.value as Date
      if (date) {
        date.setHours(-new Date(date).getTimezoneOffset() / 60)
        e.target.value = date.toString()
      } else {
        e.target.value = null
      }
      onChange(e)
    }
  }

  return (
    <div className="appDatePicker">
      <SemanticDatepicker
        value={value ? new Date(value) : null}
        onChange={handleChange}
        size="big"
        format={t('common.date.format')}
        placeholder={t('common.date.placeholder')}
        minDate={minDate}
        maxDate={new Date()}
        autoComplete="off"
        locale={DATE_PICKER_LOCALES[i18n.language]}
        showToday={false}
        inverted={currentTheme === 'dark'}
        clearIcon={null}
        icon={null}
        keepOpenOnClear
        keepOpenOnSelect
      />
    </div>
  )
}

export default AppDatePicker
