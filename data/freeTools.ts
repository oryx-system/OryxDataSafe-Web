/** Program information is independent of release history. Add programs here. */
export interface FreeTool {
  slug: string;
  name: string;
  category: string;
  description: string;
}

export interface ToolRelease {
  version: string;
  prerelease?: boolean;
  /** Verified official release page, separate from the installer asset. */
  releaseNotesUrl?: string;
  /** Release-specific limitations shown next to the download. */
  notice?: string;
  /** ISO date, only when the release date has been verified. */
  releasedOn?: string;
  /** Public GitHub Releases asset, independently downloaded and hash-verified before publishing. */
  download: {
    /** Pinned /releases/download/<tag>/<asset> URL, never a moving latest link. */
    url: string;
    sha256: string;
  };
  changes: { added: string[]; improved: string[]; fixed: string[] };
}

export const freeTools: FreeTool[] = [
  {
    slug: 'modbus-check',
    name: 'Modbus Check',
    category: '통신 점검',
    description: 'Excel에서 작성한 주소맵을 불러와 통신 확인과 기록으로 이어가는 BMS·MES 실무용 무료 도구입니다.',
  },
  {
    slug: 'oryx-remote',
    name: 'Oryx Remote',
    category: '원격 지원',
    description: '현장 PC 화면을 보며 지원하고, 그 PC에 연결된 PLC·HMI까지 이어 주는 Windows용 원격 지원 프로그램입니다.',
  },
  {
    slug: 'oryx-remote-tunnel',
    name: 'Oryx Remote Tunnel',
    category: '원격 지원',
    description: "현장 휴대폰을 거쳐, 노트북이 없는 현장의 PLC·HMI에 사무실 PC로 접속하게 해 주는 Android 앱입니다.",
  },
];

/** Newest first. Publish only verified releases with an accessible file.
 * Until a real release is supplied, leave the program's array empty.
 * The first entry is the single source for every latest-download button.
 */
