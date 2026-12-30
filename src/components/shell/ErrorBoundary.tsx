import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '../ui/Button';
import { ErrorBanner } from '../ui/Feedback';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Unexpected tool error' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    void error;
    void info;
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="stack-md">
          <ErrorBanner message={`This tool encountered an error: ${this.state.message}`} />
          <div>
            <Button onClick={() => this.setState({ hasError: false, message: '' })}>
              Reload Tool
            </Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
