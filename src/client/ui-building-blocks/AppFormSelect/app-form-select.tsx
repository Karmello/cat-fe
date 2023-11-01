import { ChangeEvent } from 'react'
import { DropdownProps } from 'semantic-ui-react'

import { Form } from 'client/semantic-imports'

import AppParagraph from '../AppParagraph/app-paragraph'

type AppFormSelectProps = {
  label: string
  value: string
  options: { value: string; text: string }[]
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  error?: string
  errorTooltip?: boolean
}

const AppFormSelect = (props: AppFormSelectProps) => {
  const { label, value, options, onChange, error = '', errorTooltip = false } = props

  return (
    <div className="appFormSelect">
      <Form.Dropdown
        label={<AppParagraph text={label} size="small" marginBottom="xsmall" />}
        value={value}
        options={options}
        onChange={(e: ChangeEvent<HTMLInputElement>, data: DropdownProps) => {
          if (e) {
            e.target.value = String(data.value)
            onChange(e)
          }
        }}
        selection
        error={
          errorTooltip
            ? error
              ? { content: error, pointing: 'below' }
              : null
            : Boolean(error)
        }
      />
    </div>
  )
}

export default AppFormSelect
