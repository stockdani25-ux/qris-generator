import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { readQr, generateQRIS } from '../utils/qris';

function Home() {
    const navigate = useNavigate();
    const [qrisData, setQrisData] = useState(null);
    const [amount, setAmount] = useState('');
    const [status, setStatus] = useState('');

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setStatus('Membaca QR code...');
        try {
            const data = await readQr(file);
            setQrisData(data);
            setStatus('QR code berhasil dibaca.');
        } catch (error) {
            setStatus('Gagal membaca QR code');;
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!qrisData || !amount) return;

        try {
            const newQris = generateQRIS(qrisData, amount);
            navigate(`/${amount}`, { state: { qrisData: newQris, amount } });
        } catch (error) {
            setStatus('Gagal menghasilkan QRIS');
        }
    };

    return (
        <div className="max-w-sm sm:max-w-md mx-auto bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-2xl">
            <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">QRIS Generator</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold mb-3 text-gray-700">Upload QR Image:</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="w-full border-2 border-dashed border-purple-300 rounded-xl p-4 hover:border-purple-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                    />
                </div>

                {status && (
                    <div className="text-sm text-center p-3 rounded-lg bg-blue-50 text-blue-700 border border-blue-200">{status}</div>
                )}

                <div>
                    <label className="block text-sm font-semibold mb-3 text-gray-700">Amount (IDR):</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Masukkan Nominal"
                        className="w-full border-2 border-gray-300 rounded-xl p-4 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                        required
                    />
                </div>

                <button
                type="submit"
                disabled={!qrisData || !amount}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all transform hover:scale-105"
                >
                    Generate QRIS
                </button>
            </form>
        </div>
    );
}

export default Home;