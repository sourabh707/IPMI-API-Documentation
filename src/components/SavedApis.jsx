import MethodBadge from './MethodBadge';

export default function SavedApis({ apis, onLoad, onDelete }) {
  if (!apis.length) return null;

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
        Saved APIs
      </h3>
      <div className="flex flex-wrap gap-2">
        {apis.map((api, i) => (
          <div
            key={i}
            className="group flex items-center gap-1.5 pl-2 pr-1 py-1 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-blue-300 dark:hover:border-blue-600 transition-colors duration-150 cursor-pointer"
            onClick={() => onLoad(api)}
          >
            <MethodBadge method={api.method} />
            <span className="text-xs text-gray-700 dark:text-gray-300 font-mono max-w-[180px] truncate">
              {api.endpoint}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(i);
              }}
              className="ml-0.5 w-5 h-5 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors duration-150 text-base leading-none"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
