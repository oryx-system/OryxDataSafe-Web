export interface ToolGuideSection {
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
  ordered?: boolean;
}

export const modbusUserGuideUrl = 'https://github.com/oryx-system/OryxDataSafe-Web/blob/main/release/modbus-check/USER_GUIDE.ko.md';

/** Full guide linked from each tool's detail page. */
export const toolGuideLinks: Record<string, { url: string; label: string }> = {
  'modbus-check': { url: modbusUserGuideUrl, label: 'GitHub 상세 사용법 (한국어)' },
  'oryx-remote': { url: 'https://github.com/oryx-system/OryxRemote-Public#readme', label: 'GitHub 사용 안내와 소스 코드 (한국어)' },
};

/** Keep the homepage brief; the complete usage guide is maintained on GitHub. */
export const toolGuides: Record<string, ToolGuideSection[]> = {
  'modbus-check': [
    {
      id: 'benefits',
      title: '핵심 편의 기능',
      paragraphs: [],
      items: [
        'Excel에서 준비하기: 주소맵 양식에 주소·자료형·설명·비트 설명을 작성합니다.',
        '앱에서 이어 쓰기: 미리보기 후 주소맵을 불러와 같은 내용을 다시 입력하는 수고를 줄입니다.',
        '통신·값 확인: 준비한 주소맵으로 장비의 수신값을 확인합니다.',
        '시운전 기록 남기기: 값의 변화를 트렌드로 보고 읽기 기록을 CSV·Excel로 저장합니다.',
      ],
    },
  ],
  'oryx-remote': [
    {
      id: 'benefits',
      title: '핵심 편의 기능',
      paragraphs: [],
      items: [
        '코드와 현장 허용: 기본 설정에서는 일회용 접속 코드가 맞고 현장에서 허용해야 접속됩니다.',
        '장비 연결: 현장 PC에 연결된 PLC·터치를 내 PC의 프로그램에서 접속할 수 있게 이어 줍니다.',
        '화면 캡처와 작업 기록: 원격 화면을 캡처하고 접속 기록을 남깁니다.',
        '같은 네트워크 접속: 인터넷이 없는 현장에서는 같은 네트워크의 PC에 IP로 접속합니다.',
      ],
    },
  ],
};
