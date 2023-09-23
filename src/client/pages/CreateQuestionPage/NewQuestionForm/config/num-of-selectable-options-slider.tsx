import { useEffect } from 'react'
import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import RangeSlider from 'rsuite/cjs/RangeSlider/RangeSlider'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment } from 'client/semantic-imports'

import globalStyles from 'client/styles/globals.module.scss'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
  min: number
}

const NumOfSelectableOptionsSlider = ({ form, min }: Props) => {
  const { t } = useTranslation()

  const { control, getValues, setValue } = form

  const { numOfOptions, numOfSelectableOptions } = getValues()

  const max = numOfOptions - 1
  const disabled = max <= 1

  useEffect(() => {
    const [currentMin, currentMax] = numOfSelectableOptions
    if (disabled) {
      setValue('numOfSelectableOptions', [1, 1])
    } else if (currentMax > max) {
      setValue('numOfSelectableOptions', [currentMin > max ? max : currentMin, max])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numOfOptions])

  return (
    <Controller
      control={control}
      name="numOfSelectableOptions"
      render={({ field: { value, onChange } }) => {
        const displayedValue =
          value[0] === value[1] ? value[0] : `${value[0]} - ${value[1]}`

        return (
          <>
            <div className={globalStyles.text}>
              {`${t('createQuestionPage.fields.numOfVotes')} (${displayedValue})`}
            </div>
            <Segment basic>
              <RangeSlider
                graduated
                progress
                tooltip={false}
                min={min}
                max={max <= 2 ? 2 : max}
                step={1}
                disabled={disabled}
                renderMark={n => n}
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

export default NumOfSelectableOptionsSlider
