import { useState, useSyncExternalStore } from 'react'
import { Flex, styled } from 'styled-system/jsx'
import { Button } from '@/app/ui/Button'
import { SettingRow } from '@/app/ui/Segmented'
import type { Lang } from '@/appearance/settings/types'
import type { Status } from '@/personal-sync'
import { account, direct } from './open'

function describe({ phase, done, total, waiting, staged, refused, lastSynced }: Status, lang: Lang) {
  const ja = lang === 'ja'
  const count = total ? ` (${done}/${total})` : ''
  const states = {
    checking: ja ? 'アカウントと照合中' : 'Checking for changes',
    sending: (ja ? '送信中' : 'Sending') + count,
    receiving: (ja ? '受信中' : 'Receiving') + count,
    offline: ja ? 'オフライン' : 'Offline',
    'signed-out': ja ? 'ログインが必要です' : 'Sign in to sync',
    full: ja ? '空き容量が足りません' : 'Storage is full',
    failed: ja ? '同期できませんでした' : 'Sync failed',
    idle: lastSynced ? '' : ja ? 'まだ同期していません' : 'No sync yet',
  }
  const lines = [states[phase]]
  if (lastSynced) {
    const date = new Date(lastSynced).toLocaleString(lang, { dateStyle: 'short', timeStyle: 'short' })
    lines.push(ja ? `最終同期 ${date}` : `Last sync ${date}`)
  }
  if (waiting) lines.push(ja ? `未送信 ${waiting}件` : `${waiting} waiting to send`)
  if (refused) lines.push(ja ? `${refused}件を保存できませんでした` : `${refused} could not be saved`)
  if (staged)
    lines.push(ja ? `次回の起動時に${staged}件を反映します` : `${staged} ${staged === 1 ? 'change' : 'changes'} will appear next time you open the app`)
  return lines.filter(Boolean).join(' · ')
}

export default function AccountStatus({ lang }: { lang: Lang }) {
  const { sync } = account
  const status = useSyncExternalStore(sync.subscribe, sync.getStatus, sync.getStatus)
  const [failed, setFailed] = useState(false)
  const ja = lang === 'ja'
  const signedOut = status.phase === 'signed-out'
  const client = direct
  if (client && (signedOut || !client.isConnected())) {
    return (
      <Flex direction="column" align="start" gap="1" py="2.5" borderTop="1px solid {colors.border}">
        <Button variant="ghost" minH="11" h="auto" py="2" whiteSpace="normal" onClick={() => void client.connect().catch(() => setFailed(true))}>
          {ja ? 'アカウントと同期' : 'Sync with my account'}
        </Button>
        {failed && (
          <styled.p role="status">
            {ja ? 'このブラウザで保存を許可してから、もう一度お試しください。' : 'Allow storage in this browser and try again.'}
          </styled.p>
        )}
      </Flex>
    )
  }
  const busy = ['sending', 'receiving', 'checking'].includes(status.phase)
  return (
    <SettingRow label={ja ? '学習記録の同期' : 'Sync progress'} alignTop>
      <Flex direction="column" gap="1">
        <styled.p role="status" aria-atomic="true" overflowWrap="anywhere">
          {describe(status, lang)}
        </styled.p>
        <Flex align="center" wrap="wrap" gap="3">
          {!signedOut && (
            <Button minH="11" disabled={busy} onClick={() => void sync.syncNow()}>
              {ja ? '今すぐ同期' : 'Sync now'}
            </Button>
          )}
          {!client && (
            <styled.a
              href={signedOut ? `/auth/login?to=${encodeURIComponent(window.location.pathname)}` : '/account/'}
              display="inline-flex"
              alignItems="center"
              minH="11"
              color="fg.default"
              textDecoration="underline"
              _focusVisible={{ outline: '2px solid {colors.focus}', outlineOffset: '2px' }}
            >
              {signedOut ? (ja ? 'ログイン' : 'Sign in') : ja ? 'アカウント' : 'Account'}
            </styled.a>
          )}
        </Flex>
      </Flex>
    </SettingRow>
  )
}
