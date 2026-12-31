# Vocabulary Atelier

나만의 영단어장을 만드는 무료 정적 웹사이트입니다.

## 현재 기능
- 기본 단어 없이 빈 단어장에서 시작합니다.
- JPG·PNG·WebP 교재 사진을 브라우저에서 OCR 문자 인식합니다.
- 인식 결과를 ChatGPT에 붙여넣어 단어·뜻·품사·발음·예문을 정리한 뒤 단어장에 저장할 수 있습니다.
- 플래시카드, 객관식 퀴즈, 오늘 복습, 오답 노트, 즐겨찾기, 학습 리포트, 인쇄, JSON 백업을 지원합니다.
- 단어와 학습 기록은 현재 브라우저의 localStorage에 저장됩니다.

## GitHub Pages 게시
1. 저장소 Settings → Pages로 이동합니다.
2. Build and deployment에서 Deploy from a branch를 선택합니다.
3. Branch는 main, 폴더는 /(root)로 선택하고 Save를 누릅니다.
4. GitHub Pages에 게시 완료가 표시되면 https://leohuny.github.io/vocabularywithai/ 에서 엽니다.

## 사진 인식과 AI 뜻풀이의 차이
- 사진 글자 인식(OCR)은 Tesseract.js를 이용해 브라우저 안에서 수행합니다. 사진 파일을 별도 AI 서버로 전송하지 않습니다. OCR 결과에는 오탈자가 있을 수 있으므로 원본 사진과 대조해야 합니다.
- OCR은 뜻이나 문맥을 이해하는 AI 분석이 아닙니다. 인식한 텍스트를 ChatGPT 대화에 붙여넣어 단어·뜻·예문을 정리한 다음, 결과를 이 사이트의 입력란에 붙여넣어 저장할 수 있습니다.
- Google AI Studio는 만 18세 이상 사용 가능한 서비스이며, Gemini API 약관에도 연령 및 API 클라이언트 제한이 있습니다. 따라서 이 프로젝트에는 Google AI Studio API 키 연결을 포함하지 않았습니다. 공식 안내: https://support.google.com/googleone/answer/16105039?hl=ko-KR

## 비용·개인정보
- GitHub Pages 정적 호스팅은 무료 플랜으로 게시할 수 있습니다.
- 이 사이트는 AI API 키나 결제 정보를 요구하지 않습니다.
- Tesseract.js 실행 파일과 영어 인식 데이터는 처음 사용할 때 CDN에서 내려받을 수 있지만, 사진 자체는 브라우저 안에서 처리합니다.
- 단어 데이터는 해당 브라우저에 저장됩니다. 기기를 바꾸기 전에 JSON 백업을 내려받아 보관하세요.
