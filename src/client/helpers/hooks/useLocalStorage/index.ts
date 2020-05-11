import { useState } from 'react'

export default (key: string) => {
  //
  const [value, setValue] = useState(() => {
    const item = window.localStorage.getItem(key)
    return JSON.parse(item)
  })

  const setItem = (value: string) => {
    if (!value) {
      setValue(null)
      window.localStorage.removeItem(key)
    } else {
      setValue(value)
      window.localStorage.setItem(key, value)
    }
  }

  return [value, setItem] as const
}
