import { useEffect, useMemo } from 'react'
import { UseFormReturn } from 'react-hook-form'
import times from 'lodash/times'

import { ANSWER_INPUT_MAX_LENGTH, MAX_NUM_OF_QUESTION_OPTIONS } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { Form, Divider } from 'client/semantic-imports'
import { useTranslation } from 'react-i18next'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  isCreatingQuestion: boolean
}

const OptionInputs = ({ form, isCreatingQuestion }: Props) => {
  const { t } = useTranslation()

  const {
    register,
    watch,
    resetField,
    formState: { errors },
  } = form

  const numOfOptions = watch('numOfOptions')

  useEffect(() => {
    const subscription = watch(({ numOfOptions }, { name }) => {
      if (name === 'selectableOptions') {
        for (let n = numOfOptions + 1; n <= MAX_NUM_OF_QUESTION_OPTIONS; n++) {
          resetField(`options.${n}` as never)
        }
      }
    })
    return () => subscription.unsubscribe()
  }, [watch, resetField])

  const answersInputs = useMemo(() => {
    const inputs = []
    times(MAX_NUM_OF_QUESTION_OPTIONS, i => {
      const validate = i + 1 <= numOfOptions
      inputs.push(() => {
        return (
          <input
            {...register(`options.${i + 1}` as never, {
              required: validate ? t('common.validation.required') : false,
              maxLength: {
                value: ANSWER_INPUT_MAX_LENGTH,
                message: t('common.validation.maxLength', {
                  max: ANSWER_INPUT_MAX_LENGTH,
                }),
              },
            })}
            autoComplete="off"
          />
        )
      })
    })
    return inputs
  }, [t, register, numOfOptions])

  return (
    <>
      {answersInputs.map((control, i) => {
        if (i + 1 > numOfOptions) return null
        return (
          <div key={i}>
            <Form.Input
              control={control}
              label={t('createQuestionPage.fields.answerNumber', { n: i + 1 })}
              disabled={isCreatingQuestion || i + 1 > numOfOptions}
              error={
                errors.options?.[i + 1]
                  ? {
                      content: errors.options[i + 1].message,
                      pointing: 'below',
                    }
                  : null
              }
            />
            {i < numOfOptions - 1 && <Divider hidden />}
          </div>
        )
      })}
    </>
  )
}

export default OptionInputs
