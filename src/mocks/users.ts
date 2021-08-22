import { Sex } from 'shared/utils/index'

export const newUserMock = {
  email: 'nogakamil@gmail.com',
  username: 'Karmello',
  password: 'thisismysuperstrongpassword',
  dateOfBirth: '1984-09-24',
  country: 'PL',
  sex: 'M' as Sex,
  config: {
    registeredAt: 1566462725620,
    confirmed: true,
  },
}

export const dbUserMock = {
  _id: '123412341234123412341234',
  email: 'nogakamil@gmail.com',
  username: 'Karmello',
  password: 'thisismysuperstrongpassword',
  dateOfBirth: '1984-09-24',
  country: 'PL',
  sex: 'M' as Sex,
  config: {
    registeredAt: 1566462725620,
    confirmed: true,
  },
}
