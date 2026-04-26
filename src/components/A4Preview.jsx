import React, { forwardRef } from 'react';

const A4Preview = forwardRef(({ docTitle, tableTitle, clientInfo, fromInfo, footerInfo, items, specs, paymentTerms, terms, taxInfo, discountInfo }, ref) => {
  // Calculations
  const subTotal = items.reduce((sum, item) => sum + ((item.quantity || 0) * (item.rate || 0)), 0);
  
  const discount = discountInfo.showDiscount ? (discountInfo.amount || 0) : 0;
  const taxableAmount = subTotal - discount;

  const cgst = taxInfo.showGst ? (taxableAmount * (taxInfo.cgstRate / 100)) : 0;
  const sgst = taxInfo.showGst ? (taxableAmount * (taxInfo.sgstRate / 100)) : 0;
  
  const grandTotal = taxableAmount + cgst + sgst;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);
  };

  return (
    <div 
      ref={ref} 
      className="bg-white relative mx-auto text-black font-sans box-border overflow-hidden shadow-2xl print:shadow-none"
      style={{ 
        width: '210mm', 
        minHeight: '297mm',
        backgroundColor: '#ffffff',
      }}
    >
      {/* Page Guidelines (Preview Only) */}
      <div className="absolute inset-0 pointer-events-none print:hidden" style={{
        backgroundImage: 'linear-gradient(to bottom, transparent 296.8mm, rgba(0,0,0,0.05) 296.8mm, rgba(0,0,0,0.05) 297mm, transparent 297mm)',
        backgroundSize: '100% 297mm',
        zIndex: 50
      }} />

      {/* Main Document Table Wrapper for Print Persistence */}
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <td>
              <div className="pt-[10mm] px-[10mm] w-full">
                <div className="flex justify-center mb-[1px]">
                  <img 
                    src="/logo.png" 
                    alt="Naveh Leon Construction Logo" 
                    className="h-40 object-contain"
                  />
                </div>
                <div className="border-t-4 border-black w-full mb-6"></div>
              </div>
            </td>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="px-[10mm] pb-[10mm]">
              <div className="flex flex-col">
                <div className="text-center mb-8 relative">
                  <h1 className="text-4xl font-serif tracking-[0.25em] uppercase text-[#001A33] border-b-2 border-[#C5A022] inline-block px-12 pb-2">{docTitle}</h1>
                </div>

                <div className="flex justify-end mb-4 text-sm font-semibold">
                  <div className="flex gap-4">
                    <span className="uppercase">Date</span>
                    <span className="text-gray-600">{clientInfo.date ? new Date(clientInfo.date).toLocaleDateString() : '-'}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-8 text-xs">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-[#C5A022] font-bold uppercase tracking-wider mb-2 text-[14px]">To</h3>
                      <p className="text-gray-800 whitespace-pre-wrap leading-relaxed font-medium">{clientInfo.to || "-"}</p>
                    </div>
                    {clientInfo.siteAt && (
                      <div>
                        <h3 className="text-[#C5A022] font-bold uppercase tracking-wider mb-2 text-[14px]">Site At</h3>
                        <p className="text-gray-800 whitespace-pre-wrap leading-relaxed font-medium">{clientInfo.siteAt}</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-[#C5A022] font-bold uppercase tracking-wider mb-2 text-[14px]">From</h3>
                    <div className="space-y-1 font-medium">
                      <p className="text-[#001A33] font-bold text-sm">{fromInfo.name}</p>
                      <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{fromInfo.address}</p>
                      <div className="pt-2 space-y-1 text-[10px]">
                        <div>GST NO : {fromInfo.gstNo}</div>
                        <div>CIN NO : {fromInfo.cinNo}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {tableTitle && (
                  <div className="text-center mb-2">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-[#001A33] border-b border-[#001A33]/20 pb-1 inline-block px-4">
                      {tableTitle}
                    </h2>
                  </div>
                )}

                <div className="flex-1">
                  <table className="w-full text-sm border-collapse border-2 border-[#001A33]">
                    <thead>
                      <tr className="bg-[#001A33] text-white font-bold uppercase">
                        <th className="py-2 px-1 text-center w-12 border border-[#C5A022]/30">S.No</th>
                        <th className="py-2 px-3 text-center border border-[#C5A022]/30">Description of Work</th>
                        <th className="py-2 px-1 text-center w-16 border border-[#C5A022]/30">Unit</th>
                        <th className="py-2 px-1 text-center w-16 border border-[#C5A022]/30">Qty</th>
                        <th className="py-2 px-1 text-center w-24 border border-[#C5A022]/30">Rate</th>
                        <th className="py-2 px-1 text-center w-32 border border-[#C5A022]/30">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item, index) => {
                        const amount = (item.quantity || 0) * (item.rate || 0);
                        return (
                          <tr key={index} className="break-inside-avoid">
                            <td className="py-1.5 px-1 text-center align-middle border border-[#001A33]/20 text-xs">{index + 1}</td>
                            <td className="py-1.5 px-3 text-center align-middle border border-[#001A33]/20 whitespace-pre-wrap leading-tight text-xs">
                              {item.description}
                            </td>
                            <td className="py-1.5 px-1 text-center align-middle border border-[#001A33]/20 text-xs">{item.unit}</td>
                            <td className="py-1.5 px-1 text-center align-middle border border-[#001A33]/20 text-xs">{item.quantity}</td>
                            <td className="py-1.5 px-1 text-center align-middle border border-[#001A33]/20 font-medium text-xs">{formatCurrency(item.rate)}</td>
                            <td className="py-1.5 px-1 text-center align-middle border border-[#001A33]/20 font-bold text-[#001A33] text-xs">{formatCurrency(amount)}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot>
                      <tr className="bg-slate-50">
                        <td colSpan="5" className="py-1 px-3 text-center font-bold text-[#001A33] border border-[#001A33]/20 uppercase tracking-wider text-[10px]">Sub-Total</td>
                        <td className="py-1 px-1 text-center font-bold text-[#001A33] border border-[#001A33]/20 text-[10px]">{formatCurrency(subTotal)}</td>
                      </tr>
                      {discountInfo.showDiscount && (
                        <tr className="bg-slate-50">
                          <td colSpan="5" className="py-0.5 px-3 text-center text-red-600 font-medium italic border border-[#001A33]/20 uppercase tracking-wider text-[9px]">Discount</td>
                          <td className="py-0.5 px-1 text-center text-red-600 font-medium italic border border-[#001A33]/20 text-[9px]">-{formatCurrency(discount)}</td>
                        </tr>
                      )}
                      {taxInfo.showGst && (
                        <>
                          <tr className="bg-slate-50">
                            <td colSpan="5" className="py-0.5 px-3 text-center text-gray-600 font-medium border border-[#001A33]/20 uppercase tracking-wider text-[9px]">CGST ({taxInfo.cgstRate}%)</td>
                            <td className="py-0.5 px-1 text-center text-gray-600 font-medium border border-[#001A33]/20 text-[9px]">{formatCurrency(cgst)}</td>
                          </tr>
                          <tr className="bg-slate-50">
                            <td colSpan="5" className="py-0.5 px-3 text-center text-gray-600 font-medium border border-[#001A33]/20 uppercase tracking-wider text-[9px]">SGST ({taxInfo.sgstRate}%)</td>
                            <td className="py-0.5 px-1 text-center text-gray-600 font-medium border border-[#001A33]/20 text-[9px]">{formatCurrency(sgst)}</td>
                          </tr>
                        </>
                      )}
                      <tr className="bg-[#001A33] text-white">
                        <td colSpan="5" className="py-1 px-3 text-center font-bold uppercase tracking-wider border border-[#C5A022]/30 text-[11px]">Grand Total</td>
                        <td className="py-1 px-1 text-center font-bold text-[#C5A022] border border-[#C5A022]/30 text-[12px]">{formatCurrency(grandTotal)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="mt-8 text-sm w-full">
                  <div className="space-y-8">
                    {specs.length > 0 && (
                      <div className="break-inside-avoid">
                        <h4 className="font-bold border-b border-[#C5A022]/50 mb-2 uppercase text-[16px] text-[#001A33] flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-[#C5A022] rounded-full"></span>
                          Specifications
                        </h4>
                        <ul className={`list-disc ml-8 text-[14px] space-y-2.5 leading-relaxed ${specs.length > 4 ? 'grid grid-cols-2 gap-x-16' : ''}`}>
                          {specs.map((spec) => (
                            <li key={spec.id} className="text-gray-700">{spec.value}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {paymentTerms.length > 0 && (
                      <div className="break-inside-avoid">
                        <h4 className="font-bold border-b border-[#C5A022]/50 mb-2 uppercase text-[16px] text-[#001A33] flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-[#C5A022] rounded-full"></span>
                          Payment Terms
                        </h4>
                        <ul className="list-disc ml-8 text-[14px] space-y-2.5 leading-relaxed">
                          {paymentTerms.map((term) => (
                            <li key={term.id} className="text-gray-700">{term.value}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {terms.map && terms.length > 0 && (
                      <div className="break-inside-avoid">
                        <h4 className="font-bold border-b border-[#C5A022]/50 mb-2 uppercase text-[16px] text-[#001A33] flex items-center gap-2">
                          <span className="w-2.5 h-2.5 bg-[#C5A022] rounded-full"></span>
                          Terms & Conditions
                        </h4>
                        <ul className="list-disc ml-8 text-[14px] space-y-2.5 leading-relaxed">
                          {terms.map((tc) => (
                            <li key={tc.id} className="text-gray-700">{tc.value}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>

        <tfoot>
          <tr>
            <td>
              <div className="h-[35mm] w-full"></div>
            </td>
          </tr>
        </tfoot>
      </table>

      {/* Repeating Footer */}
      <div className="absolute bottom-0 left-0 right-0 h-[35mm] flex flex-col justify-center px-[10mm] text-center repeating-footer pointer-events-none">
        <div className="border-t-2 border-[#001A33] w-full mb-4"></div>
        <div className="text-[11px] text-gray-800 space-y-1 leading-relaxed">
          <p className="font-medium">{footerInfo.address}</p>
          <p className="font-medium">{footerInfo.contact}</p>
        </div>
      </div>
    </div>
  );
});

export default A4Preview;
