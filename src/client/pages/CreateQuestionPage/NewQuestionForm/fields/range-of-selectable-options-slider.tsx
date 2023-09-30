import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import RangeSlider from 'rsuite/cjs/RangeSlider/RangeSlider'

import { Segment } from 'client/semantic-imports'

import RenderMark from '../render-mark'
import globalStyles from 'client/styles/globals.module.scss'
import { useEffect } from 'react'

type Props = {
  min: number
  max: number
  disabled: boolean
}

const RangeOfSelectableOptionsSlider = ({ min, max, disabled }: Props) => {
  const { t } = useTranslation()

  const { control, watch, setValue } = useFormContext()

  useEffect(() => {
    const subscription = watch(({ numOfOptions, rangeOfSelectableOptions }, { name }) => {
      if (name === 'numOfOptions') {
        if (rangeOfSelectableOptions[1] > numOfOptions) {
          setValue('rangeOfSelectableOptions', [
            rangeOfSelectableOptions[0] >= numOfOptions
              ? numOfOptions - 1
              : rangeOfSelectableOptions[0],
            numOfOptions,
          ])
        }
      }
    })
    return () => subscription.unsubscribe()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Controller
      control={control}
      name="rangeOfSelectableOptions"
      render={({ field: { value, onChange } }) => {
        return (
          <>
            <div className={globalStyles.text}>
              {`${t('createQuestionPage.fields.numOfSelectableOptions')} (${value[0]} - ${
                value[1]
              })`}
            </div>
            {!disabled && (
              <Segment basic>
                <RangeSlider
                  graduated
                  tooltip={false}
                  renderMark={n => <RenderMark n={n} values={value} />}
                  progress
                  step={1}
                  constraint={([start, end]) => start < end && end > start}
                  min={min}
                  max={max}
                  value={[value[0], value[1]]}
                  onChange={onChange}
                  disabled={disabled}
                />
              </Segment>
            )}
          </>
        )
      }}
    />
  )
}

export default RangeOfSelectableOptionsSlider
