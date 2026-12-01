import type { GroupId } from './GroupId.ts'

/** Metadata describing a component group (a db/{group} module). */
export interface GroupMeta {
  id: GroupId
  name: string
  description: string
}
