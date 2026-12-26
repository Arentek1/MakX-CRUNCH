import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    let readable = 'Something unexpected happened. Please refresh the page and try again.';
    if (error.message.includes('permission-denied') || error.message.includes('insufficient permissions')) {
      readable = 'You do not have permission to perform that action. Sign in with the brand owner account if you are trying to manage content.';
    } else if (error.message.includes('Quota exceeded')) {
      readable = 'Daily cloud database quota has been reached. Please try again after quota resets.';
    }
    return { hasError: true, message: readable };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Uncaught application error:', error, info);
  }

  private handleReload = () => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0B0D] text-[#F5F5F2] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#141418] border border-[#26262E] rounded-xl p-8 text-center">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#F6C90E] mb-3">
              MakX CRUNCH
            </h1>
            <p className="text-sm text-[#A8A8B3] leading-relaxed mb-6">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-5 py-2.5 text-sm font-semibold text-[#0B0B0D] bg-[#F6C90E] hover:bg-[#FFDA3D] rounded-lg transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
