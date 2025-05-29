import { TFunction } from 'i18next'
import keys from 'lodash/keys'
import values from 'lodash/values'

import { IUser, AccountStatus } from 'cat-shared/utils'
import { ApiErrors, CreateQuestionFormValues } from 'client/utils'

export const getAccountStatus = (user: IUser): AccountStatus => {
  let accountStatus = AccountStatus.UNKNOWN

  if (user) {
    accountStatus = AccountStatus.CREATED
    if (user.config.confirmed) {
      accountStatus = AccountStatus.CONFIRMED
      if (user.config.payment) {
        accountStatus = AccountStatus.PAID
        if (user.config.payment.type === AccountStatus.FREE) {
          accountStatus = AccountStatus.FREE
        }
      }
    }
  }

  return accountStatus
}

export const parseApiErrors = (
  errors: ApiErrors,
  t: TFunction
): Record<string, string> => {
  const parsed = {}
  keys(errors).forEach(
    key =>
      (parsed[String(key)] = t('apiValidationErrors', { returnObjects: true })[
        errors[key].message
      ])
  )
  return parsed
}

export const createQuestionFormValuesToBody = (formValues: CreateQuestionFormValues) => {
  const { type, category, text, options, correctOptions, explanation } = formValues

  return {
    type,
    category,
    text,
    options: values(options).filter(o => o),
    correctOptions,
    explanation,
  }
}
