import { useCallback } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { QUESTION_INPUT_MAX_LENGTH } from 'atw-shared/utils'
import { Form } from 'client/semantic-imports'

type Props = {
  isLoading: boolean
}

const TextInput = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    formState: { errors },
  } = useFormContext()

  const textInput = useCallback(() => {
    return (
      <input
        {...register('text', {
          required: t('common.validation.required'),
        })}
        maxLength={QUESTION_INPUT_MAX_LENGTH}
        autoComplete="off"
        placeholder={errors.text?.message as string}
        spellCheck={false}
      />
    )
  }, [t, register, errors.text])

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
