import React, {useEffect, useRef, memo, useState} from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import QRCode from 'qrcode'

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {amount} = useParams();
  const canvasRef = useRef(null);
  const [paymentCompleted, setPaymentCompleted] = useState(false);

  useEffect(() => {
    if(!location.state){
      navigate('/', {replace: true})
      return
    }

    const {qrisData} = location.state;

    QRCode.toCanvas(canvasRef.current, qrisData, {
      width: 300,
      margin: 2,
    })
  }, [location.state, navigate])

  const downloadQR = () =>{
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = `qris-${amount}.png`;
    link.href = canvas.toDataURL();
    link.click();
  }

  const markAsPaid = () => {
    setPaymentCompleted(true);
    setTimeout(() => {
      setPaymentCompleted(false);
      navigate('/'); // Navigate back to home after notification
    }, 3000); // Hide after 3 seconds and navigate
  }

  if(!location.state){
    return <div>loading...</div>
  }
  return (
    <div className='max-w-sm sm:max-w-md mx-auto bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-2xl text-center'>
      <h1 className='text-3xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent'>QRIS Result</h1>

    <div className='mb-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200'>
      <p className='text-lg font-semibold text-gray-800'>
        Amount: <span className='text-green-600 font-bold'>Rp {Number(amount).toLocaleString('id-ID')}</span>
      </p>
    </div>

    <div className='mb-8 p-6 bg-white rounded-xl shadow-inner border-2 border-dashed border-purple-200'>
        <canvas ref={canvasRef} className='mx-auto border-4 border-white shadow-lg rounded-lg'></canvas>
    </div>

    <div className='space-y-4'>
      <button onClick={downloadQR}
      className='w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-6 rounded-xl font-semibold text-lg shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105'
      >
        Download QR
      </button>
      <button onClick={markAsPaid}
      className='w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 px-6 rounded-xl font-semibold text-lg shadow-lg hover:from-orange-600 hover:to-red-700 transition-all transform hover:scale-105'
      >
        Mark as Paid
      </button>
      <button onClick={() => navigate ('/')}
      className='w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold text-lg shadow-lg hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105'
      >
        Back to Home
      </button>

    </div>

    {paymentCompleted && (
      <div className='mt-6 p-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-xl shadow-lg border-2 border-green-300 animate-pulse'>
        <p className='text-lg font-bold'>✅ Pembayaran diterima!</p>
        <p className='text-sm opacity-90'>Terima kasih atas pembayaran Anda.</p>
      </div>
    )}
    </div>
  );
};

export default memo(Result);