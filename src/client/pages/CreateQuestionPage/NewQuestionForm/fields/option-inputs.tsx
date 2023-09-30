import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import times from 'lodash/times'

import { ANSWER_INPUT_MAX_LENGTH, MAX_NUM_OF_QUESTION_OPTIONS } from 'atw-shared/utils'
import { Form, Divider } from 'client/semantic-imports'

type Props = {
  isLoading: boolean
  defaultValue: number
}

const OptionInputs = ({ isLoading }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext()

  const numOfOptions = watch('numOfOptions')

  const answersInputs = useMemo(() => {
    const inputs = []
    times(MAX_NUM_OF_QUESTION_OPTIONS, i => {
      const validate = i + 1 <= numOfOptions
      inputs.push(() => {
        return (
          <input
            {...register(`options.${i + 1}` as never, {
              required: validate ? t('common.validation.required') : false,
            })}
            maxLength={ANSWER_INPUT_MAX_LENGTH}
            autoComplete="off"
            placeholder={errors.options?.[i + 1]?.message}
            spellCheck={false}
          />
        )
      })
    })
    return inputs
  }, [t, register, numOfOptions, errors.options])

  return (
    <>
      {answersInputs.map((control, i) => {
        if (i + 1 > numOfOptions) return null
        return (
          <div key={i}>
            <Form.Input
              control={control}
              label={t('createQuestionPage.fields.answerNumber', { n: i + 1 })}
              disabled={isLoading || i + 1 > numOfOptions}
              error={Boolean(errors.options?.[i + 1])}
            />
            {i < numOfOptions - 1 && <Divider hidden />}
          </div>
        )
      })}
    </>
  )
}

export default OptionInputs
