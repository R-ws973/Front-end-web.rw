# 프론트엔드 웹 학습 기록

React 컴포넌트와 웹 화면 구성을 연습한 수업 코드입니다. 완성된 서비스와 실습 중간 단계를 구분해 보관합니다.

## 먼저 볼 코드

- [project_a](project_a/): React 앱과 영화 목록 컴포넌트 예제
- [src3-3](src3-3/): Header, Nav, Article을 파일별 컴포넌트로 분리한 예제
- [src3-4](src3-4/): Header, About, Projects, Footer로 구성한 화면
- [src3-5](src3-5/) / [src3-6](src3-6/): 목록 컴포넌트를 포함한 후속 실습

## 폴더 안내

- [project1](project1/): package.json을 포함한 React 실습 앱
- [project_a](project_a/): package.json을 포함한 React 실습 앱
- [src3-1](src3-1/): 함수 컴포넌트 기본 구성
- [src3-2](src3-2/): 한 파일에서 Header, Nav, Article 구성
- [src3-3](src3-3/) 이후: 컴포넌트 분리와 화면 구성의 단계별 소스

`src3-*` 폴더는 독립 실행용 package.json이 없는 소스 모음입니다. 그대로 `npm start`를 실행할 수 있는 앱과 구분해 열람하세요.

## 기술과 실행 방법

확인된 구성: JavaScript, React, CSS, react-scripts(Create React App).
저장소 루트 대신 실행할 앱 폴더로 이동합니다.

```bash
git clone https://github.com/R-ws973/Front-end-web.rw.git
cd Front-end-web.rw/project_a
npm ci
npm start
```

`project1`도 해당 폴더의 package.json과 README를 확인한 뒤 실행합니다.
빌드는 앱 폴더에서 `npm run build`, 테스트는 `npm test -- --watchAll=false`입니다.
이 문서 정리에서는 기존 앱의 실행·테스트 통과 여부를 검증하지 않았습니다.

## 열람 시 참고

수업 예제와 연습 코드를 포함합니다. 제품 수준의 완성도나 모든 기능의 구현을 의미하지 않습니다.
면접용 기록은 각 작업에 실제 변경 내용·고민한 점·확인 결과를 남깁니다.

## 다음 정리 작업

- [ ] 실습마다 실행 화면과 배운 점 추가
- [ ] src3-* 예제별 실행 절차 정리
- [ ] 대표 실습을 골라 입력 처리와 예외 상황 개선

[작업 규칙](CONTRIBUTING.md)
