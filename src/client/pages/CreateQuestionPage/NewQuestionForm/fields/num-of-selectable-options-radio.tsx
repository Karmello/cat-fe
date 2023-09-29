import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'

type Props = {
  disableExact?: boolean
}

const NumOfSelectableOptionsRadio = ({ disableExact }: Props) => {
  const { t } = useTranslation()

  const { control } = useFormContext()

  return (
    <Controller
      control={control}
      name="exactNumOfSelectableOptions"
      render={({ field: { value, onChange } }) => {
        const handleChange = (e, { value }) => {
          onChange({ target: { value } })
        }
        return (
          <Form.Group inline>
            <Form.Radio
              label={t('createQuestionPage.fields.exactNumOfSelectableOptions.on')}
              value={1}
              checked={!!value}
              disabled={disableExact}
              onChange={handleChange}
            />
            <Form.Radio
              label={t('createQuestionPage.fields.exactNumOfSelectableOptions.off')}
              value={0}
              checked={!value}
              onChange={handleChange}
            />
          </Form.Group>
        )
      }}
    />
  )
}

export default NumOfSelectableOptionsRadio
