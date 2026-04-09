export default function Hero() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="relative rounded overflow-hidden shadow">
        
        <img
          src="https://images.unsplash.com/photo-1588072432836-e10032774350"
          className="w-full h-[400px] object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-4xl font-bold">
            Welcome to EduManage School
          </h1>
        </div>

      </div>
    </div>
  );
}