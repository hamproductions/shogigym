import { useEffect, useState } from 'react'
import { styled } from 'styled-system/jsx'
import { StatusPage } from './StatusPage'
import { StatusDetails, StatusSummary, StatusText, statusAction, useDocumentEnglish } from './status'

const CRASHED = 'joseki-practice:crashed-at'
const AGAIN_WITHIN = 120_000

const notLoaded = (message: string) => /dynamically imported module|module script|Unable to preload|Failed to fetch|Load failed/i.test(message)

function crashedBefore() {
  try {
    return Date.now() - Number(sessionStorage.getItem(CRASHED) ?? 0) < AGAIN_WITHIN
  } catch {
    return false
  }
}

function resetGame() {
  try {
    localStorage.removeItem('joseki-practice:session:v2')
  } catch (problem) {
    console.warn('session not cleared', problem)
  }
  location.reload()
}

const words = {
  ja: {
    crashed: ['画面が止まりました', '読み込み直すと、続きから始められます。'],
    again: ['また画面が止まりました', '下の「開いている対局をリセット」を押すと、最初の画面から始められます。'],
    notLoaded: ['ページを読み込めませんでした', '通信を確認して、読み込み直してください。'],
    reload: '読み込み直す',
    home: '最初の画面へ',
    options: '復旧オプション',
    explain: '開いている対局だけを消します。設定、学習の記録、保存した棋譜は残ります。',
    reset: '開いている対局をリセット',
    details: 'エラーの詳細',
  },
  en: {
    crashed: ['The page stopped working', 'Reload it to go on where you were.'],
    again: ['The page stopped again', 'Press "Reset the open game" below to start from the first screen.'],
    notLoaded: ['This page could not be loaded', 'Check your connection and reload.'],
    reload: 'Reload',
    home: 'Go to the first screen',
    options: 'Recovery options',
    explain: 'Only the open game is removed. Your settings, your progress and your saved games stay.',
    reset: 'Reset the open game',
    details: 'Error details',
  },
}

export function Recovery({ message }: { message: string }) {
  const text = words[useDocumentEnglish() ? 'en' : 'ja']
  const [again] = useState(() => typeof window !== 'undefined' && !notLoaded(message) && crashedBefore())
  useEffect(() => {
    if (notLoaded(message)) return
    try {
      sessionStorage.setItem(CRASHED, String(Date.now()))
    } catch (problem) {
      console.warn('crash not remembered', problem)
    }
  }, [message])
  const [title, advice] = notLoaded(message) ? text.notLoaded : again ? text.again : text.crashed
  return (
    <StatusPage title={title}>
      <StatusText>{advice}</StatusText>
      <styled.button {...statusAction} bg="accent" color="accent.contrast" onClick={() => location.reload()}>
        {text.reload}
      </styled.button>
      {notLoaded(message) && (
        <styled.a {...statusAction} ml="2" bg="surface.2" color="fg.default" href={import.meta.env.BASE_URL}>
          {text.home}
        </styled.a>
      )}
      <StatusDetails open={again || undefined}>
        <StatusSummary>{text.options}</StatusSummary>
        <StatusText mt="3">{text.explain}</StatusText>
        <styled.button {...statusAction} bg="surface.2" color="fg.default" onClick={resetGame}>
          {text.reset}
        </styled.button>
      </StatusDetails>
      <StatusDetails>
        <StatusSummary>{text.details}</StatusSummary>
        <styled.pre mt="3" whiteSpace="pre-wrap" overflowWrap="anywhere" fontSize="xs">
          {message}
        </styled.pre>
      </StatusDetails>
    </StatusPage>
  )
}
