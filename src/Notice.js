/** A friendly message box for errors, empty results and "not found". */
const Notice = ({ title, text, action }) => (
  <div className="max-w-xl mx-auto my-12 px-6 py-10 text-center bg-yellow-50 border border-yellow-200 rounded-2xl" role="status">
    <p className="text-2xl font-bold text-gray-800">{title}</p>
    {text && <p className="text-gray-600 mt-2">{text}</p>}
    {action && <div className="mt-6">{action}</div>}
  </div>
);

export default Notice;
