export default function WhySchool() {
  const features = [
    "Strong Academic System",
    "Empowering Students",
    "Modern Teaching",
    "Activities & Sports",
  ];

  return (
    <div className="p-10 text-center">
      <h2 className="text-3xl font-bold mb-10">
        Why EduManage School?
      </h2>

      <div className="flex flex-wrap justify-center gap-10">
        {features.map((f, i) => (
          <div key={i} className="w-52">
            <div className="text-4xl mb-3">🎓</div>
            <p className="font-medium">{f}</p>
          </div>
        ))}
      </div>
    </div>
  );
}