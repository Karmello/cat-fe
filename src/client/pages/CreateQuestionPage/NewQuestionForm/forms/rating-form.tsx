import { useLayoutEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import times from 'lodash/times'

import { MAX_NUM_OF_QUESTION_OPTIONS, QuestionType } from 'atw-shared/utils'
import { Divider } from 'client/semantic-imports'

import NumOfOptionsSlider from '../fields/num-of-options-slider'
import CanBeReansweredCheckbox from '../fields/can-be-reanswered-checkbox'

const RatingForm = () => {
  const { watch, setValue } = useFormContext()

  const type = watch('type')
  const numOfOptions = watch('numOfOptions')

  useLayoutEffect(() => {
    if (type === QuestionType.Rating) {
      times(MAX_NUM_OF_QUESTION_OPTIONS, (i: number) => {
        setValue(
          `options.${i + 1}` as never,
          (i + 1 <= numOfOptions ? i + 1 : '') as never
        )
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [numOfOptions])

  if (type !== QuestionType.Rating) {
    return null
  }

  return (
    <>
      <NumOfOptionsSlider />
      <Divider section />
      <CanBeReansweredCheckbox />
    </>
  )
}

export default RatingForm
