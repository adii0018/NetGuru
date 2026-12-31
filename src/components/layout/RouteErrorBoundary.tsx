import { AlertTriangle, Home, RotateCw } from "lucide-react";
import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  silent?: boolean;
}

interface State {
  hasError: boolean;
}

export class RouteErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error("Boundary caught error:", error, info);
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (this.props.silent) {
      return null;
    }

    return (
      <section className="mx-auto flex min-h-[60vh] max-w-[540px] flex-col items-center justify-center px-6 py-20 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--card)] text-[var(--accent)]">
          <AlertTriangle className="h-5 w-5" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Unable to load this section
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
          Check your internet connection and retry, or return to the NetGuru home page.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
          >
            <RotateCw className="h-4 w-4" />
            <span>Reload Page</span>
          </button>
          <a
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
          >
            <Home className="h-4 w-4" />
            <span>Go Home</span>
          </a>
        </div>
      </section>
    );
  }
}
