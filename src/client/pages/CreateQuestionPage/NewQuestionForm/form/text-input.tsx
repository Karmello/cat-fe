import { useCallback } from 'react'
import { UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Form } from 'client/semantic-imports'
import { QUESTION_INPUT_MAX_LENGTH, QUESTION_INPUT_MIN_LENGTH } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  isLoading: boolean
}

const TextInput = ({ form, isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = form

  const textInput = useCallback(() => {
    return (
      <input
        {...register('text', {
          required: t('common.validation.required'),
          minLength: {
            value: QUESTION_INPUT_MIN_LENGTH,
            message: t('common.validation.minLength', { min: QUESTION_INPUT_MIN_LENGTH }),
          },
          maxLength: {
            value: QUESTION_INPUT_MAX_LENGTH,
            message: t('common.validation.maxLength', { max: QUESTION_INPUT_MAX_LENGTH }),
          },
        })}
        autoComplete="off"
        placeholder={errors.text?.message}
        spellCheck={false}
      />
    )
  }, [register, t, errors])

  return (
    <Form.Input
      control={textInput}
      label={t('createQuestionPage.fields.yourQuestion')}
      disabled={isLoading}
      error={Boolean(errors.text)}
    />
  )
}

export default TextInput
