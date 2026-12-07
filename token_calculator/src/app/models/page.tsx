'use client';

import { useState } from 'react';
import { Model, models } from '@/lib/pricing';

// Helper function to save models to pricing.ts file
// Note: In a real app, this would be done via an API route
// For this demo, we'll simulate by showing what would be saved
const saveModelsToFile = async (updatedModels: Model[]) => {
  // In a real implementation, this would send a request to an API endpoint
  // that would update the src/lib/pricing.ts file
  // For now, we'll just show an alert with what would be saved
  const formattedModels = updatedModels
    .map(
      m => `  {
    id: "${m.id}",
    name: "${m.name}",
    inputPricePerToken: ${m.inputPricePerToken},   // ${
        (m.inputPricePerToken * 1e6).toFixed(2)
      } per 1M tokens
    ,
    outputPricePerToken: ${m.outputPricePerToken}, // ${
        (m.outputPricePerToken * 1e6).toFixed(2)
      } per 1M tokens
    ,
    cachePricePerToken: ${m.cachePricePerToken},   // ${
        (m.cachePricePerToken * 1e6).toFixed(2)
      } per 1M tokens
  }`
    )
    .join(',\n');

  const fileContent = `// Pricing per token (adjust as needed)
// In practice, prices are often per 1M tokens; adjust divisor accordingly.
// Values are in USD per token (tiny fractions)
export interface Model {
  id: string;
  name: string;
  inputPricePerToken: number; // price per token in USD
  outputPricePerToken: number;
  cachePricePerToken: number;
}

export const models: Model[] = [
${formattedModels}
];`;

  alert(
    'Following content would be saved to src/lib/pricing.ts:\n\n' +
      fileContent
  );
  // In a real app, you would make an API call here to update the file
};

export default function ModelsManagement() {
  const [modelData, setModelData] = useState<Model[]>(models);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [inputValues, setInputValues] = useState<{
    id: string;
    name: string;
    inputPricePerToken: string;
    outputPricePerToken: string;
    cachePricePerToken: string;
  }>({
    id: '',
    name: '',
    inputPricePerToken: '',
    outputPricePerToken: '',
    cachePricePerToken: '',
  });

  // Initialize form with selected model when editing
  const startEditing = (model: Model) => {
    setEditingId(model.id);
    setInputValues({
      id: model.id,
      name: model.name,
      inputPricePerToken: model.inputPricePerToken.toString(),
      outputPricePerToken: model.outputPricePerToken.toString(),
      cachePricePerToken: model.cachePricePerToken.toString(),
    });
  };

  const stopEditing = () => {
    setEditingId(null);
    setInputValues({
      id: '',
      name: '',
      inputPricePerToken: '',
      outputPricePerToken: '',
      cachePricePerToken: '',
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setInputValues(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    const { id, name, inputPricePerToken, outputPricePerToken, cachePricePerToken } =
      inputValues;

    if (!id || !name || !inputPricePerToken || !outputPricePerToken || !cachePricePerToken) {
      alert('모든 필드를 입력해주세요.');
      return;
    }

    const inputPrice = parseFloat(inputPricePerToken);
    const outputPrice = parseFloat(outputPricePerToken);
    const cachePrice = parseFloat(cachePricePerToken);

    if (isNaN(inputPrice) || isNaN(outputPrice) || isNaN(cachePrice)) {
      alert('가격은 숫자로 입력해주세요.');
      return;
    }

    if (editingId) {
      // Update existing model
      setModelData(prev =>
        prev.map(model =>
          model.id === editingId
            ? {
                ...model,
                name,
                inputPricePerToken: inputPrice,
                outputPricePerToken: outputPrice,
                cachePricePerToken: cachePrice,
              }
            : model
        )
      );
    } else {
      // Add new model
      const newModel: Model = {
        id: `${name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
        name,
        inputPricePerToken: inputPrice,
        outputPricePerToken: outputPrice,
        cachePricePerToken: cachePrice,
      };
      setModelData(prev => [...prev, newModel]);
    }

    stopEditing();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('정말로 이 모델을 삭제하시겠습니까?')) {
      setModelData(prev => prev.filter(model => model.id !== id));
    }
  };

  const handleSaveToFile = () => {
    saveModelsToFile(modelData);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">모델 가격 관리</h1>
      <div className="w-full max-w-4xl space-y-6">
        {/* Add/Edit Form */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">
            {editingId ? '모델 수정' : '새 모델 추가'}
          </h2>
          <form className="space-y-4" onSubmit={e => e.preventDefault()}>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                모델 ID
              </label>
              <input
                type="text"
                name="id"
                value={inputValues.id}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
                placeholder="예: gpt-4"
                disabled={!!editingId}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                모델 이름
              </label>
              <input
                type="text"
                name="name"
                value={inputValues.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
                placeholder="예: GPT-4"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                입력 토큰 가격 (USD per token)
              </label>
              <input
                type="number"
                name="inputPricePerToken"
                value={inputValues.inputPricePerToken}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
                step="any"
                min="0"
                placeholder="예: 0.015e-6"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                출력 토큰 가격 (USD per token)
              </label>
              <input
                type="number"
                name="outputPricePerToken"
                value={inputValues.outputPricePerToken}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
                step="any"
                min="0"
                placeholder="예: 0.60e-6"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                캐시 토큰 가격 (USD per token)
              </label>
              <input
                type="number"
                name="cachePricePerToken"
                value={inputValues.cachePricePerToken}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
                step="any"
                min="0"
                placeholder="예: 0.015e-6"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={stopEditing}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                취소
              </button>
              <button
                type="submit"
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                {editingId ? '수정하기' : '추가하기'}
              </button>
            </div>
          </form>
        </div>

        {/* Models List */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">등록된 모델 목록</h2>
          {modelData.length === 0 ? (
            <p className="text-gray-500">등록된 모델이 없습니다.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b">
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                      모델 ID
                    </th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                      모델 이름
                    </th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                      입력 가격 (USD/token)
                    </th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                      출력 가격 (USD/token)
                    </th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                      캐시 가격 (USD/token)
                    </th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                      작업
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {modelData.map(model => (
                    <tr key={model.id} className="border-b">
                      <td className="px-4 py-2 text-sm text-gray-800 dark:text-gray-200">
                        {model.id}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-800 dark:text-gray-200">
                        {model.name}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-800 dark:text-gray-200">
                        {model.inputPricePerToken.toFixed(8)}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-800 dark:text-gray-200">
                        {model.outputPricePerToken.toFixed(8)}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-800 dark:text-gray-200">
                        {model.cachePricePerToken.toFixed(8)}
                      </td>
                      <td className="px-4 py-2 text-sm space-x-2">
                        <button
                          onClick={() => startEditing(model)}
                          className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-xs"
                        >
                          수정
                        </button>
                        <button
                          onClick={() => handleDelete(model.id)}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                        >
                          삭제
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-4 flex justify-end">
            <button
              onClick={handleSaveToFile}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              가격 파일 저장 (시뮬레이션)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}