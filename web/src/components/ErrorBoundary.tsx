import * as React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-lab-bg flex items-center justify-center p-4">
          <div className="bg-lab-card p-12 rounded-[3rem] shadow-2xl border border-white/20 max-w-md w-full text-center space-y-6">
            <h2 className="text-2xl font-black text-red-600">Something went wrong</h2>
            <p className="text-lab-muted font-medium">
              {this.state.error?.message || 'An unexpected error occurred.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-lab-sidebar text-white py-3 px-8 rounded-2xl font-bold hover:bg-lab-sidebar-active transition-all"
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
