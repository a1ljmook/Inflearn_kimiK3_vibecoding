# 토큰 비용 계산기

다음.js로 구현된 토큰 비용 계산기입니다.

## 기능

- 입력 토큰, 출력 토큰, 캐시 토큰 3개 필드 입력
- 모델별 비용 계산 및 표로 표시
- 가장 저렴한 모델 강조 표시
- 총 비용을 커피 잔으로 환산 (한 잔 5,000원)
- 브라우저 로컬 스토리지에 계산 기록 저장 및 목록 표시
- 가격 테이블은 `src/lib/pricing.ts`에서 수정 가능 (서버 API 대신 정적 파일)

## 실행 방법

1. 의존성 설치 (이미 완료됨)
   ```bash
   npm install
   ```
2. 개발 서버 실행
   ```bash
   npm run dev
   ```
3. 브라우저에서 `http://localhost:3000` 접속


## 실행중인지 확인

### 포트로 확인
(bash)
netstat -ano | grep :3000
(powershell)
netstat -ano | findstr :3000
### node 프로세스 전체 확인
(bash)
tasklist | grep -i node

## 프로세스 종료

### 다른 터미널에서 PID로 종료
(bash) 포트로 PID 확인 후
netstat -ano | grep :3000
(bash) PID 종료 (Git Bash에서는 슬래시가 경로로 변환되므로 // 사용)
taskkill //PID 12345 //F
(bash) 자식 프로세스까지 함께 종료하려면
taskkill //PID 12345 //T //F

(powershell)
taskkill /PID 12345 /F

### 노드 프로세스 전부 종료
(bash)
taskkill //IM node.exe //F
(powershell)
taskkill /IM node.exe /F


## 가격 수정

`src/lib/pricing.ts` 파일을 열어 각 모델의 가격을 편집하세요.
가격은 토큰당 KRW 단위로 입력합니다 (예: 0.0002 = 0.02원 per token).

## 기록

계산 기록은 브라우저의 로컬 스토리지에 저장되며, "기록 삭제" 버튼으로 전체를 초기화할 수 있습니다.

## 빌드 및 배포

정적 배포가 필요하면:
```bash
npm run build
npm start
```
또는 Vercel 등에 배포 가능.

프로덕션 주소는 https://tokencalculator-nu.vercel.app 입니다.

---
구현 완료: 2026-12-05
Vercel 배포 완료: 2026-12-06