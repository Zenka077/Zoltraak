interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({
  icon = '📭',
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-slate-100 mb-2">{title}</h3>
      {description && <p className="text-slate-400 mb-6 max-w-md text-center">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}

interface ErrorStateProps {
  icon?: string;
  title?: string;
  message: string;
  action?: React.ReactNode;
}

export function ErrorState({
  icon = '⚠️',
  title = 'Something went wrong',
  message,
  action,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-slate-100 mb-2">{title}</h3>
      <p className="text-slate-400 mb-6 max-w-md text-center">{message}</p>
      {action && <div>{action}</div>}
    </div>
  );
}

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = 'Loading...' }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="animate-spin text-4xl mb-4">⏳</div>
      <p className="text-slate-400">{message}</p>
    </div>
  );
}
