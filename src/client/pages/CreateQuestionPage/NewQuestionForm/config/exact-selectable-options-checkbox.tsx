import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { CreateQuestionFormValues } from 'client/utils'
import { Form } from 'client/semantic-imports'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const ExactSelectableOptionsCheckbox = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control } = form

  return (
    <Controller
      control={control}
      name="exactSelectableOptions"
      render={({ field: { value, onChange } }) => {
        return (
          <Form.Checkbox
            label={t('createQuestionPage.fields.exactNumOfVotes')}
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

export default ExactSelectableOptionsCheckbox
