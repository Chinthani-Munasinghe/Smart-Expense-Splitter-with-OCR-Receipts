import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  RefreshCw,
  Edit2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function CorrectedReviewPage() {
  const navigate = useNavigate();
  const { correctedItems, setCorrectedItems, taxAmount, setTaxAmount } = useApp();

  const [items, setItems] = useState([...correctedItems]);
  const [tax, setTax] = useState(taxAmount || 1000);
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');

  const subtotal = items.reduce((acc, it) => acc + (Number(it.price) || 0), 0);
  const grandTotal = subtotal + Number(tax);

  const handleUpdateItem = (id, field, value) => {
    setItems(items.map(it => {
      if (it.id === id) {
        return {
          ...it,
          [field]: field === 'price' || field === 'qty' ? Number(value) : value
        };
      }
      return it;
    }));
  };

  const handleDeleteItem = (id) => {
    setItems(items.filter(it => it.id !== id));
  };

  const handleAddNewItem = (e) => {
    e.preventDefault();
    if (newItemName.trim() && newItemPrice && !isNaN(newItemPrice)) {
      const newItem = {
        id: `item_${Date.now()}`,
        name: newItemName.trim(),
        qty: 1,
        price: Number(newItemPrice),
        assignedTo: []
      };
      setItems([...items, newItem]);
      setNewItemName('');
      setNewItemPrice('');
    }
  };

  const handleContinue = () => {
    setCorrectedItems(items);
    setTaxAmount(tax);
    navigate('/receipt/item-assignment');
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* 1. Header & Step Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <button
            onClick={() => navigate('/receipt/raw-review')}
            className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-800 mb-1 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Raw Review
          </button>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Corrected Receipt Review
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Edit parsed line items, add missing dishes, and adjust tax and service fees.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="bg-white px-3.5 py-1.5 rounded-xl border border-slate-200/90 shadow-2xs flex items-center gap-2 text-xs font-semibold text-slate-500 self-start sm:self-auto select-none">
          <span className="text-emerald-600 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Upload ✓
          </span>
          <span className="text-slate-300">→</span>
          <span className="text-emerald-600 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            Raw Review ✓
          </span>
          <span className="text-slate-300">→</span>
          <span className="text-indigo-600 font-bold flex items-center gap-1">
            <span className="w-4.5 h-4.5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">3</span>
            Corrected Items
          </span>
          <span className="text-slate-300">→</span>
          <span className="flex items-center gap-1 text-slate-400">
            <span className="w-4.5 h-4.5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px]">4</span>
            Assign
          </span>
        </div>
      </div>

      {/* Auto Corrections Applied Alert */}
      <div className="p-3.5 rounded-xl bg-indigo-50/80 border border-indigo-100 text-indigo-900 flex items-start gap-2.5 shadow-2xs">
        <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <div className="text-xs space-y-0.5">
          <h2 className="font-bold text-indigo-950 text-xs">
            Corrections Applied Automatically
          </h2>
          <p className="leading-relaxed text-[11px] text-slate-600">
            ✓ Removed false watermark discount &nbsp;|&nbsp; ✓ Added missing <strong>Chocolate Lava Cake (Rs. 1,450)</strong> &nbsp;|&nbsp; Figures calculate dynamically.
          </p>
        </div>
      </div>

      {/* Main Responsive Grid: Left (Editable Items) & Right (Financial Summary) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Editable Line Items (~66%) */}
        <div className="lg:col-span-8 bg-white p-4 sm:p-5 md:p-6 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Editable Line Items ({items.length})
            </h3>
            <span className="text-[11px] text-slate-400 font-semibold">Ceylon Bites - Ella Resto</span>
          </div>

          <div className="space-y-2">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="p-2.5 sm:p-3 rounded-xl border border-slate-200/90 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:border-slate-300 transition-all"
              >
                {/* Item Name & Qty */}
                <div className="flex-1 flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-[#EDE9FE] text-[#4338CA] font-mono font-bold text-[10px] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => handleUpdateItem(item.id, 'name', e.target.value)}
                    className="text-xs font-bold text-slate-900 flex-1 px-2.5 py-1 rounded-lg border border-transparent hover:border-slate-300 focus:border-[#4338CA] focus:bg-white bg-transparent outline-none transition-colors"
                  />
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="text-[11px] text-slate-400 font-medium">Qty:</span>
                    <input
                      type="number"
                      value={item.qty}
                      onChange={(e) => handleUpdateItem(item.id, 'qty', e.target.value)}
                      className="text-xs w-12 text-center py-1 rounded-lg border border-transparent hover:border-slate-300 focus:border-[#4338CA] focus:bg-white bg-transparent outline-none font-bold"
                    />
                  </div>
                </div>

                {/* Price & Delete */}
                <div className="flex items-center justify-end gap-2.5 shrink-0">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-slate-400">Rs.</span>
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) => handleUpdateItem(item.id, 'price', e.target.value)}
                      className="text-xs w-20 text-right py-1 rounded-lg border border-transparent hover:border-slate-300 focus:border-[#4338CA] focus:bg-white bg-transparent outline-none font-black text-slate-900"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteItem(item.id)}
                    className="w-7 h-7 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer"
                    title="Remove Item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Item Row Form */}
          <form onSubmit={handleAddNewItem} className="p-3 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row items-center gap-2.5">
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              placeholder="Add another dish (e.g. Lime Juice, Extra Cheese)"
              className="text-xs flex-1 w-full sm:w-auto px-3 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-[#4338CA]"
            />
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="number"
                value={newItemPrice}
                onChange={(e) => setNewItemPrice(e.target.value)}
                placeholder="Rs. Price"
                className="text-xs w-24 px-3 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-[#4338CA] text-right font-bold"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold transition-all shadow-2xs flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Item</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Financial Summary & Primary Actions (~34%) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
            <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
              Bill Summary
            </span>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Items Subtotal:</span>
                <span className="font-bold text-slate-900">LKR {subtotal.toLocaleString()}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-600">Tax & Service:</span>
                <div className="flex items-center gap-1">
                  <span className="text-slate-400 font-bold">Rs.</span>
                  <input
                    type="number"
                    value={tax}
                    onChange={(e) => setTax(Number(e.target.value))}
                    className="text-xs w-20 text-right px-2 py-0.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#4338CA] outline-none font-bold"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex justify-between font-extrabold text-sm text-slate-900">
                <span>Grand Total:</span>
                <span className="text-[#4338CA] text-base">LKR {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleContinue}
                className="w-full px-4 py-2.5 rounded-xl bg-[#4338CA] hover:bg-[#3730A3] active:bg-[#2F278A] text-white text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Continue to Assignment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('/receipt/raw-review')}
                className="w-full px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-all text-center cursor-pointer"
              >
                Back to Raw Review
              </button>
            </div>
          </div>

          {/* Quick Notice Card */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 space-y-1">
            <span className="font-bold text-slate-700 block">Pro-rated Tax Allocation</span>
            <p className="text-[11px] leading-relaxed">
              Tax and service charges are proportionally divided according to each member's dish orders in the next step.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
