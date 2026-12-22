import type {SerializableObject} from '@sanity/presentation-comlink'

export interface SharedStateStore<T extends SerializableObject = SerializableObject> {
  getState: () => T
  setState: (fn: (state: T) => T) => void
  subscribe: (listener: () => void) => () => void
}
