import { ChangeEvent } from 'react'
import { DropdownProps } from 'semantic-ui-react'
import classNames from 'classnames'

import { Form } from 'client/semantic-imports'
import { AppParagraph } from 'client/ui-building-blocks'
import { useAppContext } from 'client/hooks'

import { Position } from '../types'

import classes from '../classes.module.scss'

type AppFormSelectProps = {
  label: string
  value: string
  options: { value: string; text: string }[]
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  error?: string
  errorTooltip?: boolean
  position?: Position
}

const AppFormSelect = (props: AppFormSelectProps) => {
  const { setShowAppDimmer } = useAppContext()

  const {
    label,
    value,
    options,
    onChange,
    error = '',
    errorTooltip = false,
    position = 'left',
  } = props

  const onOpen = () => {
    setShowAppDimmer(true)
  }

  const onClose = () => {
    setShowAppDimmer(false)
  }

  return (
    <div className={classNames('appFormSelect', classes[position])}>
      <Form.Dropdown
        label={<AppParagraph text={label} size="small" marginBottom="xxsmall" />}
        value={value}
        options={options}
        onChange={(e: ChangeEvent<HTMLInputElement>, data: DropdownProps) => {
          if (e) {
            e.target.value = String(data.value)
            onChange(e)
          }
        }}
        onOpen={onOpen}
        onClose={onClose}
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
