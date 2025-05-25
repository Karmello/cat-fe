import { ReactNode } from 'react'

type AppFormProps = {
  children: ReactNode[]
  onSubmit?: () => void
}

const AppForm = (props: AppFormProps) => {
  const { children, onSubmit } = props

  const filteredChildren = children.filter(child => child)

  return null
}

export default AppForm
