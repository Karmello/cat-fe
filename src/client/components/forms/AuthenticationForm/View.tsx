import React from 'react'
import { Form, Button, Loader, Message } from 'semantic-ui-react'

import dict from 'client/components/dictionary'

export default ({ formValues, authFormAsyncErrMsg, isAppLoading, handleChange, handleSubmit }) => (
  <>
    <Loader indeterminate active={isAppLoading}>
      {dict.submitting}
    </Loader>
    {authFormAsyncErrMsg && <Message error floating size="mini" content={authFormAsyncErrMsg} />}
    <Form onSubmit={handleSubmit} error={authFormAsyncErrMsg}>
      <Form.Input
        name="username"
        label={dict.username}
        value={formValues.username}
        onChange={handleChange}
        disabled={isAppLoading}
      />
      <Form.Input
        name="password"
        label={dict.password}
        value={formValues.password}
        onChange={handleChange}
        type="password"
        disabled={isAppLoading}
      />
      <Button type="submit" color="blue" disabled={isAppLoading}>
        {dict.submit}
      </Button>
    </Form>
  </>
)
