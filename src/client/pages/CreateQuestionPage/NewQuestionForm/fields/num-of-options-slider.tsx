import { useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import Slider from 'rsuite/cjs/Slider/Slider'
import times from 'lodash/times'

import { MAX_NUM_OF_QUESTION_OPTIONS, QuestionType } from 'atw-shared/utils'
import { Segment } from 'client/semantic-imports'

import RenderMark from '../render-mark'

import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  step: number
  min: number
  max: number
}

const NumOfOptionsSlider = ({ step, min, max }: Props) => {
  const { t } = useTranslation()

  const { control, watch, resetField, setValue } = useFormContext()

  useEffect(() => {
    const subscription = watch(({ type, numOfOptions }, { name }) => {
      if (name === 'numOfOptions') {
        if (
          [
            QuestionType.SingleChoice,
            QuestionType.MultiChoiceExact,
            QuestionType.MultiChoiceRange,
          ].includes(type)
        ) {
          for (let n = numOfOptions + 1; n <= MAX_NUM_OF_QUESTION_OPTIONS; n++) {
            resetField(`options.${n}` as never)
          }
        } else if (type === QuestionType.Rating) {
          times(MAX_NUM_OF_QUESTION_OPTIONS, (i: number) => {
            setValue(
              `options.${i + 1}` as never,
              (i + 1 <= numOfOptions ? i + 1 : '') as never
            )
          })
        }
      }
    })
    return () => subscription.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Controller
      control={control}
      name="numOfOptions"
      render={({ field: { value, onChange } }) => {
        return (
          <>
            <div className={globalStyles.text}>
              {`${t('createQuestionPage.fields.numOfOptions')} (${value})`}
            </div>
            <Segment basic>
              <Slider
                graduated
                tooltip={false}
                renderMark={n => <RenderMark n={n} value={value} />}
                step={step}
                min={min}
                max={max}
                value={value}
                onChange={onChange}
              />
            </Segment>
          </>
        )
      }}
    />
  )
}

export default NumOfOptionsSlider
