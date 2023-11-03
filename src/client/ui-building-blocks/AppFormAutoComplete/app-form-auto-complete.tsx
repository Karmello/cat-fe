import { ChangeEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { DropdownProps } from 'semantic-ui-react'

import { Form } from 'client/semantic-imports'
import { AppParagraph } from 'client/ui-building-blocks'

type AppFormAutoCompleteProps = {
  label: string
  placeholder: string
  value: string
  options: { value: string; text: string }[]
  isLoading?: boolean
  disabled?: boolean
  multiple?: boolean
  error?: string
  onChange: (e: ChangeEvent<HTMLInputElement>, data: DropdownProps) => void
}

const AppFormAutoComplete = (props: AppFormAutoCompleteProps) => {
  const { t } = useTranslation()

  const {
    label,
    placeholder,
    value,
    options = [],
    isLoading = false,
    disabled = false,
    multiple = false,
    error = '',
    onChange,
  } = props

  return (
    <div className="appFormAutoComplete">
      <Form.Dropdown
        label={<AppParagraph text={label} size="small" marginBottom="xxsmall" />}
        placeholder={placeholder}
        value={value}
        options={options}
        onChange={(e: ChangeEvent<HTMLInputElement>, data: DropdownProps) => {
          if (e) {
            e.target.value = String(data.value)
            onChange(e, data)
          }
        }}
        search
        selection
        multiple={multiple}
        loading={isLoading}
        disabled={disabled}
        error={error ? { content: error, pointing: 'below' } : null}
        noResultsMessage={t('common.info.nothingToDisplay')}
      />
    </div>
  )
}

export default AppFormAutoComplete
