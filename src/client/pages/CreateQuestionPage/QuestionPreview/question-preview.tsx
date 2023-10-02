import values from 'lodash/values'

import { IQuestion, QuestionType } from 'atw-shared/utils'
import { CreateQuestionFormValues } from 'client/utils'
import { Divider, Segment } from 'client/semantic-imports'

import TitleBox from 'client/components/Question/TitleBox/title-box'
import SubmitForm from 'client/components/Question/SubmitForm/submit-form'

import styles from './question-preview.module.scss'

type Props = {
  formValues: CreateQuestionFormValues
}

const QuestionPreview = ({ formValues }: Props) => {
  const {
    type,
    categories,
    text,
    options,
    numOfSelectableOptions,
    rangeOfSelectableOptions,
    canBeReanswered,
  } = formValues

  const [min, max] = rangeOfSelectableOptions

  const question = {
    type,
    createdAt: Date.now(),
    categories,
    text,
    options: values(options).filter(o => o),
    selectableOptions:
      type === QuestionType.MultiChoiceRange
        ? { range: { min, max } }
        : { exact: numOfSelectableOptions },
    canBeReanswered,
  } as IQuestion

  return (
    <div className={styles.container}>
      <TitleBox question={question} questionsData={{ count: 1, data: [question] }} />
      <Divider hidden section />
      <Segment basic>
        <SubmitForm
          question={question}
          isFetchingQuestion={false}
          isCreatingAnswer={false}
          isUpdatingAnswer={false}
          isInReanswerMode={false}
          setIsInReanswerMode={null}
          onSubmit={null}
          isSubmitting={false}
          setIsSubmitting={null}
          previewMode
        />
      </Segment>
    </div>
  )
}

export default QuestionPreview
