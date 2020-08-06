import React from 'react'
import { Form, Button, Loader, Message } from 'semantic-ui-react'

import {
  USERNAME_MIN_LENGTH,
  USERNAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PASSWORD_MAX_LENGTH,
  USER_MIN_AGE,
  DOB_FORMAT_PATTERN,
  COUNTRIES,
  IUser,
} from 'shared/utils/index'

import dict from 'client/components/dictionary'

export default ({
  isNew,
  formValues,
  authFormAsyncErrMsg,
  isAppLoading,
  handleChange,
  handleSubmit,
}) => (
  <>
    <Loader indeterminate active={isAppLoading}>
      {dict.submitting}
    </Loader>
    {authFormAsyncErrMsg && <Message error floating size="mini" content={authFormAsyncErrMsg} />}
    <Form onSubmit={handleSubmit} error={authFormAsyncErrMsg}>
      <Form.Input
        name="email"
        label={dict.email}
        value={formValues.email}
        onChange={handleChange}
        disabled={isAppLoading}
      />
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
