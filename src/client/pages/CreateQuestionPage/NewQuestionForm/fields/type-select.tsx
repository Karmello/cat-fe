/* eslint-disable @typescript-eslint/no-extra-semi */
import { useMemo } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { QuestionType } from 'atw-shared/utils'
import { Form } from 'client/semantic-imports'

const TypeSelect = () => {
  const { t } = useTranslation()

  const { control } = useFormContext()

  const options = useMemo(() => {
    return [
      {
        value: QuestionType.Ranking,
        text: t(`createQuestionPage.fields.type.options.${QuestionType.Ranking}`),
      },
      {
        value: QuestionType.Rating,
        text: t(`createQuestionPage.fields.type.options.${QuestionType.Rating}`),
      },
    ]
  }, [t])

  return (
    <Controller
      control={control}
      name="type"
      render={({ field: { value, onChange } }) => {
        return (
          <Form.Dropdown
            label={t('createQuestionPage.fields.type.label')}
            value={value}
            options={options}
            onChange={(e, data) => {
              if (e) {
                ;(e.target as HTMLInputElement).value = String(data.value)
                onChange(e)
              }
            }}
            selection
          />
        )
      }}
    />
  )
}

export default TypeSelect
