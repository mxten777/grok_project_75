export interface User {
  uid: string;
  email: string;
  displayName?: string;
  company?: string;
}

export interface Item {
  name: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Quote {
  id: string;
  userId: string;
  items: Item[];
  totalAmount: number;
  status: 'draft' | 'review' | 'confirmed' | 'signed';
  createdAt: Date;
  updatedAt: Date;
  clientName: string;
  clientEmail: string;
}

export interface Order {
  id: string;
  quoteId: string;
  userId: string;
  supplierInfo: {
    name: string;
    address: string;
    contact: string;
  };
  deliveryDate: Date;
  paymentTerms: string;
  status: 'draft' | 'processing' | 'confirmed' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

export interface Contract {
  id: string;
  orderId: string;
  userId: string;
  clauses: string[];
  status: 'draft' | 'review' | 'confirmed' | 'signed';
  signatures: {
    partyA: string; // base64 signature
    partyB?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}