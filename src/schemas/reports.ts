import { z } from 'zod'

export const report = z.object({
  id: z.number('Report ID must be a number'),
  name: z.string('Report name must be a string'),
  size: z.string('Report size must be a string'),
  type: z.string('Report type must be a string'),
  date: z.string('Report date must be a string'),
})

export type Report = z.infer<typeof report>
