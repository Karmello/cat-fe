import { useState } from 'react'

import { IQuestion } from 'cat-shared/utils'
import { AppButton } from 'client/ui-building-blocks'
import { useCreateQuestion } from 'client/api'

import { useDeleteProposedQuestions } from '../../api'

type Props = {
  question: IQuestion
  disabled: boolean
  onSuccess: () => void
}

export const AcceptButton = ({ question, disabled, onSuccess }: Props) => {
  const [loading, setLoading] = useState<boolean>(false)

  const { mutateAsync: createQuestion } = useCreateQuestion()

  const { mutateAsync: deleteProposedQuestions } = useDeleteProposedQuestions()

  const onAcceptBtnClick = async () => {
    setLoading(true)
    await createQuestion(question)
    await deleteProposedQuestions({ questionIds: [question._id.toString()] })
    setLoading(false)
    onSuccess()
  }

  return (
    <AppButton
      variant="success"
      text="Accept"
      onClick={onAcceptBtnClick}
      loading={loading}
      disabled={disabled}
    />
  )
}
