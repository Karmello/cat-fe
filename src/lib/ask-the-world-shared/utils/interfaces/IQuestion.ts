import IAnswer from './IAnswer'

interface IQuestion {
<<<<<<< HEAD
  _id: any
  userId: any
  no: number
  timestamp: number
  text: string
  answers: IAnswer[]
=======
  _id: any;
  userId: any;
  no: number;
  timestamp: number;
  text: string;
  answers: IAnswer[];
>>>>>>> bfb3debf7273da7ed4caf2fb3fdd5468d1c1ade0
  options: {
    multipleChoice: boolean
  }
  answeredTimes: number
}

export default IQuestion
