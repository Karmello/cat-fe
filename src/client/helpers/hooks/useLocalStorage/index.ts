import { useState } from 'react'

export default (key: string) => {
  //
  const [value, setValue] = useState(() => {
    const item = window.localStorage.getItem(key)
    return item
  })

  const setItem = (value: string) => {
    setValue(value)
    window.localStorage.setItem(key, value)
  }

  return [value, setItem] as const
}
