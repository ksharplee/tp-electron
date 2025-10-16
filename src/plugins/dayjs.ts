import dayjs from 'dayjs'
import quarterOfYear from 'dayjs/plugin/quarterOfYear'
import type { Shortcuts } from 'naive-ui/es/date-picker/src/interface'

declare module 'dayjs' {
  interface Dayjs {
    toDefaultFormat(): string
    toDateTimeFormat(): string
  }
}

dayjs.prototype.toDefaultFormat = function () {
  return this.format('YYYY-MM-DD')
}

dayjs.prototype.toDateTimeFormat = function () {
  return this.format('YYYY-MM-DD HH:mm:ss')
}

dayjs.extend(quarterOfYear)

export const TODAY = dayjs()
export const YESTERDAY = dayjs().subtract(1, 'day')
// const thisMonday = dayjs().startOf('week').add(1, 'day')
export const LAST_MONDAY = dayjs().startOf('week').subtract(1, 'week').add(1, 'day')
export const FIRST_DAY_THIS_MONTH = dayjs().startOf('month')
export const ONE_MONTH_AGO = dayjs().subtract(1, 'month')
export const ONE_WEEK_AGO = dayjs().subtract(1, 'week')
export const ONE_MONTH_LATER = dayjs().add(1, 'month')
export const THREE_MONTHS_AGO = dayjs().subtract(3, 'month')
export const ONE_WEEK_AGO_START = dayjs().startOf('week').subtract(1, 'week').add(1, 'day')
export const ONE_WEEK_AGO_END = ONE_WEEK_AGO_START.add(6, 'day').endOf('day')
export const SEVEN_DAYS_AGO = dayjs().subtract(7, 'day')

export default dayjs

// export const shortcuts = {
//   '昨天': [yesterday.toDateTimeFormat(), yesterday.toDateTimeFormat()],
//   '上周': [
//     lastMonday.toDefaultFormat(),
//     lastMonday.add(6, 'day').toDefaultFormat(),
//   ],
//   // 本周: [
//   //   thisMonday.toDefaultFormat(),
//   //   today.toDefaultFormat(),
//   // ],
//   '本月': [firstDayThisMonth.toDefaultFormat(), today.toDefaultFormat()],
//   '上个月': [
//     today.subtract(1, 'month').startOf('month').toDefaultFormat(),
//     today.subtract(1, 'month').endOf('month').toDefaultFormat(),
//   ],
//   '最近一个月': [
//     oneMonthAgo.toDefaultFormat(),
//     today.toDefaultFormat()
//   ],
//   '最近三个月': [
//     threeMonthAgo.toDefaultFormat(),
//     today.toDefaultFormat()
//   ],
//   // 本季度: [
//   //   dayjs().startOf('quarter').toDefaultFormat(),
//   //   dayjs().toDefaultFormat(),
//   // ],
//   // 本年: [
//   //   dayjs().startOf('year').toDefaultFormat(),
//   //   dayjs().toDefaultFormat(),
//   // ],
// } as unknown as Shortcuts

export const shortcuts = {
  '昨天': [YESTERDAY.startOf('day').valueOf(), YESTERDAY.endOf('day').valueOf()],
  '今天': [TODAY.startOf('day').valueOf(), TODAY.endOf('day').valueOf()],
  '上周': [
    LAST_MONDAY.startOf('day').valueOf(),
    LAST_MONDAY.add(6, 'day').endOf('day').valueOf(),
  ],
  '本月': [FIRST_DAY_THIS_MONTH.startOf('day').valueOf(), TODAY.valueOf()],
  '上个月': [
    TODAY.subtract(1, 'month').startOf('month').startOf('day').valueOf(),
    TODAY.subtract(1, 'month').endOf('month').endOf('day').valueOf(),
  ],
  '最近一个月': [
    ONE_MONTH_AGO.startOf('day').valueOf(),
    TODAY.valueOf()
  ],
  '最近三个月': [
    THREE_MONTHS_AGO.startOf('day').valueOf(),
    TODAY.valueOf()
  ],
} as unknown as Shortcuts
export const disableFuture = (v: number) => {
  return dayjs(v).isAfter(dayjs())
}
