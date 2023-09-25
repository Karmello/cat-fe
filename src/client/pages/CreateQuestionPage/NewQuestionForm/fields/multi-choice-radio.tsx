import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { CreateQuestionFormValues } from 'client/utils'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const MultiChoiceRadio = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control } = form

  return (
    <Controller
      control={control}
      name="multiChoice"
      render={({ field: { value, onChange } }) => {
        const handleChange = (e, { value }) => {
          onChange({ target: { value } })
        }

        return (
          <Form.Group inline>
            <Form.Radio
              label={t('createQuestionPage.fields.multiChoice.off')}
              value={0}
              checked={!value}
              onChange={handleChange}
            />
            <Form.Radio
              label={t('createQuestionPage.fields.multiChoice.on')}
              value={1}
              checked={!!value}
              onChange={handleChange}
            />
          </Form.Group>
        )
      }}
    />
  )
}

export default MultiChoiceRadio
