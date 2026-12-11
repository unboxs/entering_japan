import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/** 全局错误边界：渲染异常时展示兜底提示，避免整页白屏 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Atlas render error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            fontFamily: 'system-ui, sans-serif',
            color: '#33524e',
            background: '#f3ecd9',
          }}
        >
          <h1>地図の表示に問題が発生しました / Something went wrong</h1>
          <button type="button" onClick={() => window.location.reload()}>
            再読み込み / Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
