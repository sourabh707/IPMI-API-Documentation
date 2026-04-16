const TYPE_STYLES = {
  string:  'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  number:  'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  boolean: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
  object:  'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  array:   'bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  null:    'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300',
};

export default function TypeBadge({ type }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-medium ${TYPE_STYLES[type] || 'bg-gray-100 text-gray-600'}`}>
      {type}
    </span>
  );
}
