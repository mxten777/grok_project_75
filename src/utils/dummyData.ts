import type { Quote, Order, Contract } from '../types';

export const dummyQuotes: Quote[] = [
  {
    id: '1',
    userId: 'user1',
    items: [
      { name: '제품 A', quantity: 10, unitPrice: 10000, total: 100000 },
      { name: '제품 B', quantity: 5, unitPrice: 20000, total: 100000 },
    ],
    totalAmount: 200000,
    status: 'confirmed',
    createdAt: new Date(),
    updatedAt: new Date(),
    clientName: 'ABC 회사',
    clientEmail: 'contact@abc.com',
  },
];

export const dummyOrders: Order[] = [
  {
    id: '1',
    quoteId: '1',
    userId: 'user1',
    supplierInfo: {
      name: 'XYZ 공급사',
      address: '서울시 강남구',
      contact: '02-123-4567',
    },
    deliveryDate: new Date(),
    paymentTerms: '30일 이내',
    status: 'confirmed',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const dummyContracts: Contract[] = [
  {
    id: '1',
    orderId: '1',
    userId: 'user1',
    clauses: [
      '제1조: 계약의 목적은 제품 공급이다.',
      '제2조: 계약기간은 1년이다.',
    ],
    status: 'signed',
    signatures: {
      partyA: 'data:image/png;base64,...', // placeholder
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];