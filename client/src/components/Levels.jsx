export default function Levels() {
  const levels = [
    "Pre Primary",
    "Primary",
    "Middle",
    "Secondary",
    "Sr Secondary",
  ];

  return (
    <div className="p-10 text-center bg-gray-100">
      <h2 className="text-3xl font-bold mb-10">School Levels</h2>

      <div className="flex flex-wrap justify-center gap-6">
        {levels.map((level, i) => (
          <div key={i} className="bg-white shadow rounded w-52 p-4">
            <img
              src="https://images.unsplash.com/photo-1600195077077-7c815f540a3d"
              alt="level"
              className="h-32 w-full object-cover rounded"
            />
            <h3 className="mt-3 font-semibold">{level}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}