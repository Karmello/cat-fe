import { useEffect } from 'react'
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import RangeSlider from 'rsuite/cjs/RangeSlider/RangeSlider'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment } from 'client/semantic-imports'

import RenderMark from '../render-mark'
import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  min: number
}

const RangeOfSelectableOptionsSlider = ({ form, min }: Props) => {
  const { t } = useTranslation()

  const { control, getValues, setValue } = form

  const { numOfOptions, rangeOfSelectableOptions } = getValues()

  const max = numOfOptions - 1
  const disabled = max <= 1

  useEffect(() => {
    const [currentMin, currentMax] = rangeOfSelectableOptions
    if (currentMax > max) {
      // setValue('rangeOfSelectableOptions', [currentMin > max ? max : currentMin, max])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numOfOptions])

  return (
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
                progress
                tooltip={false}
                min={min}
                max={max}
                step={1}
                disabled={disabled}
                renderMark={n => <RenderMark n={n} values={value} />}
                value={[value[0], value[1]]}
                onChange={onChange}
              />
            </Segment>
          </>
        )
      }}
    />
  )
}

export default RangeOfSelectableOptionsSlider
