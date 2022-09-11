import { useTranslation } from 'react-i18next'
import { useForm, Controller } from 'react-hook-form'
import { Divider, Button, Form, Segment, Header } from 'semantic-ui-react'
import values from 'lodash/values'

import { CreateQuestionFormValues } from 'client/utils'
import { useAppForm } from 'client/hooks'

import { useContext } from './context'

type Props = {
  handleCreateQuestion: () => void
  newQuestionValues: CreateQuestionFormValues
}

const PreviewForm = ({ handleCreateQuestion, newQuestionValues }: Props) => {
  const { t } = useTranslation()
  const { currentViewNum, setCurrentViewNum } = useContext()
  const { getSubmitQuestionInitialValues } = useAppForm()

  if (currentViewNum !== 2) return null

  const defaultValues = getSubmitQuestionInitialValues()

  const { control } = useForm({
    mode: 'onChange',
    defaultValues,
  })

  const onGoBack = () => {
    setCurrentViewNum(1)
    window.scrollTo(0, 0)
  }

  const {
    text,
    answers,
    options: { multipleChoice, maxSelectable },
  } = newQuestionValues

  return (
    <div style={{ maxWidth: '450px', margin: ' 0 auto' }}>
      <Segment basic>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <Header as="h5">
              <Header style={{ fontStyle: 'italic' }}>{text}</Header>
            </Header>
          </div>
        </div>
        <Divider section />
        <Controller
          control={control}
          name="votes"
          render={({ field: { value: votes, onChange } }) => {
            return (
              <>
                {values(answers).map((answer, i) => {
                  const onClick = () => {
                    if (!multipleChoice) {
                      Object.keys(votes).forEach(key => {
                        votes[key] = false
                      })
                      votes[i] = true
                    } else {
                      if (!votes[i]) {
                        const selectedCount = values(votes).filter(
                          selected => selected
                        ).length
                        if (selectedCount < maxSelectable) {
                          votes[i] = !votes[i]
                        }
                      } else {
                        votes[i] = !votes[i]
                      }
                    }
                    onChange({ target: { value: votes } })
                  }

                  return (
                    <div
                      key={i}
                      style={{
                        marginBottom: i < values(answers).length - 1 ? '10px' : '0',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <Form.Checkbox
                          value={i}
                          checked={Boolean(votes[i])}
                          radio={!multipleChoice}
                          onClick={onClick}
                        />
                        <label
                          style={{
                            cursor: 'pointer',
                            lineHeight: '22px',
                            marginLeft: 15,
                          }}
                          onClick={onClick}
                        >
                          <b>
                            <i>{answer}</i>
                          </b>
                        </label>
                      </div>
                    </div>
                  )
                })}
              </>
            )
          }}
        />
        <Divider section />
        <Button.Group floated="right">
          <Button basic color="blue" onClick={onGoBack}>
            {t('createQuestionPage.buttons.back')}
          </Button>
          <Button color="blue" onClick={handleCreateQuestion}>
            {t('createQuestionPage.buttons.create')}
          </Button>
        </Button.Group>
      </Segment>
    </div>
  )
}

export default PreviewForm
