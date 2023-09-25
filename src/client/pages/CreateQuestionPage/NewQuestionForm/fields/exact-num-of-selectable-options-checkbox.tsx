import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { CreateQuestionFormValues } from 'client/utils'
import { Form, Divider } from 'client/semantic-imports'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const ExactNumOfSelectableOptionsCheckbox = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, watch } = form

  const numOfOptions = watch('numOfOptions')
  const multiChoice = watch('multiChoice')

  if (!multiChoice || numOfOptions <= 2) {
    return null
  }

  return (
    <>
      <Divider hidden />
      <Controller
        control={control}
        name="exactNumOfSelectableOptions"
        render={({ field: { value, onChange } }) => {
          return (
            <Form.Checkbox
              label={t('createQuestionPage.fields.exactNumOfSelectableOptions')}
              checked={value}
              onChange={(e, { checked }) => {
                onChange({ target: { value: checked } })
              }}
            />
          )
        }}
      />
    </>
  )
}

export default ExactNumOfSelectableOptionsCheckbox
