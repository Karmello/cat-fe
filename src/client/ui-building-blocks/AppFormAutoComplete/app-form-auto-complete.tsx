/* eslint-disable @typescript-eslint/no-extra-semi */
import { ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { DropdownProps } from 'semantic-ui-react'
import classNames from 'classnames'
import isArray from 'lodash/isArray'

import { Form } from 'client/semantic-imports'
import { AppFormFieldLabel } from 'client/ui-building-blocks'

type AppFormAutoCompleteProps = {
  label: string
  placeholder: string
  value: string[] | string
  options: { value: string; text: string }[]
  disabled?: boolean
  multiple?: boolean
  required?: boolean
  error?: string
  onChange: (...event: unknown[]) => void
}

const AppFormAutoComplete = (props: AppFormAutoCompleteProps) => {
  const { t } = useTranslation()

  const {
    label,
    placeholder,
    value,
    options = [],
    disabled = false,
    multiple = false,
    required = false,
    error = '',
    onChange,
  } = props

  const excludeAllOption = !multiple || required

  return (
    <div className={classNames('appFormAutoComplete', error && 'error')}>
      <Form.Dropdown
        label={<AppFormFieldLabel label={label} error={error} />}
        placeholder={placeholder}
        value={
          excludeAllOption
            ? value
            : typeof value === 'object' && value.length
              ? value.filter(v => v !== 'all')
              : ['all']
        }
        options={
          excludeAllOption || value.length
            ? options
            : [{ value: 'all', text: 'All' }, ...options]
        }
        onChange={(e: ChangeEvent<HTMLInputElement>, data: DropdownProps) => {
          if (isArray(data.value) && data.value.length > 1) {
            onChange({ target: { value: data.value.filter(v => v !== 'all') } })
          } else {
            onChange({ target: { value: data.value } })
          }
        }}
        search
        selection
        multiple={multiple}
        disabled={disabled}
        noResultsMessage={t('common.info.nothingToDisplay')}
      />
    </div>
  )
}

export default AppFormAutoComplete
