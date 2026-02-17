"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Types ---
export type DocStatus = 'pending' | 'uploaded' | 'verified' | 'rejected';

export interface Document {
    id: string;
    title: string;
    category: 'Iglesia' | 'Pastor' | 'Extra';
    status: DocStatus;
    date: string;
}

export interface Member {
    id: string;
    name: string;
    dni: string;
    church: string;
    status: 'Activo' | 'Pendiente' | 'Inactivo';
    validity: string;
    uploads: number;
    total: number;
    documents: Document[];
    photoUrl?: string;
}

export interface Transaction {
    id: string;
    memberId: string;
    memberName: string;
    amount: number;
    date: string;
    concept: string;
    method: 'Efectivo' | 'Transferencia' | 'Depósito';
    status: 'Verificado' | 'Pendiente';
}

interface AppContextType {
    members: Member[];
    transactions: Transaction[];
    updateDocumentStatus: (memberId: string, docId: string, status: DocStatus) => void;
    uploadDocument: (memberId: string, docId: string) => void;
    addMember: (member: Member) => void;
    addTransaction: (transaction: Omit<Transaction, 'id' | 'date' | 'status'>) => void;
}

// --- Initial Data ---
const INITIAL_DOCS: Document[] = [
    { id: "doc1", title: "Acta Fundacional", category: "Iglesia", status: "pending", date: "-" },
    { id: "doc2", title: "Estatuto de la Iglesia", category: "Iglesia", status: "pending", date: "-" },
    { id: "doc3", title: "Nómina Comisión Directiva", category: "Iglesia", status: "pending", date: "-" },
    { id: "doc4", title: "Declaración de Fe (Credo)", category: "Iglesia", status: "pending", date: "-" },
    { id: "doc5", title: "DNI Pastor (Ambos Lados)", category: "Pastor", status: "pending", date: "-" },
    { id: "doc6", title: "Acta Matrimonial del Pastor", category: "Pastor", status: "pending", date: "-" },
    { id: "doc7", title: "Acta de Ordenamiento", category: "Pastor", status: "pending", date: "-" },
    { id: "doc8", title: "Certificado Estudios Teológicos", category: "Pastor", status: "pending", date: "-" },
    { id: "doc9", title: "Foto Carnet del Pastor", category: "Pastor", status: "pending", date: "-" },
];

const INITIAL_MEMBERS: Member[] = [
    {
        id: "P001",
        name: "Ricardo Gómez",
        dni: "20.123.456",
        church: "Iglesia El Shaddai",
        status: "Activo",
        validity: "31/12/2026",
        uploads: 2,
        total: 9,
        documents: INITIAL_DOCS.map(d =>
            d.id === "doc1" || d.id === "doc4" ? { ...d, status: "verified", date: "10/01/2026" } : d
        )
    },
    {
        id: "P002",
        name: "Pastor Demo",
        dni: "12.345.678",
        church: "Iglesia Pentecostal de la Gracia",
        status: "Pendiente",
        validity: "-",
        uploads: 0,
        total: 9,
        documents: [...INITIAL_DOCS]
    }
];

const INITIAL_TRANSACTIONS: Transaction[] = [
    { id: 'TR-9981', memberId: 'P001', memberName: 'Ricardo Gómez', concept: 'Cuota Enero 2026', amount: 5000, status: 'Verificado', date: '14/02/2026', method: 'Transferencia' },
    { id: 'TR-9980', memberId: 'P002', memberName: 'Pastor Demo', concept: 'Cuota Enero 2026', amount: 5000, status: 'Pendiente', date: '14/02/2026', method: 'Efectivo' },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
    const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);

    // Persistence (Simulated)
    useEffect(() => {
        const savedMembers = localStorage.getItem('fipa_demo_data');
        if (savedMembers) setMembers(JSON.parse(savedMembers));

        const savedTrans = localStorage.getItem('fipa_demo_transactions');
        if (savedTrans) setTransactions(JSON.parse(savedTrans));
    }, []);

    useEffect(() => {
        localStorage.setItem('fipa_demo_data', JSON.stringify(members));
    }, [members]);

    useEffect(() => {
        localStorage.setItem('fipa_demo_transactions', JSON.stringify(transactions));
    }, [transactions]);

    const updateDocumentStatus = (memberId: string, docId: string, status: DocStatus) => {
        setMembers(prev => prev.map(m => {
            if (m.id !== memberId) return m;
            const updatedDocs = m.documents.map(d => d.id === docId ? { ...d, status, date: status === 'verified' ? new Date().toLocaleDateString() : d.date } : d);
            const verifiedCount = updatedDocs.filter(d => d.status === 'verified').length;

            return {
                ...m,
                documents: updatedDocs,
                uploads: updatedDocs.filter(d => d.status !== 'pending').length,
                status: verifiedCount === m.total ? 'Activo' : m.status,
                validity: verifiedCount === m.total ? '31/12/2026' : m.validity
            };
        }));
    };

    const uploadDocument = (memberId: string, docId: string) => {
        setMembers(prev => prev.map(m => {
            if (m.id !== memberId) return m;
            const updatedDocs = m.documents.map(d => d.id === docId ? { ...d, status: 'uploaded' as DocStatus, date: 'Hoy' } : d);
            return {
                ...m,
                documents: updatedDocs,
                uploads: updatedDocs.filter(d => d.status !== 'pending').length
            };
        }));
    };

    const addMember = (member: Member) => {
        setMembers(prev => [...prev, member]);
    };

    const addTransaction = (transaction: Omit<Transaction, 'id' | 'date' | 'status'>) => {
        const newTr: Transaction = {
            ...transaction,
            id: `TR-${Math.floor(1000 + Math.random() * 9000)}`,
            date: new Date().toLocaleDateString(),
            status: 'Verificado' // Manual payments are auto-verified
        };
        setTransactions(prev => [newTr, ...prev]);
    };

    return (
        <AppContext.Provider value={{ members, transactions, updateDocumentStatus, uploadDocument, addMember, addTransaction }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within an AppProvider');
    return context;
}
