import React, { useState } from 'react';
import { Expense } from '../types';
import { Plus, Trash2, TrendingUp } from 'lucide-react';

const ExpenseTracker: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [form, setForm] = useState({ amount: '', desc: '', category: 'Food' as Expense['category'] });

  const addExpense = () => {
    if (!form.amount || !form.desc) return;
    const newExpense: Expense = {
      id: Date.now().toString(),
      amount: parseFloat(form.amount),
      description: form.desc,
      category: form.category,
      date: new Date().toLocaleDateString(),
    };
    setExpenses([newExpense, ...expenses]);
    setForm({ amount: '', desc: '', category: 'Food' });
  };

  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="pb-24 px-4 pt-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">旅途记账本</h2>

      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg mb-8">
        <div className="flex items-center gap-2 mb-2 opacity-90">
          <TrendingUp size={20} />
          <span className="text-sm font-medium">总支出</span>
        </div>
        <div className="text-4xl font-bold">¥{total.toFixed(2)}</div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mb-6">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <input
            type="number"
            placeholder="金额"
            className="bg-slate-50 p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <select
            className="bg-slate-50 p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value as any })}
          >
            <option value="Food">餐饮</option>
            <option value="Transport">交通/油费</option>
            <option value="Stay">住宿</option>
            <option value="Ticket">门票</option>
            <option value="Other">其他</option>
          </select>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="备注 (如: 鲁朗石锅鸡)"
            className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
            value={form.desc}
            onChange={(e) => setForm({ ...form, desc: e.target.value })}
          />
          <button
            onClick={addExpense}
            className="bg-teal-600 text-white w-12 rounded-xl flex items-center justify-center shadow-md hover:bg-teal-700 active:scale-95 transition"
          >
            <Plus size={24} />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {expenses.length === 0 && (
          <div className="text-center text-slate-400 py-10">暂无支出记录</div>
        )}
        {expenses.map((exp) => (
          <div key={exp.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center border border-slate-50">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm
                ${exp.category === 'Food' ? 'bg-orange-400' :
                  exp.category === 'Stay' ? 'bg-indigo-400' :
                  exp.category === 'Transport' ? 'bg-blue-400' : 'bg-gray-400'
                }`}>
                {exp.category === 'Food' ? '食' : exp.category === 'Stay' ? '宿' : exp.category === 'Transport' ? '行' : '杂'}
              </div>
              <div>
                <div className="font-medium text-slate-800">{exp.description}</div>
                <div className="text-xs text-slate-400">{exp.date}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-bold text-slate-700">-¥{exp.amount}</span>
              <button onClick={() => setExpenses(expenses.filter(e => e.id !== exp.id))} className="text-slate-300 hover:text-red-500">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseTracker;
