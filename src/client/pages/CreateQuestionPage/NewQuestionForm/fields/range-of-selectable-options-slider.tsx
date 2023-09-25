/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from 'react'
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import RangeSlider from 'rsuite/cjs/RangeSlider/RangeSlider'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Divider } from 'client/semantic-imports'

import RenderMark from '../render-mark'
import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const RangeOfSelectableOptionsSlider = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, watch, setValue } = form

  const numOfOptions = watch('numOfOptions')
  const multiChoice = watch('multiChoice')
  const exactNumOfSelectableOptions = watch('exactNumOfSelectableOptions')
  const rangeOfSelectableOptions = watch('rangeOfSelectableOptions')

  const max = numOfOptions

  useEffect(() => {
    if (multiChoice && !exactNumOfSelectableOptions) {
      if (rangeOfSelectableOptions[1] > max) {
        setValue('rangeOfSelectableOptions', [rangeOfSelectableOptions[0], max])
      }
    }
  }, [numOfOptions])

  if (!multiChoice || exactNumOfSelectableOptions) {
    return null
  }

  return (
    <>
      <Divider hidden />
      <Controller
        control={control}
        name="rangeOfSelectableOptions"
        render={({ field: { value, onChange } }) => {
          return (
            <>
              <div className={globalStyles.text}>
                {`${t('createQuestionPage.fields.rangeOfVotes')} (${value[0]} - ${
                  value[1]
                })`}
              </div>
              <Segment basic>
                <RangeSlider
                  graduated
                  tooltip={false}
                  renderMark={n => <RenderMark n={n} values={value} />}
                  progress
                  step={1}
                  constraint={([start, end]) => start < end && end > start}
                  min={1}
                  max={max}
                  value={[value[0], value[1]]}
                  onChange={onChange}
                />
              </Segment>
            </>
          )
        }}
      />
      <Divider hidden />
    </>
  )
}

export default RangeOfSelectableOptionsSlider
