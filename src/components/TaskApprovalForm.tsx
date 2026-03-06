import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Clock, Calendar, Loader2 } from 'lucide-react';
export function TaskApprovalForm() {
  const [currentDate, setCurrentDate] = useState<string>('');
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  // Initialize and update time every second
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      setCurrentDate(format(now, 'MMMM d, yyyy'));
      setCurrentTime(format(now, 'h:mm:ss a'));
    };
    updateDateTime(); // Initial call
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);
  const handleApprove = async () => {
    setIsLoading(true);
    // Simulate task completion (replace with actual SDK call in production)
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsLoading(false);
    setIsSuccess(true);
  };
  return (
    <Card className="w-full max-w-2xl border-gray-200 shadow-sm">
      <CardHeader className="border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-gray-900">Task Approval</CardTitle>
            <CardDescription className="text-sm text-gray-500 mt-1">
              Review and approve the current task
            </CardDescription>
          </div>
          {isSuccess ? (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-md">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">Approved</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-md">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              <span className="text-sm font-medium text-blue-700">Pending</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Task Information Section */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Task Information</h3>
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <tbody className="bg-white divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-500 whitespace-nowrap w-1/3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>Current Date</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">
                    {currentDate || '—'}
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-500 whitespace-nowrap w-1/3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>Current Time</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 font-mono">
                    {currentTime || '—'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Success Message */}
        {isSuccess && (
          <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="text-sm font-semibold text-green-900">Task Approved Successfully</h4>
              <p className="text-sm text-green-700 mt-1">
                The task has been completed and submitted at {currentTime}.
              </p>
            </div>
          </div>
        )}
        {/* Action Section */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
          <Button
            onClick={handleApprove}
            disabled={isLoading || isSuccess}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : isSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Approved
              </>
            ) : (
              'OK'
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}