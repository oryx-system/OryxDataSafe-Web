export interface ToolGuideSection {
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
  ordered?: boolean;
  /** Screens in public/oryx-tunnel, as <file>-ko.webp and <file>-en.webp. */
  images?: { file: string; alt: string; /** Korean phone screens, shown only on the Korean page. */ koOnly?: boolean }[];
}

export const modbusUserGuideUrl = 'https://github.com/oryx-system/OryxDataSafe-Web/blob/main/release/modbus-check/USER_GUIDE.ko.md';

/** Full guide linked from each tool's detail page. */
export const toolGuideLinks: Record<string, { url: string; label: string }> = {
  'modbus-check': { url: modbusUserGuideUrl, label: 'GitHub 상세 사용법 (한국어)' },
  'oryx-remote': { url: 'https://github.com/oryx-system/OryxRemote-Public#readme', label: 'GitHub 사용 안내와 소스 코드 (한국어)' },
  'oryx-remote-tunnel': { url: 'https://github.com/oryx-system/OryxRemote-Public', label: "GitHub 소스 코드 (한국어)" },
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
        '장비 연결: 현장 PC에 연결된 PLC·HMI를 내 PC의 프로그램에서 접속할 수 있게 이어 줍니다.',
        '화면 캡처와 작업 기록: 원격 화면을 캡처하고 접속 기록을 남깁니다.',
        '같은 네트워크 접속: 인터넷이 없는 현장에서는 같은 네트워크의 PC에 IP로 접속합니다.',
      ],
    },
  ],
  'oryx-remote-tunnel': [
    {
      id: 'benefits',
      title: "핵심 편의 기능",
      paragraphs: [],
      items: [
        "설정이 필요 없는 현장: 휴대폰에 IP를 넣지 않습니다. USB 랜 어댑터를 꽂으면 주소를 자동으로 정합니다.",
        "현장에서 허용: 접속할 때마다 휴대폰에서 허용해야 하고, 언제든 끌 수 있습니다.",
        "화면을 공유하지 않음: 휴대폰 화면을 보거나 조작하는 기능이 없습니다. 카메라·마이크·사진·위치도 쓰지 않습니다.",
      ],
    },
    {
      id: 'prepare',
      title: "준비물",
      paragraphs: [],
      items: [
        "현장: Android 휴대폰(64비트)과 모바일 데이터. 장비에는 현장 와이파이나 USB 랜 어댑터와 랜선으로 연결합니다.",
        "사무실: Oryx Remote를 설치한 Windows PC와 XG5000 같은 장비 프로그램",
        "연결할 장비의 IP 주소와 포트. 연결 권한이 있는 장비에만 사용하세요.",
      ],
    },
    {
      id: 'install',
      title: "휴대폰에 설치하기 (처음 한 번)",
      paragraphs: [],
      items: [
        "현장 휴대폰의 인터넷 앱(Chrome 또는 삼성 인터넷)으로 이 페이지를 열고 다운로드 단추를 누릅니다. 파일이 해로울 수 있다는 안내가 나오면 파일 이름이 OryxRemoteTunnel로 시작하는지 확인하고 '무시하고 다운로드'를 누릅니다.",
        "다운로드가 끝나면 '열기'를 누릅니다. 안내가 사라졌으면 '내 파일'(또는 Files) 앱의 다운로드 폴더에서 파일을 누릅니다.",
        "'출처를 알 수 없는 앱' 안내가 나오면 '설정'을 누르고 '이 소스에서 가져온 앱 설치 허용'(삼성은 '이 출처 허용') 스위치를 켭니다. 설치 화면이 바로 나오지 않으면 뒤로 갑니다.",
        "'설치'를 누릅니다. Google Play 프로텍트가 앱 검사를 권하면 검사한 뒤 설치합니다.",
        "삼성 휴대폰에서 '보안 위험 자동 차단' 때문에 막히면 설정 > 보안 및 개인정보 보호 > 보안 위험 자동 차단에서 잠시 끄고 설치합니다. 설치한 뒤 바로 다시 켜세요.",
        "'열기'를 눌러 앱을 켭니다. 처음 '터널 켜기'를 누를 때 알림을 보낼지 물으면 '허용'을 누릅니다. 알림을 허용해야 접속 요청을 놓치지 않습니다.",
        "설치가 끝나면 3번에서 켠 허용 스위치를 다시 끕니다. 새 버전은 지우지 않고 같은 방법으로 덮어 설치합니다. 회사에서 관리하는 휴대폰은 먼저 전산 담당자에게 확인하세요.",
      ],
      ordered: true,
      images: [
        { file: 'install-1', alt: "'무시하고 다운로드' 누르기", koOnly: true },
        { file: 'install-2', alt: "다운로드가 끝나면 '열기'", koOnly: true },
        { file: 'install-3', alt: "알 수 없는 앱 안내에서 '설정'", koOnly: true },
        { file: 'install-4', alt: "허용 스위치 켜기", koOnly: true },
        { file: 'install-5', alt: "'설치' 누르기", koOnly: true },
        { file: 'install-6', alt: "알림 '허용'", koOnly: true },
      ],
    },
    {
      id: 'site',
      title: "현장에서 할 일",
      paragraphs: [],
      items: [
        "휴대폰을 현장 와이파이에 연결하거나, 장비에 꽂은 랜선을 USB 랜 어댑터로 휴대폰에 연결합니다. 앱이 USB 랜 사용을 물으면 허용합니다.",
        "'터널 켜기'를 누릅니다.",
        "화면에 나온 ID와 접속 코드를 사무실에 알려 줍니다. 모르는 사람이 물으면 알려 주지 마세요.",
        "접속 요청이 오면 상대 이름을 확인하고 '허용'을 누릅니다.",
        "작업이 끝나면 '터널 끄기'를 누릅니다.",
      ],
      ordered: true,
      images: [
        { file: 'phone-1', alt: "터널을 켠 화면: ID와 접속 코드" },
        { file: 'phone-2', alt: "접속 요청을 허용하는 화면" },
        { file: 'phone-3', alt: "장비 연결을 확인한 화면" },
      ],
    },
    {
      id: 'office',
      title: "사무실 PC에서 할 일",
      paragraphs: [],
      items: [
        "처음이라면 이 홈페이지의 무료 도구에서 Oryx Remote를 받아 사무실 PC에 설치합니다. 회사 PC에는 전산 담당자의 승인을 받은 뒤 설치하세요.",
        "Oryx Remote의 '장비 터널'에서 '장비 추가'를 누릅니다. '현장 PC'에 휴대폰의 ID를, 기기에 PLC·HMI의 IP와 포트를 넣습니다.",
        "'장비 연결'을 누르고 접속 코드를 넣습니다. 현장에서 허용하면 통로가 열립니다.",
        "기기 이름 아래에 나온 파란 주소를 XG5000 같은 프로그램의 접속 IP에 넣습니다. 포트는 바꾸지 않습니다.",
      ],
      ordered: true,
    },
    {
      id: 'trouble',
      title: "연결이 안 될 때",
      paragraphs: [],
      items: [
        "휴대폰 앱의 '장비 연결 확인'에 장비 IP와 포트를 넣고 확인을 누르세요. '연결됩니다'가 나오면 휴대폰과 장비 사이는 정상입니다.",
        "인터넷이 안 된다고 나오면 모바일 데이터를 켜세요. 현장 와이파이에 인터넷이 없어도 모바일 데이터로 연결합니다.",
        "USB 랜 어댑터를 쓰지 못했다고 나오면 뺐다가 다시 꽂으세요. 어댑터에 따라 동작하지 않을 수 있습니다.",
      ],
    },
  ],
};
