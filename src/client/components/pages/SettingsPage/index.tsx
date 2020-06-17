import React from 'react'
import values from 'lodash/values'

import { PageTabs, FormLayout } from 'client/components/index'
import dict from './dictionary'

const SettingsPage = () => {
  //
  const { title, subheader } = dict.personalDetailsForm

  return (
    <PageTabs tabs={values(dict.tabs)} numOfPages={0} showContent={true}>
      <div>
        <FormLayout title={title} subheader={subheader}>
          <div></div>
          <div></div>
        </FormLayout>
      </div>
      <div></div>
    </PageTabs>
  )
}

export default SettingsPage
