type ContentFormProps = {
  editingId: string | null;

  page: string;
  section: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  buttonText: string;

  setPage: (value: string) => void;
  setSection: (value: string) => void;
  setTitle: (value: string) => void;
  setSubtitle: (value: string) => void;
  setDescription: (value: string) => void;
  setImage: (value: string) => void;
  setButtonText: (value: string) => void;

  onSubmit: () => void;
};

export default function ContentForm({
  editingId,

  page,
  section,
  title,
  subtitle,
  description,
  image,
  buttonText,

  setPage,
  setSection,
  setTitle,
  setSubtitle,
  setDescription,
  setImage,
  setButtonText,

  onSubmit,
}: ContentFormProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">
        {editingId ? "Edit Content" : "Add Content"}
      </h2>

      <div className="grid grid-cols-2 gap-5">
        <input
          className="border rounded-lg p-3"
          placeholder="Page"
          value={page}
          onChange={(e) => setPage(e.target.value)}
        />

        <input
          className="border rounded-lg p-3"
          placeholder="Section"
          value={section}
          onChange={(e) => setSection(e.target.value)}
        />

        <input
          className="border rounded-lg p-3"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border rounded-lg p-3"
          placeholder="Subtitle"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
        />

        <textarea
          className="border rounded-lg p-3 col-span-2"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />

        <input
          className="border rounded-lg p-3 col-span-2"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <input
          className="border rounded-lg p-3 col-span-2"
          placeholder="Button Text"
          value={buttonText}
          onChange={(e) => setButtonText(e.target.value)}
        />
      </div>

      <button
        onClick={onSubmit}
        className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
      >
        {editingId ? "Update Content" : "Add Content"}
      </button>
    </div>
  );
}