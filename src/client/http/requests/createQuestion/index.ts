import axios from 'client/http'

import { T_QuestionModel } from 'utils/index'

export default (body: T_QuestionModel) => axios.post('/question', body)
