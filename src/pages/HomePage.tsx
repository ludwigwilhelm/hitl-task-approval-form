import { TaskApprovalForm } from '@/components/TaskApprovalForm';
import { AppLayout } from '@/components/layout/AppLayout';
export function HomePage() {
  return (
    <AppLayout container>
      <div className="min-h-screen flex items-center justify-center py-12">
        <TaskApprovalForm />
      </div>
    </AppLayout>
  );
}