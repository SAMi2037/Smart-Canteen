import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  QrCode, 
  Scan, 
  Sparkles, 
  Smartphone, 
  CheckCircle2, 
  ArrowRight,
  Utensils
} from 'lucide-react';
import { TABLES } from '../data/mockData';

// The wrapper decides whether the popup is shown, so the hooks inside always run in the same order.
export default function QrModal(props) {
  if (!props.isOpen) return null;
  return <QrModalContent {...props} />;
}

function QrModalContent({ isOpen, onClose, onSelectTable }) {
  const [simulatedTable, setSimulatedTable] = useState('Table 14');
  const [isScanning, setIsScanning] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);
  const timers = useRef([]);

  // Closing the popup mid-scan cancels the scan.
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleSimulateScan = () => {
    setIsScanning(true);
    timers.current.push(setTimeout(() => {
      setIsScanning(false);
      setScanSuccess(true);
      if (onSelectTable) {
        onSelectTable(simulatedTable);
      }
      timers.current.push(setTimeout(() => {
        setScanSuccess(false);
        onClose();
        // scroll to menu
        const menuElem = document.getElementById('menu-preview');
        if (menuElem) {
          menuElem.scrollIntoView({ behavior: 'smooth' });
        }
      }, 1000));
    }, 1500));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-emerald-100 dark:border-slate-800 overflow-hidden text-center">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-brand-forest to-emerald-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <QrCode className="w-5 h-5 text-brand-lime" />
            </div>
            <div className="text-left">
              <h3 className="font-bold text-sm text-white">Table QR Simulator</h3>
              <p className="text-[10px] text-emerald-200">Point phone camera at cafeteria table</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-white/70 hover:text-white rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Table Selector */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Simulate Table:</span>
            <div className="flex flex-wrap justify-center gap-1.5">
              {TABLES.map((tbl) => (
                <button
                  key={tbl}
                  onClick={() => setSimulatedTable(tbl)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    simulatedTable === tbl
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {tbl}
                </button>
              ))}
            </div>
          </div>

          {/* QR Code Card Graphic */}
          <div className="relative mx-auto w-60 p-6 rounded-3xl bg-slate-900 border-2 border-emerald-400/40 shadow-xl overflow-hidden group">
            
            {/* Table Sticker Header */}
            <div className="text-center pb-3 border-b border-slate-800">
              <div className="text-[11px] font-bold text-emerald-400 tracking-wider uppercase">
                SmartCanteen (powered by The Noobs) • Table Sticker
              </div>
              <div className="text-lg font-extrabold text-white">
                {simulatedTable}
              </div>
            </div>

            {/* Simulated QR Code viewport */}
            <div className="relative my-4 w-36 h-36 mx-auto bg-white rounded-2xl p-3 shadow-inner flex items-center justify-center overflow-hidden">
              <QrCode className="w-full h-full text-slate-900" />

              {/* Scanning Laser Beam */}
              {isScanning && (
                <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent shadow-glow animate-scan" />
              )}

              {/* Success Overlay */}
              {scanSuccess && (
                <div className="absolute inset-0 bg-emerald-600/90 text-white flex flex-col items-center justify-center animate-fadeIn">
                  <CheckCircle2 className="w-10 h-10 text-white mb-1" />
                  <span className="text-xs font-bold">Connected!</span>
                </div>
              )}
            </div>

            <div className="text-[10px] text-slate-400">
              Scan with smartphone camera to launch menu. No download needed.
            </div>

          </div>

          {/* Action Button */}
          <button
            type="button"
            onClick={handleSimulateScan}
            disabled={isScanning || scanSuccess}
            className={`w-full py-3 px-4 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
              scanSuccess
                ? 'bg-emerald-700 text-white'
                : isScanning
                ? 'bg-amber-600 text-white cursor-wait'
                : 'bg-gradient-to-r from-brand-forest to-emerald-600 hover:from-emerald-900 hover:to-emerald-700 text-white active:scale-98'
            }`}
          >
            {scanSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Table Connected! Opening Menu...</span>
              </>
            ) : isScanning ? (
              <>
                <Scan className="w-4 h-4 animate-spin" />
                <span>Scanning {simulatedTable}...</span>
              </>
            ) : (
              <>
                <Scan className="w-4 h-4" />
                <span>Simulate Camera Scan on {simulatedTable}</span>
              </>
            )}
          </button>

        </div>

      </div>
    </div>
  );
}
