type ContentTableProps = {
  contents: any[];
  onEdit: (item: any) => void;
  onDelete: (id: string) => void;
};

export default function ContentTable({
  contents,
  onEdit,
  onDelete,
}: ContentTableProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mt-8 overflow-x-auto">
      <h2 className="text-2xl font-bold mb-6">
        Content List
      </h2>

      <table className="min-w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-3 text-left">Page</th>
            <th className="border p-3 text-left">Section</th>
            <th className="border p-3 text-left">Title</th>
            <th className="border p-3 text-left">Status</th>
            <th className="border p-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {contents.map((item) => (
            <tr key={item._id}>
              <td className="border p-3">{item.page}</td>

              <td className="border p-3">
                {item.section}
              </td>

              <td className="border p-3">
                {item.content?.title}
              </td>

              <td className="border p-3 capitalize">
                {item.status}
              </td>

              <td className="border p-3 text-center">
                <button
                  onClick={() => onEdit(item)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete(item._id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}