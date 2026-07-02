/**
 * 구글 시트 신청자 접수용 Apps Script
 *
 * 설치 방법:
 * 1. 새 구글 시트를 만들고, 1행에 아래 헤더를 순서대로 입력합니다.
 *    신청일시 | 이름 | 휴대폰번호 | 이메일 | 직업/상황
 * 2. 시트 메뉴 [확장 프로그램] > [Apps Script] 클릭
 * 3. 기본 코드를 지우고 이 파일 내용 전체를 붙여넣기
 * 4. 저장 후 [배포] > [새 배포] 클릭
 *    - 유형: 웹 앱
 *    - 실행 계정: 나(본인)
 *    - 액세스 권한: 모든 사용자
 * 5. 배포 후 나오는 "웹 앱 URL"을 복사
 * 6. 랜딩페이지의 script.js 상단 GOOGLE_SHEET_WEB_APP_URL 값에 붙여넣기
 * 7. 코드를 수정할 때마다 [배포] > [배포 관리] > 수정(연필 아이콘) > 새 버전으로 다시 배포해야 반영됩니다.
 */

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.name || '',
    data.phone || '',
    data.email || '',
    data.job || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ result: 'success' }))
    .setMimeType(ContentService.MimeType.JSON);
}
