export const isDefined = (value?: string): boolean => Boolean(value)

export const isNotTooShort = (min: number) => (value: string): boolean =>
  value && value.length >= min

export const isNotTooLong = (max: number) => (value: string): boolean =>
  value && value.length <= max

export const doesNotContainAlphaChars = (isPassword?: boolean) => (value: string): boolean =>
  (isPassword && new RegExp(/^([a-zA-Z0-9_!@#$%-+=?]+)$/).test(value)) ||
  new RegExp(/^([a-zA-Z0-9_]+)$/).test(value)

export const isValidEmail = (value: string): boolean =>
  new RegExp(/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/).test(value)

export const isBeforeMaxDate = (maxDate: string) => (value: string): boolean =>
  new Date(value) < new Date(maxDate)
