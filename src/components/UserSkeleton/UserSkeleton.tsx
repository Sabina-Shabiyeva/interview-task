const UserSkeleton = () => {
  return (
    <div className="flex animate-pulse items-center gap-4 rounded-xl border border-slate-100 bg-white p-5">
      <div className="h-16 w-16 rounded-2xl bg-slate-200"></div>
      <div className="flex-1 space-y-3">
        <div className="h-4 w-1/3 rounded bg-slate-200"></div>
        <div className="h-3 w-1/2 rounded bg-slate-200"></div>
        <div className="h-3 w-1/4 rounded bg-slate-200"></div>
      </div>
    </div>
  );
};

export default UserSkeleton;
