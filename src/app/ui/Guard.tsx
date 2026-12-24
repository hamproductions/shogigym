import { Component, type ReactNode } from 'react'

type GuardProps = { children: ReactNode; instead?: (reset: () => void) => ReactNode; onError?: (error: unknown) => void }

export class Guard extends Component<GuardProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.warn('part of the page not shown', error)
    this.props.onError?.(error)
  }

  reset = () => this.setState({ failed: false })

  render() {
    return this.state.failed ? (this.props.instead?.(this.reset) ?? null) : this.props.children
  }
}
