import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Quote, Order } from '../types';
import { useFirestore } from '../hooks/useFirestore';
import { useAuth } from '../hooks/useAuth';
import { CheckCircle, AlertCircle } from 'lucide-react';

const OrderForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const quote = location.state?.quote as Quote | undefined;
  const [supplierName, setSupplierName] = useState('');
  const [supplierAddress, setSupplierAddress] = useState('');
  const [supplierContact, setSupplierContact] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [paymentTerms, setPaymentTerms] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const { addItem } = useFirestore<Order>('orders');

  if (!quote) return <div>견적서를 선택하세요.</div>;

  const handleSubmit = async () => {
    if (!user) return;

    // 유효성 검사
    if (!supplierName || !supplierAddress || !supplierContact || !deliveryDate || !paymentTerms) {
      setError('모든 필드를 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const order: Omit<Order, 'id'> = {
        quoteId: quote.id,
        userId: user.uid,
        supplierInfo: {
          name: supplierName,
          address: supplierAddress,
          contact: supplierContact,
        },
        deliveryDate: new Date(deliveryDate),
        paymentTerms,
        status: 'draft',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await addItem(order);
      setShowSuccessModal(true);

      // 2초 후 대시보드로 리다이렉트
      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (error) {
      console.error('발주서 저장 실패:', error);
      setError('발주서 저장에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">발주서 생성</h2>

      {/* 에러 메시지 */}
      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md flex items-center">
          <AlertCircle className="w-5 h-5 mr-2" />
          {error}
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">견적서 정보</h3>
        <p>고객: {quote.clientName}</p>
        <p>총액: {quote.totalAmount.toLocaleString()} 원</p>
      </div>
      <div className="mb-4">
        <input
          type="text"
          placeholder="공급사명"
          value={supplierName}
          onChange={(e) => setSupplierName(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md mb-2"
          disabled={isLoading}
        />
        <input
          type="text"
          placeholder="공급사 주소"
          value={supplierAddress}
          onChange={(e) => setSupplierAddress(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md mb-2"
          disabled={isLoading}
        />
        <input
          type="text"
          placeholder="공급사 연락처"
          value={supplierContact}
          onChange={(e) => setSupplierContact(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md mb-2"
          disabled={isLoading}
        />
        <input
          type="date"
          value={deliveryDate}
          onChange={(e) => setDeliveryDate(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md mb-2"
          disabled={isLoading}
        />
        <input
          type="text"
          placeholder="결제조건"
          value={paymentTerms}
          onChange={(e) => setPaymentTerms(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-md"
          disabled={isLoading}
        />
      </div>
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center"
      >
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            저장 중...
          </>
        ) : (
          '발주서 저장'
        )}
      </button>

      {/* 성공 모달 */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="flex items-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-500 mr-3" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">저장 완료</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              발주서가 성공적으로 저장되었습니다.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              잠시 후 대시보드로 이동합니다...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderForm;