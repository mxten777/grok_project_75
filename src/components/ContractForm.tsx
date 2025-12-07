import { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Order, Contract } from '../types';
import { useFirestore } from '../hooks/useFirestore';
import { useAuth } from '../hooks/useAuth';
import { CheckCircle, AlertCircle } from 'lucide-react';

const ContractForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const order = location.state?.order as Order | undefined;
  const [clauses, setClauses] = useState<string[]>([
    '제1조: 계약의 목적',
    '제2조: 계약기간',
    '제3조: 대금지급',
    '제4조: 책임과 의무'
  ]);
  const [signature, setSignature] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [error, setError] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { user } = useAuth();
  const { addItem } = useFirestore<Contract>('contracts');

  if (!order) return <div>발주서를 선택하세요.</div>;

  const addClause = () => {
    setClauses([...clauses, '새 조항']);
  };

  const updateClause = (index: number, value: string) => {
    const newClauses = [...clauses];
    newClauses[index] = value;
    setClauses(newClauses);
  };

  const removeClause = (index: number) => {
    setClauses(clauses.filter((_, i) => i !== index));
  };

  const handleSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const dataURL = canvas.toDataURL();
      setSignature(dataURL);
    }
  };

  const handleSubmit = async () => {
    if (!user || !order) return;

    // 서명 확인
    if (!signature) {
      setError('서명을 완료해주세요.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const contract: Omit<Contract, 'id'> = {
        orderId: order.id,
        userId: user.uid,
        clauses,
        status: 'draft',
        signatures: {
          partyA: signature,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await addItem(contract);
      setShowSuccessModal(true);

      // 2초 후 대시보드로 리다이렉트
      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (error) {
      console.error('계약서 저장 실패:', error);
      setError('계약서 저장에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">전자계약서 작성</h2>

      {/* 에러 메시지 */}
      {error && (
        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md flex items-center">
          <AlertCircle className="w-5 h-5 mr-2" />
          {error}
        </div>
      )}

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">계약 조항</h3>
        {clauses.map((clause, index) => (
          <div key={index} className="flex mb-2">
            <textarea
              value={clause}
              onChange={(e) => updateClause(index, e.target.value)}
              className="flex-1 p-2 border border-gray-300 rounded-md mr-2"
              rows={2}
              disabled={isLoading}
            />
            <button
              onClick={() => removeClause(index)}
              className="text-red-500 hover:text-red-700"
            >
              삭제
            </button>
          </div>
        ))}
        <button
          onClick={addClause}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          조항 추가
        </button>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">서명</h3>
        <canvas
          ref={canvasRef}
          width={400}
          height={200}
          className="border border-gray-300"
          onMouseUp={handleSignature}
          style={{ pointerEvents: isLoading ? 'none' : 'auto' }}
        />
        <button
          onClick={() => {
            const canvas = canvasRef.current;
            if (canvas) {
              const ctx = canvas.getContext('2d');
              if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
              setSignature('');
            }
          }}
          disabled={isLoading}
          className="mt-2 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          서명 지우기
        </button>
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
          '계약서 저장'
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
              계약서가 성공적으로 저장되었습니다.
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

export default ContractForm;