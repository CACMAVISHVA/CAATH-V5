/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Send, 
  User as UserIcon, 
  Calendar, 
  Download,
  Search,
  MessageSquare,
  Sparkles,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { extractDataFromDocument } from '../services/aiService';
import { Document, ExtractedData } from '../types';

const MOCK_CLIENT_FILINGS = [
  { id: '1', type: 'GSTR-3B', dueDate: '20 Mar 2026', status: 'Filed', filedDate: '18 Mar 2026' },
  { id: '2', type: 'TDS Payment', dueDate: '07 Apr 2026', status: 'Upcoming', filedDate: '-' },
  { id: '3', type: 'Income Tax Return', dueDate: '31 Jul 2026', status: 'Pending', filedDate: '-' },
];

const MOCK_MESSAGES = [
  { id: '1', sender: 'CA Rahul', content: 'Hi, please upload your bank statements for Feb 2026.', timestamp: '10:30 AM', isRead: true },
  { id: '2', sender: 'You', content: 'Sure, I will upload them by evening.', timestamp: '11:15 AM', isRead: true },
  { id: '3', sender: 'CA Rahul', content: 'Great, thanks!', timestamp: '11:20 AM', isRead: true },
];

export const ClientPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'documents' | 'messages'>('overview');
  const [isUploading, setIsUploading] = useState(false);
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);
  const [documents, setDocuments] = useState<Document[]>([
    { id: '1', clientId: 'c1', name: 'GST_Certificate.pdf', url: '#', category: 'Legal', version: 1, uploadedBy: 'Client', timestamp: '10 Mar 2026' },
    { id: '2', clientId: 'c1', name: 'PAN_Card.png', url: '#', category: 'Identity', version: 1, uploadedBy: 'Client', timestamp: '10 Mar 2026' },
  ]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setExtractedData(null);

    // Simulate upload and AI extraction
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = (event.target?.result as string).split(',')[1];
      const result = await extractDataFromDocument(base64, file.type);
      
      if (result) {
        setExtractedData(result);
        const newDoc: Document = {
          id: Math.random().toString(36).substr(2, 9),
          clientId: 'c1',
          name: file.name,
          url: '#',
          category: result.category || 'Uncategorized',
          version: 1,
          uploadedBy: 'Client',
          timestamp: new Date().toLocaleDateString(),
          extractedData: result
        };
        setDocuments([newDoc, ...documents]);
      }
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="p-8 space-y-8 h-full bg-matte-black text-slate-300 overflow-y-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold gold-text-gradient">Welcome, Reliance Industries</h2>
          <p className="text-slate-500">Your secure client portal for compliance and document management.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setActiveTab('overview')}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-bold transition-all",
              activeTab === 'overview' ? "bg-gold text-matte-black shadow-[0_0_15px_rgba(212,175,55,0.3)]" : "bg-matte-black-light border border-slate-800 hover:border-gold/50"
            )}
          >
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('documents')}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-bold transition-all",
              activeTab === 'documents' ? "bg-gold text-matte-black shadow-[0_0_15px_rgba(212,175,55,0.3)]" : "bg-matte-black-light border border-slate-800 hover:border-gold/50"
            )}
          >
            Documents
          </button>
          <button 
            onClick={() => setActiveTab('messages')}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-bold transition-all",
              activeTab === 'messages' ? "bg-gold text-matte-black shadow-[0_0_15px_rgba(212,175,55,0.3)]" : "bg-matte-black-light border border-slate-800 hover:border-gold/50"
            )}
          >
            Messages
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="p-6 bg-matte-black-light rounded-2xl border border-slate-800 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-gold" />
                Compliance Status
              </h3>
              <div className="space-y-4">
                {MOCK_CLIENT_FILINGS.map((filing) => (
                  <div key={filing.id} className="flex items-center justify-between p-4 rounded-xl bg-matte-black border border-slate-800 hover:border-gold/30 transition-all">
                    <div>
                      <h4 className="font-bold text-white">{filing.type}</h4>
                      <p className="text-xs text-slate-500">Due: {filing.dueDate}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        filing.status === 'Filed' ? 'bg-emerald-500/10 text-emerald-500' : 
                        filing.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'
                      )}>
                        {filing.status}
                      </span>
                      {filing.status === 'Filed' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-matte-black-light rounded-2xl border border-slate-800 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-gold" />
                  AI Document Assistant
                </h3>
                <label className="cursor-pointer px-4 py-2 bg-gold text-matte-black rounded-xl text-sm font-bold hover:bg-gold-light transition-all flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Upload & Analyze
                  <input type="file" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
                </label>
              </div>

              {isUploading ? (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <Loader2 className="w-12 h-12 text-gold animate-spin" />
                  <p className="text-gold font-bold animate-pulse">AI is analyzing your document...</p>
                </div>
              ) : extractedData ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 bg-matte-black rounded-xl border border-gold/30 gold-border-gradient"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-gold">Extraction Result</h4>
                    <span className="text-xs text-emerald-500 font-bold">{(extractedData.confidence * 100).toFixed(0)}% Confidence</span>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Type</p>
                      <p className="text-white font-medium">{extractedData.type}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Vendor</p>
                      <p className="text-white font-medium">{extractedData.vendor || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Amount</p>
                      <p className="text-white font-bold text-lg">{extractedData.currency} {extractedData.amount?.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Category</p>
                      <p className="text-gold font-bold">{extractedData.category}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <button className="flex-1 py-2 bg-emerald-500 text-white rounded-lg text-sm font-bold hover:bg-emerald-600 transition-all">
                      Confirm & Save
                    </button>
                    <button className="flex-1 py-2 bg-slate-800 text-white rounded-lg text-sm font-bold hover:bg-slate-700 transition-all">
                      Edit Details
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="border-2 border-dashed border-slate-800 rounded-xl p-12 flex flex-col items-center justify-center text-slate-500">
                  <Upload className="w-12 h-12 mb-4 opacity-20" />
                  <p className="text-center max-w-xs">Upload invoices or receipts to automatically extract data and categorize them.</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="p-6 bg-matte-black-light rounded-2xl border border-slate-800 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-gold" />
                Recent Messages
              </h3>
              <div className="space-y-4">
                {MOCK_MESSAGES.map((msg) => (
                  <div key={msg.id} className="p-3 rounded-xl bg-matte-black border border-slate-800">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-gold">{msg.sender}</span>
                      <span className="text-[10px] text-slate-500">{msg.timestamp}</span>
                    </div>
                    <p className="text-sm text-slate-300 line-clamp-2">{msg.content}</p>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setActiveTab('messages')}
                className="w-full mt-6 py-2 bg-gold/10 text-gold border border-gold/20 rounded-xl text-sm font-bold hover:bg-gold/20 transition-all"
              >
                Open Chat
              </button>
            </div>

            <div className="p-6 bg-matte-black-light rounded-2xl border border-slate-800 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gold" />
                Upcoming Deadlines
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 rounded-xl bg-red-500/5 border border-red-500/20">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 flex flex-col items-center justify-center text-red-500">
                    <span className="text-[10px] font-bold uppercase">Mar</span>
                    <span className="text-lg font-bold leading-none">20</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">GSTR-3B Filing</h4>
                    <p className="text-xs text-red-400 font-medium">Due in 2 days</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-800/50 border border-slate-800">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex flex-col items-center justify-center text-slate-400">
                    <span className="text-[10px] font-bold uppercase">Apr</span>
                    <span className="text-lg font-bold leading-none">07</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">TDS Payment</h4>
                    <p className="text-xs text-slate-500 font-medium">Upcoming</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search documents..." 
                className="w-full pl-10 pr-4 py-2.5 bg-matte-black-light border border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
              />
            </div>
            <label className="cursor-pointer px-6 py-2.5 bg-gold text-matte-black rounded-xl text-sm font-bold hover:bg-gold-light transition-all flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Upload Document
              <input type="file" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {documents.map((doc) => (
              <motion.div 
                key={doc.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-matte-black-light rounded-2xl border border-slate-800 hover:border-gold/30 transition-all group"
              >
                <div className="w-full aspect-video bg-matte-black rounded-lg mb-4 flex items-center justify-center text-slate-700">
                  <FileText className="w-12 h-12 opacity-20" />
                </div>
                <h4 className="text-sm font-bold text-white truncate mb-1">{doc.name}</h4>
                <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-4">
                  <span>{doc.category}</span>
                  <span>v{doc.version}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                  <span className="text-[10px] text-slate-500">{doc.timestamp}</span>
                  <button className="p-2 text-slate-400 hover:text-gold transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'messages' && (
        <div className="h-[calc(100vh-250px)] bg-matte-black-light rounded-2xl border border-slate-800 flex overflow-hidden shadow-2xl">
          <div className="w-80 border-r border-slate-800 flex flex-col">
            <div className="p-4 border-b border-slate-800">
              <h3 className="font-bold text-white">Conversations</h3>
            </div>
            <div className="flex-1 overflow-y-auto">
              <div className="p-4 bg-gold/10 border-r-2 border-gold flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold">
                  CR
                </div>
                <div>
                  <p className="text-sm font-bold text-white">CA Rahul</p>
                  <p className="text-xs text-gold">Online</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
                  <UserIcon className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-white">CA Rahul</h4>
              </div>
            </div>
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {MOCK_MESSAGES.map((msg) => (
                <div key={msg.id} className={cn(
                  "flex flex-col max-w-[70%]",
                  msg.sender === 'You' ? "ml-auto items-end" : "items-start"
                )}>
                  <div className={cn(
                    "p-4 rounded-2xl text-sm",
                    msg.sender === 'You' ? "bg-gold text-matte-black font-medium" : "bg-matte-black border border-slate-800 text-slate-300"
                  )}>
                    {msg.content}
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1">{msg.timestamp}</span>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-slate-800 flex gap-3">
              <input 
                type="text" 
                placeholder="Type your message..." 
                className="flex-1 bg-matte-black border border-slate-800 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
              />
              <button className="p-2.5 bg-gold text-matte-black rounded-xl hover:bg-gold-light transition-all">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
