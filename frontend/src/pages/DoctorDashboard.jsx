import Sidebar from "../components/Sidebar";

const DoctorDashboard = () => {
  const patients = [
    { name: "Rahul", score: 45, risk: "High" },
    { name: "Amit", score: 65, risk: "Medium" },
    { name: "Neha", score: 82, risk: "Low" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Doctor Dashboard</h1>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="mb-4 font-semibold">Patients</h2>

          {patients.map((p, i) => (
            <div key={i} className="flex justify-between border-b py-3">
              <span>{p.name}</span>
              <span>{p.score}</span>
              <span className="text-red-500">{p.risk}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;