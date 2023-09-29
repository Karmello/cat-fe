import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'

const CanBeReansweredCheckbox = () => {
  const { t } = useTranslation()

  const { control } = useFormContext()

  return (
    <Controller
      control={control}
      name="canBeReanswered"
      render={({ field: { value, onChange } }) => {
        return (
          <Form.Checkbox
            label={t('createQuestionPage.fields.canBeReanswered')}
            checked={value}
            onChange={(e, { checked }) => {
              onChange({ target: { value: checked } })
            }}
          />
        )
      }}
    />
  )
}

export default CanBeReansweredCheckbox