export const toolReleases: Record<string, ToolRelease[]> = {
  'modbus-check': [
    {
      version: '0.2.0',
      releasedOn: '2026-12-23',
      releaseNotesUrl: 'https://github.com/oryx-system/ModbusCheck-Releases/releases/tag/v0.2.0',
      download: {
        url: 'https://github.com/oryx-system/ModbusCheck-Releases/releases/download/v0.2.0/ModbusCheck-0.2.0-Setup-win-x64.exe',
        sha256: '6c302b2b6c10089a479b93fc58d107ec410995b4defe6d31576beb03f2c43b77',
      },
      changes: {
        added: [
          '통신 설정 자동 검색을 제공합니다. 정한 범위 안에서 읽기 전용으로 찾습니다.',
          '기록을 CSV와 Excel로 저장하고, 표에서 값을 눌러 바로 고칠 수 있습니다. 검토 창에서 확인한 뒤에만 장치에 씁니다.',
        ],
        improved: [
          '그래프를 먼저 보여 주도록 기록·차트 화면을 정리했습니다.',
          '공식 Node.js 24.24.0 보안 수정판을 포함합니다.',
        ],
        fixed: [
          '결과가 빈칸인 수식이 있는 Excel 주소맵을 가져오지 못하던 문제를 고쳤습니다.',
          '엑셀로 내보낸 값이 주소 형식대로 다시 들어오도록 고쳤습니다.',
        ],
      },
    },
{
      "version": "0.2.0-rc.11",
      "prerelease": true,
      "releasedOn": "2026-10-22",
      "releaseNotesUrl": "https://github.com/oryx-system/ModbusCheck-Releases/releases/tag/v0.2.0-rc.11",
      "download": {
            "url": "https://github.com/oryx-system/ModbusCheck-Releases/releases/download/v0.2.0-rc.11/ModbusCheck-0.2.0-rc.11-Setup-win-x64.exe",
            "sha256": "dd63d97fba5b375dc942ad270b5043f57cfd61f6e6e2df9f43a08a40b281d185"
      },
      "changes": {
            "added": [
                  "PDU 0~1000 표준 양식과 FC03/FC04·0/1 기반 참조 주소 선택을 제공합니다."
            ],
            "improved": [
                  "표준·현재 주소맵은 Windows 저장 창에서 생성하며 보안 검사와 기존 파일 보호를 유지합니다.",
                  "최대 ASCII 편집 속도와 반복 전환 안정성을 개선했습니다(검증 PC 측정).",
                  "공식 Node.js 24.22.1 보안 수정판을 반영했습니다."
            ],
            "fixed": [
                  "Binary 문서용 ON/OFF 입력 보호와 ASCII Bytes 1~246 유효성 오류를 수정했습니다.",
                  "주소 행은 중성 회색/흰색 교차, Binary 하위 행은 흰색으로 통일하고 주소 값을 가운데 정렬했습니다."
            ]
      }
},
    {
      version: '0.2.0-rc.7',
      prerelease: true,
      releasedOn: '2026-10-20',
      releaseNotesUrl: 'https://github.com/oryx-system/ModbusCheck-Releases/releases/tag/v0.2.0-rc.7',
      notice: '미서명 EXE · 예정된 Node HIGH 보안 수정 미포함.',
      download: {
        url: 'https://github.com/oryx-system/ModbusCheck-Releases/releases/download/v0.2.0-rc.7/ModbusCheck-0.2.0-rc.7-Setup-win-x64.exe',
        sha256: '9b8dd1f9e9718248e4634ff248fe0100226e9a6756e343502a1943665361bc08',
      },
      changes: {
        added: [
          'Windows x64용 0.2.0-rc.7 사전 공개 설치 파일을 제공합니다. Node.js는 별도로 설치하지 않습니다.',
        ],
        improved: [
          '콘솔 창 없는 GUI 실행기, Windows 아이콘과 기본 바탕화면 바로가기를 제공합니다.',
          '편집용 XLSM의 Bit 0~15 직접 입력과 다중 워드 후속 행 보호, 일반 설명·비트 메타데이터 보존을 지원합니다.',
        ],
        fixed: [],
      },
    },
  ],
  'oryx-remote': [
    {
      version: '0.1.75',
      releasedOn: '2027-01-01',
      releaseNotesUrl: 'https://github.com/oryx-system/OryxRemote-Public/releases/tag/v0.1.75',
      notice: '미서명 EXE · 자동 업데이트 · 회사 PC에는 전산 담당자의 승인을 받은 뒤 설치하세요.',
      download: {
        url: 'https://github.com/oryx-system/OryxRemote-Public/releases/download/v0.1.75/OryxRemote-0.1.75-20261231-1108.exe',
        sha256: '34f1b67f40e6c908602e1bba0d50064da49bd76c0a84f4deef42454fa6e42006',
      },
      changes: {
        added: ['녹화를 정지하면 원격 PC에 저장된 것과 똑같은 동영상 파일이 보고 있는 PC의 캡처 폴더에도 자동으로 저장됩니다. 다 받지 못한 파일은 다음에 접속할 때 이어서 받습니다. 두 PC가 모두 0.1.75 이상이어야 합니다.'],
        improved: ['녹화 파일도 캡처처럼 날짜 폴더로 나누어 저장합니다.', '녹화 복사는 PC 한 대에서 시험했으며, 서로 다른 두 PC와 한 시간이 넘는 녹화에서는 아직 확인하지 않았습니다.'],
        fixed: [],
      },
    },
    {
      version: '0.1.74',
      releasedOn: '2026-12-30',
      releaseNotesUrl: 'https://github.com/oryx-system/OryxRemote-Public/releases/tag/v0.1.74',
      notice: '미서명 EXE · 자동 업데이트 · 회사 PC에는 전산 담당자의 승인을 받은 뒤 설치하세요.',
      download: {
        url: 'https://github.com/oryx-system/OryxRemote-Public/releases/download/v0.1.74/OryxRemote-0.1.74-20261230-1636.exe',
        sha256: '20553d86386cd04209c552d0ac29039d7ed1e66793766da6d668c9a85e4b9df8',
      },
      changes: {
        added: ['원격 화면을 캡처하면 원격 PC에 저장된 것과 똑같은 원본 파일이 보고 있는 PC의 캡처 폴더에도 자동으로 저장됩니다. 설정의 캡처 탭에서 끌 수 있습니다.'],
        improved: ['캡처 파일을 날짜 폴더로 나누어 저장합니다. 원격 PC도 0.1.73 이상이면 양쪽 모두 나뉩니다.'],
        fixed: [
          '장비 터널을 닫거나 프로그램을 꺼도 터널 입구가 풀리지 않을 수 있던 문제를 수정했습니다.',
          '캡처 저장과 터널은 PC 한 대에서 시험했으며, 두 PC나 실제 장비를 연결한 상태에서는 아직 확인하지 않았습니다.',
        ],
      },
    },
    {
      version: '0.1.72',
      releasedOn: '2026-12-30',
      releaseNotesUrl: 'https://github.com/oryx-system/OryxRemote-Public/releases/tag/v0.1.72',
      notice: '미서명 EXE · 자동 업데이트 · 회사 PC에는 전산 담당자의 승인을 받은 뒤 설치하세요.',
      download: {
        url: 'https://github.com/oryx-system/OryxRemote-Public/releases/download/v0.1.72/OryxRemote-0.1.72-20261230-1331.exe',
        sha256: '1a632406f970d1a703ad7b718eec0100d7b9ff111cefce39963139e64aa1db9c',
      },
      changes: {
        added: ['원격 화면을 캡처하면 보고 있는 PC의 클립보드에도 그림으로 복사해, Ctrl+V로 바로 붙여넣을 수 있습니다. 보고 있는 PC만 0.1.72 이상이면 됩니다.'],
        improved: ['원격 PC에서 복사한 파일을 미리 받아 두어 붙여넣을 때 기다리는 시간이 줄어듭니다. 합쳐서 1GB까지이며, 붙여넣는 PC가 0.1.71 이상이어야 합니다.'],
        fixed: [
          '작은 파일을 묶어 빨리 보내는 기능이 0.1.68~0.1.70에서 동작하지 않던 문제를 수정했습니다.',
          '파일 붙여넣기와 캡처 복사는 PC 한 대에서 시험했으며, 두 PC를 연결한 상태에서는 아직 확인하지 않았습니다.',
        ],
      },
    },
    {
      version: '0.1.70',
      releasedOn: '2026-12-29',
      releaseNotesUrl: 'https://github.com/oryx-system/OryxRemote-Public/releases/tag/v0.1.70',
      notice: '미서명 EXE · 자동 업데이트 · 회사 PC에는 전산 담당자의 승인을 받은 뒤 설치하세요.',
      download: {
        url: 'https://github.com/oryx-system/OryxRemote-Public/releases/download/v0.1.70/OryxRemote-0.1.70-20261229-1212.exe',
        sha256: 'd93228df94ac2dee013b8623e32820dfb3205dee8e05dd36372c9f2033e1cd3c',
      },
      changes: {
        added: [
          '장비 터널에서 HMI 화면(VNC)을 오릭스 안의 탭으로 볼 수 있습니다. 모의 장비로 시험했습니다.',
          '한 원격 PC에서 복사한 파일을 다른 원격 PC에 바로 붙여넣을 수 있습니다.',
          '원격 탭을 끌어 새 창으로 떼거나 합치고, 윈도우 키+화살표로 원격 창을 화면 옆에 붙일 수 있습니다.',
        ],
        improved: [
          '파일 복사가 빨라졌습니다. 느린 회선에서 작은 파일이 많을 때 차이가 큽니다. 양쪽 PC 모두 0.1.68 이상이어야 합니다.',
          '색 있는 글씨가 선명하게 보입니다. 양쪽 PC가 0.1.69 이상이고 충분히 빠르면 자동으로 켜집니다.',
          '장비 터널의 접속 주소가 127.0.0.N에서 127.128.0.N으로 바뀌었습니다. PLC·HMI 프로그램에 넣어 둔 주소를 고쳐야 합니다.',
        ],
        fixed: [
          '보안 프로그램이 새 파일을 막으면 업데이트 뒤 프로그램이 사라지던 문제를 수정했습니다. 이제 이전 버전이 그대로 남습니다.',
          '업데이트가 시작되면 장비 터널을 먼저 닫습니다. 0.1.69 이하에서 업데이트할 때는 터널을 직접 닫아 주세요.',
        ],
      },
    },
    {
      version: '0.1.61',
      releasedOn: '2026-12-24',
      releaseNotesUrl: 'https://github.com/oryx-system/OryxRemote-Public/releases/tag/v0.1.61',
      notice: '미서명 EXE · 자동 업데이트 · 회사 PC에는 전산 담당자의 승인을 받은 뒤 설치하세요.',
      download: {
        url: 'https://github.com/oryx-system/OryxRemote-Public/releases/download/v0.1.61/OryxRemote-0.1.61-20261224-1149.exe',
        sha256: '505130a3f2d7da5f41df0d3739e45939a117abc9ed958b0ae8a9a15413314780',
      },
      changes: {
        added: ['그리기에서 원격 화면에 글자를 넣을 수 있습니다. 끌면 옮겨지고, 모서리를 끌면 크기가 바뀝니다. 양쪽 PC 모두 0.1.61 이상이어야 합니다.'],
        improved: ["화면 문구의 '터치'를 'HMI'로 바꿨습니다."],
        fixed: [
          '양쪽 PC의 CapsLock 상태가 다를 때 원격으로 친 한글이 낱자로 풀리던 문제를 수정했습니다. 현장 PC가 0.1.61 이상이어야 합니다.',
          '한글 입력 수정은 PC 한 대에서 시험했으며, 두 PC를 연결한 상태에서는 아직 확인하지 않았습니다.',
        ],
      },
    },
    {
      version: '0.1.59',
      releasedOn: '2026-12-23',
      releaseNotesUrl: 'https://github.com/oryx-system/OryxRemote-Public/releases/tag/v0.1.59',
      notice: '미서명 EXE · 자동 업데이트 · 회사 PC에는 전산 담당자의 승인을 받은 뒤 설치하세요.',
      download: {
        url: 'https://github.com/oryx-system/OryxRemote-Public/releases/download/v0.1.59/OryxRemote-0.1.59-20261223-1748.exe',
        sha256: 'a1b55fb5dfd78e27900595aba5d7a1fcbfd7f73bf8924dee25640ab88c340fdc',
      },
      changes: {
        added: [
          "장비 터널에 '가상 랜카드' 스위치를 넣었습니다. 켜면 장비의 원래 IP를 그대로 넣어 쓰고, 장비 검색(UDP)과 FTP 전송도 현장 PC를 거쳐 갑니다. 양쪽 PC 모두 0.1.59 이상이어야 합니다.",
          '가상 랜카드는 모의 장비로 시험했으며, 실제 HMI 제품에서는 아직 확인하지 않았습니다.',
        ],
        improved: [],
        fixed: [],
      },
    },
    {
      version: '0.1.58',
      releasedOn: '2026-12-23',
      releaseNotesUrl: 'https://github.com/oryx-system/OryxRemote-Public/releases/tag/v0.1.58',
      notice: '미서명 EXE · 자동 업데이트 · 회사 PC에는 전산 담당자의 승인을 받은 뒤 설치하세요.',
      download: {
        url: 'https://github.com/oryx-system/OryxRemote-Public/releases/download/v0.1.58/OryxRemote-0.1.58-20261223-1206.exe',
        sha256: 'e3bab3c03a539354c1f842791087ad8c9708f42a43abed67f8255bae01ebb9d3',
      },
      changes: {
        added: [],
        improved: ["설치 화면의 '자동 업데이트 끄기'와 'Windows 방화벽 끄기'를 기본 선택에서 뺐습니다. 필요한 PC에서만 직접 선택합니다."],
        fixed: [],
      },
    },
    {
      version: '0.1.57',
      releasedOn: '2026-12-22',
      releaseNotesUrl: 'https://github.com/oryx-system/OryxRemote-Public/releases/tag/v0.1.57',
      notice: '미서명 EXE · 자동 업데이트 · 회사 PC에는 전산 담당자의 승인을 받은 뒤 설치하세요.',
      download: {
        url: 'https://github.com/oryx-system/OryxRemote-Public/releases/download/v0.1.57/OryxRemote-0.1.57-20261222-2037.exe',
        sha256: '92d3c2745c36db79d4525ce57a2996779c1d6d77d1177e5953501650e38e576b',
      },
      changes: {
        added: ['Windows x64용 첫 공개 설치 파일을 제공합니다.'],
        improved: ['원격 화면의 터널 버튼 한 번으로 PLC·HMI에 연결합니다.'],
        fixed: ['현장에서 허용하기 전에 두 번째 연결이 통과할 수 있던 문제를 수정했습니다.'],
      },
    },
  ],
  'oryx-remote-tunnel': [
    {
      version: '0.2.1',
      releasedOn: '2026-12-23',
      releaseNotesUrl: 'https://github.com/oryx-system/OryxRemote-Public/releases/tag/tunnel-v0.2.1',
      notice: "Google Play에 등록되기 전까지 임시로 제공하는 설치 파일(APK)입니다. 등록되면 Google Play에서 받을 수 있게 안내합니다.",
      download: {
        url: 'https://github.com/oryx-system/OryxRemote-Public/releases/download/tunnel-v0.2.1/OryxRemoteTunnel-0.2.1-arm64.apk',
        sha256: '5a251dedaed00ae84114541d35e214082f467b8a3262c128c9e2ab1aa5f41b7c',
      },
      changes: {
        added: [
          "Android용 첫 공개 파일입니다. 와이파이나 USB 랜으로 장비에, LTE·5G로 인터넷에 함께 연결합니다.",
          "실제 휴대폰에서는 0.2.1을 아직 확인하지 않았습니다. USB 랜 어댑터는 RTL8152B 칩 제품만 실제로 확인했습니다.",
        ],
        improved: [],
        fixed: [],
      },
    },
  ],
};

/** Checks metadata format only; file access and bytes must be verified before registration. */
export function githubReleaseDownloadUrl(download: ToolRelease['download']): string | null {
  if (!/^[a-f0-9]{64}$/i.test(download.sha256)) return null;
  try {
    const url = new URL(download.url);
    if (url.origin !== 'https://github.com' || url.username || url.password || url.search || url.hash || url.href !== download.url) return null;
    const path = url.pathname.split('/');
    if (path.length !== 7 || path[3] !== 'releases' || path[4] !== 'download') return null;
    if (!/^[A-Za-z0-9-]+$/.test(path[1]) || !/^[A-Za-z0-9_.-]+$/.test(path[2])) return null;
    // Reject encoded separators, dot segments and control characters in tags/assets.
    if ([path[1], path[2], path[5], path[6]].some(part => {
      const decoded = decodeURIComponent(part);
      return !decoded.trim() || decoded === '.' || decoded === '..' || /[/\\\u0000-\u001f\u007f]/.test(decoded);
    })) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function latestToolRelease(slug: string): ToolRelease | undefined {
  const latest = toolReleases[slug]?.[0];
  return latest && githubReleaseDownloadUrl(latest.download) ? latest : undefined;
}
