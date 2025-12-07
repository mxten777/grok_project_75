import jsPDF from 'jspdf';
import type { Quote, Order, Contract } from '../types';

export const generateQuotePDF = (quote: Quote) => {
  const doc = new jsPDF();
  doc.text('견적서', 20, 20);
  doc.text(`고객: ${quote.clientName}`, 20, 40);
  doc.text(`이메일: ${quote.clientEmail}`, 20, 50);
  doc.text('품목:', 20, 70);
  let y = 80;
  quote.items.forEach((item, index) => {
    doc.text(`${index + 1}. ${item.name} - 수량: ${item.quantity}, 단가: ${item.unitPrice}, 합계: ${item.total}`, 20, y);
    y += 10;
  });
  doc.text(`총액: ${quote.totalAmount}`, 20, y + 10);
  return doc.output('blob');
};

export const generateOrderPDF = (order: Order) => {
  const doc = new jsPDF();
  doc.text('발주서', 20, 20);
  doc.text(`공급사: ${order.supplierInfo.name}`, 20, 40);
  doc.text(`주소: ${order.supplierInfo.address}`, 20, 50);
  doc.text(`연락처: ${order.supplierInfo.contact}`, 20, 60);
  doc.text(`납기일: ${order.deliveryDate.toDateString()}`, 20, 70);
  doc.text(`결제조건: ${order.paymentTerms}`, 20, 80);
  return doc.output('blob');
};

export const generateContractPDF = (contract: Contract) => {
  const doc = new jsPDF();
  doc.text('계약서', 20, 20);
  contract.clauses.forEach((clause, index) => {
    doc.text(`${index + 1}. ${clause}`, 20, 40 + index * 10);
  });
  if (contract.signatures.partyA) {
    // 서명 이미지 추가 (간단히 텍스트로)
    doc.text('서명: [서명 이미지]', 20, 100);
  }
  return doc.output('blob');
};