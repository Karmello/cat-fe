import styles from './app-form-input.module.scss'

type AppFormInputProps = {
  placeholder?: string
  maxLength?: number
  autoComplete?: string
  spellCheck?: boolean
}

const AppFormInput = (props: AppFormInputProps) => {
  return <input className={styles.input} {...props} />
}

export default AppFormInput
