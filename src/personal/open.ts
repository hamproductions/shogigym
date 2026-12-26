import { createDirect } from '@/personal-sync/direct'
import { createAccount } from '@/personal-sync/pages'
import { collections } from './collections'
import { publicCopy } from './publicCopy'

const options = { app: 'shogigym', collections }
export const direct =
  import.meta.env.VITE_PERSONAL === '1' ? null : createDirect({ ...options, publicUrl: publicCopy, server: import.meta.env.VITE_PERSONAL_ORIGIN })
export const account = direct ?? createAccount(options)
