import { useFormContext } from 'react-hook-form'

import { QuestionType } from 'atw-shared/utils'
import { Divider } from 'client/semantic-imports'

import NumOfOptionsSlider from '../fields/num-of-options-slider'
import MultiChoiceRadio from '../fields/multi-choice-radio'
import NumOfSelectableOptionsSlider from '../fields/num-of-selectable-options-slider'
import RangeOfSelectableOptionsSlider from '../fields/range-of-selectable-options-slider'
import CanBeReansweredCheckbox from '../fields/can-be-reanswered-checkbox'
import OptionInputs from '../fields/option-inputs'
import { useLayoutEffect } from 'react'

type Props = {
  isCreatingQuestion: boolean
}

const RankingForm = ({ isCreatingQuestion }: Props) => {
  const { watch, setValue } = useFormContext()

  const type = watch('type')
  const multiChoice = watch('multiChoice')
  const exactNumOfSelectableOptions = watch('exactNumOfSelectableOptions')
  const numOfOptions = watch('numOfOptions')
  const numOfSelectableOptions = watch('numOfSelectableOptions')
  const rangeOfSelectableOptions = watch('rangeOfSelectableOptions')

  useLayoutEffect(() => {
    if (type === QuestionType.Ranking) {
      if (multiChoice) {
        if (exactNumOfSelectableOptions) {
          if (numOfOptions <= 2) {
            setValue('exactNumOfSelectableOptions', false)
          } else if (numOfOptions === 3) {
            setValue('numOfSelectableOptions', 2)
          }

          if (numOfSelectableOptions < 2) {
            setValue('numOfSelectableOptions', 2)
          } else if (numOfSelectableOptions >= numOfOptions) {
            setValue('numOfSelectableOptions', numOfOptions - 1)
          }
        } else {
          if (rangeOfSelectableOptions[1] > numOfOptions) {
            setValue('rangeOfSelectableOptions', [
              rangeOfSelectableOptions[0] >= numOfOptions
                ? numOfOptions - 1
                : rangeOfSelectableOptions[0],
              numOfOptions,
            ])
          }
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numOfOptions, multiChoice, exactNumOfSelectableOptions])

  if (type !== QuestionType.Ranking) {
    return null
  }

  return (
    <>
      <NumOfOptionsSlider />
      <Divider section />
      <MultiChoiceRadio />
      {multiChoice ? (
        <>
          <Divider section />
          {exactNumOfSelectableOptions ? (
            <NumOfSelectableOptionsSlider />
          ) : (
            <RangeOfSelectableOptionsSlider />
          )}
        </>
      ) : null}
      <Divider section />
      <CanBeReansweredCheckbox />
      <Divider section />
      <Divider hidden />
      <OptionInputs isLoading={isCreatingQuestion} />
    </>
  )
}

export default RankingForm
