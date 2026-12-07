'use client';

import { useState, useEffect, useCallback } from 'react';
import { models } from '@/lib/pricing';

const COFFEE_PRICE_USD = 5000 / 1400; // 한 잔 가격 (USD), 환율 1,400원/달러 기준

export default function Home() {
  const [inputTokens, setInputTokens] = useState('');
  const [outputTokens, setOutputTokens] = useState('');
  const [cacheTokens, setCacheTokens] = useState('');

  const [history, setHistory] = useState<Array<{
    id: string;
    timestamp: string;
    input: number;
    output: number;
    cache: number;
    results: Array<{ model: string; cost: number }>;
    cheapestModel: string;
    coffeeCups: number;
  }>>([]);

  // Load history from localStorage on client side
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('tokenCalcHistory');
      if (saved) {
        try {
          setHistory(JSON.parse(saved));
        } catch {
          // ignore invalid JSON
        }
      }
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('tokenCalcHistory', JSON.stringify(history));
    }
  }, [history]);

  const calculate = useCallback(() => {
    const inNum = parseFloat(inputTokens) || 0;
    const outNum = parseFloat(outputTokens) || 0;
    const cacheNum = parseFloat(cacheTokens) || 0;

    if (inNum < 0 || outNum < 0 || cacheNum < 0) return;

    const results = models.map(m => {
      const cost =
        inNum * m.inputPricePerToken +
        outNum * m.outputPricePerToken +
        cacheNum * m.cachePricePerToken;
      return { model: m.name, cost };
    });

    // Find cheapest
    const sorted = [...results].sort((a, b) => a.cost - b.cost);
    const cheapest = sorted[0];
    const cheapestModel = cheapest.model;
    const cheapestCost = cheapest.cost;

    // Coffee cups (round to 2 decimal places)
    const coffeeCups = Math.max(0, cheapestCost / COFFEE_PRICE_USD);

    const newEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleString(),
      input: inNum,
      output: outNum,
      cache: cacheNum,
      results,
      cheapestModel,
      coffeeCups: Number(coffeeCups.toFixed(2)),
    };

    setHistory(prev => [newEntry, ...prev]);
  }, [inputTokens, outputTokens, cacheTokens]);

  const clearHistory = () => {
    if (window.confirm('계산 기록을 모두 삭제하시겠습니까?')) {
      setHistory([]);
    }
  };

  const downloadHistoryAsCSV = () => {
    if (history.length === 0) {
      alert('다운로드할 기록이 없습니다.');
      return;
    }

    // CSV 헤더 생성
    const headers = [
      'timestamp',
      'input_tokens',
      'output_tokens',
      'cache_tokens',
      'model',
      'cost_usd',
      'cheapest_model',
      'coffee_cups_equivalent'
    ];

    // CSV 행 생성
    const rows = history.flatMap(entry =>
      entry.results.map(result => ({
        timestamp: entry.timestamp,
        input_tokens: entry.input,
        output_tokens: entry.output,
        cache_tokens: entry.cache,
        model: result.model,
        cost_usd: result.cost.toFixed(4),
        cheapest_model: entry.cheapestModel,
        coffee_cups_equivalent: entry.coffeeCups
      }))
    );

    // CSV 문자열 생성
    const csvContent = [
      headers.join(','),
      ...rows.map(row => {
        const cells = headers.map(header => {
          // @ts-ignore - We know these keys exist on the row object
          let value = row[header];
          // 값에 쉼표나 줄바꿈이 포함된 경우 따옴표로 감싸기
          const strValue = String(value);
          if (strValue.includes(',') || strValue.includes('\n') || strValue.includes('"')) {
            return `"${strValue.replace(/"/g, '""')}"`;
          }
          return strValue;
        });
        return cells.join(',');
      })
    ].join('\n');

    // Blob 생성 및 다운로드
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `token_calculation_history_${new Date().toISOString().slice(0, 10)}.csv`
    );
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center p-6">
      <div className="w-full max-w-xl mb-4">
        <h1 className="text-3xl font-bold">토큰 비용 계산기</h1>
        <div className="mt-2 flex space-x-3">
          <a
            href="/models"
            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
          >
            모델 관리
          </a>
          <a
            href="https://tokencalculator-nu.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
          >
            라이브 버전
          </a>
        </div>
      </div>

      <div className="w-full max-w-xl space-y-4">
        {/* Input fields */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            입력 토큰 수
          </label>
          <input
            type="number"
            min="0"
            value={inputTokens}
            onChange={e => setInputTokens(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
            placeholder="예: 1000"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            출력 토큰 수
          </label>
          <input
            type="number"
            min="0"
            value={outputTokens}
            onChange={e => setOutputTokens(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
            placeholder="예: 500"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            캐시 토큰 수
          </label>
          <input
            type="number"
            min="0"
            value={cacheTokens}
            onChange={e => setCacheTokens(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
            placeholder="예: 200"
          />
        </div>

        {/* Disable button if all fields empty or any field contains invalid/negative number */}
        <button
          onClick={calculate}
          disabled={
            !(inputTokens.trim() || outputTokens.trim() || cacheTokens.trim()) ||
            !( (inputTokens === '' || (!isNaN(parseFloat(inputTokens)) && parseFloat(inputTokens) >= 0)) &&
               (outputTokens === '' || (!isNaN(parseFloat(outputTokens)) && parseFloat(outputTokens) >= 0)) &&
               (cacheTokens === '' || (!isNaN(parseFloat(cacheTokens)) && parseFloat(cacheTokens) >= 0)) )
          }
          className="w-full px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
        >
          계산하기
        </button>
      </div>

      {/* Results table */}
      {history.length > 0 && (
        <>
          <h2 className="mt-8 text-2xl font-semibold">최근 계산 결과</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg shadow-md">
              <thead>
                <tr className="border-b">
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                    모델
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                    비용 (USD)
                  </th>
                </tr>
              </thead>
              <tbody>
                {history[0].results.map((r, idx) => {
                  const isCheapest =
                    r.model === history[0].cheapestModel &&
                    history[0].results.some(
                      res => res.model === r.model && res.cost === r.cost
                    );
                  return (
                    <tr
                      key={idx}
                      className={`${isCheapest
                        ? 'bg-yellow-50 dark:bg-yellow-900/20'
                        : ''} border-b`}
                    >
                      <td className="px-4 py-2 text-sm text-gray-800 dark:text-gray-200">
                        {r.model}
                      </td>
                      <td className="px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-200">
                        {r.cost.toFixed(4)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-3">
            <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              가장 저렴한 모델: <span className="text-blue-600">{history[0].cheapestModel}</span>
            </p>
            <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              총 비용:{' '}
              <span className="text-blue-600">
                {history[0].results.find(
                  r => r.model === history[0].cheapestModel
                )?.cost.toFixed(4) ?? '0'} USD
              </span>
            </p>
            <p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              커피 잔으로 환산: <span className="text-brown-600">
                {history[0].coffeeCups} 잔
              </span>
            </p>

            {/* CSV Download Button */}
            <div className="mt-4 flex items-center">
              <button
                onClick={downloadHistoryAsCSV}
                className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                계산 기록 CSV 다운로드
              </button>
            </div>
          </div>

          {/* History list */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold">계산 기록</h3>
            <button
              onClick={clearHistory}
              className="mt-2 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
            >
              기록 삭제
            </button>
            <ul className="mt-4 space-y-2 max-h-60 overflow-y-auto border rounded">
              {history.slice(1).map(entry => (
                <li key={entry.id} className="p-3 bg-gray-50 dark:bg-gray-700 rounded">
                  <div className="flex justify-between">
                    <span className="font-medium">{entry.timestamp}</span>
                    <span className="text-sm text-gray-500">
                      {entry.coffeeCups} 잔
                    </span>
                  </div>
                  <div className="mt-1 text-sm">
                    입력: {entry.input} &nbsp;|&nbsp; 출력: {entry.output} &nbsp;|&nbsp;
                    캐시: {entry.cache}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}