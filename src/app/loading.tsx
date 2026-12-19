export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />

        <p className="text-lg font-semibold text-gray-600 dark:text-gray-300">
          Loading, please wait...
        </p>
      </div>
    </div>
  );
}
