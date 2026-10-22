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
import { formatLKR } from '../../utils/currency';

export default function CorrectedReviewPage() {
  const navigate = useNavigate();
  const { correctedItems, setCorrectedItems, taxAmount, setTaxAmount } = useApp();

  const [items, setItems] = useState([...correctedItems]);
  const [tax, setTax] = useState(taxAmount || 1000);
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');

  const subtotal = items.reduce((acc, it) => acc + (Number(it.price) || 0), 0);
  const grandTotal = subtotal + (Number(tax) || 0);

  const handleUpdateItem = (id, field, value) => {
    setItems(items.map(it => {
      if (it.id === id) {
        return {
          ...it,
          [field]: field === 'price' || field === 'qty' ? (value === '' ? '' : Math.max(0, Number(value))) : value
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
    if (newItemName.trim() && newItemPrice !== '' && !isNaN(newItemPrice)) {
      const priceNum = Math.max(0, Number(newItemPrice));
      const newItem = {
        id: `item_${Date.now()}`,
        name: newItemName.trim(),
        qty: 1,
        price: priceNum,
        assignedTo: []
      };
      setItems([...items, newItem]);
      setNewItemName('');
      setNewItemPrice('');
    }
  };

  const handleContinue = () => {
    // Ensure all item prices are converted to numbers
    const sanitizedItems = items.map(it => ({
      ...it,
      price: Number(it.price) || 0,
      qty: Number(it.qty) || 1
    }));
    setCorrectedItems(sanitizedItems);
    setTaxAmount(Number(tax) || 0);
    navigate('/receipt/item-assignment');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Top Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Corrected Receipt Review</h1>
        <p className="text-sm text-slate-500 mt-1">
          Edit parsed line items, add missing dishes, and adjust taxes
        </p>
      </div>

      {/* Step Indicator */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between text-xs font-semibold text-slate-500">
        <span className="text-emerald-600 font-bold flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Upload ✓
        </span>
        <span className="text-slate-300">→</span>
        <span className="text-emerald-600 font-bold flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Raw Review ✓
        </span>
        <span className="text-slate-300">→</span>
        <span className="text-indigo-600 font-bold flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">3</span>
          Corrected Items
        </span>
        <span className="text-slate-300">→</span>
        <span className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[10px]">4</span>
          Assign
        </span>
      </div>

      {/* Correction applied banner */}
      <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-900 flex items-start gap-3 shadow-xs">
        <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <div className="text-xs space-y-1">
          <h4 className="font-bold text-indigo-950">
            Corrections Applied Automatically
          </h4>
          <p className="leading-relaxed">
            ✓ Removed false LKR 500.00 discount watermark.<br />
            ✓ Added missing <strong>Chocolate Lava Cake (LKR 1,450.00)</strong> to list.<br />
            All figures updated in real time.
          </p>
        </div>
      </div>

      {/* Editable Line Items Table */}
      <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-card space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Editable Line Items ({items.length})
          </h3>
          <span className="text-xs text-slate-400 font-semibold">Ceylon Bites - Ella Resto</span>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-300 transition-all"
            >
              {/* Item Name & Qty */}
              <div className="flex-1 flex items-center gap-3">
                <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => handleUpdateItem(item.id, 'name', e.target.value)}
                  aria-label={`Item name ${idx + 1}`}
                  className="input-clean text-xs font-bold text-slate-900 flex-1 !py-1.5"
                />
                <div className="flex items-center gap-1 shrink-0">
                  <span className="text-xs text-slate-400 font-semibold">Qty:</span>
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) => handleUpdateItem(item.id, 'qty', e.target.value)}
                    aria-label={`Item quantity ${idx + 1}`}
                    className="input-clean text-xs w-14 text-center !py-1.5 font-bold"
                  />
                </div>
              </div>

              {/* Price & Delete */}
              <div className="flex items-center justify-end gap-3 shrink-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-400">LKR</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.price}
                    onChange={(e) => handleUpdateItem(item.id, 'price', e.target.value)}
                    aria-label={`Item price ${idx + 1}`}
                    className="input-clean text-xs w-28 text-right !py-1.5 font-extrabold text-slate-900"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleDeleteItem(item.id)}
                  className="w-8 h-8 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition-colors cursor-pointer"
                  title="Remove Item"
                  aria-label={`Remove item ${item.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Item Row Form */}
        <form onSubmit={handleAddNewItem} className="p-4 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            placeholder="Add another item (e.g. Milk Tea, Extra Cheese)"
            aria-label="New item name"
            className="input-clean text-xs flex-1 !py-2"
          />
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="number"
              min="0"
              step="0.01"
              value={newItemPrice}
              onChange={(e) => setNewItemPrice(e.target.value)}
              placeholder="LKR Price"
              aria-label="New item price in LKR"
              className="input-clean text-xs w-28 !py-2 text-right font-bold"
            />
            <button
              type="submit"
              className="btn-secondary !py-2 !px-4 text-xs font-bold shrink-0 flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Item</span>
            </button>
          </div>
        </form>

        {/* Tax and Total Calculations */}
        <div className="pt-4 border-t border-slate-100 space-y-2.5 max-w-xs ml-auto text-xs">
          <div className="flex justify-between text-slate-600">
            <span>Items Subtotal:</span>
            <span className="font-bold text-slate-900">{formatLKR(subtotal)}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-600">Tax & Service:</span>
            <div className="flex items-center gap-1">
              <span className="text-slate-400 font-bold">LKR</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={tax}
                onChange={(e) => setTax(Number(e.target.value))}
                aria-label="Tax and service amount"
                className="input-clean text-xs w-24 text-right !py-1 font-bold"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 flex justify-between font-extrabold text-sm text-slate-900">
            <span>Grand Total:</span>
            <span className="text-indigo-600 text-base">{formatLKR(grandTotal)}</span>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/receipt/raw-review')}
            className="btn-secondary !py-2.5 !px-4 text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={handleContinue}
            className="btn-primary !py-2.5 !px-6 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <span>Save & Continue to Item Assignment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
