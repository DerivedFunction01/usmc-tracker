import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "../ui";

/** The route's error boundary: a view that throws stands replaced
 * by its recovery face until the route changes or the operator
 * returns home. */
export class RouteErrorBoundary extends Component<
  { routeKey: string; children: ReactNode; onRecover: () => void },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    void error;
    void info;
  }

  componentDidUpdate(prevProps: { routeKey: string }) {
    if (prevProps.routeKey !== this.props.routeKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (this.state.error) {
      return (
        <section role="alert" data-testid="route-error-boundary">
          <h2 className="ui-view-title">View could not render</h2>
          <p className="ui-muted">{this.state.error.message}</p>
          <Button
            variant="primary"
            onClick={() => {
              this.setState({ error: null });
              this.props.onRecover();
            }}
          >
            Return to Home
          </Button>
        </section>
      );
    }
    return this.props.children;
  }
}
