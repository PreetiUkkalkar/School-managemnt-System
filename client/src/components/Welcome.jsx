export default function Welcome() {
  return (
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-10">
      
      <img
        src="https://images.unsplash.com/photo-1596495577886-d920f1fb7238"
        className="w-full md:w-1/2 rounded shadow"
      />

      <div className="md:w-1/2">
        <h2 className="text-2xl font-bold mb-4">
          Welcome to EduManage School
        </h2>

        <p className="text-gray-600 mb-4">
          We provide quality education with modern teaching methods.
        </p>

        <table className="border w-full text-left">
          <tbody>
            <tr>
              <td className="border p-2">Morning</td>
              <td className="border p-2">1-12</td>
              <td className="border p-2">7:00 - 12:00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}