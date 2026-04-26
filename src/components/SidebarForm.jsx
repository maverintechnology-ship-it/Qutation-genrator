import React from 'react';
import { Plus, Trash2, Printer, Settings2, RotateCcw, FileDown } from 'lucide-react';

const SidebarForm = ({
  clientInfo,
  setClientInfo,
  docTitle,
  setDocTitle,
  fromInfo,
  footerInfo,
  items,
  setItems,
  specs,
  setSpecs,
  paymentTerms,
  setPaymentTerms,
  taxInfo,
  setTaxInfo,
  discountInfo,
  setDiscountInfo,
  terms,
  setTerms,
  handlePrint,
  tableTitle,
  setTableTitle,
  resetData
}) => {
  const handleClientChange = (e) => {
    const { name, value } = e.target;
    setClientInfo({ ...clientInfo, [name]: value });
  };





  const handleItemChange = (id, field, value) => {
    const newItems = items.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    setItems(newItems);
  };

  const addItem = () => {
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    setItems([...items, { id: newId, description: '', unit: '', quantity: 0, rate: 0 }]);
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateSpec = (id, value) => {
    setSpecs(specs.map(s => s.id === id ? { ...s, value } : s));
  };

  const addSpec = () => {
    const newId = specs.length > 0 ? Math.max(...specs.map(s => s.id)) + 1 : 1;
    setSpecs([...specs, { id: newId, value: '' }]);
  };

  const removeSpec = (id) => {
    setSpecs(specs.filter(s => s.id !== id));
  };

  const updateTerm = (id, value) => {
    setPaymentTerms(paymentTerms.map(t => t.id === id ? { ...t, value } : t));
  };

  const addTerm = () => {
    const newId = paymentTerms.length > 0 ? Math.max(...paymentTerms.map(t => t.id)) + 1 : 1;
    setPaymentTerms([...paymentTerms, { id: newId, value: '' }]);
  };

  const removeTerm = (id) => {
    setPaymentTerms(paymentTerms.filter(t => t.id !== id));
  };

  const updateTc = (id, value) => {
    setTerms(terms.map(t => t.id === id ? { ...t, value } : t));
  };

  const addTc = () => {
    const newId = terms.length > 0 ? Math.max(...terms.map(t => t.id)) + 1 : 1;
    setTerms([...terms, { id: newId, value: '' }]);
  };

  const removeTc = (id) => {
    setTerms(terms.filter(t => t.id !== id));
  };


  return (
    <div className="space-y-10 pb-12">



      {/* Client Info Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#001A33] border-b-2 border-[#C5A022]/30 pb-2 flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C5A022] rounded-full"></span>
          <span>Document & Client</span>
        </h2>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Document Title</label>
            <input
              type="text"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value.toUpperCase())}
              placeholder="e.g. QUOTATION, BILL, INVOICE"
              className="w-full text-sm rounded-md border-gray-300 shadow-sm border p-2 focus:ring-brand-dark focus:border-brand-dark font-bold text-brand-dark"
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {['QUOTATION', 'BILL', 'INVOICE'].map(t => (
                <button 
                  key={t}
                  type="button"
                  onClick={() => setDocTitle(t)}
                  className={`text-[10px] px-3 py-1.5 rounded-md border-2 transition-all font-semibold ${
                    docTitle === t 
                    ? 'border-amber-500 bg-amber-50 text-amber-700 shadow-sm' 
                    : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Table Heading / Title</label>
            <input
              type="text"
              value={tableTitle}
              onChange={(e) => setTableTitle(e.target.value)}
              placeholder="e.g. SCHEDULE OF WORKS"
              className="w-full text-sm rounded-md border-gray-300 shadow-sm border p-2 focus:ring-[#C5A022] focus:border-[#C5A022] font-semibold text-[#001A33]"
            />
          </div>

          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">To</label>
            <textarea
              name="to"
              value={clientInfo.to}
              onChange={handleClientChange}
              placeholder="Client Name&#10;Address Line 1&#10;Address Line 2"
              rows={4}
              className="w-full text-sm rounded-md border-gray-300 shadow-sm border p-2 focus:ring-brand-dark focus:border-brand-dark resize-y"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Site At</label>

            <input
              type="text"
              name="siteAt"
              value={clientInfo.siteAt}
              onChange={handleClientChange}
              placeholder="Site Location"
              className="w-full text-sm rounded-md border-gray-300 shadow-sm border p-2 focus:ring-brand-dark focus:border-brand-dark"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              name="date"
              value={clientInfo.date}
              onChange={handleClientChange}
              className="w-full text-sm rounded-md border-gray-300 shadow-sm border p-2 focus:ring-brand-dark focus:border-brand-dark"
            />
          </div>
        </div>
      </section>

      {/* From and Footer Info removed as they are constant */}


      {/* Items Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#001A33] border-b-2 border-[#C5A022]/30 pb-2 flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C5A022] rounded-full"></span>
          <span>Work Items</span>
        </h2>
        
        <div className="space-y-6">
          {items.map((item, index) => (
            <div key={item.id} className="p-5 bg-white border border-slate-200 rounded-xl relative group shadow-sm hover:shadow-md transition-all border-l-4 border-l-[#C5A022]">
              <div className="absolute -top-3 -right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => removeItem(item.id)}
                  className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all shadow-lg active:scale-95"
                  title="Remove Item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-[10px] font-bold text-[#001A33]/60 uppercase tracking-[0.1em]">Description</label>
                    <span className="text-[10px] font-bold text-[#C5A022]">ITEM #{index + 1}</span>
                  </div>
                  <textarea
                    value={item.description}
                    onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                    placeholder="Describe the work to be done..."
                    className="w-full text-sm rounded-lg border-slate-200 shadow-sm border p-3 focus:ring-2 focus:ring-[#C5A022]/20 focus:border-[#C5A022] transition-all resize-y min-h-[80px]"
                  />
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-[#001A33]/60 uppercase tracking-[0.1em] mb-1.5">Unit</label>
                    <input
                      type="text"
                      value={item.unit}
                      onChange={(e) => handleItemChange(item.id, 'unit', e.target.value)}
                      placeholder="e.g. sq.ft"
                      className="w-full text-sm rounded-lg border-slate-200 shadow-sm border p-2.5 focus:ring-2 focus:ring-[#C5A022]/20 focus:border-[#C5A022] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#001A33]/60 uppercase tracking-[0.1em] mb-1.5">Qty</label>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                      className="w-full text-sm rounded-lg border-slate-200 shadow-sm border p-2.5 focus:ring-2 focus:ring-[#C5A022]/20 focus:border-[#C5A022] transition-all"
                      min="0"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#001A33]/60 uppercase tracking-[0.1em] mb-1.5">Rate (₹)</label>
                    <input
                      type="number"
                      value={item.rate}
                      onChange={(e) => handleItemChange(item.id, 'rate', parseFloat(e.target.value) || 0)}
                      className="w-full text-sm rounded-lg border-slate-200 shadow-sm border p-2.5 focus:ring-2 focus:ring-[#C5A022]/20 focus:border-[#C5A022] transition-all"
                      min="0"
                    />
                  </div>
                </div>
                
                <div className="flex justify-between items-center bg-[#001A33] p-3 rounded-lg text-white shadow-inner">
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Item Total</span>
                  <span className="text-sm font-bold text-[#C5A022]">
                    {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format((item.quantity || 0) * (item.rate || 0))}
                  </span>
                </div>
              </div>
            </div>
          ))}
          
          <button 
            onClick={addItem}
            className="w-full py-4 flex items-center justify-center gap-2 text-sm font-bold text-[#001A33] border-2 border-dashed border-[#001A33]/20 rounded-xl hover:bg-[#C5A022]/5 hover:border-[#C5A022]/50 transition-all group"
          >
            <div className="w-6 h-6 rounded-full bg-[#001A33] flex items-center justify-center text-white group-hover:bg-[#C5A022] transition-colors">
              <Plus size={14} />
            </div>
            Add Another Item
          </button>
        </div>
      </section>


      {/* Specifications & Terms */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#001A33] border-b-2 border-[#C5A022]/30 pb-2 flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C5A022] rounded-full"></span>
          <span>Specifications</span>
        </h2>
        <div className="space-y-3">
          {specs.map((spec) => (
            <div key={spec.id} className="flex gap-2 group items-center">
              <div className="w-2 h-2 rounded-full bg-[#C5A022]"></div>
              <input
                type="text"
                value={spec.value}
                onChange={(e) => updateSpec(spec.id, e.target.value)}
                placeholder="Enter specification..."
                className="flex-1 text-sm rounded border-gray-200 p-2 focus:ring-[#C5A022] transition-all"
              />
              <button 
                onClick={() => removeSpec(spec.id)}
                className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                title="Remove"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          <button 
            onClick={addSpec}
            className="text-xs flex items-center gap-1 text-brand-dark hover:underline font-medium"
          >
            <Plus size={14} /> Add Specification
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#001A33] border-b-2 border-[#C5A022]/30 pb-2 flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C5A022] rounded-full"></span>
          <span>Payment Terms</span>
        </h2>
        <div className="space-y-3">
          {paymentTerms.map((term) => (
            <div key={term.id} className="flex gap-2 group items-center">
              <div className="w-2 h-2 rounded-full bg-[#C5A022]"></div>
              <input
                type="text"
                value={term.value}
                onChange={(e) => updateTerm(term.id, e.target.value)}
                placeholder="Enter payment term..."
                className="flex-1 text-sm rounded border-gray-200 p-2 focus:ring-[#C5A022] transition-all"
              />
              <button 
                onClick={() => removeTerm(term.id)}
                className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                title="Remove"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          <button 
            onClick={addTerm}
            className="text-xs flex items-center gap-1 text-brand-dark hover:underline font-medium"
          >
            <Plus size={14} /> Add Payment Term
          </button>
        </div>
      </section>


      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#001A33] border-b-2 border-[#C5A022]/30 pb-2 flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C5A022] rounded-full"></span>
          <span>Terms & Conditions</span>
        </h2>
        <div className="space-y-3">
          {terms.map((tc) => (
            <div key={tc.id} className="flex gap-2 group items-center">
              <div className="w-2 h-2 rounded-full bg-[#C5A022]"></div>
              <input
                type="text"
                value={tc.value}
                onChange={(e) => updateTc(tc.id, e.target.value)}
                placeholder="Enter term or condition..."
                className="flex-1 text-sm rounded border-gray-200 p-2 focus:ring-[#C5A022] transition-all"
              />
              <button 
                onClick={() => removeTc(tc.id)}
                className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          <button 
            onClick={addTc}
            className="text-xs font-bold text-[#C5A022] flex items-center gap-1 hover:underline ml-4"
          >
            <Plus size={12} /> Add Condition
          </button>
        </div>
      </section>


      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#001A33] border-b-2 border-[#C5A022]/30 pb-2 flex items-center gap-2">
          <span className="w-2 h-6 bg-[#C5A022] rounded-full"></span>
          <span>Taxes & Discounts</span>
        </h2>
        <div className="space-y-4 p-4 bg-slate-50 border border-slate-200 rounded-xl shadow-inner">
          {/* GST Section */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={taxInfo.showGst}
                onChange={(e) => setTaxInfo({ ...taxInfo, showGst: e.target.checked })}
                className="rounded border-slate-300 text-[#001A33] focus:ring-[#C5A022]"
              />
              <span className="text-sm font-bold text-[#001A33]/80 group-hover:text-[#001A33] transition-colors">Apply GST (9% CGST + 9% SGST)</span>
            </label>

            
            {taxInfo.showGst && (
              <div className="grid grid-cols-2 gap-2 pl-6">
                <div>
                  <label className="block text-[10px] font-medium text-gray-500 uppercase">CGST (%)</label>
                  <input
                    type="number"
                    value={taxInfo.cgstRate}
                    onChange={(e) => setTaxInfo({ ...taxInfo, cgstRate: parseFloat(e.target.value) || 0 })}
                    className="w-full text-sm rounded border-gray-300 p-1"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-medium text-gray-500 uppercase">SGST (%)</label>
                  <input
                    type="number"
                    value={taxInfo.sgstRate}
                    onChange={(e) => setTaxInfo({ ...taxInfo, sgstRate: parseFloat(e.target.value) || 0 })}
                    className="w-full text-sm rounded border-gray-300 p-1"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 my-2"></div>

          {/* Discount Section */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={discountInfo.showDiscount}
                onChange={(e) => setDiscountInfo({ ...discountInfo, showDiscount: e.target.checked })}
                className="rounded border-gray-300 text-brand-dark focus:ring-brand-dark"
              />
              <span className="text-sm font-medium text-gray-700">Apply Discount</span>
            </label>
            
            {discountInfo.showDiscount && (
              <div className="pl-6">
                <label className="block text-[10px] font-medium text-gray-500 uppercase">Discount Amount (₹)</label>
                <input
                  type="number"
                  value={discountInfo.amount}
                  onChange={(e) => setDiscountInfo({ ...discountInfo, amount: parseFloat(e.target.value) || 0 })}
                  className="w-full text-sm rounded border-gray-300 p-1"
                  placeholder="Enter amount"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Action Button */}
      <div className="pt-10 border-t-2 border-[#C5A022]/20">
        <button
          type="button"
          onClick={() => handlePrint()}
          className="w-full py-4 bg-[#001A33] text-white rounded-xl shadow-lg flex items-center justify-center gap-3 hover:bg-black transition-all font-bold text-lg border-b-4 border-[#C5A022]/50 active:translate-y-1 active:border-b-0"
        >
          <FileDown size={22} className="text-[#C5A022]" />
          Generate & Download PDF
        </button>
        <button
          type="button"
          onClick={resetData}
          className="w-full mt-4 py-2 text-slate-400 hover:text-red-500 transition-all text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 group"
        >
          <RotateCcw size={14} className="group-hover:rotate-[-45deg] transition-transform" />
          Clear All Data
        </button>
        <p className="text-xs text-center text-gray-500 mt-2">In the print dialog, choose <b>Save as PDF</b> to download. On mobile, tap the share icon → Print → Save as PDF.</p>
      </div>

    </div>
  );
};

export default SidebarForm;
