import React, { useState, useRef, useEffect } from 'react';
import SidebarForm from './components/SidebarForm';
import A4Preview from './components/A4Preview';
import { RotateCcw } from 'lucide-react';

const STORAGE_KEY = 'naveh_leon_quotation_data';

const SAVED_DATA = (() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch (e) {
    return {};
  }
})();

function App() {
  const [lastSaved, setLastSaved] = useState(null);

  const [clientInfo, setClientInfo] = useState({
    ...(SAVED_DATA.clientInfo || { to: '', siteAt: '' }),
    date: new Date().toISOString().split('T')[0], // Always today
  });

  const [docTitle, setDocTitle] = useState(SAVED_DATA.docTitle || 'QUOTATION');
  const [tableTitle, setTableTitle] = useState(SAVED_DATA.tableTitle || 'SCHEDULE OF WORKS');

  const [fromInfo, setFromInfo] = useState(SAVED_DATA.fromInfo || {
    name: 'Naveh Leon Construction,',
    address: 'Plot 19 Ravanan Nagar , 5th Street,\npuzhuthivakkam,\nchennai 600091.',
    gstNo: '22AAKCN22291ZT',
    cinNo: 'U74909TN2025PTC177551'
  });

  const [footerInfo, setFooterInfo] = useState(SAVED_DATA.footerInfo || {
    address: 'Plot.No-19, Ravanan Nagar, 5th Street, Puzhuthivakkam, Chennai-600091',
    contact: 'Call: +91 7200018268 , E-mail: navehleonconstruction@gmail.com'
  });

  const [items, setItems] = useState(SAVED_DATA.items || [
    { id: 1, description: '', unit: '', quantity: 0, rate: 0 }
  ]);

  const [specs, setSpecs] = useState(SAVED_DATA.specs || [
    { id: 1, value: 'Aluminium extruded sections' },
    { id: 2, value: 'Minimum 1.2 mm thickness' },
    { id: 3, value: '3 Track/2 Track frame size' }
  ]);

  const [paymentTerms, setPaymentTerms] = useState(SAVED_DATA.paymentTerms || [
    { id: 1, value: '70% Mobilization advance' },
    { id: 2, value: '20% midway' },
    { id: 3, value: '10% On Completion' }
  ]);

  const [terms, setTerms] = useState(SAVED_DATA.terms || [
    { id: 1, value: 'Validity: 15 days from the date of quotation' },
    { id: 2, value: 'Delivery: 2-3 weeks from the date of advance' }
  ]);

  const [taxInfo, setTaxInfo] = useState(SAVED_DATA.taxInfo || {
    showGst: true,
    cgstRate: 9,
    sgstRate: 9
  });

  const [discountInfo, setDiscountInfo] = useState(SAVED_DATA.discountInfo || {
    showDiscount: false,
    amount: 0
  });

  const componentRef = useRef();

  // Save to localStorage whenever state changes
  useEffect(() => {
    const data = {
      clientInfo, docTitle, tableTitle, fromInfo,
      footerInfo, items, specs, paymentTerms, terms, taxInfo, discountInfo
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setLastSaved(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
  }, [clientInfo, docTitle, tableTitle, fromInfo, footerInfo, items, specs, paymentTerms, terms, taxInfo, discountInfo]);

  const resetData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  // Use native browser print — works perfectly on ALL platforms including mobile
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100 flex-col md:flex-row font-sans">

      {/* A4 Preview (only shown on tablet/desktop, and used as the print target) */}
      <div className="hidden md:flex flex-1 bg-gradient-to-br from-slate-200 to-slate-300 overflow-hidden p-4 lg:p-8 justify-center items-start print-hide">
        <div className="w-full h-full overflow-auto flex justify-center p-4 custom-scrollbar">
          <div className="scale-[0.45] md:scale-[0.45] lg:scale-[0.70] xl:scale-[0.85] 2xl:scale-100 origin-top border border-white bg-white shadow-2xl transition-all duration-500 mb-[600px]">
            <A4Preview
              ref={componentRef}
              docTitle={docTitle}
              tableTitle={tableTitle}
              clientInfo={clientInfo}
              fromInfo={fromInfo}
              footerInfo={footerInfo}
              items={items}
              specs={specs}
              paymentTerms={paymentTerms}
              terms={terms}
              taxInfo={taxInfo}
              discountInfo={discountInfo}
            />
          </div>
        </div>
      </div>

      {/* Hidden print-only A4 preview — always in DOM so window.print() picks it up on mobile too */}
      <div className="print-only-container">
        <A4Preview
          docTitle={docTitle}
          tableTitle={tableTitle}
          clientInfo={clientInfo}
          fromInfo={fromInfo}
          footerInfo={footerInfo}
          items={items}
          specs={specs}
          paymentTerms={paymentTerms}
          terms={terms}
          taxInfo={taxInfo}
          discountInfo={discountInfo}
        />
      </div>

      {/* Configuration Sidebar */}
      <div className="w-full md:w-[380px] lg:w-[480px] bg-white border-l border-slate-200 overflow-y-auto print-hide flex flex-col h-full shadow-2xl z-20 transition-all duration-300">
        <div className="p-4 lg:p-6 border-b border-slate-100 bg-white flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt="Naveh Leon Construction Logo"
              className="h-16 w-16 object-contain"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <div className="flex flex-col">
              <h1 className="text-2xl font-serif font-bold tracking-tight text-[#001A33] leading-none">
                Generator <span className="text-[#C5A022] italic">Pro</span>
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">Naveh Leon Construction</p>
                {lastSaved && (
                  <span className="text-[8px] font-bold text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded-full uppercase tracking-tighter animate-pulse">
                    Saved {lastSaved}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={resetData}
            className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all group flex flex-col items-center gap-1"
            title="Clear All Data"
          >
            <RotateCcw size={20} className="group-hover:rotate-[-45deg] transition-transform" />
            <span className="text-[8px] font-bold uppercase tracking-tighter">Reset</span>
          </button>
        </div>

        <div className="p-4 lg:p-8 flex-1 overflow-y-auto bg-white custom-scrollbar">
          <SidebarForm
            clientInfo={clientInfo}
            setClientInfo={setClientInfo}
            docTitle={docTitle}
            setDocTitle={setDocTitle}
            tableTitle={tableTitle}
            setTableTitle={setTableTitle}
            fromInfo={fromInfo}
            footerInfo={footerInfo}
            items={items}
            setItems={setItems}
            specs={specs}
            setSpecs={setSpecs}
            paymentTerms={paymentTerms}
            setPaymentTerms={setPaymentTerms}
            terms={terms}
            setTerms={setTerms}
            taxInfo={taxInfo}
            setTaxInfo={setTaxInfo}
            discountInfo={discountInfo}
            setDiscountInfo={setDiscountInfo}
            handlePrint={handlePrint}
            resetData={resetData}
          />
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">© 2026 Naveh Leon Construction</p>
        </div>
      </div>
    </div>
  );
}

export default App;
