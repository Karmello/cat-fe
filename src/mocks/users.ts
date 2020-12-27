import { Sex } from 'shared/utils/index'

export const newUserMock = {
  active: true,
  email: 'nogakamil@gmail.com',
  username: 'Karmello',
  password: 'thisismysuperstrongpassword',
  dateOfBirth: '1984-09-24',
  country: 'PL',
  sex: 'M' as Sex,
}

export const dbUserMock = {
  _id: '123412341234123412341234',
  active: true,
  email: 'nogakamil@gmail.com',
  username: 'Karmello',
  password: 'thisismysuperstrongpassword',
  dateOfBirth: '1984-09-24',
  country: 'PL',
  sex: 'M' as Sex,
  timestamp: 1566462725620,
}
