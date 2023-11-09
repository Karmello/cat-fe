import values from 'lodash/values'

import { IQuestion } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { AppDivider } from 'client/ui-building-blocks'
import { useAppContext } from 'client/hooks'

import TitleBox from 'client/components/Question/TitleBox/title-box'
import SubmitForm from 'client/components/Question/SubmitForm/submit-form'

type Props = {
  formValues: CreateQuestionFormValues
}

const QuestionPreview = ({ formValues }: Props) => {
  const { authUser } = useAppContext()

  const { categories, text, options } = formValues

  const question = {
    creatorId: authUser?._id,
    createdAt: Date.now(),
    categories,
    text,
    options: values(options).filter(o => o),
  } as IQuestion

  return (
    <>
      <TitleBox question={question} questionsData={{ count: 1, data: [question] }} />
      <AppDivider size="large" />
      <SubmitForm
        question={question}
        isFetchingQuestion={false}
        isCreatingAnswer={false}
        isUpdatingAnswer={false}
        isInReanswerMode={false}
        setIsInReanswerMode={null}
        onSubmit={null}
        isSubmitting={false}
        previewMode
      />
    </>
  )
}

export default QuestionPreview
