import { en } from './en'
import { id } from './id'
import type { Lang } from './types'

export type { Lang }
export type Messages = typeof en

export const dictionaries: Record<Lang, Messages> = {
  en,
  id,
}

export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ''))
}
