import { useDispatch } from 'react-redux'
import { Divider, Form } from 'semantic-ui-react'
import { Formik, FormikProps } from 'formik'

import { setFormState } from 'client/store/actions'
import { SectionContainer, QuestionsList, FluidMenu } from 'client/components'
import { useStoreData, useBrowseQuestionsContext, useSnackBar } from 'client/hooks'
import { isAccountFull } from 'client/hooks/useStoreData'
import { useGetQuestions } from 'client/api'
import { PageKey, BrowseQuestionsFormValues, FormName } from 'client/utils'

import Options from './options'
import Nav from './nav'
import { FORM_CONFIG } from './constants'

const BrowseQuestionsPage = () => {
  const { form } = useStoreData()
  const dispatch = useDispatch()
  const { activePage, setActivePage } = useBrowseQuestionsContext()
  const { displaySnackBar } = useSnackBar()

  const questions = useGetQuestions({
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const browseQuestionsForm = form[FormName.BrowseQuestionsForm]
  const filterByOtherUser = Boolean(browseQuestionsForm.userFilter)
  const showMenu = isAccountFull() && !filterByOtherUser

  const onPageNoChange = (pageNo: number) => {
    if (!questions.isLoading && !questions.isFetching) {
      setActivePage(pageNo)
    }
  }

  return (
    <>
      <SectionContainer name={PageKey.BrowseQuestionsPage}>
        <Formik
          initialValues={browseQuestionsForm}
          onSubmit={null}
          validateOnChange={false}
          validateOnBlur={false}
          enableReinitialize={true}
        >
          {(formikProps: FormikProps<BrowseQuestionsFormValues>) => {
            const { handleSubmit, values, dirty, setFieldValue } = formikProps

            const onSubmit = e => {
              if (dirty) {
                dispatch(setFormState(FormName.BrowseQuestionsForm, values))
              } else {
                if (!questions.data?.data?.length) {
                  setActivePage(1)
                }
                questions.refetch()
              }
              handleSubmit(e)
            }

            const visibleMenuItems = FORM_CONFIG.filter(({ label }) => label)

            return (
              <Form onSubmit={onSubmit}>
                <FluidMenu
                  menuItems={visibleMenuItems.map(({ label, icon }) => ({
                    label,
                    icon,
                    onClick: i => {
                      if (!questions.isFetching) {
                        setFieldValue('filter', visibleMenuItems[i].filter)
                        setActivePage(1)
                      }
                    },
                  }))}
                  activeItemIndex={visibleMenuItems.findIndex(
                    item => item.filter === values.filter
                  )}
                  hideMenu={!showMenu}
                >
                  <div style={{ maxWidth: 450, margin: '0 auto' }}>
                    <Options formikProps={formikProps} isLoading={questions.isFetching} />
                  </div>
                </FluidMenu>
              </Form>
            )
          }}
        </Formik>
        <Divider section />
        <Nav data={questions.data} onPageNoChange={onPageNoChange} />
      </SectionContainer>
      <Divider hidden section />
      <QuestionsList
        activePage={activePage}
        isLoading={questions.isFetching}
        data={questions.data?.data}
      />
    </>
  )
}

export default BrowseQuestionsPage
