import { UserStatusData } from "../_types/status";

export default function StatusResult({ result }: { result: UserStatusData }) {
  return (
    <div className="mt-8 pt-6 border-t border-slate-100">
      <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <div className="flex justify-between items-center">
          <span className="text-sm text-slate-500">নাম:</span>
          <span className="text-sm font-semibold text-slate-900">
            {result.name}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-slate-500">বর্তমান স্ট্যাটাস:</span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            {result.status}
          </span>
        </div>
      </div>
    </div>
  );
}
