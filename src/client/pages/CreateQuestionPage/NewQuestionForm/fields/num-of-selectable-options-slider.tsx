import { Controller, UseFormReturn } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import Slider from 'rsuite/cjs/Slider/Slider'

import { CreateQuestionFormValues } from 'client/utils'
import { Segment, Divider } from 'client/semantic-imports'

import RenderMark from '../render-mark'
import globalStyles from 'client/styles/globals.module.scss'
import NumOfSelectableOptionsRadio from './num-of-selectable-options-radio'

type Props = {
  form: UseFormReturn<CreateQuestionFormValues>
}

const NumOfSelectableOptionsSlider = ({ form }: Props) => {
  const { t } = useTranslation()

  const { control, watch } = form

  const numOfOptions = watch('numOfOptions')
  const multiChoice = watch('multiChoice')
  const exactNumOfSelectableOptions = watch('exactNumOfSelectableOptions')
  const numOfSelectableOptions = watch('numOfSelectableOptions')

  const min = multiChoice ? 2 : 1
  const max = multiChoice ? numOfOptions - 1 : 1

  const hideSlider = numOfOptions === 3 && multiChoice && exactNumOfSelectableOptions

  return (
    <>
      <div className={globalStyles.text}>
        {`${t(
          'createQuestionPage.fields.numOfSelectableOptions'
        )} (${numOfSelectableOptions})`}
      </div>
      <Divider hidden />
      <NumOfSelectableOptionsRadio form={form} />
      {!hideSlider ? (
        <Segment basic>
          <Controller
            control={control}
            name="numOfSelectableOptions"
            render={({ field: { value, onChange } }) => {
              return (
                <Slider
                  graduated
                  tooltip={false}
                  renderMark={n => <RenderMark n={n} value={numOfSelectableOptions} />}
                  step={1}
                  min={min}
                  max={max}
                  value={value}
                  onChange={onChange}
                />
              )
            }}
          />
        </Segment>
      ) : null}
    </>
  )
}

export default NumOfSelectableOptionsSlider
