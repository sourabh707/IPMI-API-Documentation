const METHOD_STYLES = {
  GET:    'bg-[#E6F1FB] text-[#0C447C]',
  POST:   'bg-[#E1F5EE] text-[#0F6E56]',
  PUT:    'bg-[#FAEEDA] text-[#854F0B]',
  PATCH:  'bg-[#EEEDFE] text-[#3C3489]',
  DELETE: 'bg-[#FCEBEB] text-[#791F1F]',
};

export default function MethodBadge({ method }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold font-mono ${METHOD_STYLES[method] || 'bg-gray-100 text-gray-700'}`}>
      {method}
    </span>
  );
}
