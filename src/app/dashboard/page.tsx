import { redirect } from 'next/navigation';

export default function DashboardPage() {
    // Di aplikasi nyata, Anda akan fetch data di sini.
    // Untuk contoh, kita tampilkan konten statis.
  return (
    <div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Ringkasan Hari Ini</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="p-6 bg-white rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-700">Jumlah Karyawan</h3>
                <p className="mt-2 text-3xl font-bold text-indigo-600">150</p>
            </div>
            {/* Card 2 */}
            <div className="p-6 bg-white rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-700">Hadir Hari Ini</h3>
                <p className="mt-2 text-3xl font-bold text-green-600">145</p>
            </div>
            {/* Card 3 */}
            <div className="p-6 bg-white rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-700">Terlambat</h3>
                <p className="mt-2 text-3xl font-bold text-yellow-600">3</p>
            </div>
            {/* Card 4 */}
            <div className="p-6 bg-white rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-700">Tidak Hadir</h3>
                <p className="mt-2 text-3xl font-bold text-red-600">2</p>
            </div>
        </div>
        
    </div>
  );
}