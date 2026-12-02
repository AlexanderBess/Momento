import type { ServiceTheme } from './service'

declare module '#app' {
  interface PageMeta {
    service?: ServiceTheme
  }
}
