import { UserStat } from './BestRow'
import { SelectOption } from './BestSelect'

export const SORT_METHODS = {
  [SelectOption.MOST_CORRECT_ANSWERS]: (a: UserStat, b: UserStat) =>
    b.answeredCorrectCount - a.answeredCorrectCount,
  [SelectOption.TOP_CORRECTNESS]: (a: UserStat, b: UserStat) =>
    b.answeredCorrectCount / b.answeredCount - a.answeredCorrectCount / a.answeredCount,
  [SelectOption.MOST_ANSWERS]: (a: UserStat, b: UserStat) =>
    b.answeredCount - a.answeredCount,
}

export const FILTER_METHODS = {
  [SelectOption.MOST_CORRECT_ANSWERS]: (item: UserStat) => item.answeredCorrectCount,
  [SelectOption.TOP_CORRECTNESS]: (item: UserStat) => item.answeredCorrectCount,
  [SelectOption.MOST_ANSWERS]: (item: UserStat) => item.answeredCount,
}
