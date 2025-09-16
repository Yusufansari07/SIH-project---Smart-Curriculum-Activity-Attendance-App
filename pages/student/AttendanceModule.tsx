
import React, { useState } from 'react';
import Card from '../../components/common/Card';

const QrCodeIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="3" y="3" width="7" height="7"></rect>
        <rect x="14" y="3" width="7" height="7"></rect>
        <rect x="3" y="14" width="7" height="7"></rect>
        <line x1="14" y1="14" x2="14" y2="14.01"></line>
        <line x1="17.5" y1="14" x2="17.5" y2="14.01"></line>
        <line x1="14" y1="17.5" x2="14" y2="17.5.01"></line>
        <line x1="17.5" y1="17.5" x2="17.5" y2="17.5.01"></line>
        <line x1="21" y1="17.5" x2="21" y2="17.5.01"></line>
        <line x1="17.5" y1="21" x2="17.5" y2="21.01"></line>
        <line x1="21" y1="21" x2="21" y2="21.01"></line>
        <line x1="14" y1="21" x2="14" y2="21.01"></line>
    </svg>
);


const AttendanceModule: React.FC = () => {
    const [status, setStatus] = useState<'idle' | 'scanning' | 'success'>('idle');

    const handleScan = () => {
        setStatus('scanning');
        setTimeout(() => {
            setStatus('success');
            setTimeout(() => setStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <Card className="text-center">
            <h3 className="text-xl font-bold mb-4">Mark Attendance</h3>
            {status === 'idle' && (
                <>
                    <p className="text-slate-600 mb-6">Scan the QR code displayed in your class to mark yourself present.</p>
                    <button 
                        onClick={handleScan}
                        className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-all duration-300 flex items-center justify-center gap-2">
                        <QrCodeIcon className="w-6 h-6" />
                        Scan QR Code
                    </button>
                </>
            )}
            {status === 'scanning' && (
                <div className="py-10">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-slate-600 font-semibold">Scanning...</p>
                </div>
            )}
            {status === 'success' && (
                <div className="py-10 text-green-500">
                     <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <p className="mt-4 text-green-600 font-bold text-lg">Attendance Marked Successfully!</p>
                </div>
            )}
        </Card>
    );
};

export default AttendanceModule;