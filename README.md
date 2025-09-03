# Todo List Manager 📝

간단하고 우아한 할일 목록 관리 웹 애플리케이션입니다. 로컬 저장소를 사용하여 데이터를 영구적으로 보관하며, 직관적인 인터페이스로 할일을 효율적으로 관리할 수 있습니다.

## 🌟 주요 기능

- ✅ **할일 추가/삭제** - 간단한 입력으로 할일을 추가하고 불필요한 항목을 삭제
- 🎯 **완료 체크** - 체크박스로 할일의 완료 상태를 쉽게 관리
- ✏️ **인라인 편집** - 클릭 한 번으로 할일 내용을 즉시 수정
- 🔍 **필터링** - 전체/미완료/완료 상태별로 할일을 분류해서 보기
- 📊 **통계 표시** - 총 할일 개수, 미완료, 완료 개수를 한눈에 확인
- 💾 **로컬 저장소** - 브라우저를 닫아도 데이터가 자동으로 보존
- 📱 **반응형 디자인** - 데스크톱과 모바일에서 모두 완벽하게 동작

## 🚀 사용 방법

### 로컬에서 실행

1. 레포지토리를 클론합니다:
```bash
git clone https://github.com/mku813/todo-list-manager.git
```

2. 프로젝트 폴더로 이동:
```bash
cd todo-list-manager
```

3. `index.html` 파일을 브라우저에서 열기:
   - 파일을 더블클릭하거나
   - 브라우저에 파일을 드래그 앤 드롭하거나
   - Live Server 등의 확장 프로그램 사용

### GitHub Pages로 접속

곧 GitHub Pages를 통해 온라인에서도 사용할 수 있도록 설정할 예정입니다.

## 🎨 사용법

### 기본 조작
1. **할일 추가**: 상단 입력창에 할일을 입력하고 "추가" 버튼을 클릭하거나 Enter 키를 누릅니다
2. **완료 표시**: 할일 왼쪽의 체크박스를 클릭하여 완료 상태를 변경합니다
3. **수정하기**: "수정" 버튼을 클릭하여 할일 내용을 편집합니다
4. **삭제하기**: "삭제" 버튼을 클릭하여 할일을 제거합니다

### 필터링
- **전체**: 모든 할일을 표시
- **미완료**: 아직 완료하지 않은 할일만 표시
- **완료**: 완료된 할일만 표시

### 수정 모드
- 수정 버튼 클릭 시 인라인 편집 모드로 전환
- Enter 키 또는 "저장" 버튼으로 변경사항 저장
- "취소" 버튼으로 변경사항 취소

## 🛠 기술 스택

- **HTML5** - 시맨틱 마크업과 접근성
- **CSS3** - 현대적인 스타일링과 애니메이션
  - CSS Grid & Flexbox 레이아웃
  - CSS 변수 활용
  - 반응형 디자인
- **Vanilla JavaScript** - 프레임워크 없는 순수 자바스크립트
  - ES6+ 문법 활용
  - 클래스 기반 아키텍처
  - Local Storage API
- **Web APIs** - 브라우저 기본 API 활용

## 📁 프로젝트 구조

```
todo-list-manager/
├── index.html          # 메인 HTML 파일
├── style.css           # 스타일시트
├── script.js           # 자바스크립트 로직
└── README.md           # 프로젝트 문서
```

## 🎯 핵심 클래스: TodoManager

```javascript
class TodoManager {
    constructor()           // 초기화 및 이벤트 바인딩
    addTodo()              // 새 할일 추가
    deleteTodo(id)         // 할일 삭제
    toggleTodo(id)         // 완료 상태 토글
    editTodo(id)           // 편집 모드 진입
    saveEdit(id, text)     // 편집 내용 저장
    setFilter(filter)      // 필터 설정
    render()               // UI 렌더링
    saveTodos()            // 로컬 저장소에 저장
    loadTodos()            // 로컬 저장소에서 로드
}
```

## 🚀 향후 계획

- [ ] 드래그 앤 드롭으로 할일 순서 변경
- [ ] 할일에 우선순위 설정 기능
- [ ] 다크 모드 지원
- [ ] 카테고리별 분류 기능
- [ ] 마감일 설정 및 알림 기능
- [ ] 데이터 내보내기/가져오기 (JSON, CSV)
- [ ] PWA(Progressive Web App) 지원

## 🤝 기여하기

1. 프로젝트를 Fork 합니다
2. 기능 브랜치를 생성합니다 (`git checkout -b feature/AmazingFeature`)
3. 변경사항을 커밋합니다 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 Push 합니다 (`git push origin feature/AmazingFeature`)
5. Pull Request를 생성합니다

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 👨‍💻 개발자

- GitHub: [@mku813](https://github.com/mku813)

---

⭐ 이 프로젝트가 유용하다면 스타를 눌러주세요!