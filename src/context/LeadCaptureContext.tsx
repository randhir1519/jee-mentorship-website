import React, { createContext, useContext, useState } from 'react';
import { LeadForm } from '@/components/LeadForm';
import { LeadFormMode } from '@/types';

interface LeadCaptureContextType {
  isOpen: boolean;
  mode: LeadFormMode;
  openLeadForm: (mode?: LeadFormMode) => void;
  closeLeadForm: () => void;
}

const LeadCaptureContext = createContext<LeadCaptureContextType | undefined>(undefined);

export function LeadCaptureProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<LeadFormMode>('mentorship');

  const openLeadForm = (newMode: LeadFormMode = 'mentorship') => {
    setMode(newMode);
    setIsOpen(true);
  };
  
  const closeLeadForm = () => setIsOpen(false);

  return (
    <LeadCaptureContext.Provider value={{ isOpen, mode, openLeadForm, closeLeadForm }}>
      {children}
      <LeadForm isOpen={isOpen} onClose={closeLeadForm} mode={mode} />
    </LeadCaptureContext.Provider>
  );
}

export function useLeadCapture() {
  const context = useContext(LeadCaptureContext);
  if (context === undefined) {
    throw new Error('useLeadCapture must be used within a LeadCaptureProvider');
  }
  return context;
}
