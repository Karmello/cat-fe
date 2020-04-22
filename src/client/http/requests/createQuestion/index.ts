import axios from 'client/http'

import { T_QuestionModel, ApiUrlPath } from 'utils/index'

export default (body: T_QuestionModel) => axios.post(ApiUrlPath.CreateQuestion, body)
