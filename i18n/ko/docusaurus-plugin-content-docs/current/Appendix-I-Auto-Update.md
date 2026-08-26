---
id: Appendix-I-Auto-Update
title: "부록 I: 자동 업데이트 정책"
sidebar_label: "부록 I: 자동 업데이트"
sidebar_position: 23
---

[부록 I: 자동 업데이트 정책 [224](#_Toc231502889)](#_Toc231502889)

![광장이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image13.png)

> 1\. INTRODUCTION

제품 소개

OnDemand3D™ App은 치과의사, 임상의 및 연구 전문가들이 환자의 치료 계획 수립 및 시뮬레이션, 정확한 진단, 그리고 심화 연구에 사용할 수 있도록 개발된 3D 영상 소프트웨어입니다.

OnDemand3D™는 3D 기술을 바탕으로 다양한 모달리티의 DICOM 데이터를 활용하여 3D 볼륨을 재구성합니다. 또한, OnDemand3D™ App은 정확하고 정밀한 진단을 위해 특화된 화면 구성(Layout), 재구성된 영상 및 도구들을 제공합니다.

OnDemand3D™ App은 다음과 같은 모듈로 구성되어 있으며, 각 모듈은 의료 전문가의 특정 용도에 맞게 설계되었습니다.

**DBM (데이터베이스 관리자)**

데이터베이스 관리자 모듈은 사용자의 데이터베이스를 관리합니다. 이 모듈에서 사용자는 환자의 DICOM 데이터, 프로젝트 파일, 리포트, 그리고 이미지 파일이나 서피스 메쉬(surface mesh) 데이터를 포함한 첨부 파일들을 손쉽게 분류할 수 있습니다.

원격 PACS 서버로부터 데이터를 가져오거나(Import) 내보낼(Export) 수 있으며, CD/DVD 굽기 및 STL 데이터를 모듈에서 직접 확인하는 것도 가능합니다. 통합적인 데이터 관리를 원하신다면, 환자 데이터를 필요한 모든 정보와 함께 하나의 창에서 정리하고 구성할 수 있게 해주는 X-image를 별도로 구매하여 활용해 보시기 바랍니다.

**DLB(동적 이미지 뷰어)**

다이내믹 라이트 박스(Dynamic Light Box)는 슬라이스 이미지들을 쉽고 빠르게 브라우징할 수 있는 간편한 이미지 뷰어입니다. 이 모듈은 가로면(Axial), 시상면(Sagittal), 관상면(Coronal) 뷰를 제공하며, 오블리크 슬라이스 뷰(Oblique Slice View), 3D 줌(3D Zoom) 및 가상 내시경(Virtual Endoscopy)과 같은 기능들을 지원합니다.

**Dental(덴탈)**

Dental 모듈은 주요 제조사의 실제 사이즈 임플란트 픽스처와 가상 치아를 활용한 임플란트 계획을 포함하여, 진단 및 치료 계획 수립에 필요한 모든 유용한 도구들을 갖추고 있습니다. TMJ(측두하악관절), 양측 TMJ, 파노라마 및 교차 단면(Cross-sectional,) 뷰 등 치과의사에게 필요한 모든 뷰 형식을 제공합니다. 더불어 Dental 모듈은 3D 볼륨 렌더링, 임플란트 식립 검증 및 MIP 렌더링 기능도 포함하고 있습니다.

**3D(3차원)**

3D 모듈은 DICOM 이미지의 3D 시각화, 세그멘테이션(분할) 및 분석을 위한 최첨단 도구들을 제공합니다. 3D 모듈에는 VR(볼륨 렌더링), MIP(최대 투과 레벨 투영), minIP(최소 투과 레벨 투영) 및 X-ray 등 다양한 렌더링 모드가 있습니다. 사용자는 세그멘테이션을 마친 후 객체를 STL 데이터로 내보낼 수 있습니다.

**Report(리포트)**

Report 모듈은 캡처된 이미지들을 관리하며, 사용자가 HTML 형식의 리포트를 빠르게 생성할 수 있도록 지원합니다. 또한 Report 모듈은 캡처, 저장, 변환 및 출력과 같은 DICOM 확장 기능을 지원합니다. 이 모듈에서 캡처된 이미지를 PACS 서버로 전송하거나 필름으로 출력하는 모든 작업을 수행할 수 있습니다.

**Fusion(퓨전)**

퓨전(Fusion)은 두 개의 DICOM 데이터 세트를 중첩(Superimposing)하거나, 시야각(FOV)이 작은 두 개의 볼륨을 병합(Stitching)하여 더 큰 볼륨을 생성하는 시각화 도구입니다. 퓨전은 중첩 및 병합을 위해 널리 인정받는 기술인 MI(Mutual Information, 상호 정보량) 방식을 사용합니다.

**X-Report(엑스-리포트)**

크게 두 가지 주요 기능을 제공합니다: OnDemand3D™의 대부분 모듈에 포함된 X-Report 도구와 X-Report 템플릿 디자이너(Template Designer)입니다.

X-Report 도구는 사용자 친화적인 방식의 환자 리포트 작성 기능을 제공하며, 사용자는 화면의 이미지를 팝업된 리포트 템플릿으로 드래그 앤 드롭하여 간편하게 배치한 후, 상세 편집을 위해 창을 확장하여 작업할 수 있습니다. 반면, X-Report 템플릿 디자이너는 OnDemand3D™에서 사용할 리포트 템플릿 자체를 제작하는 기능입니다. 이를 통해 사용자는 개별 환자의 필요에 맞춘 특화된 리포트를 생성할 수 있으며, 결과적으로 리포트 작성의 효율성을 높일 수 있습니다.

**3D Ceph(3D 세팔로 - 선택 사항)**

3D Ceph은 3차원 환경에서 점, 선, 면 사이의 상대적 상관관계를 계산하여 분석을 위한 더욱 정밀하고 정확한 수치들을 제공합니다. 사용자는 분석, 교정 및 심미 치료 계획 수립을 위해 점, 선, 면 그리고 분석 함수들을 직접 정의하고 설정할 수 있습니다.

또한 사용자는 분석을 위해 수술 전후 데이터와 같이 두 개의 데이터 세트를 중첩할 수 있으며, 3D 볼륨 매핑을 위해 2D 사진을 활용하거나 환자 상담용 2D 엑스레이 영상을 생성할 수도 있습니다.

**X-Image (엑스-이미지 - 선택 사항)**

OnDemand3D™는 X-Image를 통해 통합 데이터베이스 관리를 새로운 차원으로 끌어올렸습니다. 2D와 3D 데이터 모두 모달리티 중심의 화면 구성에 통합되며, 모든 이미지 획득 기능을 갖추고 있습니다. 또한 가져온 일반 이미지 파일을 PACS 전송을 위한 DICOM 형식(.dcm)으로 변환해 주는 강력한 도구를 제공합니다. X-Image에는 사용자 정의가 가능한 필터 프리셋 선택 기능과 함께 다양한 이미지 조작 및 측정 도구가 포함되어 있습니다.

**In2Guide (인 투 가이드 – 선택 사항)**

In2Guide는 OnDemand3D™의 3D 엔진을 활용하여 DICOM 데이터로부터 3D 볼륨을 생성함으로써, 직관적인 방식으로 임플란트 수술 계획을 수립할 수 있게 해줍니다. In2Guide에 주문하면 가상으로 계획한 데이터를 깊이와 각도 조절이 가능한 실제 맞춤형 수술용 템플릿(가이드)으로 제작할 수 있습니다.

**사용 전 주의사항**

1\) OnDemand3D™는 DICOM, BITMAP, JPEG 및 TIFF 이미지 파일 형식을 지원합니다.

2\) OnDemand3D™는 적절한 교육과 훈련을 받은 지정된 사용자만 사용할 수 있습니다

3\) 분석 결과 또는 계획 결과물은 반드시 지정된 사용자에 의해 검증되어야 합니다.

4\) 3D 재구성 이미지는 반드시 슬라이스 이미지와 비교해야 하며, 담당 임상의의 승인을 거쳐 검증되어야 합니다.

5\) 임상의는 OnDemand3D™ 소프트웨어에서 수립된 치료 계획을 따를지 여부를 결정할 때 반드시 본인의 전문적인 판단을 발휘해야 합니다.

6\) 사용자는 본인의 컴퓨터와 그 안에 저장된 개인 데이터를 피해 및 타인의 무단 접근으로부터 보호하기 위해 적절한 조치와 단계를 취해야 합니다. 따라서 사용 환경에 적합한 방화벽 및 백신 소프트웨어를 사용할 것과, 자리를 비울 때는 열려 있는 모든 계획 파일을 닫을 것을 권장합니다.

**사용목적에 따른 기호**

1\) 라벨

[TABLE]

2\) 설명서

| ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image15.png) | 경고 |
|:--:|----|
| ![A picture containing drawing Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image16.png) | 정보 |
| ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image17.png) | 팁 |

> 2\. INSTALLATION

설치 및 시스템 요구사항

### **시스템 요구사항**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image19.png)

[TABLE]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)\
![Graphical user interface, application, website Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image22.jpeg)**OnDemand3D™ 및 LeafImplant 설치**

**Fig. 2.1** OnDemand3D™ Setup

**\|1\|** Setup 폴더에 있는 “Setup.exe” 파일을 더블 클릭하십시오

**\|2\|** 대화 상자에서 OnDemand3D™를 설치할 언어를 선택하십시오

![Graphical user interface, application Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image23.jpeg)**\|3\|** Cybermed 설치 마법사\]의 단계를 따라 진행하고, Fig 2.1에 표시된 것과 같이 다음(Next)\]을 클릭하여 계속하십시오

**Fig. 2.2** Successful Installation

### ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image24.png)**OnDemand3D™ 라이선스 활성화**

소프트웨어 라이선스를 활성화하려는 경우, 브라우저에 다음 주소를 입력하십시오:

[https://ondemand3d.prod.sentinelcloud.com/customer/login](https://ondemand3d.prod.sentinelcloud.com/customer/login)

시리얼 번호를 입력하십시오. 사용자 정보를 등록한 후 \[온라인 활성화\]를 클릭하십시오.

\*\*\* 중요 \*\*\*

소프트웨어 라이선스 사용, 활성화, 업그레이드 및 반환 정책에 대한 자세한 내용은 부록 참조

### 

### ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image29.png)**빠른 실행 목록과 툴바 설정**

**Fig. 2.4** Select which modules to display

퀵 리스트(Quick List)는 화면 좌측에 위치한 모듈 바입니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image27.png) 아이콘을 클릭하고, ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image28.png) 선택하여 화면에 표시할 모듈의 종류와 개수를 설정합니다. 퀵 리스트 및 툴바의 위치는 툴바 포지션 탭( Toolbar Position tab )에서 설정할 수도 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image31.png) 항목을 우클릭한 후 \[Insert to QuickList\]를 선택하여 모듈을 추가하거나, 반대의 방법으로 제거할 수 있습니다. 모듈이 퀵 리스트에 추가된 후에는 사용자가 원하는 표시 순서에 맞게 퀵 리스트 내에서 위아래로 이동시킬 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image32.png)**Fig. 2.5** Right-click and select \[Insert\] or \[Remove\] to customize

**Fig. 2.6** Choose preferred positioning of both the \[Quick List\] and \[Toolbar\]

### ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image36.jpeg)**업데이트된 UI 색상 체계**

**Fig. 2.7** Update User Interface Color Scheme

OnDemand3D의 사용자 인터페이스(UI)가 새로운 색상 테마로 업데이트되었습니다. 더 어두운 톤의 팔레트를 적용하여 시각적인 완성도를 높이고, 장시간 사용 시 눈의 피로를 줄일 수 있도록 개선되었습니다. 사용자에게 기존과 동일하고 친숙한 OnDemand3D 사용 경험을 제공하기 위해 모든 아이콘과 메뉴의 위치는 그대로 유지되었습니다.

> 3\. DBM (Database Manager)

DBM (데이터베이스 관리)

DICOM(Digital Imaging and Communication in Medicine)은 다양한 의료 영상 장비에서 사용되는 표준 형식입니다. DICOM 프로토콜은 1992년 북미방사선학회(RSNA) 회의에서 처음 제정되었습니다. 그 이후, 미국방사선학회 및 미국전기제조업체협회(ACR-NEMA)의 실무 그룹(Working groups)이 구성되어 국제 표준화 작업을 진행해 왔습니다. 현재는 DICOM 3.0 버전이 공개되어 의료 영상 파일 및 장비 간 네트워킹을 위한 표준 형식으로 확고히 자리 잡았습니다. 오늘날 대부분의 의료 및 치과 영상 장비는 DICOM 형식을 사용하며, OnDemand3D™ App 또한 예외는 아닙니다. OnDemand3D™를 사용하면 로컬 데이터베이스나 \[OnDemand3D Server\] 또는 \[원격 PACS 서버\]와 같은 원격 위치로 DICOM 데이터를 가져올 수(Import) 있습니다. 더불어, 멀티 프레임(Multi-frame) 및 스플릿 프레임(Split-frame) DICOM 데이터를 모두 지원할 뿐만 아니라, OnDemand3D™ 내에서 이 두 형식 간의 변환을 직접 수행할 수 있습니다.

###  **화면 구성**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image39.png)

**Fig. 3.1** DBM layout

1.  데이터소스(Data Source) - 사용 가능한 데이터 소스 목록

2.  검색(Search) - 제공되는 옵션을 활용하여 데이터를 검색

3.  데이터베이스탐색기(Database Explorer)- 현재 선택된 데이터 소스 또는 검색 결과에 따른 DICOM 데이터 목록

4.  썸네일(Thumbnail) - 환자 검사(Study) 데이터에 포함된 DICOM 데이터 및 프로젝트 파일의 미리보기

5.  벡그라운드 작업(Background Jobs) - 백그라운드에서 진행 중인 가져오기(Import) 또는 내보내기(Export) 작업 목록

### **데이터 소스**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image40.png)DBM 모듈은 OnDemand3D™ 애플리케이션으로 데이터를 가져오거나(Import) 내보내는(Export) 데이터베이스 탐색기 역할을 합니다.

**Fig. 3.2** Data Source Structure

**\[OnDemand3D 서버\]**

사용자는 환자 데이터 및 프로젝트 파일을 OnDemand3D™ Server에 저장할 수 있으며, 인터넷이 연결된 환경이라면 다른 작업장에서도 해당 데이터에 접근할 수 있습니다. 구매 방법에 대한 자세한 내용은 지역 대리점에 문의하시거나 당사 이메일(info@ondemand3d.com)로 직접 문의해 주시기 바랍니다. 당사 웹사이트([www.ondemand3d.com](https://www.ondemand3d.com/))에서도 관련 정보를 확인하실 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image41.png)OnDemand3D™ Server에 저장된 DICOM 파일을 불러오려면 \[Data Source\] 창에서 \[OnDemand3D–Server\] 아이콘을 클릭하십시오. Fig3.3과 같이 \[Server Log-in\] 창이 나타나면 사용자 ID, 비밀번호, 서버 주소(서버 컴퓨터 IP)를 입력한 후 \[Connect\]을 누릅니다.

**Fig. 3.3** OnDemand3D Server Log-In

여러 서버를 사용하는 경우, 각 서버에 대한 프로필을 생성한 후 \[Select Profile\] 메뉴를 사용하여 로그인하면 더 쉽게 접속할 수 있습니다. 서버 프로필을 추가하거나 편집할 수 있습니다, ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image42.png)

\[OnDemand3D-Server\]를 기본 데이터 소스로 설정하려면 \[OnDemand3D™ Application Environment Settings\]에서 \[Start to OnDemand3D Gate Server\]를 활성화하십시오.

**\[마스터 데이터베이스\]**

> \[Master Database\]는 특정 워크스테이션에 저장되는 사용자 고유의 데이터베이스입니다. 이 데이터베이스는 소프트웨어 업데이트의 영향을 받지 않습니다. 사용자는 DICOM CD/DVD 또는 USB를 실행하여 해당 데이터를 \[Master Database\]로 가져올(Import) 수 있습니다.
>
> 단순히 드래그 앤 드롭하거나 우클릭 후 \[Import\]를 선택하여 데이터를 가져올 수 있습니다. 또한 \[Import depth\]를 선택하여 가져올 하위 디렉토리의 깊이를 설정할 수도 있습니다. 우클릭 후 \[Add Attachment\]를 선택하여 PDF, 이미지, X-report 데이터 등의 환자 관련 파일을 환자 검사(Study) 데이터에 첨부할 수 있습니다. 또는 우클릭 후 \[Import 3D Model (STL)\]을 선택하여 3D 모델(STL)을 첨부할 수 있습니다. 환자 검사 데이터를 내보낼(Export) 때, 모든 첨부 파일이 포함된 별도의 \[Attachment\] 폴더가 함께 생성됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image47.png)

**Fig. 3.4** \[Master Database\] by default (left), disabled (right)

**\[로컬 데이터베이스\]**

로컬 데이터베이스(Local Databases)는 아카이빙 기능을 제공하며, 현재 기본 \[Master Database\]의 용량이 너무 커지거나 특정 임계값에 도달하여 처리 속도가 저하되고 특정 환자 데이터를 찾거나 탐색하는 데 어려움이 발생할 때 사용됩니다.

우클릭 후 새 데이터베이스 생성 또는 기존 데이터베이스 추가를 선택하기만 하면, 사용자는 자신만의 로컬 데이터베이스를 생성하고 기존 \[Master Database\] 데이터를 더 많은 여유 공간이 있는 안전한 드라이브로 아카이브 및 재배치할 수 있습니다.

간단한 드래그 앤 드롭을 통한 데이터 가져오기(Import), 환자 관련 파일 첨부, 로컬 데이터베이스에 데이터 저장 등 \[Master Database\]에서 제공하는 모든 기능을 동일하게 사용할 수 있습니다. \[PrivateDB\]가 기본 로컬 데이터베이스로 제공되지만, 다른 데이터베이스를 추가로 생성할 수도 있습니다. \[Local Databases\]는 OnDemand3D Application Environment Settings에서 비활성화할 수 있습니다..

**\**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image46.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image50.png)

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image51.png)

**Fig. 3.5** Create/Add New Database

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image53.png)

**Fig. 3.6** Local Database List (highlight in red)

새 데이터베이스를 생성하려면 \[Local Database\]를 우클릭한 후 \[Create a New Database\]를 클릭하십시오. "Create a New Database" 창이 나타나면 새 "Local Database"의 경로를 선택하고 데이터베이스 이름을 입력한 후 \[OK\]를 누르십시오. 새 로컬 데이터베이스를 추가한 후에는 생성된 데이터베이스의 목록과 위치를 확인할 수 있습니다.

**\[원격PACS서버\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image54.png) 원격 서버를 추가하려면 아래 그림과 같이 \[Remote PACS Servers\]를 우클릭한 후 \[Add a Remote Server\]를 선택하십시오.

**Fig. 3.7** Add a new remote PACS Server

해당 필드에 AE Title, IP 주소, 포트 번호를 입력한 후 \[OK\]를 누르십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image55.png)

**Fig. 3.8** Add remote server information

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image57.png)

**\[DICOM CD\]**

CD/DVD에 저장된 DICOM 데이터는 사용자의 \[Master Database\]로 가져오거나(Import) 직접 확인할 수 있습니다. DICOM CD/DVD를 컴퓨터 디스크 드라이브에 삽입하면, \[Data Source\] 섹션의 \[DICOM CD\] 항목 아래에 해당 DICOM CD/DVD 정보가 자동으로 나타납니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

**\[CD / DVD / USB 쓰기\]**

컴퓨터에 CD/DVD-R 또는 CD/DVD-RW 드라이브가 설치되어 있는 경우, OnDemand3D™ App을 사용하여 백업 CD를 생성할 수 있습니다. 데이터베이스 중 한 곳이나 OnDemand3D-Server에서 원하는 환자 데이터를 선택한 후, \[Data Source\] 창의 \[CD/DVD/USB Writer\] 탭으로 드래그하십시오. 또는 항목을 우클릭한 후 \[Copy To\] \> \[CD/DVD/USB Writer\]를 선택해도 됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image60.png)**Fig. 3.9** Recording Options

**레코딩 및 굽기 옵션**

[TABLE]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image61.png)

**Fig. 3.10** Burning Options

[TABLE]

아래 드롭다운 메뉴를 사용하여 CD-ROM 드라이브와 기록 속도를 선택하십시오.

볼륨 명칭(Volume Name)은 환자의 이름으로 자동 지정되지만, 사용자가 직접 변경할 수도 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image62.png)**Fig. 3.11** CD Options

**\[내 컴퓨터 또는 네트워크\]**

\[My Computer\]를 클릭하여 컴퓨터에 저장된 데이터를 확인하거나 가져오기/내보내기를 할 수 있으며, \[My Network Places\]를 클릭하여 로컬 네트워크로 연결된 폴더나 다른 컴퓨터를 확인할 수 있습니다.

**검색 옵션**

검색옵션을 확장하려면 ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image63.png) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image64.png) 아이콘 버튼을 누르세요

**Fig. 3.12** Search Options

OnDemand3D™에서는 환자 ID, 이름, 양상(Modality), 성별, 생성 날짜, 나이, 설명 및 비고 항목을 통해 환자 데이터를 검색할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image65.png)**\[빠른 실행 최근 항목\]**

**Fig. 3.13** Recently accessed patient data can now be accessed with a simple mouse-click

**\[빠른 실행: 검색 바로가기\]**

빠른 실행을 위한 검색 바로가기를 추가하려면, \[Shortcuts\] 아이콘을 클릭하고 \[Configure Search – Shortcut Buttons\] 창에 바로가기 정보를 입력하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image66.png)**Fig. 3.14** Configure search shortcuts for easy access

최대 10개의 바로가기를 지원하며, 설정된 바로가기는 \[Search\] 바 옆의 \[Shortcuts, TMJ, Implants\] 등을 통해 마우스 클릭 한 번으로 간편하게 사용할 수 있습니다.

**\[추가 옵션\]**

사용자는 \[Search\] 바에 제공되는 \[Unexamined, All\] 아이콘을 사용하여 \[미검사(Unexamined)\] 데이터만 표시하거나 \[전체(All)\] 데이터를 표시할 수 있습니다. \[Unexamined Only\] 옵션을 사용하면 검색 결과에도 동일하게 적용할 수 있습니다.

표시된 검색 결과 내에서 다시 검색을 수행하려면 \[Search within results\] 옵션을 선택하십시오.

### **데이터베이스 탐색기**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image71.jpeg) \[Database 탐색기\]는 선택된 \[Data Source\]의 DICOM 데이터를 보여줍니다. 사용자는 이 섹션에서 환자 데이터를 가져오거나(Import) 내보낼(Export) 수 있으며, 모듈로 로드할 환자 데이터를 선택할 수 있습니다. 치료 계획 수립이나 환자 진단 및 분석을 시작하려면, 먼저 \[Database Explorer\]에서 환자 데이터를 클릭한 후 원하는 모듈을 선택하십시오.

**Fig. 3.15** Load selected data onto the module

**\[DICOM (로딩 옵션)\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image69.jpeg) 환자 데이터를 모듈로 불러올 때, **그림 3.16**과 같은 **\[Loading Options\]** 대화 상자가 나타납니다.

**Fig. 3.16** If necessary, use the blue rectangular outline provided on the \[ROI and Range\] images and the slider bar provided at the bottom to adjust region and range of interest.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image57.png)

[TABLE]

**\[프로젝트 파일(로딩 옵션)\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image70.jpeg) \[Database Explorer\]에서 프로젝트 파일을 더블 클릭하여 불러옵니다. 그림 3.17과 같이 \[Project Info\] 창이 나타나면, \[Open\]을 클릭하여 해당 DICOM 데이터와 함께 프로젝트 파일을 로드하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)**Fig. 3.17** \[Project Info\] dialog

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)**\[DICOM (데이터베이스 탐색기) 옵션\]**

DICOM 폴더를 마우스 우클릭하면 다음과 같은 드롭다운 메뉴가 나타납니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image73.png)

[TABLE]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image74.jpeg)

\[Database 탐색기\]에서 환자 시리즈를 마우스 우클릭하면 다음과 같은

메뉴가 나타납니다.

**Fig. 3.19** Patient series 'drop down menu’

[TABLE]

### **썸네일**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png) Database Explorer\] 창에서 환자 시리즈를 선택하면, DBM 레이아웃의 \[Thumbnail\] 섹션에서 해당 데이터의 프리뷰를 확인할 수 있습니다. \[Thumbnail\] 섹션에서는 DICOM 데이터, 프로젝트 파일, 리포트 및 가져온 STL 데이터를 미리 보여줍니다.

### **백그라운드 작업**

\[Import\] 명령을 실행하면 그림 3.22와 같은 대화 상자가 나타납니다. 이 팝업창이 열려 있는 동안에는 OnDemand3D™ 앱을 사용할 수 없으므로, 그림 3.22와 같이 상단 아이콘을 클릭하여 화면 하단으로 축소해 두시기 바랍니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image78.png)

**Fig. 3.22** \[Importing\] dialog

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image79.png)

**Fig. 3.23** \[In Progress Jobs\] running in the background

> 4\. Tools

도구

3D 및 2D 이미지 분석을 위한 다양한 도구와 이미지 옵션을 제공합니다.

### **일반 도구**

도구들은 OnDemand3D™에서 가장 자주 사용되는 기능들이며 모든 모듈에 포함되어 있습니다. 화면 왼쪽의 모듈 바로 옆에 표시됩니다.

**\[보기 도구\]**

[TABLE]

[TABLE]

[TABLE]

**\[주석 설정\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image112.png)\[Annotation Settings\]에서는 주석 및 오버레이의 크기, 색상 리스트(Color List), 오버레이 날짜 형식을 변경할 수 있습니다. 이 설정에 접근하려면 사이드바 측정(Measure) 섹션 우측 상단의 \[Tool Settings\] 아이콘을 클릭하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)**Fig. 4.1** \[Annotation Settings\]

색상 리스트 (Color List): 최대 5개의 색상을 저장할 수 있습니다. 리스트에 포함된 색상은 주석을 배치할 때마다 순서대로 자동 순환(Auto rotate)됩니다

색상 관리: \[Add\]를 클릭하여 팔레트에서 새 색상을 추가하거나, 기존 색상을 클릭하여 변경할 수 있습니다. \[Delete\]를 클릭하면 리스트의 마지막 색상이 삭제됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image110.png)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image111.jpeg)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)**Fig. 4.2** A selection of three colors in the Color List being auto-rotated per annotation

[TABLE]

**\[출력 도구\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)**\**

**\[추가 도구\]**

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image120.png)**마우스 우클릭 메뉴:** 각 창을 마우스 우클릭하여 주요 도구에 접근할 수 있습니다. 메뉴 항목은 창의 종류에 따라 다를 수 있습니다

**Fig. 4.3** \[Cascaded Menu\]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image122.jpeg)

> **방향 표시기 (Direction Displayer):** 3D 또는 2D 볼륨의 방향(Orientation)을 표시하며, 이를 사용해 3D 볼륨의 방향을 원하는 대로 재설정할 수 있습니다.

**Fig. 4.4** \[Direction Displayer\]

### **이미지 옵션**

각 창의 우측 상단과 상단 바에서 렌더링 및 필터 옵션을 설정할 수 있습니다. 창의 우측 하단에는 WWL(Windowing) 및 확대/축소 정보가 표시됩니다.

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image123.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image124.png)

**Fig. 4.5** Image options

**렌더링 모드**

창에 표시된 \[MPR\] 등의 텍스트를 클릭하여 모드를 변경할 수 있습니다. 텍스트 옆의 숫자는 현재 슬라이스 번호입니다..

[TABLE]

![테이블이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image125.png)**Fig. 4.6** Available Rendering Modes

**슬라이스 두께**

\[TH: 0 mm\]를 클릭하여 직접 입력하거나 드롭다운 메뉴에서 선택할 수 있습니다.

**필터**

기본 필터(Sharpen, Blur)와 고급 알고리즘을 사용하는 고급 필터를 제공합니다. 창에서 \[Filter type\]을 클릭하고 \[1st, 2nd\]를 선택하여 두 가지 필터를 동시에 적용할 수 있습니다.

[TABLE]

![Graphical user interface, application, table, Excel Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image126.png)

[TABLE]

(노트: \[1st, 2nd\] 옵션과 달리, \[Check Box\] 버튼은 모든 MPR 창의 이미지에 일괄 적용됩니다.)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image127.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image128.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image129.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

**Fig. 4.7** Comparison of a panoramic image with Basic Filters: Off, 1x Sharpen, 2x Sharpen (Thickness: 20mm)

[TABLE]

**시야각 \[3D 볼륨\]**

3D 이미지 창에서 사용자는 3D 볼륨이 향하는 방향을 선택할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image132.jpeg)**Fig. 4.8** Viewing Angle

**오버레이 설정**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image134.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image135.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image136.jpeg)사용자는 \[Plane\], \[Outline\], \[MPR\] 오버레이 등 다양한 유형의 오버레이 보기를 선택할 수 있습니다.

**Fig. 4.9** Plane Overlay (left); Outline Overlay (middle); MPR Overlay (right)

**윈도잉 및 확대/축소**

각 창의 오른쪽 하단에 윈도잉 너비(Width), 레벨(Level) 및 확대/축소 비율 정보가 모두 표시됩니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image137.png)

**Fig. 4.10** WWL & Zoom

**임계값**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image145.jpeg) \[Panorama\] 창에서 임계값 옵션을 사용할 수 있습니다. 사용자는 표시할 최소 밀도 값을 설정할 수 있으며, 임계값을 '0'으로 설정하면 밀도 값이 0 이상인 영역만 표시됩니다.

**Fig. 4.11** Same panoramic image with a threshold value of \[-1000\] (left) and \[0\] (right)

**단면 레이아웃**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image143.png) \[Cross Sectional\] 또는 \[Panorama\] 창에 표시되는 슬라이스 개수를 사용자가 설정할 수 있습니다. 아이콘을 클릭하여 레이아웃을 선택하십시오. 제공된 그리드를 사용하여 필요한 셀과 행의 개수를 지정하거나, \[Edit\]을 클릭하여 값을 수동으로 입력할 수 있습니다.

**Fig. 4.12** Cross-sectional layouts go up to 15 rows and columns

**최대화, 최소화**

창의 오른쪽 상단에 있는 아이콘을 클릭하면 화면에 맞춰 창이 최대화됩니다. Panorama 창을 최대화하면 가로로 펼쳐지며 3D 창은 숨겨집니다.

**추가 명령**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)2D 창의 경우, 오른쪽 상단의 아이콘을 클릭하여 이미지를 반전(Flip)시킬 수 있습니다. 3D 창에는 렌더링 속도 설정 및 배경색 변경을 위한 추가 도구가 제공됩니다.

### **쿽 라이트 박스(QLB)**

Quick Light Box는 일련의 이미지를 스크롤하며 빠르게 검토할 수 있는 도구입니다. 또한 이미지 파일로부터 AVI 비디오 데이터를 생성하고 내보낼 수 있는 Cine Player와 같은 유용한 기능을 포함하고 있습니다.

2D 창에서 실행된 QLB는 사용자가 설정한 슬라이스 두께, 간격 및 회전에 따른 슬라이스 이미지 시리즈를 제공합니다. 3D 창에서 실행된 경우 사용자가 설정한 파라미터에 따라 회전하는 3D 볼륨 이미지를 보여줍니다.

**\[Quick Light Box 실행\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image148.png)**\| 1 \|** 창의 오른쪽 상단에 있는 아이콘을 눌러서 QLB을 이용할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image149.jpeg)**Fig. 4.13** Quick Light Box can be accessed from most panes

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image150.jpeg)**\| 2 \|** QLB 아이콘을 클릭하면 \[Options for Quick Light Box\] 창이 나타납니다. 제공된 \[Translation\] 및 \[Rotation\] 탭을 사용하여 옵션을 설정하십시오.

**Fig. 4.14** Set options for Quick Light Box using the \[Translation\] and \[Rotation\] tabs provided.

\[Translation\] 탭의 슬라이드 바를 사용하여 관심 영역을 선택하고, 슬라이스 간격 및 두께를 설정합니다.

\[Rotation\] 탭에서는 \[Horizontal\] 또는 \[Vertical\] 슬라이스 각도를 선택합니다.

각 슬라이스 사이의 \[Rotation Degree\] 값을 설정하십시오. 예를 들어 이 값을 '5'로 설정하면 각 슬라이스 사이의 각도는 5도가 됩니다.

\[Include Scout Image\]를 체크후, 드롭다운 옵션을 사용하여 QLB에 로드될 위치(전면(Front) 또는 후면(Back))를 선택한다

![텍스트, 모니터, 화면, 스크린샷이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image151.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image58.png)

**Fig. 4.15** The \[Rotation\] tab on QLB

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image154.jpeg)**\| 3 \|** \[OK\]를 클릭하여 현재 설정으로 QLB를 실행합니다

**Fig. 4.16** Quick Light Box layout and layout options

가장 오른쪽 코너의 \[Layout\]을 클릭하여 표시되는 이미지 개수를 변경하고, 슬라이스를 스크롤하여 빠르게 훑어볼 수 있습니다. Panorama 창에서 실행된 QLB에는 \[Include Hash Line\] 체크박스 옵션이 별도로 제공됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image156.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image157.jpeg)

**Fig. 4.17** Panorama view in QLB with \[Include Hash Line\] option checked

**\[씬 플레이어\]**

QLB에는 \[Cine Player\]라고 불리는 추가적인 \[Output\] 도구가 하나 더 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image159.jpeg)로드된 이미지 데이터를 사용하여 비디오 파일을 생성할 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image160.jpeg)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image161.png)플레이어 창 하단에 제공되는 도구들을 사용하십시오. 사용자는 제공된 메뉴를 통해 재생 속도 및 관련 설정을 지정할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image163.jpeg)비디오 파일을 AVI 데이터로 만들 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image164.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image165.jpeg) QLB에서 설명한 것과 동일한 단계를 아래와 같이 3D 및 3D Zoom 창에서도 반복하여 수행할 수 있습니다.

**Fig. 4.20** Example of Quick Light Box used on a 3D pane

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

> 5\. Dynamic LightBox(DLB))

다이나믹 라이트 박스(DLB)

Dynamic Light Box는 환자의 DICOM 데이터로부터 생성된 Axial, Sagittal, Coronal 평면을 표시합니다. DLB 모듈은 환자 진단 및 분석을 위해 3D Zoom 및 가상 내시경(Virtual Endoscopy) 기능을 포함한 다양한 추가 도구를 제공합니다.

### **레이아웃**

![A screenshot of a computer Description automatically generated with low confidence](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image169.jpeg)**Fig. 5.1** DLB Layout

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image173.jpeg)DLB에는 Axial, Sagittal, Coronal의 세 가지 탭이 있습니다. 적절한 탭을 선택하여 각 평면 사이를 탐색할 수 있습니다.

**Fig. 5.2** DLB Planes

### **도구**

DLB 레이아웃 우측 상단에 위치한 툴바를 사용하여 슬라이스 간격, 두께 및 렌더링을 설정할 수 있습니다. 표시되는 이미지의 개수를 설정하려면 \[Layout\]을 클릭하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image176.png)**Fig. 5.3** DLB Local Toolbar

DLB에는 그림 5.4와 같이 \[Oblique Slice\], \[Cube\], \[Endo\]의 세 가지 작업 도구가 포함되어 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image177.jpeg)**Fig. 5.4** DLB task tools

**\[사선 슬라이스\]**

사선 슬라이스 이미지를 생성하려면 먼저 **\[Task Tools\]** 섹션에서 \[Oblique Slice\]를 클릭한 후, 이미지 상의 한 점을 클릭하고 드래그하십시오. 생성된 직교 단면 이미지는 오른쪽 창에 나타납니다. **\[Oblique\]** 창에 표시된 사각형의 가장자리를 클릭해도 동일한 효과를 얻을 수 있습니다. 참조선 내의 주황색 원을 사용하여 참조선을 이동함으로써 원하는 다른 영역을 볼 수 있습니다. 참조선을 회전시켜 선택한 평면의 다양한 각도를 확인할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image178.jpeg)

**Fig 5.5** Create an Oblique Slice

**\[정육면체\]**

\[Task Tools\]에서 \[Cube\]를 선택하고 이미지 위를 클릭한 채 필요한 만큼 드래그하여 **3D Zoom Cube**를 생성합니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image179.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image180.jpeg)**Fig. 5.6** Zoom Cube

Axial 창에서 빨간색 \[X\]를 드래그하여 사각형을 이동시켜 이미지의 다른 영역을 볼 수 있습니다. 녹색 원 위에 커서를 놓고 드래그하거나, 3D-Zoom 창에 있는 큐브 가장자리의 정점을 드래그하여 관심 영역을 조정할 수 있습니다. 3D-Zoom 창에서 마우스 우클릭을 유지한 채 드래그하면 큐브를 회전시켜 다양한 각도에서 볼 수 있습니다.

**\[내시경\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image181.jpeg)선택한 구조 내부를 관찰할 수 있는 가상 내시경 카메라 기능을 제공합니다. Task Tools\]에서 \[Endo\]를 선택하고 관찰하려는 지점을 클릭하십시오.

**Fig. 5.7** Select Camera Position

빨간색 \[X\]를 이동하여 다른 영역을 볼 수 있으며, \[Viewing Point\]를 사용하여 카메라 각도를 회전할 수 있습니다. 녹색 원을 사용하여 관심 영역을 확장하거나 축소할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image182.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image183.jpeg)

**Fig. 5.8** Endo Camera

> 6\. Dental

덴탈

Dental 모듈은 3D 치과 재구성을 위한 표준 모듈입니다. 이 모듈은 Dental, Verification, MPR, Panorama, TMJ, Bilateral-TMJ, Orthodontic, Airway를 포함한 6가지 이상의 다양한 레이아웃을 제공합니다. 실제 크기의 임플란트 픽스처 및 어버트먼트 라이브러리와 구강 내/3D 모델 스캔 데이터 정렬 기능을 활용하여 Dental 모듈에서 임플란트 수술을 완벽하게 시뮬레이션할 수 있습니다.

### **덴탈(레이아웃)**

![텍스트, 모니터, 화면, 컴퓨터이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image184.png)

**Fig. 6.1** Dental Module – Dental Tab

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)

DVR 모듈의 기본 레이아웃은 Dental 탭입니다. 사용자는 아래와 같이 화면 상단의 탭 바를 사용하여 레이아웃 사이를 쉽게 이동할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image185.png)

**Fig. 6.2** Dental Tab

**\[작업 도구\]**

[TABLE]

**\[아치/ 커브\]**

This tool is used to generate panoramic and cross-sectional images. 이 도구는 파노라마 및 단면(Cross-sectional) 영상을 생성하는 데 사용됩니다.

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image198.jpeg)

\[Task Tools\]에서 \[Arch/Curve\]를 선택하고 시작 지점을 클릭하십시오. 아치 경로를 따라 클릭한 후, 마지막 지점에서 더블 클릭하여 그리기를 완료합니다. 사용자가 그린 아치를 기반으로 파노라마 및 단면 영상이 자동으로 생성됩니다.

**Fig. 6.3** Drawing an Arch on the Axial Pane

![텍스트, 모니터, 실내, 전자기기이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image199.png)자동 아치 생성을 위해 아치 전체가 잘 보이는 Axial 슬라이스로 이동한 뒤 아이콘을 클릭하여 선택하십시오. 필요한 경우 더 나은 결과를 위해 치아 밀도 하한값(Low bound tooth density) 설정을 변경할 수 있습니다. 아치가 생성되면 Cross Sectional 및 Panorama 창에 영상이 자동으로 채워집니다.

**Fig. 6.4** the Dental Layout with Default Panes (Axial, Cross-Sectional, Panoramic, 3D)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

**\[신경선\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image202.jpeg) \[Nerve\] 도구를 사용하여 진단 및 치료 계획 수립을 위한 하치조 신경(Inferior alveolar nerve) 경로를 그릴 수 있습니다. \[Task Tools\]에서 \[Nerve\]를 선택한 후, Axial, Cross Sectional, Panorama 창 중 원하는 곳에서 신경 경로를 따라 클릭하십시오. 더블 클릭하면 그리기가 완료되며 신경이 자동으로 강조 표시됩니다. 작업을 취소하고 다시 시작하려면 키보드의 \[Esc\] 키를 누르십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)**Fig. 6.5** Drawing along the nerve path

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image203.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image204.emf)\[Cross Sectional\] 창을 사용하여 그리려면, \[Task Tools\] 메뉴에서 \[Nerve\]를 선택한 후 아래 그림과 같이 \[Cross Sectional\] 창의 시작 지점을 클릭하십시오. 마우스 휠을 스크롤하여 슬라이스 이미지 사이를 이동하며 다음 연결 지점을 클릭합니다. 동일한 과정을 \[Axial\] 창에서도 반복할 수 있습니다.

**Fig. 6.6** Drawing nerve path in Axial and Cross Sectional panes

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image205.jpeg)

**Fig. 6.7** Results as shown in \[Panorama\] view

**\[수정\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image206.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image207.jpeg) 그려진 신경 경로 또는 아치/곡선을 수정하려면 \[수정\] 을 클릭한 후 원하는 항목을 선택합니다. 아래와 같이 경로를 따라 있는 포인트들을 조작할 수 있습니다.

**Fig. 6.8** Modify arch/curve in \[Axial\] view

컨트롤 포인트를 하나씩 재배치하거나 전체 아치/커브를 이동할 수 있습니다. 또한 마우스 오른쪽 버튼을 클릭하여 컨트롤 포인트를 추가로 삽입하거나, 선택한 컨트롤 포인트를 삭제하거나, 전체 아치/커브를 삭제할 수 있습니다. 신경 경로도 동일하게 적용됩니다. 작업이 완료되면 \[Esc\] 키를 누르십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image208.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image209.jpeg)

**Fig. 6.9** Modify nerve markers as shown on \[Panorama\] (left) and \[Axial\] (right) panes

**\[임플란트\]**

Dental 탭에서는 임플란트 계획 수립 및 수술 시뮬레이션을 수행할 수 있습니다. OnDemand3D™의 임플란트 라이브러리에는 주요 제조사의 실제 크기 임플란트 픽스처 및 어버트먼트가 포함되어 있습니다.이 탭에서 사용할 수 있는 분석 도구로는 \[Bone Density Graph\] 및 \[Deviation\] 등이 있습니다.

[TABLE]

**선택 및 배치**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image217.png)\[Implant Library\] 창에서는 제조사 목록, 제품 라인 목록, 미리보기 창 및 개별 임플란트 모델을 선택할 수 있는 영역을 제공합니다.

**Fig. 6.10** \[Implant Library\] Window

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image223.png)**Fig. 6.11** Add to favorites

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image220.png)‘제조사(Manufacturers)’ 섹션에는 \[즐겨찾기\], \[전체\], \[사용자 정의\]의 세 가지 탭이 있습니다. 제품 라인 또는 임플란트를 \[즐겨찾기\]에 추가하려면, 해당 항목을 마우스 오른쪽 버튼으로 클릭한 후 \[Add Favorite\]을 선택하십시오. 사용자는 \[사용자 정의(Custom)\] 탭으로 이동하여 직접 임플란트를 생성할 수도 있습니다. \[New Implant\] 창에서 새 임플란트의 이름과 파라미터를 입력한 후 \[OK\]를 누르십시오.

**Fig. 6.12** Create custom implants

**배치**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image222.jpeg)임플란트 픽스처를 배치하려면, 가상 임플란트를 배치할 위치를 클릭한 후, 아래에 표시되는 대화 상자에서 해당하는 치아 번호를 선택하십시오. 기본 치아 번호 체계는 필요에 따라 \[Preference\] 메뉴에서 변경할 수 있습니다.

임플란트 픽스처가 삽입된 후에는, 제공되는 모든 창에서 임플란트의 위치를 조정하거나 재배치할 수 있습니다.마우스로 클릭한 후 드래그하여 조정하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image224.jpeg)더 정밀한 위치 조정을 위해서는 \[Verification\] 탭으로 이동하십시오.

**Fig 6.14** Implant Placing Simulation

**골밀도 그래프**

이 도구는 각 임플란트에 대한 골밀도 정보를 그래프로 제공합니다. 해당 정보는 두 가지 방향으로 표시됩니다: 상악-하악 방향(위쪽 두 그래프)과 임플란트 수직 방향(아래쪽 그래프)입니다. \[Implant Task Tools\]에서 \[Bone Density\] 그래프를 클릭한 후, 해당 임플란트의 ID를 선택하십시오. 사용자는 임플란트 픽스처 내부와 외부의 골밀도 정보를 모두 확인할 수 있습니다. \[Thickness\]는 임플란트 주변의 껍질 두께를 의미하며, 이 두께를 기준으로 골밀도 값이 산출됩니다. \[Bone Density Graph\]가 열린 상태에서 임플란트에 변경 사항이 발생하면, 해당 내용이 그래프에 즉시 반영되어 업데이트됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image225.jpeg)

**Fig. 6.15** Bone Density Information shown in graph and color map form

[TABLE]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image227.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image228.png)추가 옵션을 확인하려면 임플란트 픽스처를 마우스 오른쪽 버튼으로 클릭하십시오. 그러면 아래와 같은 드롭다운 메뉴가 나타납니다.

**Fig. 6.16** Implant Right-click menu

[TABLE]

[TABLE]

**목록**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image235.png) 이 도구는 현재 배치된 모든 임플란트에 대한 정보를 제공합니다. 임플란트 ID, 근단/치관 직경(apical/coronal diameters), 각 임플란트의 길이 등이 포함됩니다.\
이 창에서 \[Show\], \[Hide\], \[Remove\], \[Locate\] 기능을 모두 사용할 수 있습니다.

**Fig. 6.20** \[Implant Manager\]

**어버트먼트**

사용자는 라이브러리에서 임플란트 픽스처에 어버트먼트를 배치할 수 있습니다.

**편차**

이 도구는 두 임플란트 간의 편차(각도, 전체, 측방, 깊이 편차 분석 포함)를 계산할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image237.jpeg)

**가상 치아**

가상 치아(Virtual Tooth)를 삽입하려면, 먼저 임플란트 픽스처와 어버트먼트를 배치해야 합니다. 작업 표시줄(Task Bar)에서 \[Implant\]를 클릭한 후 \[Virtual Tooth\]를 클릭하여 모델을 생성하십시오. 3D 평면에서는 가상 치아를 이동, 크기 조정 및 회전할 수 있습니다.

![A picture containing text, several Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image238.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image240.png)

**Fig. 6.22** \[Virtual Tooth\] Generation **Fig. 6.23** \[Virtual Tooth\] Generation on 4 main panes of OnDemand3D™

**참조**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image243.jpeg)두 개의 파란색 선이 교차하는 지점을 \[Reference\] 포인트라고 하며, 이는 \[Cross Sectional\] 창에 표시됩니다. 더 자세히 확인하려면 \[Task Tools\]에서 \[Reference\]를 선택한 후 원하는 위치를 클릭하십시오. 임플란트 픽스처를 배치하기 전에 이 도구를 사용하는 것이 권장됩니다.

**Fig. 6.24** \[Reference\] lines and the \[Cross Sectional\] pane

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image245.jpeg)**스카우트**

사용자는 \[Scout\] 이미지를 활용하여 다른 Axial 슬라이스로 전환하거나, 전체 CT 데이터 중에서 관심 영역을 조정할 수 있습니다. 파노라마 이미지에 부비동(sinus)이 과도하게 표시되는 경우, 해당 도구를 사용하여 관심 영역을 조정할 수 있습니다

Fig. 6.25, 파란색 선은 Axial 슬라이스의 위치를 나타냅니다. 주황색 사각형 내부는 사용자가 지정한 관심 영역입니다. 전체 두개골이 필요하지 않은 경우, 주황색 사각형의 영역을 변경하여 관심 영역을 설정할 수 있습니다.

> **Fig. 6.25** \[Scout\] View

**측정 목록**

각 측정값은 슬라이스에 배치될 때마다 목록에 추가됩니다. 목록의 항목을 더블 클릭하면 해당 측정이 위치한 슬라이스로 즉시 이동할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image246.png)

**Fig. 6.26** Double-click on an entry in the \[Measure List\] to jump to the slice with the measurement.

**축 및 리슬라이싱**

이 도구는 CT 데이터의 축을 조정하는 데 사용합니다. 파란색 참조선을 드래그하여 축을 재조정한 후, \[Reslice\]를 클릭하면 새로 정렬된 DICOM 데이터로 재슬라이싱할 수 있습니다. 보다 쉽게 확인하려면 \[Show Grids\]를 체크하여 그리드를 활용하시기 바랍니다. 회전 각도는 \[Axial\] 창에 노란색으로 표시되며, \[3D\] 창의 노란색 선은 치아의 수평면을 나타냅니다. 사용자가 재슬라이싱을 선택할 경우, 대부분의 레이아웃 설정과 미리 그려진 아치 정보가 함께 초기화된다는 점에 유의하시기 바랍니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image247.jpeg)**Fig. 6.27** To temporarily change the axes instead of reslicing, press \[OK\]

**환경 설정**

대부분의 사용자 소프트웨어 환경 설정은 이 메뉴에서 지정하며, 모든 향후 프로젝트에 적용됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image257.png)아래와 같이 \[Preferences(환경 설정)\] 메뉴에는 \[View(보기)\], \[Settings(설정)\], \[Color(색상)\]의 세 가지 탭이 있습니다. 기본 \[View\] 탭에서는 해시 라인, 신경 세그먼트, 임플란트 안전 실린더 등의 표시 여부를 설정할 수 있습니다. \[Settings(설정)\] 탭에서는 신경의 기본 반경(단위: mm), 치아 번호 체계, Auto Pano(자동 파노라마) 설정 등 고급 환경 설정을 지정할 수 있습니다. 곡선, 신경, 참조선의 색상을 변경하려면 \[Color(색상)\] 탭을 참조하시기 바랍니다.

**Fig. 6.28** Dental \[Preferences\]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)

**추가 도구**

구강 내 스캔 또는 3D 모델 스캔 정렬을 위해, 사용자는 Dental 탭 상단의 회색 바에 제공된 \[Model\] 및 \[Maxilla\] 버튼을 사용할 수 있습니다.

**\[정렬\]**

\[Align(정렬)\] 기능은 구강 내 스캔 또는 3D 모델 스캔 데이터를 환자의 DICOM 데이터와 병합하는 데 사용됩니다. 아래는 구강 내 스캔/3D 모델 스캔을 환자 DICOM 데이터와 정렬하는 사용자의 워크플로우 예시입니다.

**\| 1 \|** 상단 회색 바에서 \[Maxilla\]를 클릭한 후, \[Maxilla\] 또는 \[Mandible\]을 선택하여 볼륨 클리핑 방향을 지정하십시오. \[Align Model Wizard Step\] 단계에서는 3D 창의 왼쪽에 있는 스크롤 바를 사용하여 클리핑할 볼륨의 범위를 조정할 수 있습니다.

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image261.jpeg)

**Fig. 6.29** Clipping Direction \[Maxilla\] (left), \[Mandible\] (right)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image253.jpeg)**\| 2 \|** \[Model\]을 클릭한 후 \[Align\]을 선택하십시오.

**Fig. 6.30** Align Model Wizard Step

**\| 3 \|** 모델 데이터 불러오기: DBM에서 바로 구강 내/3D 모델 STL 파일을 불러오거나, 오른쪽 하단의 \[…\] 버튼을 클릭하여(빨간색 및 파란색 표시 참고) PC에서 파일을 선택하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image267.jpeg)**\| 3(A) \|** Align Type 선택: Align Type(정렬 유형)을 선택할 때 DICOM 데이터에 대해 Bone 또는 Soft Tissue 중 하나를 선택하십시오. Bone에 정렬을 선택하면 STL의 색상이 자동으로 Soft Tissue로 지정되고, Soft Tissue에 정렬을 선택하면 STL의 색상이 자동으로 Bone White로 지정됩니다.

**Fig. 6.31** Align Type - Bone (left) VS Soft Tissue (right)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image256.png)**\| 3(B) \|** 표면 밀도 조정: \[Density for Surface\]를 사용하여 밀도(임계값) 설정을 조정해 환자의 이미지를 선명하게 만드십시오. 밀도 바를 좌우로 이동하여 값을 조정할 수 있습니다. 최적의 결과를 얻으려면 산란과 노이즈가 최소화된 가장 선명한 이미지를 만들도록 조정하십시오.

**Fig. 6.32** Density for Surface

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

**\| 4 \|** **대응점 지정**\
STL 데이터를 불러오고 Align Type 및 Density for Surface를 조정한 후, 각 데이터셋에서 3~10개의 대응점을 더블 클릭하여 3D와 3D Surface에서 선택하십시오. Align Model Wizard Step 창의 왼쪽에 있는 툴바를 사용하여 초기화, 회전, 이동, 확대/축소, 윈도잉 조정, SR 포인트 전체 삭제 등을 수행할 수 있습니다. 정렬을 진행하고 정확한 결과를 얻으려면 RMSE(Root Mean Square Error)가 1.000(mm) 미만이어야 합니다. 대응점이 허용 범위 내에 있으면 RMSE 값이 녹색으로 표시되고, 그렇지 않으면 빨간색으로 표시됩니다. 일반적으로 RMSE가 0.200(mm) 미만일 때 최상의 결과를 얻을 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image265.jpeg)

**Fig. 6.33** Three corresponding points have been selected on the 3D and 3D Surface

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image266.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

**Fig. 6.34** RMSE of 0.088

**\| 5 \|** \[Next\]를 클릭하여 다음 단계로 진행하거나, \[Cancel\]을 클릭하여 Align Model Wizard Step 창을 닫으십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image269.jpeg)**\| 6 \|** 최종 단계에서 Axial 및 Cross-Sectional 뷰를 스크롤하여 STL 데이터가 환자 데이터와 밀착되어 있는지 확인하십시오. Axial 및 Cross-Sectional 창에 표시된 색상 윤곽선이 STL 데이터를 나타냅니다. 윤곽선이 올바르게 정렬되었음을 확인한 후 \[OK\]를 클릭하여 정렬을 완료하십시오.

**Fig. 6.35** 108 Alignment Verification (STL data is tightly in contact with the patient data)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

**\[3D 모델\]**

\[Model\]을 클릭한 후 \[3D Model\]을 선택하면 사용 가능한 3D 모델 목록을 확인하고 편집할 수 있습니다.

\[Import\]를 클릭하여 정렬된 데이터에 3D 모델을 가져올 수 있습니다. 객체 이름을 입력하고, 3D 모델을 \[Patient\] 데이터에 가져올지, 이전에 정렬된 STL 데이터(\[Guide/Stone\])에 가져올지 선택할 수 있습니다.

![테이블이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image272.png) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image273.png)

**Fig. 6.37** 3D Model List **Fig. 6.38** Input object name and select import type

가져온 3D 모델의 가시성, 색상, 윤곽선은 사용자의 환경에 맞게 조정할 수 있습니다. 해당 설정을 변경하려면, 전구 아이콘을 클릭하여 가시성을, 색상 막대를 클릭하여 색상을, 치아 아이콘을 클릭하여 윤곽선을 변경할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image274.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image272.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image275.png)**Fig. 6.39** Adjust visibility, color and contour line **Fig. 6.40** Select 3D Model Color

**Fig. 6.40** Final result of implant planning and 3D model alignment performed in the \[Dental Tab\]

### **검증(레이아웃)**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image276.png)DVR 모듈은 3D 치과 재구성을 위한 표준 모듈입니다. 이 모듈은 파노라마, 검증, TMJ, 교정 교합, 양측 TMJ, Airway 등 6가지의 다양한 레이아웃을 포함하고 있습니다. DVR에서는 실제 크기의 임플란트 픽스처 및 어버트먼트 라이브러리, 그리고 구강 내/3D 모델 스캔 데이터 정렬 기능을 활용하여 임플란트 수술을 시뮬레이션할 수 있습니다.

**Fig. 6.41** \[Verification Tab\] Layout

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image277.png)특정 임플란트 픽스처에 대해 \[Verification\]에 접근하려면, \[Dental\] 탭에서 임플란트를 먼저 클릭한 후 \[Verification\] 탭을 클릭하거나, 임플란트에서 마우스 오른쪽 버튼을 클릭하여 \[Verification\]을 선택할 수 있습니다. 두 개 이상의 임플란트가 있는 경우, 아래 그림과 같이 네 개의 창 위에 위치한 툴바에서 임플란트 ID를 사용하여 임플란트 간 전환이 가능합니다.

**Fig. 6.42** \[Verification Tab\] Top Toolbar

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image278.jpeg) 위에 표시된 ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image279.png)아이콘은 임플란트의 재정렬(orientation) 기능을
>
> 의미합니다. 사용자는 선택한 임플란트 주변에 네 개의 화살표를,
>
> 그리고 \[Implant Parallel\] 창 바깥쪽에 두 개의 화살표를 확인할 수
>
> 있으며, 이를 통해 임플란트를 정밀하게 회전시킬 수 있습니다.
>
> 임플란트를 한 번 클릭할 때마다 이동하는 거리와 한 번 클릭할
>
> 때마다 회전하는 각도는 해당 설정에서 지정할 수 있습니다.
>
> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image280.png)
>
> 설정한 모든 변경 사항은 아이콘을 사용하여 되돌릴 수 있습니다.
>
> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image281.png)

**Fig. 6.43** \[Reorientation\]

\[검증\] 탭에는 두 가지 작업 도구만 포함되어 있습니다.

\- \[Axis & Reslice\]: DICOM 데이터를 재슬라이싱하고 축을 재설정하는 기능입니다.

\- 소프트웨어 환경 설정에 접근하는 기능입니다.

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image282.jpeg)

**Fig. 6.44** Verification Task Tools

### **MPR (레이아웃)**

![A picture containing text, monitor, screen, electronics Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image283.jpeg) \[MPR\] 탭에서는 Coronal, Sagittal, Axial, 3D 등 네 가지 뷰의 렌더링을 제공합니다. \[MPR\] 탭을 통해 사용자는 관심 영역을 쉽게 탐색할 수 있습니다. X, Y 파란색 축을 회전하거나 이동하여 진단이 필요한 각도와 영역을 손쉽게 조정할 수 있습니다.

**Fig. 6.45** \[MPR Tab\] Layout

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image284.jpeg)Sagittal 평면을 선택하면 \[3D-Zoom\]으로 전환되어, 아래 그림과 같이 관심 있는 부위만 집중적으로 분석할 수 있습니다. 영역의 크기는 \[3D Zoom\] 큐브 끝에 있는 네비게이션 포인트로 쉽게 조정할 수 있으며, \[x\]를 이동하여 원하는 위치로 조정할 수 있습니다. MPR 뷰로 돌아가려면 작업 표시줄에서 \[3D MPR\]을 클릭하십시오

**Fig. 6.46** \[3D Zoom\]

### **파노라마 (레이아웃)**

\[Panorama\] 탭에서는 파노라마 영상에 대해 Panorama, Panorama Thickness MPR, Panorama VR, Panorama MIP의 네 가지 렌더링 방식을 제공합니다. 화면의 오른쪽에서는 Axial 및 3D 패널을 확인할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image285.png).**Fig. 6.47** \[Panorama Tab\] Layout

### **측두하악관절 (레이아웃)**

사용자가 측두하악관절(Temporomandibular Joint)을 분석할 수 있도록 **Axial**, **3D**, **Coronal**, **Sagittal**의 네 가지 뷰를 제공하도록 설계되었습니다. \[TMJ\] 레이아웃에서는 다음의 두 가지 작업 도구가 특화된 기능으로 제공됩니다.

[TABLE]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image288.png)**Fig. 6.48** \[TMJ Tab\] Layout

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

### **양쪽-측두하악관절(레이아웃)**

TMJ\] 레이아웃에서 이미 그려진 아치/커브를 반대쪽에 대칭으로 표시합니다. 아치/커브를 변경하려면 \[Task Tools\]의 **\[Modify\] 도구**를 사용하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image291.png)

**Fig. 6.49** \[Bilateral TMJ Tab\] Layout

### **교정 (레이아웃)**

환자의 교합 상태 및 전반적인 대칭성을 재구성된 영상으로 제공합니다. 해당 레이아웃은 Panorama, Axial, 3D의 세 가지 영상 패널로 구성됩니다. 여기 표시된 것과 같이 \[Arch/Curve\] 도구를 다시 사용하여 치아 사이에 반육각형 형태의 아치/커브를 그리십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image292.jpeg)

**Fig. 6.50** Draw Arches from Task Bar to use Orthodontic tab

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image294.png)

### **기도 (레이아웃)**

기도 용적을 쉽게 계산하고 상태를 분석하는 데 사용됩니다. 기도를 계산하려면 작업 표시줄에서 \[Auto Detect\]를 클릭하거나, 인두(pharynx) 영역의 상부부터 하부 끝까지 \[Manual Path\]에서 4개의 지점을 설정하십시오.

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image296.png)\[3D View\]를 사용하면 \[3D\] 뷰의 표시 방식을 Volume 또는 Surface Only로 변경할 수 있습니다.
>
> \[Endo / Graph\]는 우측 하단 Endo 패널의 레이아웃을 Endo와 Airway Graph 간에 전환합니다.
>
> \[Color\] 옵션은 기도 각 영역 또는 단면별 색상을 설정하는 데 사용됩니다.
>
> \[MinArea\]는 기도의 가장 협소한 영역으로 관심 지점을 이동합니다.
>
> \[Remove\] 옵션은 메쉬를 제거하고 기도 계산을 처음부터 다시 수행하는 데 사용됩니다.
>
> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image297.jpeg)
>
> **Fig. 6.53** \[Airway\] Layout

## 3D

3D 모듈은 환자 진단 및 분석을 지원하기 위해 DICOM 영상의 3차원 시각화를 제공합니다. 본 모듈에서는 MPR, Curved Planar Reformat(CPR), Oblique Slice, 3D Zoom, Virtual Endoscopy 등 다양한 기능을 사용할 수 있습니다. 이 모듈의 주요 기능은 \[Segmentation\]으로, 사용자는 분할(segmentation)을 통해 객체 마스크(object mask)를 생성하고 이를 유지, 제거, 복원 등의 방식으로 관리할 수 있습니다. 생성된 객체 마스크는 STL 형식의 표면 메쉬(surface mesh) 데이터로 내보낼 수 있습니다.

DBM에서 환자 스터디를 선택한 후 \[3D\]를 클릭하여 시작하십시오.

### ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image298.jpeg)**레이아웃**

**Fig. 7.1** \[3D\] Module Layout

### **내비게이션**

3D 볼륨을 MPR 패널 위치를 위한 대화형 위치 지정 맵(interactive positioning map)으로 활용할 수 있는 고유한 내비게이션 시스템이 제공됩니다. 3D 볼륨 상의 특정 지점을 더블 클릭하면, MPR 영상의 슬라이스 위치와 제어선 좌표가 해당 위치로 자동 이동합니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image300.jpeg)

**Fig. 7.2** Image slice positions and control lines relocate to the corresponding positions upon double-clicking the 3D volume.

### **작업도구**

다섯 가지 작업 도구가 제공됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image303.jpeg)

**Fig. 7.3** Tools provided in 3D module

**\[3D 다중평면재구성\]**

사용자는 \[3D MPR\]를 클릭하여 그림 7.4에 표시된 원래의 레이아웃으로 돌아갈 수 있습니다. 이 모드에서는 아래에 파란색으로 표시되고 빨간색 원으로 강조된 MPR 제어선을 사용할 수 있습니다. 해당 제어선은 나머지 두 패널에 표시되는 슬라이스 영상을 제어합니다. 패널의 방향을 변경하려면, 각 패널 상단의 회색 바를 클릭한 후 원하는 방향을 선택하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image306.png)

**Fig. 7.4** MPR Control Lines & Pane Orientation

**\[3D 확대\]**

고해상도 3D 영상을 제공하여 픽셀 손실 없이 특정 영역을 확대하여 확인할 수 있도록 합니다.\
\[Task Tools\]에서 \[3D Zoom\]을 선택한 후 영상에서 관심 영역을 클릭하여 드래그하십시오. 영역의 크기를 조정한 뒤 다시 클릭하면, 재 렌더링된 고품질 확대 볼륨이 \[3D Zoom\] 패널에 표시됩니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image310.jpeg).

**Fig. 7.5** High quality \[3D Zoom\] cube

생성된 큐브는 모든 각도에서 회전하여 확인할 수 있습니다. 큐브의 위치를 변경하려면 위에 표시된 파란색 사각형 중앙에 있는 빨간색 \[X\]를 사용하십시오. 외곽의 초록색 원을 사용하면 관심 영역의 크기를 확대하거나 축소할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image313.jpeg)

**Fig. 7.6** MPR General Overview of \[Endo\] Mode

생성된 큐브는 모든 각도에서 회전하여 확인할 수 있습니다. 큐브의 위치를 변경하려면 위에 표시된 파란색 사각형 중앙에 있는 빨간색 \*\*\[X\]\*\*를 사용하십시오. 외곽의 초록색 원을 사용하면 관심 영역의 크기를 확대하거나 축소할 수 있습니다. \[3D Zoom\] 기능은 고해상도 3D 영상을 제공하여 픽셀 손실 없이 특정 영역을 확대하여 확인할 수 있도록 합니다. \[Task Tools\]에서 \*\*\[3D Zoom\]\*\*을 선택한 후 영상에서 관심 영역을 클릭하여 드래그하십시오. 영역의 크기를 조정한 뒤 다시 클릭하면, 재 렌더링된 고품질 확대 볼륨이 \[3D Zoom\] 패널에 표시됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image314.jpeg).

**Fig. 7.7** Controls available on both \[Oblique\] Panes in \[Endo\] Mode

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image315.jpeg)

**Fig. 7.8** Controls available on both \[Oblique\] Panes in \[Endo\] Mode

**\**

**\[곡선 평면 재구성\]**

Curved Planar Reformat 도구는 3D의 모든 레이아웃에서 사용할 수 있으며, 혈관, 기도, 근관과 같은 관형 구조를 분석하는 데 사용됩니다. 그리기를 시작하려면 \[Task Tools\]에서 \[CPR\]을 선택한 후, 원하는 경로를 따라 클릭하십시오. 그리기를 완료하려면 더블 클릭하십시오. 그러면 \[Aiming Perpendicular\] 패널에 CPR 영상이 생성됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image316.jpeg)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image317.jpeg)**Fig. 7.9** Create a path

**Fig. 7.10** CPR generated according to the path

경로는 \[3D\]를 포함한 모든 패널에서 편집할 수 있습니다. \[3D\] 및 \[CPR\] 패널에서는 컨트롤 포인트를 드래그하여 위치를 재조정할 수 있으며, 또는 \[Aiming Perpendicular\] 패널에서 아래에 설명된 방법을 사용할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image318.jpeg)

**Fig. 7.11** Controls available on the \[Aiming Perpendicular\] pane

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image319.jpeg)

**Fig. 7.12** Controls available on the \[CPR\] pane

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image320.png) \[Aiming Perpendicular\] 패널에서 스크롤하여 재구성된 경로를 확인할 수 있습니다

**Fig. 7.13** Top toolbar provided on the CPR layout

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image321.jpeg)\[3D MPR\] 모드로 돌아간 후 필요한 만큼 CPR 경로를 생성할 수 있습니다. 사용자는 CPR 레이아웃 상단 바에 표시된 번호를 사용하여 생성된 경로 간을 전환할 수 있습니다. 현재 환자에 대해 처음 생성된 경로는 순차적으로 저장됩니다. 사용자는 화면 우측 상단에 있는 \[Airway\]을 클릭하여 모드를 전환할 수 있습니다.

.

**Fig. 7.14** \[Airway\] view generated from CPR path

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image322.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)

**Fig. 7.15** Controls available in \[Airway\] mode on the \[3D\] pane

**\[사선\]**

사선 슬라이스(Oblique Slice) 영상을 재구성하는 데 사용됩니다. 이 기능은 2D 패널 및 3D 패널 모두에서 사용할 수 있습니다. \[Task Tools\]에서 \[Oblique\]를 선택한 후 중심점을 지정하고 관심 영역을 드래그하십시오. 그러면 \[Oblique\] 패널에 사선 슬라이스 영상이 생성됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image329.jpeg)

**Fig. 7.16** Example: An oblique slice created for a closer look at the patient's occlusion

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image325.jpeg)

**Fig. 7.17** Controls available in \[Airway\] mode on the \[Oblique\] pane

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image326.jpeg)다른 영역을 확인하려면 \[Oblique\] 패널에 제공되는 제어 도구를 사용하거나, 새로운 사선 슬라이스를 다시 그리십시오. OnDemand3D™에서는 \[Oblique\] 패널 내에서 필요한 만큼 사선 슬라이스를 반복해서 생성할 수 있습니다. 생성된 슬라이스는 확장된 \[Oblique\] 패널에 제공되는 화살표 제어 도구를 사용하여 확인할 수 있습니다

**Fig. 7.18** Draw an oblique slice within an oblique image

처음부터 다시 시작하려면 OnDemand3D™ 레이아웃 우측 상단에 제공되는 \[Reset\]을 클릭한 후 \[Reset All\]을 선택하거나, 아래에 설명된 간단한 방법을 사용할 수 있습니다. \[Oblique\] 모드로 남아 있는 하나의 MPR 패널이 존재합니다(빨간색으로 강조 표시됨). 이 패널에서 \[Oblique\] 도구를 사용하여 사선 슬라이스를 다시 그리면, 두 개의 \[Oblique\] 패널이 모두 초기화됩니다. 현재 표시된 방향과 다른 방향에서 사선 슬라이스를 그려야 하는 경우, 패널 좌측 상단을 클릭하여 아래에 표시된 것과 같이 패널 방향을 변경하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image327.jpeg)

**Fig. 7.19** Change pane orientation and redraw oblique slice

**\[3D 도구\]**

내부 윤곽을 확인할 수 있습니다. 이 기능은 3D 볼륨을 자동으로 분할(clipping)하여 옥탄트(octants) 또는 평면(planes) 단위로 표시합니다.

**평면**

화면 오른쪽에 표시된 MPR 영상에서 빨간색으로 마스킹된 영역은 \[3D\] 패널에서 현재 제거(clipping)된 평면을 나타냅니다. 노란색 선을 사용하여 서로 다른 영역을 확인할 수 있습니다. 또한 3D 볼륨에 표시된 초록색 및 주황색 원을 사용하여 다른 영역을 확인할 수 있습니다. 주황색 원을 회전시키면 팬(pan) 이동이 가능하며, 초록색 원을 사용하면 다른 관심 영역으로 간단히 이동할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image328.jpeg).

**Fig. 7.20** Example: An oblique slice created for a closer look at the patient's occlusion

**옥탄트**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image331.jpeg)동일한 기능을 옥탄트(octant) 단위로 수행합니다. MPR 영상에 표시된 파란색 기준선을 사용하여 서로 다른 영역을 확인하거나, 3D 볼륨을 회전하여 다른 영역을 확인할 수 있습니다.

.**Fig. 7.21** Octant mode in \[3D Tools\]

**측정 목록**

각 측정값은 슬라이스에 배치되는 즉시 목록에 추가되며, 목록 항목을 더블 클릭하면 해당 측정값이 배치된 슬라이스로 이동합니다..

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image246.png)

**Fig. 7.22** Double-click on an entry in the \[Measure List\] to jump to the slice with the measurement.

### **분할 도구**

One 3D 모듈의 주요 기능 중 하나는 \[Segmentation\]으로, 3D 볼륨으로부터 새로운 객체를 생성하는 데 사용됩니다. \[Segmentation\] 기능을 사용하면 분할된 객체의 체적 정보가 세제곱센티미터(cm³) 또는 밀리미터(mm) 단위로 자동 계산됩니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image332.png).

**Fig. 7.23** \[Segmentation\] menu

[TABLE]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image342.png)\[Show List\]를 누르면 객체 마스크 목록 및 체적 정보를 확인할 수 있으며, \[Collapse\]를 누르면 해당 영역을 숨길 수 있습니다.

**Fig. 7.24** The \[Object Mask Tool\] dialog will be displayed when a segmentation tool is selected

다음은 분할된 객체에 대해 사용자가 선택할 수 있는 작업 항목입니다.

[TABLE]

주요 분할 도구로는 \[Sculpt\], \[Pick\], \[Grow\], \[Expand/Shrink\]가 있습니다

**\[조각 (객체 마스크 그리기)\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image343.png)\[Sculpt\] 기능은 사용자가 영역을 직접 그려 새로운 객체 마스크를 생성할 수 있도록 합니다.\
\[Drawing Type\]에는 \[Poly-lines\], \[Closed Polygon\], \[Smart Pen\]의 세 가지 옵션이 제공됩니다.

**Fig. 7.25** \[Sculpt\] tool options

\[Drawing Type\]과 수행할 \[Action\]을 선택한 후, 마스크를 그려 분할 작업을 진행하십시오.

[TABLE]

\[분할 도구를 불투명 임계값 영역에만 적용하려는 경우 \[Apply to opaque voxels only\] 옵션을 선택해야 합니다. 이 옵션을 적용했을 때와 적용하지 않았을 때의 분할 영역 제거 결과 차이를 확인하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image352.jpeg)옵션이 선택된 경우(왼쪽 이미지)와 선택되지 않은 경우(오른쪽 이미지)의 차이를 확인할 수 있습니다.

**Fig. 7.26** Left \[Apply to opaque voxels only\] - checked; Right – unchecked

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image357.jpeg) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image358.png) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image359.jpeg) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image360.png) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image361.jpeg)

**Fig. 7.27** Example: Segmentation of a tooth using \[Sculpt - Smart Pen\]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image362.png)분할된 객체에는 위에 표시된 치아 및 치근 분할 예시와 같이 구분을 위한 색상 마스크를 적용할 수 있습니다. 이를 위해 기본 \[Segmentation\] 메뉴 또는 미세 조정 바에 제공되는 객체 마스크 목록을 사용하여, 객체의 \[Color Tone\] 영역에서 마우스 오른쪽 버튼을 클릭한 후 원하는 색상을 선택하십시오.\
동일한 방법으로 \[Transparency\] 설정도 적용할 수 있습니다.

**Fig. 7.28** Choose \[Color\] and \[Transparency\] masks

**\[선택 (연결된 영역 선택)\]**

연결된 영역을 자동으로 선택하고 분할하여 객체 마스크를 생성합니다. 소프트웨어는 불투명도(opacity) 또는 임계값(threshold) 값을 기준으로 연결된 영역을 계산하는 두 가지 방식을 제공합니다.

**불투명도 이용**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image363.png)Opacity 해당 값은 3D 볼륨 데이터를 기준으로 결정됩니다. 즉, \[Fine Tuning\] 바에 설정된 불투명도(opacity) 값에 따라 어떤 영역이 서로 연결되어 있는지가 결정됩니다. 이 도구를 선택한 후 분할하려는 영역을 클릭하면 \[Detect Type\] 선택 창이 표시됩니다. 여기서 \[Surface Center\], \[Solid Center\] 또는 \[Airway Center\] 중 하나를 선택한 후, 3D 볼륨 상에서 분할할 영역을 지정하기 위해 해당 지점을 선택하십시오.

Solid Center 🡪 Bone

Surface Center 🡪 Skin and soft tissue

Airway Center 🡪 Air and skin

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image364.jpeg) **Fig. 7.29** Use opacity values to \[Pick\] object

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image365.jpeg)

**Fig. 7.30** Place benchmark points (shown in orange) along maxilla **Fig. 7.31** Place benchmark points (shown in orange) along mandible

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image372.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)상악(Upper Maxilla)을 분할하려면 \[Detect Type\]으로 \[Airway Center\]를 선택한 후, 위에 표시된 것과 같이 상악을 따라 클릭하십시오. 예를 들어 하악(Mandible)을 분할하려는 경우에는 \[Detect Type\]으로 \[Surface Center\]를 선택한 후, 위에 표시된 것과 같이 하악을 따라 클릭하십시오. 선택이 완료되면 \[Start\]를 누르십시오. 그러면 OnDemand3D™가 해당 영역을 자동으로 분할합니다.

**Fig. 7.32** Color-coded objects after segmentation

**임계값 이용**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image370.png)매개변수를 입력한 후 관심 영역을 몇 차례 클릭하고 \[Start\]를 누르십시오. 그러면 선택한 매개변수 범위 내에서 서로 연결된 영역에 대한 ‘선택(picking)’ 작업이 시작됩니다.

**Fig. 7.33** Input appropriate threshold parameters and press \[Start\]

**\[영역 확장\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image371.png)시작 지점의 밀도, 불투명도 등의 값을 계산하여 유사한 값을 갖는 복셀(voxel)을 탐색하고, 서로 연결된 영역을 함께 마스킹하는 영역 확장(region growing) 기능입니다.

**Fig. 7.34** Users can input a \[Grow by\] value in cubic centimeter units

**\| 1 \|** \[Object Mask Tool\] 대화상자에서 \[Grow\]를 선택한 후, \[Grow by\] 값(단위 cm³)을 입력하고, 각 패널

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image374.jpeg)중 어느 곳에서든 기준점(benchmark point)을 몇 개 선택하십시오. 기준점은 확장(growing) 과정이 시작된

이후에도 언제든지 추가로 설정할 수 있으며, 시작 시점에만 설정할 필요는 없습니다.

**Fig. 7.35** Arbitrarily place benchmark points (shown circled in red)

**\| 2 \|** \[Grow\]를 클릭하여 마스크 영역 확장을 시작하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image375.jpeg)

**Fig 7.36** The mask should grow according to the user's input in cubic centimeters

클릭하여 실행을 취소한 후, 필요 시 다른 값을 입력할 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image376.jpeg)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image377.jpeg)**\| 3 \|** 만족할 때까지 \[Grow\]를 사용하여 마스크 영역을 확장한 후, \[Done\]을 눌러 작업을 선택하고

완료하십시오. 확장 과정 중 언제든지 다른 슬라이스로 이동하여 추가 기준점(benchmark point)을

선택할 수 있습니다.

**Fig. 7.37** Adjust mask area whenever needed by inputting different values or use the \[Expand/Shrink\] mask function (see next section for instructions)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image378.jpeg)**Fig. 7.38** Newly created object mask shown with a red color mask and MPR images

**\| 결과 \|** 선택된 작업이 \*\*\[New Object\]\*\*인 경우, 분할된 객체는 새로운 독립 객체 마스크로 설정됩니다. 나머지 영역을 확인하려면 \[Remainder\]를 선택하십시오**.**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image381.png)

**Fig. 7.39** Add color mask to new object for differentiation

**\[확장 및 축소\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image383.png)복셀(voxel) 단위로 객체 마스크를 확장하거나 축소하는 데 사용됩니다. \[Grow\] 도구는 시작 지점의 특정 속성(예: 밀도, 불투명도 등)을 기반으로 유사한 복셀을 탐색하여 마스킹 영역을 확장하는 반면, \[Expand/Shrink\] 도구는 복셀 값에 따라 객체 마스크를 단순히 확장하거나 축소합니다.

**Fig. 7.40** Input voxel amount to expand the object mask by

**\
예제: 확장/축소 및 영역확장**

다음은 \[Grow\] 도구와 함께 \[Expand/Shrink\] 도구를 사용하는 방법입니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image371.png)**\| 1 \|** \[Object Mask Tool\] 대화상자의 \[Grow\] 탭으로 이동한 후, 세제곱센티미터(cm³) 값을 입력하고 원하는 영역에서 기준점(benchmark point)을 임의로 선택하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image385.jpeg)**Fig. 7.41** Start with the \[Grow\] tool

**Fig. 7.42** Starter points can be selected on any of the panes available

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image386.jpeg)**\| 2 \|** \[Grow\]를 클릭하여 객체 마스크 확장 과정을 시작하십시오.

**Fig. 7.43** The object mask will stop growing if there is too much of a difference in voxel values

**\| 3 \|** \[Object Mask Tool\] 대화상자의 \[Expand/Shrink\] 탭으로 이동한 후, 복셀(voxel) 단위의 값을 입력하고 필요에 따라 \[Expand\] 또는 \[Shrink\]를 눌러 객체 마스크를 확장하거나 축소하십시오. 이후 \[Grow\] 탭으로 돌아가 필요에 따라 두 도구를 번갈아 사용하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image387.jpeg)**Fig. 7.44** Use the \[Expand\] tool if needed

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image388.jpeg)

**Fig. 7.45** \[Grow\] until object mask covers desired area

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image389.png)**\| 4 \|** 선택한 영역에 만족하면 \[Done\]을 클릭하십시오. 그러면 \[Mask Operation\] 선택 창이 표시되며, 실행할 작업을 선택할 수 있습니다

**Fig. 7.46** Choose Action to Proceed with on the \[Mask Operation\] Tools

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image390.jpeg)**\| 결과 \|** \[Select as a new object\]를 선택한 후, 새로운 객체에는 보다 명확한 관찰을 위해 새로운 미세 조정(Fine Tuning) 프리셋 값이 적용되었습니다.

**Fig. 7.47** The newly created object shown alongside its volume information

**병합**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image391.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image392.jpeg)목록에서 객체 마스크를 선택한 후 **\[Merge\]** 도구를 사용하여 병합할 수 있습니다.

**Fig. 7.48** (Left) Four separate object masks before merging: (Right) after merging

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image393.png)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image394.png)

**Fig. 7.49** Select object masks from list and press \[Merge\] **Fig. 7.50** Object mask list and volume information are renewed after merge is complete

**임계값**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image395.png)지정된 매개변수 범위 내에서 객체를 분할하는 데 사용됩니다. 하한값과 상한값을 입력한 후 원하는 \[Action\]을 선택하고 \[Start\]를 클릭하여 분할을 수행하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image396.jpeg)**Fig. 7.51** Input lower and upper threshold parameters and select \[Action\]

**Fig. 7.52** The threshold range was set as 350 to 2000 to isolate the hard tissue

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image397.jpeg)

**Fig. 7.53** The threshold range was set as -1500 to 200 to keep the soft tissue intact

\[Threshold\] 도구는 기도 분할(airway segmentation)에도 사용을 권장합니다.

### **STL 내보내기**

객체 마스크를 STL 데이터로 내보낼 수 있습니다. 다음은 해당 작업을 수행하는 단계별 절차에 대한 설명입니다.

.

**\| 1 \|** 화면 좌측 하단에 위치한 \[Fine Tuning Bar\]에 제공되는 객체 마스크 목록으로 이동하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image398.jpeg)**Fig. 7.54** Double-click on the gray \[Fine Tuning\] bar to expand if needed

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image399.png)**\| 2 \|** 원하는 객체 마스크를 마우스 오른쪽 버튼으로 클릭한 후, 그림 7.53과 같이 \[Save to STL file\]을 선택하십시오.

**Fig. 7.55** Select \[Save to STL file\]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image400.png)**\| 3 \|** \[Surface Generation Option\] 설정을 선택한 후 \[OK\]를 누르십시오.

**Fig. 7.56** Use the slider controllers provided to set error and smoothing configurations

**\| 4 \|** Select a 파일 저장 위치를 선택한 후 파일명을 입력하십시오. (저장(Save As) 창이 표시됩니다.)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image401.png)**\| 5 \|** DBM으로 이동한 후 STL 데이터를 가져와 OnDemand3D™의 \*\*\[Surface Mesh Viewer\]\*\*에서 직접 확인할 수 있습니다.

**Fig. 7.57** From DBM, select a patient study and choose \[Import 3D Model (STL)\]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image402.png)**\| 6 \|** 가져올 파일을 선택한 후 \[OK\]를 누르십시오.

**Fig. 7.57** Input surface mesh type, compression method and name in the preview dialog

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image403.jpeg)**\| 결과 \|** STL 데이터가 가져와진 후 해당 항목을 더블 클릭하면, 아래에 표시된 것과 같이 \[Surface Mesh Viewer\]가 열립니다. DBM에서는 표면 메쉬 데이터가 해당 환자 스터디 표시됩니다.

**Fig. 7.58** The extended functions of rotating, zooming and panning are available

> 8\. Report

보고서

사용자가 간단한 보고서를 신속하게 생성할 수 있도록 제공됩니다. OnDemand3D™에서 재구성된 영상을 캡처, 저장, 변환 및 인쇄할 수 있는 확장 기능을 지원합니다. 또한 생성된 보고서를 HTML 문서 형식으로 내보내어, 별도의 환경 제한 없이 어떤 컴퓨터에서도 확인할 수 있도록 합니다. 다른 모듈에서 \[Capture\] 도구를 사용하여 캡처한 이미지는 본 모듈에서 불러와 사용할 수 있습니다.

### ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image404.jpeg)**레이아웃**

**Fig. 8.1** View previously captured images by patient and date on the Report \[View\] layout

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image405.png)사용자는 화면 상단에 있는 탭 버튼을 사용하여 모드 간 전환을 수행할 수 있습니다.

**Fig. 8.2** Select mode for \[Report\]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image406.png)사용자가 캡처한 이미지의 이력은 \[History\] 영역에 저장 및 관리되며, 사용자는 해당 영역에서 날짜, 환자 ID 및 환자명을 기준으로 검색할 수 있습니다. 사용자가 캡처한 이미지의 이력은 **\[History\]** 섹션에 저장 및 관리되며, 해당 섹션에서 **날짜, 환자 ID 및 환자명**을 기준으로 검색할 수 있습니다.

**Fig. 8.3** Search through \[Capture\] history

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image407.jpeg) \[History\] 섹션에서 폴더를 선택하면, 해당 폴더에 포함된 이미지의 미리보기를 \[Quick View\] 섹션에서 확인할 수 있습니다. \[Quick View\] 섹션에서는 선택한 이미지에 대해 \[Delete\], \[Save\], \[Store images as DICOM\], \[Insert\] 기능을 사용할 수 있으며, 이를 통해 이미지를 보고서에 삽입할 수 있습니다. 또한 이미지를 보고서의 이미지 슬롯으로 드래그 앤 드롭하여 삽입할 수도 있습니다.

**Fig. 8.4** Report \[Quick View\]

### **보고서**

\[Report\] 탭을 사용하여 캡처된 이미지를 기반으로 기본적인 보고서를 작성할 수 있습니다..

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image408.png)

**Fig. 8.5** Users will be able to work on basic reports using captured images on the \[Report\] tab

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image409.png)보고서에 대해 다음과 같은 도구를 제공합니다.

**Fig. 8.6** \[Report tools\]

[TABLE]

용지 크기와 이미지 레이아웃을 선택한 후, 글꼴 크기, 텍스트 스타일, 텍스트 정렬을 설정할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image415.png)

캡처된 이미지가 보고서에 삽입되면, 아래에 표시된 것과 같이 \[Reading\] 섹션에 환자 정보가 자동으로 입력됩니다.

**\[Reading\]**

[TABLE]

**Fig. 8.7** All of the information above can be edited if necessary

### **필름화**

이 모드는 사용자가 **이미지 레이아웃을 선택**하고 **DICOM 프린터**를 사용하여 DICOM 영상을 필름으로 출력할 수 있도록 합니다. 캡처된 이미지를 템플릿 레이아웃으로 드래그 앤 드롭한 후 인쇄하십시오..

![스크린샷, 사진, 모니터, 실내이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image416.jpeg)

**Fig. 8.8** Use the tools provided and drag and drop images onto the template

[TABLE]

### **프린터 옵션**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image422.png)Users 사용자가 \[Print\]를 클릭하면 다음과 같은 대화상자가 표시됩니다. 출력 매체 유형과 보고서를 용지에 맞추는 배율을 선택하십시오. \[Fit to Size\]를 선택하면 보고서가 용지 크기에 맞게 자동으로 조정되어 출력되며, 기본 설정인 \*\*\[True Size\]\*\*를 선택하면 보고서가 원본 크기로 출력됩니다. \[User Scale\]을 선택하면 배율을 수동으로 설정할 수 있습니다.

**Fig. 8.9** Printer Options

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image423.png)위에 빨간색으로 표시된 \[Add\]를 눌러 새로운 DICOM 프린터를 추가하십시오.

**Fig. 8.10** Add Printer Information

\[Host Address\], \[Port number\] 등 네트워크 및 DICOM 프린터 정보를 수동으로 선택하십시오. 해당 프린터의 설정을 확인하여 기기에서 지원가능한 것을 선택하십시오.

> 9\. Fusion

퓨전

CT, MRI, PET 등 영상 모달리티에 관계없이 영상 데이터를 중첩(superimpose)하거나 결합(stitch)할 수 있는 고급 정합(registration) 기법을 활용한 시각화 도구입니다. Fusion 레이아웃은 Primary, Secondary, Fused 환자 데이터에 대한 MPR 영상으로 구성됩니다. Fusion을 통해 재구성된 영상은 새로운 DICOM 데이터로 리슬라이스할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image430.jpeg)실행하려면 \[CTRL\] 또는 \[Shift\] 키를 사용하여 두 개의 데이터 시리즈를 선택하십시오.

**Fig. 9.1** Select two series at once

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image426.jpeg)모듈 바에서 \[Fusion\] 아이콘을 클릭한 후, \[Loading Options\] 대화상자에서 다시 두 개의 데이터 세트를 선택하고 \[OK\]를 누르십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image427.jpeg)**Fig. 9.2** Reselect both data from \[Loading Options\] using either \[Shift\] or \[Select All\] (shown in red)

**Fig. 9.3** Swap primary and secondary volumes if necessary using the ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image428.jpeg) icon.

### ![Graphical user interface Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image429.jpeg)**레이아웃**

**Fig. 9.4** The Fusion module default layout consists of primary (top), secondary (middle) and fused MPR images (bottom)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image430.png)레이아웃 하단에는 Primary 데이터와 Secondary 데이터 각각에 대한 미세 조정(Fine Tuning) 바가 표시됩니다.

**Fig. 9.5** Configure color and intensity settings for the primary and secondary MPR images

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image432.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image434.jpeg)빨간색으로 표시된 슬라이더 컨트롤을 사용하여 두 데이터의 가시성 비율을 설정할 수 있습니다.

### **작업 도구** 

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image435.png) 사용자에게 다음과 같은 도구가 제공됩니다.

### 

**Fig. 9.8** Fusion task tools

**\[레이아웃\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image436.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image437.jpeg)상단에 Primary MPR 이미지(수술 전 이미지), 중간에 Secondary MPR 이미지(수술 후 이미지), 하단에 Fused 이미지(수술 전후 결합 이미지)로 구성되어 있습니다. 레이아웃을 변경하려면 \[Layout\] 도구를 클릭하고 \[Choose Layout\] 창에서 원하는 표시 방식을 선택하십시오

**Fig. 9.9** Choose desired layout from either the \[Head\] or \[Whole Body\] tab

**\[자동 정합\]**

복셀(voxel) 정보를 이용하여 볼륨 데이터를 자동으로 정합(registration)합니다. Fusion의 기반 기술인 MI(Mutual Information, 상호 정보량)는 두 볼륨 간의 통계적 상관관계, 엔트로피의 강도 및 상관값을 계산하고, 개별 영상의 엔트로피 합과 결합 영상의 결합 엔트로피 차이를 비교하여 데이터를 융합합니다. 정확한 사용 방법과 워크플로우는 다음의 중첩(Superimposition) 및 스티칭(Stitching) 섹션을 참고하십시오.

**\[수동 정합\]**

두 영상의 위치 차이가 너무 크거나 자동 정합이 오래 걸려 매칭이 실패하는 경우, 사용자는 \[Manual Reg.\]를 클릭하여 수동으로 이미지를 정합할 수 있습니다.

[TABLE]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image440.jpeg)

**Fig. 9.10** Click and drag to reposition (left); Use mouse-wheel to slightly rotate the image (right)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image442.jpeg)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image443.png)**Fig. 9.11** Hovering over the pane will reveal a *scrollbar* on the side. Manipulating this *scrollbar* changes the slice number viewed.

> **Fig. 9.12** Degree of Rotation can be set at the top-right of the Title bar during Manual Registration only*.*
>
> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image444.png)**Reset View:** Pan, Rotation, Zoom 도구로 변경된 뷰(View)를 초기화합니다.
>
> **Reset Move:** Manual Registration을 통해 변경된 이미지 위치(Image Position)를 초기화합니다.
>
> **Reset All:** 이미지 위치와 뷰(View) 변경 사항을 모두 초기화합니다

**Fig. 9.13** Reset Button at the top-right of the Title bar.

**\[리슬라이싱\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image445.jpeg) 결합된(fused) 데이터 세트는 DICOM 형식으로 변환하여 사용자의 데이터베이스 또는 원격 서버에 저장할 수 있습니다. 이 작업을 수행하려면 \[Task Tools\]에서 \[Reslicing\]을 선택하면 다음과 같은 메뉴가 나타납니다.

**Fig. 9.14** Reslice data using the \[DICOM Store\] dialog.

제공된 입력란에 환자 정보, 검사(Study) 정보, 시리즈(Series) 정보를 각각 입력할 수 있습니다. 데이터를 익명화하려면 \[Anonymize\]를 누르십시오. 그러면 DICOM 파일명이 자동으로 ‘Anonymous’로 변경됩니다. \[DICOM Frame\] 섹션에서는 원본 프레임 설정을 유지할지, Split-frame 또는 Multi-frame으로 변환할지 선택할 수 있습니다. \[Options\] 메뉴 섹션에서는 사용자가 결합된(fused) DICOM 데이터를 리슬라이싱(reslice)할 때 다음과 같은 선택지를 제공합니다.

[TABLE]

**\[3D 관심영역\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image446.jpeg)MPR 영상에 파란색 타원형 오버레이가 표시되고, 타원 내부 픽셀 값에 대한 통계 정보가 \[3D ROI Information\] 창에 표시됩니다. 이 도구를 사용하는 동안, 화면 우측 상단에서 현재 Secondary 볼륨의 최대값과 임계값 조정용 슬라이더 컨트롤을 확인할 수 있습니다. 외곽의 컨트롤 포인트를 드래그하여 타원형의 크기를 조절하고, 중앙의 포인트를 사용하여 위치를 재조정할 수 있습니다.

**Fig. 9.15** Adjust region of interest by resizing and repositioning.

**\[매치 윈도우잉값\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image447.jpeg)Manual/Auto Registration을 사용하여 Primary와 Secondary 볼륨을 정렬한 후, \[Match WWL\*을 선택하면 Secondary 볼륨의 WWL(Window Width/Level)이 Primary 볼륨의 WWL과 자동으로 일치하게 됩니다. 조정된 WWL 설정으로 Secondary 볼륨을 저장하려면 \[Reslicing\] 도구를 사용하여 볼륨을 새로운 DICOM으로 저장하고, \[Options\]에서 \[Rescale Image (Primary windowing based)\]와 \[Secondary Only\]가 선택되어 있는지 확인한 후 \[OK\]를 누르십시오.

**Fig. 9.16** Before (left) and after (right) \[Match WWL\]

### **중첩**

Fusion의 정합(registration) 기술을 활용하여 수술 전·후 환자 데이터를 중첩(superimpose)함으로써, 수술 후 분석을 위한 비교가 가능합니다. 다음은 이를 수행하는 단계별 절차입니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image430.jpeg)**\| 1 \|** \[Ctrl\] 또는 \[Shift\] 키를 사용하여 DBM에서 두 개의 데이터를 모두 선택하여 실행하십시오. \[Loading Options\] 대화상자에서 데이터를 다시 선택하십시오

**Fig. 9.17** Fusion module layout

![Graphical user interface Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image429.jpeg)**Fig. 9.18** Fusion module layout

**\| 2 \|** 필요에 따라 레이아웃, 색상, 윈도잉(Windowing) 설정을 변경하십시오.

**\| 3 \|** 중첩을 시작하십시오

데이터가 클 경우, 환자의 수술 전·후 데이터에서 해부학적 변화가 가장 적은 영역에 VOI(Volume of Interest) 오버레이를 그려주십시오. 이렇게 하면 중첩(Superimposition)의 정확도를 가장 높일 수 있습니다. \[View Tools\]에서 선택한 후, 측면을 드래그하여 관심 영역(VOI, Volume of Interest)을 조정하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image450.jpeg)

**Fig. 9.19** Drag in each side on the MPR panes provided and use the small square in the middle of the \[VOI\] overlay to reposition if necessary.

![모니터, 전자기기, 실내, 사진이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image452.jpeg)**\| 4 \|** \[Auto Reg.\]를 클릭하여 자동 정합(automatic registration)을 시작하십시오.

**Fig. 9.20** Registering the two volumes

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image87.jpeg) 클릭하여 **\[VOI\]** 윤곽선을 숨기십시오.

**Fig. 9.21** After successful superimposition

**\| 5 \|** 필요한 경우 \[Manual Reg.\]를 클릭하여 수동 정합을 진행하십시오.

**\| 마지막 단계 \|** \[Reslicing\]을 눌러 새로운 환자 정보를 포함하여 데이터를 리슬라이싱(Reslice)하십시오. 데이터를 \[Merged\], \[Subtraction\], \[MIP\], \[Secondary Only\] 중 원하는 옵션으로 저장할 수 있습니다.

### **스티칭**

Fusion 모듈은 중첩(Superimposition)에 사용되는 것과 동일한 고급 기술을 활용하여 작은 FOV 데이터를 스티칭(stitching)할 수 있습니다. 두 세트 이상의 데이터를 스티칭하려면, 데이터를 두 개씩 순차적으로 스티칭한 후 \[Merged\]로 리슬라이싱(Reslice)하면 됩니다.

여러 개의 작은 FOV 데이터를 스티칭(stitching)하는 단계별 안내입니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image454.png)**\| 1 \|** DBM에서 스티칭할 데이터를 선택하고, \[Loading Options\] 대화상자에서 두 데이터를 다시 선택하십시오.

**Fig. 9.22** Select the first two data series to stitch

![텍스트, 모니터, 전자기기, 화면이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image454.jpeg)**\| 2 \|** 레이아웃, 색상 및 윈도잉(windowing) 설정을 필요에 맞게 변경하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image455.jpeg)**Fig. 9.23** \[Layout\] was changed to \[3 x 3\], and windowing preferences were set

**\| 3 \|** \[Manual Reg.\]를 클릭하여 먼저 Secondary 데이터를 Primary 데이터에 대략적으로 정렬하십시오. 클릭 후 드래그하여 Secondary 데이터를 이동시키고, 마우스 휠을 사용하여 Secondary 데이터를 회전시킬 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image456.jpeg)

**Fig. 9.24** The secondary image is roughly aligned to the primary

**\| 4 \| \[**Match WWL\]을 클릭하여 Secondary 볼륨의 WWL(Window Width/Level)을 Primary 볼륨의 WWL과 자동으로 일치하게 하십시오.

![모니터, 사진, 화면, 컴퓨터이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image457.jpeg)**\| 5 \|** \[Auto Reg\]를 눌러 자동 정합(automatic registration)을 진행하십시오. 병합이 완료된 후에는 3D 볼륨에서 뚜렷한 경계선이 나타나지 않습니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image462.jpeg)**Fig. 9.25** The two data are automatically aligned using voxel information

**Fig. 9.26** (Left) Check results in 3D view by clicking on the upper left corner of a pane and selecting \[3D\]; the \[Fine Tuning\] settings of both the primary and secondary can be set as shown above (right)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image460.png)**\| 6 \|** \[Reslicing\] 도구를 사용하여 \[Merged\] 옵션으로 데이터를 리슬라이싱하십시오.

**Fig. 9.27** Input new DICOM tag information, if necessary, select \[Merged\] and press \[OK\]

**\| 7 \|** 병합(Merge) 기능을 활용하여 나머지 데이터를 순차적으로 스티칭(stitching)하십시오

**\| 결과 \|** 최종적으로 스티칭된 DICOM 데이터를 DBM에서 열어 확인하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image467.jpeg)

**Fig. 9.28** All five separate data before stitching

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image472.jpeg)

**Fig. 9.29** Final results as shown on the \[DVR\] module

## 3D Ceph (옵션)

3D Ceph(세팔로메트릭)은 3차원 환경에서 랜드마크, 선, 평면 사이의 상대적 상관관계를 계산하여 더욱 정밀하고 정확한 수치들을 제공합니다. 사용자는 분석, 교정 및 심미 치료 계획 수립을 위해 점(랜드마크), 선, 면 그리고 분석 함수들을 직접 정의하고 설정할 수 있습니다. 또한 사용자는 수술 전후 데이터와 같이 두 개의 데이터 세트를 중첩하여 결과를 분석할 수 있으며, 2D 사진을 활용하여 3D 볼륨 매핑을 하거나 환자 상담용 2D 엑스레이 영상을 생성할 수도 있습니다.

### **레이아웃**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image473.jpeg)MPR(Multi-Planar Reformation) 및 3D 뷰로 구성되어 있으며, 아래 그림에서 빨간색으로 표시된 추가 메뉴에는 \[Mode\], \[View Direction\] 등 다양한 도구가 포함되어 있습니다

**Fig. 10.1** 3D Ceph layout

### **워크플로우**

환자 데이터를 불러온 후 \[Reorientation\] 모드를 사용하여 기준 축을 설정하는 것부터 시작합니다.

필요한 워크플로우는 다음 페이지의 도표를 참고하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image474.jpeg)**Fig. 10.2** 3D Ceph workflow chart

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image476.png)

3D Ceph에서 제공하는 네 가지 모드는 실제 사용 순서에 따라 아래와 같이 확인할 수 있습니다.

**Fig. 10.3** From left to right: \[Reorientation\], \[Tracing\], \[Edit\] and \[Display\].

### **단일 볼륨**

The 단일 볼륨을 사용하여 세팔로메트릭 분석을 진행할 때의 사용자의 워크플로우 예시입니다.

**\[재정렬\]**

3D 볼륨의 기준 축을 설정할 수 있습니다. \[Task Tools\]에서 \[reorientation\]와 \[Do reori\]를 클릭하십시오. \[Select Reorientation Method\] 대화상자에서 원하는 재정렬 방법을 선택하십시오.

[TABLE]

선호하는 재정렬 방법에 따라, 마우스 커서 아래에 표시되는 설명을 참고하여 필요한 랜드마크 포인트를 올바른 위치에 배치하십시오. 랜드마크를 배치하려면 클릭하고, 필요할 경우 MPR 패널에 제공되는 초록색 \[X\]를 사용하여 정밀하게 위치를 조정하십시오

![실내, 앉아있는, 모니터, 컴퓨터이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image477.jpeg)**Fig. 10.4** Place landmark points with the help of zoom image (highlighted in red) and MPR images (highlighted in white)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image478.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image478.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image479.jpeg)**Fig. 10.5** The landmark can also be adjusted using the green **\[x\]** shown on the MPR images

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image480.png)드마크를 배치한 후, 파란색 화살표를 클릭하여 다음 랜드마크 포인트로 진행하십시오. 모든 랜드마크 배치가 완료되면 자동 재정렬(auto reorientation) 과정이 진행됩니다. \[Adjust orientation\] 대화상자를 사용하여 기준 축을 수동으로 조정할 수 있습니다

**Fig. 10.6** \[Adjust orientation\] dialog

**\[트레이싱\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image481.jpeg)\[Orientation\]이 완료된 후, 안내 메시지가 표시되면 \[OK\]를 클릭하여 트레이싱(tracing) 단계로 진행하거나, 또는 \[Tracing\]을 클릭하여 제공된 3D 및 MPR 이미지를 사용해 나머지 랜드마크를 배치하십시오. 필요한 경우, 레이아웃 우측 상단에 있는 \[Undo\] 및 \[Redo\] 버튼을 사용할 수 있습니다..

**Fig. 10.7** Tracing the right hinge axis

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)\[List\]로 이동하면 전체 랜드마크 포인트 목록을 확인할 수 있으며, 필요할 때마다 포인트를 삭제할 수 있습니다

**\[편집\]**

높은 정확도를 위해 랜드마크 위치를 편집하려면 \*\*\[Edit\]\*\*를 누르고, 알파벳 순으로 정렬된 메뉴를 사용하여 각 포인트를 하나씩 확인하십시오. 랜드마크를 클릭하여 직접 편집하는 것도 가능합니다. 편집 모드에서는 빨간색 랜드마크 포인트가 노란색으로 표시됩니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image482.jpeg)

**\[표시\]**

![실내, 전자기기, 앉아있는, 모니터이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image483.jpeg)\[Display\]모드는 정의된 랜드마크, 선, 평면이 표시됩니다

**Fig. 10.8** 3D Ceph task tools can be accessed from \[Display\] mode

초기 트레이싱이 완료되면, 사용자는 \[Tools\] 섹션으로 이동하여 분석을 진행할 수 있습니다.

### **작업 도구**

3D Ceph에서 제공되는 작업 도구(task tools)입니다

**\[챠트\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image484.png)랜드마크 포인트를 이용해 계산된 분석 값을 표시합니다. OnDemand3D™에서는 기본적으로 ‘Dr.Cho’s Analysis’를 제공합니다. 분석 방법을 추가하거나 삭제할 수 있습니다.

**Fig. 10.9** Analysis values in mm

3D 볼륨에서 분석 값을 표시하려면 원하는 분석 값을 체크하거나 해제하십시오 \[Export\]를 클릭하면 분석 결과를 텍스트 파일 또는 엑셀 스프레드시트로 내보낼 수 있습니다.

**\[목록\]**

![텍스트, 스크린샷, 모니터이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image485.png)랜드마크 포인트와 해당 좌표를 표시합니다

**Fig. 10.10** Landmark coordinates can also be exported

**\[사진\]**

사용자는 환자 사진을 3D 볼륨에 매핑할 수 있습니다. \[Photo\]를 클릭하면 \[Extract Surface\] 대화상자가 나타납니다. 파란색 윤곽선을 사용하여 Axial 이미지에서 관심 영역를 설정하십시오. 제공된 바를 사용하여 HU 임계값을 조정하면, 분홍색으로 강조된 영역이 환자의 피부 표면을 모두 덮을 때까지 조정할 수 있습니다. Axial 패널을 스크롤하여 모든 영역이 제대로 포함되었는지 확인하십시오

\[Generate\]를 클릭하여 환자의 표면 영역 모델을 렌더링하십시오. 3D 이미지가 생성된 후, 필요에 따라 조정한 뒤 \[OK\]를 눌러 다음 단계로 진행하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image486.png)

**Fig. 10.11** Adjust HU threshold for a surface model

환자 사진의 경로를 직접 지정한 후, 두 개의 주황색 원을 환자의 동공 위에 정확히 배치하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image487.jpeg)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image488.jpeg)

**Fig. 10.12** Place the orange circles over the patient's pupils

\[Next\]를 클릭하십시오.

사진과 표면 모델에서 최소 네 개 이상의 대응점(corresponding points)을 선택하십시오. 각 데이터에서 점을 선택하면 해당 영역이 확대되어 \[Image Zoom\] 패널에 표시됩니다. 최적의 매핑 결과를 얻으려면 눈의 가장자리, 입, 코 중앙 등에서 대응점을 선택하는 것이 좋습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image489.jpeg)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)**Fig. 10.13** Place corresponding points to map photo onto patient data

After최소 네 개 이상의 대응점을 배치한 후 \[Next\]를 클릭하십시오.

제공된 도구을 사용하여 불필요한 영역이나 왜곡된 부분을 제거할 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image490.png) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image491.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image492.jpeg) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image493.png)

**Fig. 10.14** Use the provided tools to get rid of unnecessary areas

최종 이미지를 확인한 후에 \[OK\]를 클릭하여 매핑을 완료하고 매인화면으로 돌아가십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image494.jpeg)

**Fig. 10.15** The opacity levels and visibility of the photo can be adjusted using the slide bar provided (highlighted in red)

**\[엑스레이 이미지 생성\]**

\[Task Tools\]의 \[Preference\] 메뉴를 사용하여 X-ray 이미지 생성에 대한 환경 설정을 지정하십시오. 환경 설정이 완료되면 \[Make X-Ray\]를 클릭하십시오. \[Select Position\] 대화상자가 나타나면 원하는 X-ray 방향을 선택하고 \[OK\]를 클릭하여 X-ray 이미지 생성을 시작하십시오.

제공되는 네 가지 방향은 \[Lateral\], \[Frontal\], \[SMV: Submento Vertex\], \[Panoramic\]입니다.![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image497.jpeg)

**Fig. 10.16** Lateral and SMV X-ray images generated using 3D Ceph

파노라마 X-ray의 경우, \[Draw Arch\] 대화상자가 나타납니다. 먼저 파노라마의 임계값(threshold) 값을 설정한 후, 제공된 Axial 패널에서 아치를 그리십시오. Sagittal 패널에서 ROI(관심 영역)를 설정한 뒤, 확인 후 \[OK\]를 누르십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image499.jpeg)**Fig. 10.17** Generate a panoramic X-ray image by drawing an arch

X-ray 모드에서는 사용자가 연조직 프로필(soft tissue profilography)과 환자의 다각형 차트(polygonal chart)를 생성할 수 있습니다.화면 우측 상단의 \[Show/Hide\]를 사용하여 2D 이미지에서 랜드마크 포인트의 표시 여부를 설정할 수 있습니다. 또한, 화면 우측 상단의 \[Filter\] 또는 \[X-Ray Image\] 패널 우측 상단의 필터 옵션을 사용하여 2D 이미지의 필터를 조정할 수 있습니다.

**2D 챠트**

\[2D Chart\]에서 다양한 분석 방법에 따라 환자의 다각형 차트를 확인할 수 있습니다.

![텍스트, 스크린샷, 모니터이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image500.png)제공된 드롭다운 메뉴에서 원하는 분석 방법을 선택하십시오. 용 가능한 분석 방법에는 COGS, Downs, Jarabak, Kim, McNamara, Ricketts, Steiner가 있습니다.

**Fig. 10.18** Select a preferred analysis method and \[Export\] if necessary

**내보내기**

생성된 X-ray 이미지는 제공된 \[Export\] 작업 도구를 사용하여 내보낼 수 있습니다. 허용되는 형식은 JPEG와 DICOM입니다

**세팅**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image501.png) \[Settings\]를 클릭하면 아래에 표시된 \[Analysis Management\] 대화상자가 나타납니다. 네 개의 탭은 \[2DLandmark\], \[2DReference\], \[2DAnalysis\], \[2DProfileline\]입니다 각 탭에는 랜드마크, 기준점, 분석, 프로필라인의 이름과 해당 세부 정보 및 설정이 나열됩니다. 기존 값을 변경하려면, 다른 옵션을 선택한 후 \[Save changes\]를 클릭하십시오

**Fig. 10.19** 2D analysis settings

**기타 옵션**

[TABLE]

**\[양측 측두하악관절\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image502.jpeg)환자의 TMJ(측두하악관절) 단면을 양측으로 표시합니다. \[Bilateral TMJ\]를 클릭한 후, \[Arch/Curve\] 도구를 사용하여 환자의 관절돌기(콘딜) 위에 다각형 형태를 그리십시오. TMJ 뷰는 그려진 아치/커브에 따라 생성되며, 필요할 경우 \[Modify Curve\] 도구를 사용하여 아치/커브를 수정할 수 있습니다

**Fig. 10.20** Bilateral TMJ layout

**\[측두하악관절\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image503.jpeg) \[Bilateral TMJ\]와 달리 한쪽 관절돌기에 대한 단일 뷰를 생성합니다.

**Fig. 10.21** TMJ view on 3D Ceph

**\[설정\]**

\[Task Tools\]에서 \[Preference\]를 클릭하여 X-ray 생성 옵션을 설정하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image504.png)**Fig. 10.22** 3D Ceph preferences

[TABLE]

**Landmark DB**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image505.png) \[Preference\] 메뉴의 좌측 하단에 있는 \[Landmark DB\]를 클릭하여, 사용자의 라이브러리에 랜드마크, 기준점, 분석 방법 및 이들 간의 관계(예: 거리, 각도 등)를 정의할 수 있습니다. 랜드마크의 순서를 변경하려면 클릭하여 드래그하거나, 제외하려면 체크를 해제하십시오. 각 랜드마크의 설명, 뷰 위치, 클립 평면 설정 등도 변경할 수 있으며, 변경 사항은 \[Save changes\] 버튼을 사용하여 저장할 수 있습니다. 2D 분석 설정과 마찬가지로, 사용자는 \[Add\] 버튼을 사용하여 직접 랜드마크, 기준점, 분석 방법을 추가하거나, \[Remove\]를 사용하여 불필요한 항목을 삭제할 수 있습니다. 랜드마크, 기준점, 분석 방법을 추가할 때 필요한 정보는 각각 다릅니다.

**Fig. 10.23** 3D landmarks, references, and analyses

랜드마크는 뷰 위치(view position)와 클립 평면(clip plane) 설정이 필요하며, 기준점과 분석은 설명(description)과 수식(formula)이 필요합니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image509.png)

**Fig. 10.24** Landmarks (left) require view position and clip plane settings, while references (middle), and analyses (right) require a description and a formula to match. Please refer to (Appendixes B and C) for more information on formulas used in 3D Ceph for both 2D and 3D cephalometric analyses.

3D 볼륨 위에 MPR 오버레이를 표시합니다. 사용자가 커스텀 랜드마크를 입력할 때는 \[View Position\]과 \[Clip Plane\]설정을 사용하여 해당 랜드마크의 이상적인 시각화 설정을 지정할 수 있습니다 \[Import\] 및 \[Export\] 버튼을 사용하여 랜드마크 포인트, 기준점, 분석 정보 등을 OLF 또는 OAF 데이터로 가져오거나 내보낼 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image512.jpeg)

**Fig. 10.25** For landmarks that are seen better on MPR panes, the software shows a MPR overlay on top of the 3D volume. When inputting custom landmarks, the user can use the \[View Position\] and \[Clip Plane\] (see **Fig. 10.24**) settings to set the corresponding landmarks' ideal visualization settings Users can also use the \[Import\] and \[Export\] buttons import and export landmark point, reference and analysis information as OLF or OAF data.

**\[Additional Tools\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image521.png)**뷰 방향**

**Fig. 10.26** Select preferred viewing direction

**랜드마크**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image529.png)\[Show All\] 또는 \*\*\[Show Visible Only\]\*\*가 포함되어 있으며, 랜드마크 포인트의 이름, 좌표, 평면/선의 표시 여부 등도 설정할 수 있습니다

**Fig. 10.27** Landmark

**가시성 설정**

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image530.png)Choose 랜드마크, 축, 그리드, 사진, MPR 등의 표시 여부를 설정할 수
>
> 있습니다.예를 들어, 축 또는 그리드의 표시 여부와 그 방향을 선택할
>
> 수 있으며, 사진 매핑을 사용하는 경우 사진의 투명도도 슬라이드
>
> 바를 통해 조정할 수 있습니다. 필요에 따라 MPR 창도 숨길 수
>
> 있습니다

**Fig. 10.28** Set visibility of axis, grid, photo and MPR

**클립 평면**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image531.png)\[Clip plane\] 도구를 사용하면 사용자가 트레이싱한 결과에 따라 3D 볼륨의 특정 평면을 클립(자르기)할 수 있습니다. 드롭다운 메뉴에서 클립할 평면을 선택하십시오. 반대쪽 평면을 클립하려면 \[Reverse\]를 체크하십시오. \[Go\]를 클릭하면 조정된 카메라 각도에서 볼 수 있으며, 슬라이드 바를 사용해 평면의 위치를 추가로 조정할 수 있습니다.

**Fig. 10.29** Clip a plane on 3D Ceph

**퓨전 스케일**

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image532.png)두 세트의 볼륨 데이터가 3D Ceph에 로드된 경우, 사용자는 슬라이드 바를 사용하여 Primary 데이터와 Secondary 데이터의 스케일을 조정할 수 있습니다..

**Fig. 10.30** The scale rate of the two volumes

### **이중 볼륨**

두 세트의 데이터를 동시에 불러와 중첩(superimposition) 및 비교 분석을 수행하는 방법을 다룹니다. 이중 볼륨 분석은 수술 전·후 데이터, 치료 전·후 데이터 등 두 가지 볼륨을 비교하여 정밀한 세팔로메트릭 분석 및 결과 평가에 활용할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image533.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image534.png) DBM에서 두 세트의 데이터를 선택하십시오.

**Fig. 10.31** Select two sets of data using the \[Ctrl\] key

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image535.jpeg)\[Loading Options\] 창에서 두 데이터를 다시 선택한 후 \[OK\]를 누르십시오.

**Fig. 10.32** The software will load the primary data first, allowing the user to switch between primary and secondary using the menu provided on the top right corner. After superimposition, users will also be able to switch to Fused mode.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image536.jpeg)\[Superimposition\]를 눌러 Fusion 마법사를 실행하십시오. Fusion 마법사가 시작됩니다.

**Fig. 10.33** Set which data is Primary and which is Secondary; SWAP if needed

\[Next\]를 클릭하여 수동 정합(manual registration) 단계로 진행하십시오.![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image537.jpeg)

**Fig. 10.34** Use the mouse cursor to align; drag or scroll to rotate

Secondary 데이터를 드래그하여 이동시키고, 마우스 스크롤을 사용하여 회전시켜 두 볼륨을 정렬하십시오

\[Next\]를 클릭하여 데이터의 VOI(Volume of Interest, 관심 영역)를 설정하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image538.jpeg)VOI는 자동 정합(automatic registration)에 필요합니다. 제공된 Axial, Sagittal, Coronal 패널을 사용하여 VOI 박스의 크기를 조정하십시오. VOI는 해부학적 변화가 적은 안정적인 영역(예: Nasion 또는 Sella)에 설정하는 것이 권장됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)**Fig. 10.35** Set VOI over a fairly stable area for highest accuracy

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image539.jpeg)\[Next\]를 클릭하여 자동 정합(automatic registration) 단계로 진행한 후, \[OK\]를 눌러 마무리하십시오. 필요한 경우 \[Prev.\] 버튼을 사용하여 이전 단계로 돌아갈 수도 있습니다.

**Fig. 10.36** Automatically registered data

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image540.jpeg)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image541.jpeg)**Fig. 10.37** Automatically registered data

**Fig. 10.38** MPR 2x3 views is generated

다음과 같은 작업도구가 제공됩니다.

[TABLE]

\[Finish\]를 클릭하여 3D Ceph 메인 레이아웃으로 돌아가십시오. \[Reorientation\] 및 \[Tracing\] 단계는 재정렬부터 설명된 순서대로 진행하십시오. 트레이싱을 할 때, 사용자는 먼저 Primary 데이터에서 랜드마크를 트레이싱한 후, \[Task Tools\]의 \[Copy from\]을 클릭하여 해당 랜드마크를 Secondary 데이터로 복사할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image542.png)

**Fig. 10.39** Check landmarks and use the \[\>\] button to copy over to the Secondary data

Secondary 데이터에서 트레이싱을 하려면, 레이아웃 우측 상단의 \[Current Volume: Primary\] 메뉴를 사용하여 \[Secondary\]를 선택하십시오. Secondary 데이터의 랜드마크도 Primary 데이터로 복사할 수 있습니다. 사용자가 \[Display\] 모드에 도달한 후에는 \[Current Volume\]을 \[Fused\]로 변경하여 중첩된 데이터를 확인할 수 있습니다

**\[측정식\]**

자세한 내용은 Appendix B: 3D Ceph Formulas, Appendix C: 2D Ceph Formulas를 참고하십시오.

## 엑스-보고서

X-Report는 XML 기반이며, Report 모듈에서 생성되는 기본 보고서는 HTML 기반입니다. X-Report는 사용자가 효율성과 편의성을 높이기 위해 맞춤형 템플릿을 직접 제작할 수 있는 더욱 고급 옵션입니다.

X-Report Template Designer를 사용하여 생성한 맞춤형 템플릿은 OnDemand3D™의 모든 모듈에서 접근할 수 있습니다. 사용자는 이미지를 간단히 드래그 앤 드롭하여 보고서에 쉽게 삽입할 수 있습니다.

또한 X-Report는 실물 크기 인쇄(Real-size printing)를 지원하며, HTML, PDF 파일로 내보낼 수 있습니다.

### **도구**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image543.png)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image545.jpeg) 환자 데이터를 어떤 모듈에든 불러온 후, \[Output Tools\]에서 아이콘을 누르고, 아래 그림과 같이 \[Local Report\] 창에서 아이콘을 클릭하십시오![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image546.jpeg) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image547.png)

**Fig. 11.1** Create new report with template

\[X-Report Template Designer\]를 사용하여 맞춤형 템플릿을 제작하는 방법은 Section 11.2: X-Report Template Designer를 참고하십시오.

컴퓨터에 저장된 XFM 형식의 X-Report 템플릿을 추가하려면, 사용자는 \[Add\]를 선택할 수도 있습니다. 원하는 카테고리에서 템플릿을 선택한 후 \[OK\]를 누르면, \[Local Report\] 창에 템플릿이 생성됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image548.jpeg)

**Fig. 11.2** Template files are saved as XFM data

|  | **Description** | **Tool** | **Description** |
|----|----|----|----|
| ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image547.png) | 새 파일 만들기 | ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image549.png) | 열기 |
| ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image550.png) | XFM 으로 저장 | ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image551.png) | 내보내기 |
| ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image552.png) | 출력 | ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image553.png) | 템플릿 리셋 |

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image554.png)

| **Icon** | **Description** |
|:---|----|
| **\[Expand\]** | 더 많은 도구를 사용하려면 창을 확장하십시오 |
| **\[Bind\]** | ‘bound’ 정보가 포함된 템플릿을 사용할 때는 해당 버튼을 눌러 적용하십시오 |
| **\[Hide\]** | 창을 숨깁니다. |

**Fig. 11.3** New \[Local Report\] window is created

**이미지 추가하기**

이미지를 삽입하려면, 화면에서 이미지를 드래그 앤 드롭하여 보고서의 이미지 박스에 넣으십시오. 단면 이미지를 삽입할 경우, OnDemand3D™에서는 한 번에 여러 이미지를 보고서에 삽입할 수 있습니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image556.jpeg)이를 위해 \[Cross Sectional\] 패널의 레이아웃을 더 많은 이미지를 표시하도록 변경한 후, 첫 번째 이미지를 보고서에 드래그하면 됩니다. 해당 이미지 박스 이후의 칸들은 자동으로 채워집니다.

**Fig. 11.4** Simply drag and drop images into the image boxes on the \[Local Report\] window.

이미지 시리즈를 가져오는 또 다른 방법은, 원하는 이미지를 클릭하여 선택한 후 첫 번째 이미지를 드래그하는 것입니다. 선택된 이미지는 이후 이미지 박스에 자동으로 채워집니다. 단면 이미지를 선택하면, 해당 이미지에 연한 회색 체크 표시가 나타납니다..

**도구 옵션**

\[Task Tools\] 섹션 확인할 수 있습니다

이 이미지 옵션 메뉴에서는 X-Report 창에 특화된 설정을 제공합니다.

드래그하여 삽입할 이미지를 ‘True Size’(실제 크기), ‘Shown Size’(화면 표시 크기), ‘Whole Image’(전체 이미지) 중에서 선택할 수 있습니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image557.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image558.png)

창에 표시된 것

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image559.png)

**Fig. 11.5** Tool options

실제 크기 🡪 화면표시 크기 🡪 전체 크기

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image560.jpeg)

**Fig. 11.6** Comparison of the original image in pane and images in X-Report with different options selected

\[True Size\]: 이미지는 원본 크기로 삽입됩니다.

\[Shown Size\]: 이미지는 실제 OnDemand3D™ 창에 표시된 크기로 삽입됩니다.

\[Whole Image\]: 전체 이미지는 이미지 박스에 맞게 크기가 조정되어 삽입됩니다.

\[Overlay Font\] 설정은 드래그 앤 드롭으로 삽입되는 이미지의 텍스트 설정을 의미합니다.

\[Image Only\]: 오버레이, 주석, 참조선 없이 이미지만 삽입합니다. 오버레이에는 환자 정보, 스캔 정보, 방향 표시, 슬라이스 번호, 방향 표시자(R/L 또는 B/L), 참조선, 윤곽/평면/MPR 오버레이가 포함됩니다.

\[Only Annotation\]: 환자 정보, 스캔 정보, 방향 표시 없이 측정값, 노트, 해시 라인 및 번호, 참조선만 표시합니다.

\[Automatic, 8, 10, 12, 14, 16\]: 환자 정보, 스캔 정보, 슬라이스 번호, 방향 표시자(R/L 또는 B/L)의 글꼴 크기를 자동 또는 지정 크기로 변경합니다.

주석 및 해시 번호의 글꼴 크기는 사이드바의 Tools \> Measure 섹션 좌측 상단의 \[Tool Settings\] 아이콘에서 접근 가능한 \[Annotation Settings\]에서 변경해야 합니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image113.jpeg)**Fig. 11.7** Annotation Settings

**\[확장\] 창**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image561.jpeg)\[Expand\] 아이콘을 클릭하여 창을 확장한 후, 기본 편집 도구를 활용하여 보고서를 완성하십시오. 제공되는 편집 도구는 \[X-Report Template Designer\]에서 제공되는 도구와 유사합니다. 사용자는 템플릿에서 페이지를 삭제하거나 추가할 수 있으며, 현재 템플릿에 새 템플릿을 추가할 수도 있습니다.

추가 이미지 박스를 삽입하고, 보고서 내 텍스트를 편집할 수 있습니다

**Fig. 11.8** Tools for editing text on X-Report

이 창에서도 이미지 박스의 크기 조정 옵션을 다시 편집할 수 있습니다.

이미지를 \[Real Size\](실제 크기)로 맞출 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image562.png)

전체 이미지를 창에 맞게 조정할 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image563.png)

클릭한 후 이미지를 위아래로 드래그하면 확대/축소할 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image564.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image565.png)이미지를 이동할 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image566.png)

**Fig. 11.9** Expanded \[X-Report\] window

추가 편집 도구는 다음과 같습니다. 도구는 보고서 편집 시 다양한 시각적 효과와 레이아웃 조정에 활용할 수 있습니다.

[TABLE]

**보고서 저장**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image579.png)\[Save\]를 클릭하고, 이름, 키워드, 코멘트, 비밀번호 사용 여부 등 세부 정보를 입력하십시오. 저장된 보고서는 DBM의 환자 시리즈 하위에 XFM 데이터로 표시됩니다. 더블 클릭하여 X-Report로 열고 편집할 수 있습니다.

**Fig. 11.10** X-Report Save

**보고서 내보내기**

보고서는 JPG, HTM, PDF 데이터로 내보낼 수 있습니다. \[Export\]를 클릭한 후, 파일 저장 위치와 파일 형식을 선택하고, 이름을 입력한 뒤 \[Save\]를 누르십시오.

**보고서 출력**

\[Print\]를 선택하여 보고서를 인쇄할 수 있습니다

### **보고서 템플릿 디자이너**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image580.jpeg)사용자가 OnDemand3D™에서 사용할 맞춤형 보고서 템플릿을 직접 제작할 수 있도록 지원하는 도구입니다. 환자의 필요에 맞춘 특화된 보고서를 생성할 수 있으며, 결과적으로 보고서 작성의 효율성을 높일 수 있습니다. \[시작\] → \[모든 프로그램\] → \[OnDemand3DApp\] → \[X-Report Template Designer\] 순으로 클릭하십시오.

**Fig. 11.11** Run X-Report Template Designer from the Start menu

보고서 템플릿을 생성하고 관리하는 기능을 제공합니다. XML 기반의 X-Report는 환자 ID, 이름, 성별 등과 같은 데이터 요소를 컨트롤에 바인딩할 수 있도록 지원합니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image581.png)**\[레이아웃\]**

**Fig. 11.12** \[OnDemand3D Report Designer\] layout

**\[도구\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image582.png)일반 워드 프로세서에서 제공되는 도구들과 유사합니다

**Fig. 11.13** Editing toolbar provided on X-Report Template Designer

**새로운 템플릿 생성**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image583.png) 아이콘을 클릭하거나 \[File\] → \[New\]로 이동한 후, \[New File\] 대화상자에 파일명, 용지 크기, 용지 방향 정보를 입력하면. 새 파일을 만드는 또 다른 방법은 화면 좌측 하단의 ‘Template’ 섹션에서 \[+\] 아이콘을 클릭하는 것입니다. 사용자는 ‘File’, ‘Data Element’, ‘Page’ 섹션에 제공된 \[+\] 및 \[-\] 아이콘을 사용하여 보고서 템플릿을 관리할 수 있습니다. \[+\] 버튼을 누르면 추가, \[-\] 버튼을 누르면 삭제가 가능합니다.

카테고리와 템플릿을 원하는 만큼 템플릿 데이터베이스에 추가하고, 보다 쉽게 접근할 수 있도록 정리할 수 있습니다.

**탬플릿 저장**

현재 템플릿을 저장하려면, 툴바의 아이콘을 클릭하거나 \[File\] 메뉴에서 \[Save\]를 선택하십시오. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image584.png)

**탬플릿 가져오기**

‘File’ 섹션에서 템플릿을 더블 클릭하거나, 툴바의 아이콘을 클릭하십시오 ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image585.png)

**\[추가 컨트롤\]**

새 템플릿을 추가하고 열면, 사용자는 화면 우측 상단의 \[Controls\] 섹션에서 컨트롤을 드래그 앤 드롭하여 템플릿에 배치할 수 있습니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image586.png)**Fig. 11.14** Drag and drop controls onto template

컨트롤을 드래그하여 추가한 후에는 필요에 따라 크기를 조정하고 위치를 재배치할 수 있습니다.

정확한 배치를 위해 그리드가 제공되며, 이 그리드는 실제 보고서 템플릿에는 표시되지 않습니다.

그리드 설정을 변경하려면 \[View\] 메뉴에서 환경설정을 지정하십시오.

컨트롤을 마우스 오른쪽 버튼으로 클릭하거나 더블 클릭한 후 \[Properties\]를 선택하면, 채우기 및 테두리 색상, 텍스트 스타일, 그림자 및 3D 효과 등 다양한 설정을 변경할 수 있습니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image587.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image588.png)

**Fig. 11.15** \[Properties\] window

컨트롤을 드래그하여 위치를 지정하고 정렬하거나, 상단 툴바에 제공된 정렬 도구를 사용할 수 있습니다

| **Tool** | **Description** | **Tool** | **Description** |
|:---|:---|:---|:---|
| ![tool_ali05](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image589.png) | 왼쪽 정렬 | ![tool_ali10](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image590.png) | 하단 정렬 |
| ![tool_ali06](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image591.png) | 가운데 정렬 | ![tool_ali11](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image592.png) | 동일한 높이 |
| ![tool_ali07](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image593.png) | 오른쪽 정렬 | ![tool_ali12](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image594.png) | 동일한 폭 |
| ![tool_ali08](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image595.png) | 상단 정렬 | ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image596.png) | 탭순서 변경 |
| ![tool_ali09](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image597.png) | 세로 가운데 정렬 | ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image6020.png) | 확대/축소 |

**\[데이터 요소 묶기\]**

컨트롤을 환자 ID, 이름, 성별, 이미지 등과 같은 데이터 요소와 결합할 수 있습니다. 컨트롤이 바인딩되어 있으면, 사용자가 보고서를 작성할 때 해당 정보가 DICOM 데이터에서 자동으로 입력됩니다

**데이터 요소 로딩**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image602.png)데이터 요소는 XSD 파일 형식으로 저장됩니다. 화면 좌측 상단의 \[Data Element\] 섹션에서 \[+\] 아이콘을 클릭한 후, \*\*\[Local XSD\]\*\*를 선택하고 \[XReportDICOM.xsd\] 파일을 엽니다. 이 파일에는 환자 ID, 이름 등과 같은 DICOM 데이터의 헤더 정보가 포함되어 있습니다.

**Fig. 11.16** Importing XSD data

**데이터 요소 묶기**

메뉴에서 데이터 요소를 드래그하여 보고서의 컨트롤에 드롭하면, 두 요소가 자동으로 바인딩됩니다.

바인딩된 컨트롤은 오른쪽 상단에 \*\*\[PatientComments\]\*\*와 같은 작은 주석이 표시되며, 바인딩되지 않은 컨트롤에는 \[name\]과 같은 표시가 나타납니다.

**\[컨트롤\]**

제공된 컨트롤을 사용하여 맞춤형 템플릿을 제작하고, 데이터 요소와 바인딩하여 보다 쉽고 간편하게 보고서를 작성할 수 있습니다

**캡션**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image604.png)텍스트 라벨을 표시하는 박스를 생성합니다. 박스 안을 클릭하여 텍스트를 입력할 수 있습니다. 마우스 오른쪽 버튼을 클릭하거나 더블 클릭한 후 \[Properties\]를 선택하면, 채우기 및 테두리 색상, 텍스트 스타일, 그림자 및 3D 효과 등 다양한 설정을 변경할 수 있습니다.

**Fig. 11.17** \[Properties\] window

**글자**

한 줄 텍스트 입력용 박스를 생성합니다. 기본으로 표시할 텍스트를 설정하려면 \[Properties\] 메뉴의 \[Data and Option\] 탭에서 기본 텍스트를 입력하십시오.

예시는 \[Name:\]이라는 기본값이 표시된 텍스트 박스이고, 다른 하나는 데이터 요소 \[PatientName\]에 바인딩된 텍스트 박스입니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image605.png)

**Fig. 11.18** shows two text boxes

**글자 영역**

여러 줄 텍스트 입력용 박스를 생성합니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image606.png)

**Fig. 11.19** More than one line of text can be input into a \[Text Area\]

**달력**

팝업 스타일의 캘린더 박스를 생성합니다.캘린더 박스는 \[PatientBirthDate\] 데이터 요소에 바인딩할 수도 있습니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image607.png) **Fig. 11.20** For easier input of dates

**체크 박스**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image608.png)예/아니오(Yes/No) 값을 선택하거나, 그림 11.21과 같이 기본 체크리스트로 사용할 수 있습니다. 체크 박스를 드래그하여 추가한 후, 라벨을 클릭하여 편집할 수 있습니다. 체크리스트에서는 원하는 만큼 항목을 선택할 수 있으며, \[Properties\]의 \[Data and Options\] 탭에서 일부 체크 박스를 기본값으로 선택되도록 설정할 수도 있습니다.

**Fig. 11.21** Create a simple checklist

**선택 버튼**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image611.png)하나의 항목만 선택할 수 있는 선택 그룹(라디오 버튼 그룹)을 생성합니다. 사용자는 아래 그림과 같이 \[Insert Radio Button\] 대화상자에서 라디오 버튼 값을 입력하도록 안내받습니다. \[Add\] 버튼을 사용하여 새 값을 추가하고, 필요에 따라 \[Modify\], \[Remove\], \[Move up\]를 사용할 수 있습니다.

**Fig. 11.22** \[Insert Radio Button\] dialog

**콤보 박스**

드롭다운 메뉴 형태로 여러 옵션을 제시할 수 있습니다.

**목록 박스**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image614.png)스크롤 가능한 텍스트 항목 목록을 표시할 수 있습니다. 항목을 추가하려면 더블 클릭한 후 \[Data and Option\] 탭으로 이동하십시오

**Fig. 11. 23** Creating a \[List Box\]

**스위치 그룹**

각 탭 간 전환이 가능한 스위치 그룹(Switch Group) 컨트롤을 생성합니다. 각 탭마다 서로 다른 컨트롤이나 메뉴 옵션을 입력할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image616.png)

**Fig. 11.24** Create a \[Switch Group\]

**표**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image620.png)표를 생성한 후 셀을 클릭하여 텍스트를 입력할 수 있습니다. 각 셀은 데이터 요소에 바인딩할 수 있습니다. 원하는 데이터 요소 폴더를 보고서로 드래그한 뒤 \[Table\]을 선택하면, 아래와 같이 바인딩된 데이터 요소가 포함된 표가 자동으로 생성됩니다.

**Fig. 11.25** Creating a data element \[Table\]

**반복 표**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image624.png)표의 행을 반복적으로 추가할 수 있습니다. 컨트롤을 보고서에 드래그한 후, 일반 표와 동일한 방식으로 데이터 요소를 바인딩할 수 있습니다. \*\*\[Properties\]\*\*의 \[Data and Option\] 탭에서 반복 가능한 행의 개수를 지정할 수 있습니다. 실제 보고서의 Repeated Table에는 표 행 옆에 작은 아이콘이 표시되며, 클릭하여 추가 행의 삽입 위치를 선택할 수 있습니다

실제 보고서의 Repeated Table에는 표 행 옆에 작은 아이콘이 표시됩니다. 이 아이콘을 클릭하여 추가 행의 삽입 위치를 선택할 수 있습니다![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image625.png)

**반복 그룹**

반복 표(Repeated Table) 요소 그룹을 생성할 수 있습니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image626.png)

**Fig. 11.27** \[Repeated Group\]

**그림**

로고, 환자 사진 등 다양한 용도로 사용할 수 있는 그림 상자를 생성합니다

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image632.jpeg)

**Fig. 11.28** \[Picture\] box

**이미지**

이미지를 표시할 이미지박스를 생성합니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image629.png)

**Fig. 11.29** \[Image\] box bound to data element \[Axial\]

**여러 이미지**

여러 이미지를 각 셀에 삽입하여 표시할 수 있는 \*\*이미지 박스(Image Box)\*\*를 생성합니다.

이미지 박스의 레이아웃을 변경하려면, 상단 툴바의 아이콘을 사용하십시오. ![120-3](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image630.png)

![120-2](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image631.png)

**Fig. 11.30** \[Multiple Image\] box

**시리즈 이미지**

한 번에 여러 이미지를 연속적으로 표시할 수 있습니다. 첫 번째 이미지를 드래그하면, 이후 셀에 나머지 이미지가 자동으로 채워집니다

![120-4](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image632.png)

**Fig. 11.31** \[Series Image\] box

\[Multiple Image\] 컨트롤에서 \[Series Image\] 컨트롤로, 또는 그 반대로 전환하려면, 이미지에서 마우스 오른쪽 버튼을 클릭한 후 \[Switch to Series Image Control\]을 선택하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image633.png)**Fig. 11.32** Switching from \[Multiple Image\] on the left to \[Series Image\] on the right

**그룹**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image636.png)여러 컨트롤을 그룹화할 수 있는 그룹 박스를 생성합니다. 사용자는 데이터 요소 폴더를 보고서로 드래그한 뒤 \[Group\]을 선택하면, 바인딩된 데이터 요소가 포함된 컨트롤 그룹이 자동으로 생성됩니다

**Fig. 11.33** Automatically generate a \[Group\] of controls

**\[페이지 관리\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image639.png) \[+\] 및 \[-\] 아이콘을 사용하여 페이지를 추가하거나 삭제할 수 있습니다. 페이지의 순서를 변경하려면 드래그 앤 드롭으로 이동하십시오

**Fig. 11.34** \[Page\] Section

## 인투가이드(옵션) 

in2Guide는 3D 엔진을 활용하여 DICOM 데이터로부터 3D 볼륨을 생성함으로써, 직관적인 방식으로 임플란트 수술 계획을 수립할 수 있게 해줍니다. In2Guide에 주문하면 가상으로 계획한 데이터를 깊이와 각도 조절이 가능한 실제 맞춤형 수술용 템플릿(가이드)으로 제작할 수 있습니다. 고품질 수술용 템플릿은 주문 후 며칠 내에 배송받을 수 있습니다.

### ![A screen shot of a computer Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image640.jpeg)**레이아웃**

**Fig. 12.1** In2Guideimplant planning layout

**\[방향 도구\]**

3D 표면에서 환자의 바라보는 방향을 변경할 수 있습니다

[TABLE]

**\[도구\]**

기능 표시 on/off 버튼이 제공됩니다.

[TABLE]

### **작업 도구**

[TABLE]

**\**

**\[아치/커브\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image666.jpeg)Axial 뷰에서 시작점을 클릭한 후, 아치 경로를 따라 클릭하여 곡선을 그리십시오. 아치/커브 그리기가 완료되면 더블 클릭하여 파노라마 이미지를 생성할 수 있습니다.

**Fig. 12.2** Drawing an arch on the \[Axial\] pane

**\[Nerve\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image667.jpeg)하치조 신경(inferior alveolar nerve)에서부터 멘탈 신경(mental nerve)까지 표시하려면, 파노라마 이미지에서 신경선을 그리십시오. \[Task Tools\]에서 \[Nerve\]를 선택한 후, Axial, Cross Surface 또는 Panorama 패널 중 원하는 곳에서 신경 경로를 따라 클릭하십시오. 더블 클릭하면 그리기가 완료되며 신경이 자동으로 강조 표시됩니다. 작업을 취소하고 다시 시작하려면 키보드의 \[Esc\] 키를 누르십시오.

**Fig. 12.3** Drawing along the nerve path

\[Cross Surface\] 패널을 사용하여 신경선을 그리려면, \[Task Tools\] 메뉴에서 \*\*\[Nerve\]\*\*를 선택한 후, 그림 12.4와 같이 \[Cross Surface\] 패널의 시작 지점을 클릭하십시오. 슬라이스 이미지를 스크롤하여 다음 연결 지점을 클릭합니다. 동일한 과정을 \[Axial\] 패널에서도 반복할 수 있습니다. 신경선을 그린 후에는 표시된 신경 경로가 레이아웃의 모든 창에서 강조되어 보이게 됩니다. 색상과 표시 여부는 \[Task Tools\]의 \[Preferences\] 메뉴에서 설정할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image670.jpeg)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image674.jpeg)**Fig. 12.4** Drawing nerve path in the \[Cross Surface\] and \[Axial\] panes

**Fig. 12.5** Results as shown in \[Panorama\] view ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image676.jpeg)

**\[수정\]**

사용자가 그린 신경 경로나 아치/커브를 수정할 수 있습니다. 경로를 따라 있는 포인트들을 조작할 수 있습니다. 컨트롤 포인트를 하나씩 재배치하거나 전체 아치/커브를 이동할 수 있습니다. 또한 마우스 오른쪽 버튼을 클릭하여 컨트롤 포인트를 추가로 삽입하거나, 선택한 컨트롤 포인트를 삭제하거나, 전체 아치/커브를 삭제할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image678.jpeg)신경 경로(nreve path)도 동일하게 적용됩니다. 작업이 완료되면 \[Esc\] 키를 누르십시오

**Fig. 12.6** Modify arch/curve in \[Axial\] view

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image680.jpeg)**Fig. 12.7** Modify nerve markers as shown above \[Panorama\] (left) and \[Axial\] (right) panes

**\[임플란트\]**

임플란트 계획 수립 및 수술 시뮬레이션을 수행할 수 있습니다. OnDemand3D™의 LeafImplant 라이브러리에는 주요 제조사의 실제 크기 임플란트 픽스처 및 어버트먼트가 포함되어 있습니다. 이 탭에서 사용할 수 있는 분석 도구로는 \[Bone Density Graph\] 및 \[Deviation\] 등이 있습니다.

.

[TABLE]

**선택 및 배치**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image217.png) LeafImplant Library에서는 사용자에게 제조사 목록, 제품 라인 목록, 미리보기 창, 그리고 개별 임플란트 모델을 선택할 수 있는 영역을 제공합니다

**Fig. 12.8** \[Implant Library\] window

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image6770.jpeg)

**Fig. 12.9** Add to favorites

제조사 섹션에는 \[Favorites\], \[All\], \[Custom\]의 세 가지 탭이 있습니다. 제품 라인 또는 임플란트를 \[Favorites\]에 추가하려면, 해당 항목을 마우스 오른쪽 버튼으로 클릭한 후 \[Add Favorite\]을 선택하십시오. 사용자는 \[Custom\] 탭으로 이동하여 직접 임플란트를 생성할 수도 있습니다. \[New Implant\]에서 새 임플란트의 이름과 파라미터를 입력한 후 \[OK\]를 누르십시오**\**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image220.png)**Fig. 12.10** Create custom implants

**배치**

임플란트 픽스처를 배치하려면, 가상 임플란트를 배치할 위치를 클릭한 후, 아래에 표시되는 대화 상자에서 해당하는 치아 번호를 선택하십시오. 기본 치아 번호 체계는 필요에 따라 \[Preference\] 메뉴에서 변경할 수 있습니다. 임플란트 픽스처가 삽입된 후에는, 제공되는 모든 창에서 임플란트의 위치를 조정하거나 재배치할 수 있습니다. 마우스로 클릭한 후 드래그하여 조정하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image683.jpeg)**Fig. 12.11** Tooth Number

**\**

**목록**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image684.png) 현재 배치된 모든 임플란트에 대한 정보를 제공합니다. 임플란트 ID, 근단/치관 직경(apical/coronal diameters), 각 임플란트의 길이 등이 포함됩니다. 이 창에서 \[Show\], \[Hide\], \[Remove\], \[Locate\] 기능을 모두 사용할 수 있습니다.

**Fig. 12.12** \[Implant Manager\]

**어버트먼트**

심미적인 임플란트 계획 및 결과를 위해 In2Guide에서는 주요 제조사의 어버트먼트 목록을 제공합니다. 임플란트가 배치된 후, 임플란트를 마우스 오른쪽 버튼으로 클릭하고 옵션에서 \[Abutment\]를 선택하십시오. 라이브러리에 특정 제조사의 어버트먼트가 포함되어 있지 않은 경우, 커스텀 어버트먼트 창이 나타나며 사용자가 직접 값을 입력할 수 있습니다.

**골밀도**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image685.jpeg)골밀도 정보를 Hounsfield 단위로 그래프로 표시하는 데 사용됩니다. 임플란트 외부는 임플란트 주변 2mm 두께의 골밀도를 의미하며, 임플란트 내부는 임플란트 내부 직경의 골밀도를 의미합니다. 골밀도 값은 Hounsfield 단위를 기준으로 하며, CT 제조사에 따라 값이 달라질 수 있습니다. 사용자는 임플란트 픽스처 내부와 외부의 골밀도 정보를 모두 확인할 수 있습니다. \[Thickness\]는 임플란트 주변의 껍질 두께를 의미하며, 이 두께를 기준으로 골밀도 값이 산출됩니다.

**Fig. 12.13** Bone density information shown in graph and color map form12

[TABLE]

레콜름 & 자브 척도![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image686.png): HU를 기준으로 골질의 밀도를 구분, 임플란트 식립 부위의 골질 평가에 활용됩니다.

**편차**

배치된 두 임플란트 간의 각도, 전체, 측방, 깊이 편차를 계산하는 데 사용됩니다. 비교할 두 임플란트를 선택하기만 하면 됩니다. (평행하게 배치해야 하는 임플란트의 경우, 이미 배치된 임플란트를 마우스 오른쪽 버튼으로 클릭하고 메뉴에서 \[Copy Implant\]\*\*를 선택하면 더 쉽게 복사할 수 있습니다.)

**\[앵커 핀\]**

앵커 핀(anchor pin)은 수술용 템플릿을 환자의 구강 내에 고정하는 데 사용됩니다.

In2Guide에서는 두 가지 종류의 앵커 핀을 제공합니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image687.png)Ø1.5 / 15.5 mm (Short Anchor), Ø1.5 / 20.0 mm (Long Anchor)

**Fig.12.14** Select anchor pin type

슬라이스를 스크롤하여 앵커 핀을 배치할 적절한 위치를 찾은 후, Cross Surface 뷰에서 클릭하여 앵커 핀을 배치하십시오. 앵커 핀이 배치된 후에는 앵커 핀 끝의 노란색 구를 드래그하여 각도를 조정할 수 있습니다. 앵커 핀은 뼈에 4~5mm 정도 삽입해야 합니다. 앵커 핀과 임플란트 사이에 충분한 간격을 두어야 하며, 임플란트 간, 슬리브 간, 임플란트와 앵커 핀 간에 충돌이 없도록 해야 합니다. 충돌이 발생하면 빨간색으로 표시되며, 주문을 제출할 때 경고 메시지가 나타납니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image688.jpeg) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image689.jpeg) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image690.emf)

**Fig. 12.15** (a) Collision between implants (b) Collision between sleeves (c) Collision between implants and anchor pin

**\[주문\]**

작업 내용을 Project File로 저장한 후 주문 과정을 계속 진행하십시오. 작업 메뉴에 위치한 버튼을 클릭하여 주문 처리를 시작할 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image696.jpeg)

**\[참조점\]**

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image692.jpeg)두 개의 파란색 선이 교차하는 지점을 \[Reference\] 포인트라고 하며, 이는 \[Cross Sectional\] 창에 표시됩니다. 더 자세히 확인하려면 \[Task Tools\]에서 \[Reference\]를 선택한 후 원하는 위치를 클릭하십시오. 임플란트 픽스처를 배치하기 전에 이 도구를 사용하는 것이 권장됩니다.

**Fig. 12.16** Reference lines in Panorama pane

**\[기타 설정\]**

기본 환경 설정을 지정할 수 있습니다.

**왁스 업**

가상 왁스업 데이터를 불러오거나 표시할 수 있습니다.

**스카우트**

관심 영역(ROI)을 조정하거나, Axial 슬라이스의 높이와 범위를 변경할 수 있습니다. 오렌지색 박스를 클릭하여 Axial 슬라이스의 높이와 범위를 조정하면, Panorama 뷰의 높이도 함께 변경됩니다. 기본 높이는 90mm로 설정되어 있습니다.

**축과 리슬라이스**

3D 볼륨의 축은 Axial, 3D, Coronal 세 가지 뷰에서 수정할 수 있습니다. 축을 수정하면 Axial 슬라이스가 변경되며, 아치/커브 정보가 초기화됩니다. 이 도구로 변경을 완료한 후에는 아치/커브를 다시 그려야 합니다.

**Preference환경 설정**

\[Preferences\] 메뉴에는 \[View\], \[Settings\], \[Color\]의 세 가지 탭이 있습니다. 기본 \[View\] 탭에서는 해시 라인, 신경 세그먼트, 임플란트 안전 실린더 등의 표시 여부를 설정할 수 있습니다. \[Settings\] 탭에서는 신경의 기본 반경(단위: mm), 치아 번호 체계, Auto Pano(자동 파노라마) 설정 등 고급 환경 설정을 지정할 수 있습니다. 곡선, 신경, 참조선의 색상을 변경하려면 \[Color\] 탭을 참조하시기 바랍니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image693.png)

**Fig. 12.17** In2Guide dental \[Preferences\]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)

**키트 선택**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image695.jpeg)최종 단계에 앞서, 적합한 \*\*수술 키트(surgical kit)\*\*를 선택하십시오. 각 수술용 템플릿은 수술 키트 제조사의 사양에 따라 제작됩니다. 수술 키트 선택은 치료 계획 단계에서 언제든지 변경할 수 있습니다.

**Fig. 12.18** Select surgical kit

**3D 모델**

![테이블이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image696.png)![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image697.jpeg)심미적인 임플란트 계획을 위해, 가상 왁스업, 스톤 모델 스캔 또는 기타 STL 파일을 환자 데이터에 3D 객체로 가져올 수 있습니다. 버튼을 클릭한 후 버튼을 클릭하여 STL 파일을 불러오십시오. 표시 색상 및 옵션은 변경할 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image698.png) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image699.png)

**Fig. 12.19** Select 3D Model Color and adjust visibility, color and contour line

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)

### **스톤모델에서의 워크플로우**

Stone Model CT를 활용한 임플란트 수술 가이드 제작 워크플로우를 단계별로 안내합니다

**\| 1 \|** 케이스 선택

![텍스트, 스크린샷이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image700.jpeg) 옵션을 변경하면 임플란트가 배치되는 기본 방향이 바뀝니다. 치료 계획 단계에서 Preference의 Misc 메뉴에서 변경할 수 있습니다.

**Fig. 12.20** Maxilla/Mandible Selection

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image701.png)**Fig. 12.21** Select implant direction in Preference

**\| 2 \|** 데이터셋 선택

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image702.png) 디지털 덴티스트리에서 전통적인 Dual Scan방식부터 Optical Scan기반 가이드라인까지 다양한 기술을 지원합니다.

**Fig. 12.22** Select the type of dataset for implant planning

**\| 3 \|** 데이터셋 선택

데이터 축(axis) 및 방향(orientation)을 변경해야 하는 경우가 있습니다. 예를 들어, 스캔이 잘못 정렬된 경우나 데이터를 재정렬해야 할 때입니다. 단, 원본 축을 변경하면 계획의 가져오기/내보내기 기능에 문제가 발생할 수 있으므로 꼭 필요한 경우에만 사용해야 합니다. 따라서 사용자는 버튼을 클릭한 후 다음 단계로 진행할 것을 권장합니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image703.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image704.jpeg)

**Fig. 12.23** Change the axis and orientation for misaligned scan or re-aligning the data

**\| 4 \|** 표면정보 생성

![텍스트, 모니터, 스크린샷, 화면이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image705.jpeg)이 단계는 In2Guide에서 필수적인 과정입니다. 환자 데이터는 먼저 3D 렌더링 모드로 생성됩니다. 적절한 밀도(임계값) 값을 설정한 후, 데이터를 다시 처리하여 환자의 골 표면 정보를 추출합니다. 이 과정을 통해 소프트웨어가 빠르고 안정적으로 동작할 수 있습니다.

**Fig. 12.24** Generate surface for patient data

**표면 밀도**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image706.png)\[Density for Surface\]를 사용하여 밀도(임계값) 설정을 조정해 환자의 이미지를 선명하게 만드십시오. 밀도 바를 좌우로 이동하여 값을 조정할 수 있습니다. 최적의 결과를 얻으려면 산란과 노이즈가 최소화된 가장 선명한 이미지를 만들도록 조정하십시오. 표면이 생성된 후에는 \[Next\] 버튼을 클릭하여 다음 단계로 진행하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image707.jpeg)

**Fig. 12.25** Patient bone surface has been generated successfully

**\| 5 \|** 두번째 데이터 가져오기

![테이블이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image708.png) 스톤 모델의 CT 데이터를 선택 및 불러오십시오.해당 데이터가 반드시 Master database에 가져와져 있는지 확인하십시오.

**Fig. 12.26** Select CT data for stone model

**\| 6 \|** 스톤모델 표면 생성

스톤 모델 CT의 표면을 생성하려면, 밀도(임계값) 설정을 조정하여 환자의 이미지를 선명하게 만드십시오.

1\. 밀도 바를 좌우로 이동하여 밀도 값을 조정합니다.

2\. \[Make Surface\] 버튼을 클릭하여 스톤 모델 표면을 생성합니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image709.jpeg)최종 수술용 템플릿은 스톤 모델을 기반으로 설계됩니다. 따라서 표면이 올바르게 생성되는 것이 매우 중요합니다. 밀도 값을 너무 높거나 낮게 설정하면 수술용 템플릿의 최종 적합도에 영향을 줄 수 있습니다.

**Fig. 12.27** Stone model surface has been generated

스톤 모델에 물리적 왁스업이 있는 경우, “Segment wax up model” 체크박스를 클릭한 후 \[Next\]를 클릭하십시오

**\| 7 \|** 아치/커브 그리기

이 단계는 다음 단계 및 계획 과정에서 사용할 파노라마 이미지를 생성하기 위한 단계입니다. Arch/Curve 버튼이 기본으로 선택된 상태에서 이미지 위에 곧게 그리십시오. 시작점을 클릭한 후 아치 경로를 따라 클릭하고, 마지막 지점에서 더블 클릭하여 그리기를 완료합니다. 또는 버튼을 클릭하여 아치를 자동으로 생성할 수도 있습니다. 아치는 치료 계획 단계에서 수정하거나 다시 그릴 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image710.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image711.jpeg)

**Fig. 12.28** Double click the left mouse button to complete the arch drawing

**\| Step 8 \|** 스마트 정렬 초기 등록

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)이 단계는 축을 정렬하고 스톤 모델 데이터를 환자 데이터와 병합하는 과정입니다. 최종 수술용 템플릿은 스톤 모델 데이터를 기반으로 설계되므로, 정확한 병합이 매우 중요합니다. 먼저, 두 세트의 데이터에서 각각 해당하는 영역에 빨간색, 노란색, 초록색 점을 배치하십시오. 더 큰 이미지를 보거나 점을 더 정확하게 배치하려면 Zoom 도구를 사용하십시오.

정확한 정렬을 위해서는 RMSE(Root Mean Square Error)가 1.000(mm) 미만이어야 합니다. 점의 배치가 수술용 템플릿 제작에 충분히 정확할 경우 RMSE 값이 초록색으로 표시되며, 그렇지 않으면 빨간색으로 표시됩니다. 일반적으로 최상의 결과를 얻으려면 RMSE가 0.200(mm) 미만이어야 합니다. 경우에 따라 환자 데이터에 산란이 많아 정렬이 어려울 수 있습니다. 이전 단계에서 배치한 세 개의 점을 기반으로, 소프트웨어가 표면 정보를 계산하여 스톤 모델 데이터를 환자 데이터와 병합합니다. \[Next\]를 클릭하여 다음 단계로 진행하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image712.jpeg)

**Fig. 12.29** Dots are placed in a triangular pattern with RMSE of 0.075mm

**\| 9 \|** 스마트 정렬을 위한 특징점 수집

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image713.jpeg)산란(scatter)이나 데이터 포인트 부족 등으로 인해 Smart Align이 실패할 수 있습니다. 이러한 경우, 왼쪽에 위치한 스프레이 도구를 사용하여 추가 데이터 포인트를 수집하십시오. 스프레이 캔 아이콘은 추가 포인트, 지우개 아이콘은 포인트 삭제에 사용됩니다. 정렬된 데이터의 정확도는 컬러 맵으로 표시됩니다. 빨간색 영역은 스톤 모델이 CT 데이터의 외곽선 밖에 있음을, 파란색 영역은 CT 데이터의 외곽선 안에 있음을 나타냅니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image714.png) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image715.png).

**Fig. 12.30** Collects point for smart align

\[Surface Selection\]을 누른 후, 스프레이 직경을 조정하고 산란이나 노이즈가 없는 추가 표면 영역을 클릭하십시오. 추가된 포인트는 파란색으로 표시됩니다. \[Surface De-selection\] 도구를 선택한 후, 포인트를 제거할 영역을 클릭하십시오. 변경이 완료되면 클릭하여 적용하십시오. 크로스 섹션 창의 초록색 선은 스톤 모델을, 빨간색 선은 CT 데이터의 윤곽선을 나타내며, 물리적 왁스업을 나타낼 수도 있습니다. 크로스 섹션을 스크롤하여 스톤 모델이 치아와 밀착되어 있는지 반드시 확인하십시오. 틈, 공간 또는 불규칙성이 있으면 수술용 템플릿이 제대로 맞지 않을 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image716.jpeg) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image717.jpeg) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image718.png)

**\| 10 \|** 정합 완료

![텍스트, 고양이이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image719.jpeg) 윤곽선을 확인하여 케이스가 계획 단계로 진행할 준비가 완료되면, \[OK\]를 클릭하여 정합을 완료하십시오.

**Fig. 12.31** Registration is completed

### **방사선촬영 가이드에서 워크플로우**

![텍스트, 모니터, 화면, 스크린샷이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image720.jpeg)**\| 1 \|** 케이스 선택

이 옵션을 변경하면 임플란트가 배치되는 기본 방향이 바뀝니다.

**Fig. 12.32** Maxilla/Mandible Selection

치료 계획 단계에서 \[Preference\]의 Misc 메뉴에서 언제든지 변경할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image701.png)**Fig. 12.33** Select implant direction in Preference

**\| 2 \|** 데이터 셋 선택

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image721.png) 전통적인 Dual Scan 방식부터 Optical Scan 기반 가이드라인까지 다양한 기술을 지원합니다.

**Fig. 12.34** Select the type of dataset for implant planning

**\| 3 \|** 새로운 축 설정

데이터 축(axis) 및 방향(orientation)을 변경해야 하는 경우가 있습니다. 예를 들어, 스캔이 잘못 정렬된 경우나 데이터를 재정렬해야 할 때입니다. 단, 원본 축을 변경하면 계획의 가져오기/내보내기 기능에 문제가 발생할 수 있으므로 꼭 필요한 경우에만 사용해야 합니다. 따라서 사용자는 버튼을 클릭한 후 다음 단계로 진행할 것을 권장합니다![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image703.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image722.jpeg)**Fig. 12.35** Change the data axis and orientation for misaligned scan or to re-aligning data

**\| 4 \|** 표면 생성

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image723.jpeg) 환자 데이터는 먼저 3D 렌더링 모드로 생성됩니다. 적절한 밀도값(임계값)을 설정한 후, 데이터를 다시 처리하여 환자의 골 표면 정보를 추출합니다. 이 과정을 통해 소프트웨어가 빠르고 안정적으로 동작할 수 있습니다.

**Fig. 12.36** Generate surface for patient data

**표면 밀도 설정**

밀도(임계값) 설정을 조정하여 환자의 이미지를 선명하게 만드십시오.

1\. 밀도 바를 좌우로 이동하여 밀도 값을 조정합니다.

2\. \[Make Surface\] 버튼을 클릭하여 환자 표면을 생성합니다![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image724.png)

생성된 후에는 \[Next\] 버튼을 클릭하여 다음 단계로 진행하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image725.jpeg)**Fig. 12.37** Patient surface has been generated successfully

**\| 5 \|** 두번째 데이터 로딩

![테이블이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image726.png)방사선 촬영 가이드를 선택하고, 해당데이터가 마스터 데이베이스에 가져와져 있는 지 확인하십시오.

**Fig. 12.38** Select the Radiographic CT data

**\| 6 \|** 방사선 촬영 가이드 표면모델 생성

밀도(임계값) 설정을 조정하여 환자의 이미지를 선명하게 만드십시오.

1\. 밀도 바를 좌우로 이동하여 밀도 값을 조정합니다.

2\. \[Make Surface\] 버튼을 클릭하여 표면을 생성합니다.

최종 수술용 템플릿은 방사선 촬영 가이드를 기반으로 설계됩니다. 따라서 표면이 올바르게 생성되는 것이 매우 중요합니다.밀도 값을 너무 높거나 낮게 설정하면 수술용 템플릿의 최종 적합도에 영향을 줄 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image727.jpeg)**Fig. 12.39** Generates radiographic guide surface

**\| 7 \|** 표면 등록

자동 정합을 위해 버튼을 클릭하십시오. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image728.png). 정합이 실패할 경우, 다음과 같이 설정 값을 조정해 보십시오.

마커 밀도(Density of marker): 2000~4000

마커 구 지수(Sphere index of marker): 0.1~0.3

최소 마커 부피(Min. marker volume): 2~4

최대 마커 부피(Max. marker volume): 5~7

진행을 위해서는 최소 5개 이상의 마커가 초록색으로 표시된 유효 매칭 상태여야 합니다. 마커가 정상적으로 매칭되면 \[Next\]를 클릭하십시오. 자동 정합이 실패한 경우, 마커를 수동으로 조정하지 마십시오. 이러한 경우 CT 스캔이 잘못 수행되었거나 방사선 촬영 가이드가 잘못 제작되었을 가능성이 높습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image729.jpeg)

**Fig. 12.40** Registering patient surface and radiographic guide surface by using the markers

**\| 8 \|** 아치/커브 그리기

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image730.jpeg)음 단계 및 계획 과정에서 사용할 파노라마 이미지를 생성하기 위한 단계입니다. Arch/Curve 버튼이 기본으로 선택된 상태에서 이미지 위에 곧게 그리십시오. 시작점을 클릭한 후 아치 경로를 따라 클릭하고, 마지막 지점에서 더블 클릭하여 그리기를 완료합니다. 또는 버튼을 클릭하여 아치를 자동으로 생성할 수 있습니다.

아치는 치료 계획 단계에서 수정하거나 다시 그릴 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image710.png)

**Fig. 12.41** Draw a curve along the patient’s teeth

**\| 9 \|** 윤곽선 확인 및 정합 완료

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image731.jpeg)크로스 섹션에서 초록색 선은 방사선 촬영 가이드를 나타냅니다. 크로스 섹션을 스크롤하여 방사선 촬영 가이드가 치아와 밀착되어 있는지 윤곽선을 반드시 확인하십시오. 틈, 공간 또는 불규칙성이 있을 경우, 최종 수술용 템플릿이 환자의 구강 내에 정확하게 맞지 않을 수 있습니다. 윤곽선을 확인하여 케이스가 계획 단계로 진행할 준비가 완료되면, \[Next\] 버튼을 클릭하여 다음 단계로 진행하십시오.

**Fig. 12.42** Registration is complete

### **구강스캐너에서 워크플로우**

구강 내 스캔(Intra-oral scan) 데이터 또는 스톤 모델의 Optical scan 데이터에 적용할 수 있습니다.

**\| 1 \|** 케이스 선택

![텍스트, 스크린샷, 화면이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image732.jpeg) 이 옵션을 변경하면 임플란트가 배치되는 기본 방향이 바뀝니다..

**Fig. 12.43** Maxilla/Mandible Selection

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image701.png)치료 계획 단계에서 \[Preference\]의 Misc 메뉴에서 변경할 수 있습니다.

**Fig. 12.44** Select implant direction in Preference

**\| 2 \|** 데이터 셋 선택

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image733.png)전통적인 Dual Scan 방식부터 Optical Scan 기반 가이드라인까지 다양한 기술을 지원합니다.

**Fig. 12.45** Select the type of dataset for planning

**\| 3 \|** 새로운 축 설정

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image734.jpeg)데이터 축(axis) 및 방향(orientation)을 변경해야 하는 경우가 있습니다. 예를 들어, 스캔이 잘못 정렬된 경우나 데이터를 재정렬해야 할 때입니다. 단, 원본 축을 변경하면 계획의 가져오기/내보내기 기능에 문제가 발생할 수 있으므로 꼭 필요한 경우에만 사용해야 합니다. 따라서 사용자는 해당 버튼을 클릭한 후 다음 단계로 진행할 것을 권장합니다 ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image703.png)

**Fig. 12.46** Change the data axis and orientation for misaligned scan or to re-aligning data

**\| 4 \|** 표면 생성

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image735.jpeg) 환자 데이터는 먼저 3D 렌더링 모드로 생성됩니다. 적절한 밀도값(임계값)을 설정한 후, 데이터를 다시 처리하여 표면 정보를 추출합니다. 이 과정을 통해 소프트웨어가 빠르고 안정적으로 동작할 수 있습니다

**Fig. 12.47** Generate surface for patient data

**표면 밀도 설정**

Adjust the density (threshold) setting to create a clear image of the patient.

밀도값 설정을 조정하여 환자의 이미지를 선명하게 만듭십시오.

1\. 밀도 바를 좌우로 이동하여 밀도 값을 조정합니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image736.png) 2. \[Make Surface\] 버튼을 클릭하여 환자 표면을 생성합니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image737.jpeg)표면이 생성된 후에는 \[Next\] 버튼을 클릭하여 다음 단계로 진행하십시오.

**Fig. 12.48** Patient surface has been generated successfully

**\| 5 \|** 두번째 데이터 로딩

![텍스트, 스크린샷이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image738.jpeg) 창 상단에 위치한 버튼을 클릭한 후, 구강 내 스캔(Intra-oral scan) 데이터의 Optical scan으로 생성된 STL 파일을 찾아 선택하십시오. \[…\]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)**Fig. 12.49** Optical scan data of patient maxilla

**\| 6 \|** 아치/커브 그리기

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image741.jpeg)이 단계는 다음 단계 및 계획 과정에서 사용할 파노라마 이미지를 생성하기 위한 단계입니다. Arch/Curve 버튼이 기본으로 선택된 상태에서 이미지 위에 곧게 그리십시오. 시작점을 클릭한 후 아치 경로를 따라 클릭하고, 마지막 지점에서 더블 클릭하여 그리기를 완료합니다. 또는 \[Auto Arch\]를 클릭하여 아치를 자동으로 생성할 수 있습니다. 아치는 치료 계획 단계에서 수정하거나 다시 그릴 수 있습니다.

**Fig. 12.51** Press Auto Arch or Double click the left mouse button to complete the arch drawing

**\| 7 \|** 스마트 정렬 초기 등록

이 단계는 축을 정렬하고 스톤 모델 데이터를 환자 데이터와 병합하는 과정입니다. 최종 수술용 템플릿은 STL 데이터를 기반으로 설계되므로, 정확한 병합이 매우 중요합니다. 먼저, 두 세트의 데이터에서 각각 해당하는 영역에 빨간색, 노란색, 초록색 점을 배치하십시오. 더 큰 이미지를 보거나 점을 더 정확하게 배치하려면 확대도구를 사용하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image742.jpeg)

**Fig. 12.52** Dots are placed in a triangular shape with RMSE of 0.070 mm

정확한 정렬을 위해서는 RMSE(Root Mean Square Error)가 1.000(mm) 미만이어야 합니다. 점의 배치가 충분히 정확할 경우 RMSE 값이 초록색으로 표시되며, 그렇지 않으면 빨간색으로 표시됩니다. 일반적으로 최상의 결과를 얻기 위해서는 RMSE가 0.200(mm) 미만일 것을 권장합니다. 경우에 따라 환자 데이터에 산란(scatter)이 많아 정렬이 어려울 수 있습니다. 이전 단계에서 배치한 세 개의 점을 기반으로, 소프트웨어가 표면 정보를 계산하여 스톤 모델 데이터를 환자 데이터와 병합합니다.

\[Next\]를 클릭하여 다음 단계로 진행하십시오.

**\| 8 \|** 스마트 정렬을 위한 점 수집

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image743.jpeg)산란(scatter), 노이즈 또는 데이터 포인트 부족으로 인해 Smart Align이 실패할 수 있습니다. 이러한 경우, 추가 데이터 포인트를 수집하기 위해 스프레이 도구를 사용하십시오. 포인트 수집 도구는 창의 왼쪽에 위치합니다. 스프레이 캔 아이콘은 포인트 추가에 사용되며, 지우개 아이콘은 포인트 삭제에 사용됩니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image714.png) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image715.png) 정렬된 데이터의 정확도는 컬러 맵으로 표시됩니다. 빨간색으로 표시된 영역은 스톤 모델이 CT 데이터의 윤곽선 외부에 위치함을 의미하며, 파란색은 윤곽선 내부에 위치함을 의미합니다.

**Fig. 12.53** Smart align for patient data and STL model

\[Surface Selection\]을 누른 후, 스프레이 직경을 조정하고 산란이나 노이즈가 없는 추가 표면 영역을 클릭하십시오 ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image714.png). 추가된 포인트는 파란색으로 표시됩니다. 이후 \[Surface De-selection\] 도구를 선택한 후, 포인트를 제거할 영역을 클릭하십시오 ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image715.png). 변경이 완료되면 클릭하여 적용하십시오 ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image718.png). 크로스 섹션 창의 초록색 선은 STL 데이터를 나타냅니다. 크로스 섹션을 스크롤하여 스톤 모델(STL 데이터)이 치아와 밀착되어 있는지 윤곽선을 반드시 확인하십시오. 틈, 공간 또는 불규칙성이 있을 경우 수술용 템플릿의 적합도가 저하될 수 있습니다.

**\| 9 \|** 등록 완료

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image744.jpeg) 윤곽선을 확인하여 케이스가 계획 단계로 진행할 준비되면, \[OK\]를 클릭하여 정합을 완료하십시오

**Fig. 12.54** Registration is completed

### **수술 키트 선택**

최종 단계에 앞서, 적합한 수술 키트를 선택하십시오. 각 수술용 템플릿은 수술 키트 제조사의 사양에 따라 제작됩니다. 수술 키트 선택은 치료 계획 단계에서 언제든지 변경할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image695.jpeg)**Fig. 12.55** Select a surgical kit

### **임플란트 계획**

임플란트 계획 수립 방법과 검증 절차에 대한 자세한 내용은 아래에 설명되어 있습니다..

![A screen shot of a computer Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image640.jpeg)**Fig. 12.56** Implant planning and verification

**\| 1 \|** \[Task Tools\]에서 \[Reference\]를 선택한 후, Panorama 뷰에서 임플란트가 배치될 참조 위치를 지정하십시오.

**\| 2 \|** \[Task Tools\]에서 \[Nerve\]를 선택하여 신경을 표시하십시오. 초기 신경 표시 작업은 정확한 케이스 계획에 도움이 됩니다.

**\| 3 \|** \[Measure Tools\]에서 \[Ruler\]를 선택하여, Cross Surface 뷰에서 임플란트가 식립될 골 영역의 길이와 폭을 측정하십시오.

**\| 4 \|** \[Task Tools\]에서 \[Implant\]를 선택한 후 \[Pick & Place\]를 선택하여, 임플란트 시뮬레이션에 사용할 임플란트를 선택하십시오.

**\| 5 \|** Cross Surface 또는 Panorama 뷰에서 클릭한 후 \[Implant Number\]를 선택하면, 지정된 참조 위치에 임플란트가 배치됩니다. 임플란트 끝의 노란색 구를 드래그하여 각도를 조정하고, 임플란트 중심을 클릭하여 위치를 조정하십시오.

**\| 6 \|** \[Task Tools\]에서 \[Anchor Pin\]을 선택한 후 Cross Surface 뷰에서 클릭하여 앵커 핀을 배치하십시오. 앵커 핀 끝의 노란색 구를 드래그하여 각도를 조정하고, 중심을 클릭하여 위치를 조정하십시오.

참고: 앵커 핀은 Cross Surface 뷰에서만 배치할 수 있으며, 뼈에 4~5mm 정도 삽입해야 합니다.

**\| 7 \|** 좌측 상단에 위치한 \[Verification\] 탭을 클릭하십시오. \[Verification\] 탭은 시뮬레이션된 임플란트의 배치를 검증하기 위한 기능입니다.

이 레이아웃에는 보다 정밀한 계획 수립을 위해 \[Implant Cross\] 및 \[Implant Parallel\] 창이 포함되어 있습니다.

![A screen shot of a computer Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image745.jpeg)

**Fig. 12.57** \[Verification\] layout

특정 임플란트 픽스처에 대해 \[Verification\] 기능에 접근하려면, 먼저 \[Implant\] 탭에서 해당 임플란트를 클릭한 후 \[Verification\] 탭을 선택하십시오. 또는 임플란트를 마우스 오른쪽 버튼으로 클릭한 후 \[Verification\]을 선택할 수도 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image746.png) 두 개 이상의 임플란트가 있는 경우, 툴바에서 임플란트 ID를 사용하여 임플란트 간 전환이 가능합니다.

**Fig. 10.58** \[Verification\] Toolbar

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image278.jpeg)상단에 표시된 아이콘은 임플란트의 재정렬(reorientation) 기능을 의미합니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image747.png)
>
> 사용자는 선택한 임플란트 주변에 네 개의 화살표를, 그리고 \[Implant Parallel\] 창 바깥쪽에 두 개의 화살표를 확인할 수 있으며, 이를 통해 임플란트를 정밀하게 회전시킬 수 있습니다. 임플란트를 한 번 클릭할 때마다 이동하는 거리와 회전 각도는 설정을 통해 지정할 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image748.emf)
>
> 수행한 모든 변경 사항은 아이콘을 사용하여 되돌릴 수 있습니다 ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image749.emf)

**Fig. 12.59** Reorientation

**\| 8 \|** 위의 파란색 선을 드래그하여 회전시키고, 임플란트가 적절히 배치되었는지 확인하십시오.

임플란트의 각도와 위치를 조정하십시오. (Implant Parallel 뷰는 임플란트 중심의 시야를 제공합니다)

**\| 9 \|** 계획이 완료되면, Output Tools에서 \[Save Project\] 버튼을 클릭하여 프로젝트를 저장하십시오. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image750.png)

수술용 템플릿은 최고 수준의 품질과 정확도를 보장하기 위해 엄격한 사내 제조 공정을 통해 전 세계적으로 제작됩니다.

In2Guide는 전 세계에서 요구되는 모든 규정을 준수하여 고객에게 원활한 배송이 이루어질 수 있도록 합니다.

사용자의 위치에 따라 주문은 가장 가까운 주문 서버 또는 제조 시설로 자동 전송됩니다

**\| 10 \|** Task 메뉴에 위치한 버튼을 클릭하여 주문 처리를 시작하십시오. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image751.jpeg)

### **수술용 템플릿 주문**

수술용 템플릿은 최고 수준의 품질과 정확도를 보장하기 위해 엄격한 사내 제조 공정을 통해 제작됩니다.

요구되는 모든 규정을 준수하여 고객에게 원활한 배송이 이루어질 수 있도록 합니다.

**\[로그 인\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image752.png) Order\] 버튼을 클릭하면 주문 페이지로 이동하며, 로그인 절차가 필요합니다. 처음 사용하는 사용자는 주문을 진행하기 위해 회원가입을 수행해야 합니다. 이미 가입된 사용자의 경우, ID 항목에 이메일 주소와 비밀번호를 입력하여 주문을 계속 진행할 수 있습니다..

**Fig. 12.60** Login page for In2Guide service

**\[사인 업\]**

새로운 계정을 생성하십시오. 웹사이트의 이용약관을 확인한 후, 이에 동의하는 경우 체크박스를 선택하십시오. 모든 필수 입력 항목을 정확하게 입력해야 하며, 아래에 표시된 모든 정보는 최신 상태로 유지해야 합니다. 업로드된 케이스와 관련하여 필요 시 해당 정보를 통해 사용자에게 연락할 수 있습니다.

사용자 정보는 \[My Account\]에서 수정할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image753.png)

**Fig. 12.61** Fill in sign up page to create an account

**\[주문서\]**

주문을 제출하기 전에, 입력한 모든 정보가 정확한지 주문서를 미리 확인하십시오.

**\[배송 주소\]**

수술용 템플릿 배송을 위한 주소를 입력하십시오. 국가별 통관 규정 및 제한 사항이 다를 수 있으므로, 배송 가능 여부는 지역 대리점 또는 고객 지원센터를 통해 확인하시기 바랍니다.

**\[배송 방법\]**

원하는 배송 방법을 선택하십시오. 긴급 배송(Rush) 및 익일 배송(Overnight) 옵션은 추가 비용이 발생할 수 있습니다..

**\[수술 정보\]**

수술 정보를 확인하고 모든 내용이 정확한지 검증하십시오.

\- 임플란트 제조사 및 모델

\- 임플란트 직경 및 길이

\- 수술 키트 및 슬리브 유형

\- 드릴 길이

**\[DICOM 정보\]**

환자 정보가 포함된 계획 슬라이스 이미지가 주문 요청서에 표시됩니다.

해당 슬라이스를 클릭하면 OnDemand3D 애플리케이션이 자동 실행되며 케이스가 로드됩니다.

또한 배송 전 최종 수술용 템플릿을 확인할 수 있습니다.

**\[추가 항목\]**

수술에 필요한 추가 항목을 장바구니에 추가할 수 있습니다. 항목과 수량을 선택한 후 \[Add\]를 클릭하면 총 금액이 계산되어 결제 시 반영됩니다..

**\[추가 서비스\]**

추가로 요청하거나 수행할 서비스를 선택하십시오.

\- SR Registration

\- Optical Scan

\- Virtual Wax-up

\- Denture Duplicate

\- Bone Reduction Surgical Template (미국에 한함)

**\[추가 정보\]**

케이스에 필요한 추가 정보를 입력하십시오.

\- 수술 일정

\- 의학적 주의사항 또는 특이사항

\- 특별 배송 요청

**\[주문 확인\]**

Before finalizing your order, review the order one last time.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image754.jpeg) ![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image755.jpeg)

**Fig. 12.62** Confirm order

**\[결재 옵션\]**

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image756.jpeg) 결제는 신용카드, 자동이체(direct debit) 또는 개인 수표(미국에 한함)로 가능합니다. \[Checkout for Credit Card\] 버튼을 클릭한 후 신용카드 정보를 입력하십시오.

**Fig. 12.63** Payment form for credit card

**\[안전한 보안환경\]**

모든 결제는 보안 서버를 통해 처리되며, 사용자의 개인정보는 안전하게 보호됩니다..

**\[주문 관리 기능\]**

주문이 생산 단계별로 진행될 때마다 이메일 알림이 발송됩니다. 주문 상태는 관련 메뉴에서 확인할 수 있습니다.

[TABLE]

## 엑스-이미지(옵션) 

간편하면서도 강력한 X-Image 모듈을 통해 통합 데이터베이스 관리를 클릭 한 번으로 수행할 수 있습니다. OnDemand3D™에 저장된 2D 및 3D 데이터는 하나의 레이아웃에 통합되며, 모달리티에 따라 체계적으로 구성됩니다. X-Image는 직접 데이터 획득 기능을 제공하며, X-ray 장비부터 구강 내 센서(Intra-oral sensor)에 이르기까지 다양한 장비와 연동되도록 설정할 수 있습니다. 데이터를 가져오면 일반 이미지 파일은 자동으로 DICOM 형식(.dcm)으로 변환되어 PACS로 전송할 수 있습니다. 또한 사용자 정의가 가능한 필터 프리셋 선택 기능과 함께 다양한 이미지 조작 및 측정 도구가 제공됩니다.

### **레이아웃**

기본 레이아웃은 8개의 섹션으로 구성되어 있으며, 각기 다른 모달리티를 포함하여 환자 데이터를 정리하고 확인할 수 있도록 설계되어 있습니다. 사용자는 전체 모달리티를 확인하거나, 해당 탭을 선택하여 특정 모달리티만 개별적으로 확인할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image758.jpeg)

**Fig. 13.1** Each section shown (labeled in red)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image759.jpeg) ![A screen shot of a television Description automatically generated](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image760.jpeg)

**Fig. 13.2** Intra Oral and Panorama tabs shown

**\[인트라 오랄\]**

X-Image에는 구강 내 데이터(Intra-oral data)를 위한 전용 뷰가 포함되어 있으며, 해당 모달리티 섹션에 특화된 다양한 기능을 제공합니다. X-Image에서 구강 내 이미지가 포함된 스터디를 처음 열면, 이미지들은 좌측 상단 이미지 박스에 스택(stack) 형태로 표시됩니다. 스택이 포함된 이미지 박스를 선택하면, 해당 내용이 측면 패널에 표시됩니다. 각 이미지를 적절한 위치로 드래그 앤 드롭하여 배치하면, 동일한 스터디를 다시 열 때 해당 배치 상태가 유지됩니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image761.jpeg)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image762.png)**Fig. 13.3** Entering New Patient information

**마우스 우측 클릭 메뉴**

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image763.jpeg) Intra Oral의 우클릭 메뉴에는 두 가지 추가 기능(Acquisition, Diagnosis)이 포함되어 있습니다.

**Fig. 13.4** Right-Click menu for Intra Oral

### **Tools 도구**

일반 도구 섹션에서 사용할 수 있는 5가지 추가 특수 도구와, 4가지 작업 도구(Task Tools)가 제공됩니다.

[TABLE]

### **작업 도구**

**\[신규 환자\]**

![텍스트, 스크린샷, 모니터, 검은색이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image774.png)New Patient\] 도구는 데이터 획득(acquisition) 등 작업을 준비하기 위해 새로운 환자 스터디를 생성하는 데 사용됩니다. \[Save\]를 클릭하면 X-Image의 화면은 초기화되며, 이전에 선택된 스터디는 더 이상 적용되지 않습니다. 새로 생성된 환자 스터디는 데이터가 획득되거나 가져오기(import)가 수행되기 전까지 DBM에 추가되지 않습니다.

**Fig. 13.5** Entering New Patient information

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image775.png)

**Fig. 13.6** After creating New Patient, a blank study with no data and the New Patient information

**\[비교 (비교 뷰어)\]**

\[Compare Viewer\]는 하나의 활성 세션에서 서로 다른 모달리티 또는 서로 다른 스터디의 이미지를 동시에 확인하고 비교하는 데 사용됩니다. 이미지를 비교하려면 먼저 우클릭 메뉴의 \[Add to compare\]를 사용하여 이미지를 \[Compare Viewer\] 라이브러리에 추가해야 합니다.

\[Compare\] 버튼을 클릭하여 \[Compare Viewer\]를 실행하십시오. 사용자는 측면 패널에서 마우스를 이용해 \[Ctrl\] 또는 \[Shift\] 키를 누른 상태로 여러 이미지를 선택하여, 이미지를 하나씩 또는 나란히 비교할 수 있습니다. 이미지 선택을 해제하면 이전 보기 상태로 돌아갑니다.

라이브러리에서 이미지를 제거하려면, 측면 패널에서 마우스 오른쪽 버튼을 클릭한 후 \[Delete\] 또는 \[Delete All\]을 선택하십시오.

또한 필요에 따라 이미지를 시각적으로 향상시키기 위한 다양한 필터 기능이 제공됩니다..

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image774.jpeg)**Fig. 13.7** Compare Viewer – window divides as more images are selected to be compared side by side.

**\[프리셋 (인트라 오랄, 파노라마, 세팔로)\]**

양한 필터를 적용하고, 필터 수준을 사용자 정의하며, 적용 전 미리보기를 확인한 후 Intra oral, Panorama, Cephalometric 모달리티에 기본값으로 적용할 수 있는 기능을 제공합니다. 좌측 섹션의 \[Filters used\]와 \[Filters available\] 영역 간에 버튼을 사용하여 필터를 이동시킬 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image780.png)

각 필터에 대해 최대 3개의 파라미터를 변경할 수 있으며, 이를 통해 필터의 시각적 효과를 조정할 수 있습니다.

각 파라미터의 적용 범위는 우측 섹션에 표시됩니다. \[Review\] 버튼을 사용하면 필터 적용 전후를 비교할 수 있으며, \[Apply\]를 클릭하면 해당 필터를 특정 이미지 모달리티의 기본 보기로 적용할 수 있습니다.

각 모달리티(Intra oral, Panorama, Cephalometric)는 별도의 설정 영역을 가지며, Task Tools 메뉴 또는 Preset 설정 창 하단의 탭을 통해 선택하여 접근할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image782.jpeg)

**Fig. 13.8** Preset Setting Layout

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image783.jpeg)

**Fig. 13.9** Preview after pressing \[Review\] button

**\**

**\[입출력 설정\]**

다음 항목을 설정할 수 있습니다

**스캐너**

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image784.png) 구강 내 스캐너(Intraoral Scanner)는 스캐너 장비의 IP 주소를 입력하여 설정합니다. IO Scanner 데이터 획득 과정은 X-Image의 Intra Oral 패널 또는 탭에서 우클릭 메뉴 \[Acquisition\] → \[Scanner\]를 선택하여 실행할 수 있습니다.

**Fig. 13.10** Intraoral Scanner Acquisition Con Figuration by IP address

**\[획득 실행\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image787.jpeg) Acquisition Configuration\] 도구를 사용하여 Launcher 프로그램의 경로를 설정한 후, \[Launch\]를 클릭하면 데이터 획득을 위한 프로그램이 실행됩니다.

**Fig. 13.11** OnDemand3D™executes the Launcher Program to jumpstart the acquisition

**\[획득 설정\]**

본 도구를 사용하여 OnDemand3D™를 영상 장비로부터 직접 데이터를 획득하도록 설정할 수 있습니다. 두 가지 주요 프로토콜을 선택할 수 있습니다.

**트와인**

이미지 스캐너와 같은 디지털 영상 장비와 소프트웨어 간의 통신을 규정하는 응용 프로그램 인터페이스(API) 및 통신 프로토콜인 TWAIN을 사용합니다. 해당 프로토콜의 설정은 아래와 같이 구성됩니다. 감지된 TWAIN 장치는 \[Device Information\] 섹션에 표시되며, 사용자는 \[Select Device\] 메뉴를 통해 각 장치를 적절한 항목에 할당할 수 있습니다.

필요한 경우 장치의 가로 및 세로 보정값(Width/Height)을 입력하여 보정을 수행할 수 있습니다. ![텍스트, 스크린샷, 모니터, 검은색이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image789.png)

**Fig. 13.12** Fill in information to set up

**런처**

런처 프로그램과 연동할 수 있습니다. 장비 제조사를 선택한 후, 실행 파일(Launcher)의 경로를 설정하고 이미지 저장 경로를 지정하십시오. 런처 프로그램이 이미지를 처리하여 지정된 폴더에 저장하면, OnDemand3D™는 사용자가 설정한 경로를 통해 해당 이미지를 자동으로 가져옵니다.

![텍스트, 스크린샷, 모니터이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image790.png)

**Fig. 13.13** Select Manufacturer and set up launch file path

### **Additional Tools추가 도구**

**\[뷰(원본 뷰)\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image791.jpeg) 파란색으로 강조 표시된 모든 이미지를 토글(toggle) 방식으로 선택하여 \[Original Viewer\]에서 열 수 있습니다. 이미지를 마우스 오른쪽 버튼으로 클릭한 후 \[View\]를 선택하거나, 이미지를 더블 클릭하여 Viewer(Original Viewer)를 실행할 수 있습니다.

**Fig. 13.14** All selected images that are highlights in blue are added to the Original Viewer

![텍스트, 모니터, 스크린샷이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image792.jpeg)

**Fig. 13.15** Original Viewer with one image selected

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)

**\[가져오기\]**

이미지(DCM, JPG, BMP, PNG, TIF) 및 3D 모델(STL, PLY, PCM)과 같은 추가 환자 데이터를 스터디에 추가할 수 있습니다. X-Image에서 가져온 모든 이미지 및 3D 모델은 표준 DICOM(.dcm) 형식으로 저장되며, 외부 PACS로 전송할 수 있습니다.

**\[****획득(인트랄 오랄 센서 / 스캐너 전용)\]**

구강 내 이미지 획득을 시작하려면, 마우스 오른쪽 버튼을 클릭한 후 \[Acquisition\]을 선택하고, 획득 방식에 따라 \[Sensor\] 또는 \[Scanner\]를 선택하십시오.![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image793.png)

**Fig. 13.16** Acquisition menu for Intra Oral (right-click)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)

**\[진단 (인트라 오랄 센서 전용)\]**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image59.png)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image796.jpeg) 구강 내 이미지를 마우스 오른쪽 버튼으로 클릭한 후 \[Diagnosis\]를 선택하면, 중앙에 원본 이미지가 표시되고 그 주변에 서로 다른 방향에서 강조된 8개의 이미지가 함께 표시되는 Viewer가 나타납니다.

**\[****비교에 추가하기\]**

이미지를 \[Compare Viewer\] 라이브러리에 추가하여 비교할 수 있습니다. 하나의 활성 세션에서 서로 다른 모달리티 및 서로 다른 스터디의 여러 이미지를 라이브러리에 추가할 수 있습니다. 이때 마우스 오른쪽 버튼으로 선택한 특정 이미지만 추가되며, 강조 표시된 테두리로 선택된 다른 이미지는 추가되지 않습니다. \[Compare Viewer\]는 \[Compare\] Task Tool 버튼을 통해 실행할 수 있습니다.

**\[삭제\]**

환자 스터디에서 이미지를 영구적으로 삭제합니다..

**\[기타\]**

**이미지 옵션**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image803.png)두 Viewer 상단 우측에는 사용자의 영상 확인을 지원하고 향상시키기 위한 다양한 이미지 옵션 메뉴가 제공됩니다.

**Fig. 13.18** Image options and available menus

**3D 모델 보기**

![텍스트, 파란색이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image808.jpeg)3D 모델은 \[Original Viewer\] 또는 \*\*\[Compare Viewer\]\*\*에서 확인할 수 있습니다. 3D 모델을 더블 클릭하면 X-Image의 \[Original Viewer\]가 실행되며, 또는 마우스 오른쪽 버튼을 클릭한 후 \[Add to compare\]를 선택하고, \[Compare\] Task Tool 버튼을 클릭하여 \[Compare Viewer\]를 실행할 수 있습니다.

**Fig. 13.19** 3D Model mesh in \[Original Viewer\]

### **다른 스터디간 데이터 비교**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image810.png)**\| 1 \|** 첫 번째 스터디를 열고 \[Add to compare\]를 선택하십시오

**Fig. 13.20** First study (Patient ID: 00000001)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image812.png)**\| 2 \|** 두 번째 스터디를 연 후 동일하게 \[Add to compare\]를 선택하십시오.

**Fig. 13.21** Second study (Patient ID: 00000002)

**\| 3 \|** 이후 \[Task Tools\]에서 \[Compare (Compare Viewer)\]를 선택하십시오

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image813.jpeg)

**\| 4 \|** Compare Viewer를 사용한 데이터 확인 및 비교합니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image815.jpeg)Compare Viewer를 사용하여 서로 다른 데이터(모달리티 또는 스터디)를 확인하고 비교할 수 있습니다.

**Fig. 13.22** Comparison of data from the 2 different studies

### **획득 절차 (인트라 오랄 센서/스캐너 전용)**

**\[센서 획득\]**

1\. \[Prepare device\] 버튼을 클릭하여 X-ray 촬영을 시작하십시오.

2\. X-ray가 촬영되면 이미지가 화면에 표시됩니다.

3\. 여러 이미지를 연속적으로 촬영할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image828.jpeg)4. 데이터 획득이 완료되면 \[Cancel device\] 버튼을 클릭하십시오.

**Fig. 13.23** Sensor Acquisition procedure (dotted arrow represents continuous acquisition)

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image857.jpeg)

**Fig. 13.24** Browse and Get image procedure for Quick Scan

> 13\. X-Image (Optional)

**\[ 스캐너: 이미지 지우기(퀵스캔)\]**

**1)** 저장 후, 원하는 이미지를 선택한 다음 \[Delete selected\] 버튼을 클릭하십시오.

(삭제하지 않은 경우, 스캔 데이터는 장치에 그대로 유지됩니다.)![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image870.png)

**Fig. 13.25** Image deletion procedure for Quick Scan

## 기타 유틸리티

### **애플리케이션 환경 설정**

\[Start\] 메뉴 → OnDemand3DApp → Configure OnDemand3DApp로 이동하여 OnDemand3DApp의 환경 설정(Environment Settings)을 변경할 수 있습니다.

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image880.png)**Fig. 14.1** Make sure the application is closed before continuing

환경 설정(Environment Settings) 창에는 총 다섯 가지 메뉴 옵션이 제공됩니다.

\[Database Engine\], \[DICOM Settings\], \[DBM\], \[Miscellaneous\], \[MPR Options\].

**\[Database Engine\]**

데이터베이스 엔진 설정

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image881.png)**Fig. 14.2** \[Database Engine\] Settings

[TABLE]

**\[DICOM 설정\]**

![텍스트, 스크린샷, 모니터, 검은색이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image882.png)SCP 및 로그 저장 설정 구성합니다.

**Fig. 14.3** Configure \[DICOM Settings\]

[TABLE]

**\[데이터 베이스 매니저\]**

![텍스트, 스크린샷, 모니터, 화면이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image883.png)DBM 모듈 설정 구성할 수 있습니다. 사용자는 DBM 메뉴를 통해 로컬 및 원격 데이터베이스 UI에 대한 환경 설정을 지정할 수 있습니다.

**Fig. 14.4** Configure \[DBM\]

[TABLE]

\[Set to Default\]를 클릭하면 설정이 기본값으로 복원됩니다.

**\[기타 설정\]**

![텍스트, 스크린샷, 모니터, 화면이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image884.png)기타 그래픽 사용자 인터페이스 설정 구성할 수 있습니다.

**Fig. 14.5** Configure \[Miscellaneous\] GUI Settings.

[TABLE]

\[Set to Default\]를 클릭하면 설정이 기본값으로 복원됩니다.

**\[다중 평면 재구성 옵션\]**

슬라이스 두께 제한 및 이미지 크기 제한 등 MPR 이미지에 대한 설정을 구성할 수 있습니다.

![텍스트, 스크린샷, 모니터이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image885.png)

**Fig. 14.6** Configure \[MPR Options\]

### **디스플레이 구성 초기화**

\[Start\] 메뉴 → \[OnDemand3DApp\] → \*\*\[Initialize Display Configuration\]\*\*로 이동하여 멀티 모니터 사용 환경을 설정할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image886.png) 기본 레이아웃을 변경하려면 모니터 아이콘을 클릭하십시오.

사용자는 화면의 활성화/비활성화를 설정할 수 있으며,

\[Modify Layout\]\*\*를 선택하여 특정 화면에 표시할 행(Row)

및 열(Column) 구성을 지정할 수 있습니다.

**Fig. 14.7** Configure \[Multi Monitor Settings\]

## 부록 A: 파인 튜닝

![텍스트, 모니터, 스크린샷이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image887.png) OnDemand3D™의 3D 렌더링은 밀도 범위, 색상 및 불투명도 설정으로 구성된 \[Fine Tuning\] 설정을 기반으로 생성됩니다. \[Fine Tuning\] 바는 화면 하단에 위치하며, 회색 \[Fine Tuning\] 바를 클릭하여 확장하거나 축소할 수 있습니다

**Fig. A.1** Fine Tuning Object List

## 객체 목록

![텍스트, 스크린샷, 모니터, 은색이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image888.png)3D 볼륨 내 객체를 표시합니다. 세그멘테이션 이후에는 목록에 여러 개의 객체가 생성될 수 있습니다.

사용자는 마우스 오른쪽 버튼을 클릭하여 객체의 이름 변경, 삭제 및 STL 데이터로 저장을 수행할 수 있습니다. 색상 바를 클릭하여 객체의 색상 및 투명도 설정을 변경할 수 있습니다

**Fig. A.2** The \[Object List\] displays the objects in the 3D volume

**STL 저장**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image890.png) \[3D, Dental, In2Guide\] 모듈에서는 세그멘테이션된 데이터를 STL 파일로 저장할 수 있습니다. 세그멘테이션이 완료된 후, 저장할 객체를 마우스 오른쪽 버튼으로 클릭하고 \[Save to STL file\]을 선택하십시오.

**Fig. A.3** \[Surface Generation Options\]

**\[칼라 톤\] 및 \[투명도\] 변경**

객체 이름 옆의 색상 바를 한 번 클릭하면 팝업 메뉴가 표시됩니다. 기본 설정은 투명도의 경우 \[Opaque\], 색상 톤의 경우 \[Original\]입니다..

**객체 항목 \[저장\] 및 \[로드\]**

객체 목록 항목은 아이콘을 사용하여 MKL(Mask List Files) 형식으로 저장할 수 있으며, 옆에 위치한 아이콘을 통해 해당 데이터를 불러올 수 있습니다. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image892.png) ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image893.png)

## 파인 튜닝 함수

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image894.png)상단의 Color, 중앙의 Fine Tuning, 하단의 Windowing 바를 사용하여 설정을 수동으로 조정할 수 있습니다

**Fig. A.4** \[Color\], \[Fine Tuning\] and \[Windowing\] bars.

**파인 튜닝 바**

중앙의 \[Fine Tuning\] 바는 밀도(density) 및 불투명도(opacity) 값을 나타냅니다. X축은 밀도 값을, Y축은 불투명도 값을 의미합니다. 이미지에서 빨간색으로 표시된 각 포인트를 드래그하여 사다리꼴 형태를 조정할 수 있으며, 이는 X-Y 축 값의 변화를 나타냅니다.

불투명도 설정(사다리꼴 영역)에서 마우스 오른쪽 버튼을 클릭하면 메뉴가 표시됩니다

[TABLE]

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image895.png)

**Color Bar색상 바**

![텍스트, 스크린샷, 모니터, 실내이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image896.png)\[Color Bar\]는 해당 불투명도(opacity) 수준에 적용되는 색상 설정을 조정하는 기능입니다. 사각형 형태의 제어 포인트를 클릭하여 특정 밀도 값에 적용되는 색상을 변경할 수 있으며, 또는 Color Bar 영역에서 마우스 오른쪽 버튼을 클릭한 후 \[Add Color Here\]를 선택하여 현재 위치에 색상을 추가할 수 있습니다. 사용자는 색상 마스크를 삭제하거나, 색상 맵(Color Map)을 불러오고 저장할 수 있습니다. 색상 맵을 불러오려면, \[Color Bar\]에서 마우스 오른쪽 버튼을 클릭한 후 \[Load Color Map\]을 선택하고 제공된 메뉴에서 원하는 색상 맵을 선택하십시오.

**Fig. A.5** Object given \[Red Blue\] color mask

**윈도잉 바**

\[Windowing Bar\]는 2D 창의 윈도잉(Windowing) 설정을 조정하는 기능입니다. 바를 클릭한 후 드래그하여 윈도잉 값을 조정할 수 있습니다. 윈도잉 설정의 최대값과 최소값은 \*\*\[Windowing Bar\]\*\*에 표시됩니다. 불투명도 설정(사다리꼴 영역)에서 마우스 오른쪽 버튼을 클릭하면 메뉴가 표시됩니다.

## 프리셋 메뉴

기본 \[Teeth\] 아이콘을 클릭하여 다른 프리셋을 선택하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image897.jpeg) **Fig. A.6** Select preferred type of volume rendering

기본적으로 제공되는 프리셋은 적용된 상태로 확인할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image904.jpeg)

**Fig. A.7** Rendering options**\**

## 프리셋 옵션 메뉴

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image910.png) 사용자의 편의를 위해, 볼륨 렌더링 옵션에 대한 빠른 프리셋 메뉴(Quick Preset Menu)가 제공됩니다.

**Fig. A.8** \[Preset Menu\]

**자동 맞춤**

\[Auto-Fit\]을 클릭하면 Fine Tuning Bar가 전체 영역이 보이도록 자동으로 축소되어, 좌우로 스크롤할 필요를 최소화할 수 있습니다.

**자동 프리셋**

\[Auto Preset\]을 클릭하면 선택한 렌더링 유형에 대해 적절한 불투명도(opacity) 및 밀도(density) 값이 자동으로 계산되어 설정됩니다.

**로드 프리셋**

이 도구를 사용하여 이전에 저장한 프리셋을 불러올 수 있습니다. \[Choose Opacity Preset\] 대화 상자가 표시되며, 사용자는 CT 제조사별로 분류된 기본 프리셋 또는 사용자 정의 \[User Defaults\]에서 프리셋을 선택하여 불러올 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image911.png)

**Fig. A.9** \[Load Preset\] Dialog

프리셋을 선택하려면 해당 항목을 클릭한 후 \[OK\]를 누르십시오. 또한 사용자는 마우스 오른쪽 버튼을 클릭하여 프리셋을 삭제, 이름 변경, 내보내기 또는 기본값으로 설정할 수 있습니다. 창 좌측에 표시된 카테고리를 우클릭하면 새로운 카테고리 및 모달리티를 추가할 수도 있습니다.**\**

**프리셋 저장**

해당 버튼을 누르면 현재 Fine Tuning 값으로 새로운 프리셋이 생성됩니다. 표시되는 \[Save Preset\] 창에서 프리셋 이름을 입력하고, 보다 쉽게 식별할 수 있도록 스크린샷을 함께 저장할 수 있습니다.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image912.jpeg)사용자는 2D 창을 포함한 다양한 스크린샷 옵션 중에서 선택할 수 있습니다. 또한 프리셋을 \[Set as Default\]로 설정할 경우, 동일한 장비에서 획득된 데이터에 대해 동일한 Fine Tuning 값이 기본적으로 적용됩니다.

**Fig. A.10** Give the preset a name and include a screenshot for easier access.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image913.jpeg)이와 같이 저장된 프리셋은 \[Load Preset\]의 \[User\] 카테고리의 \[User\] 폴더에 저장됩니다. 각 CT 장비 모델별로 별도의 폴더가 생성되며, 프리셋은 해당 폴더에 LPF 데이터 형식으로 저장됩니다. \[Preset\] 창에서 아래로 스크롤하면, 아래 그림과 같이 저장된 프리셋을 확인할 수 있습니다.

**Fig. A.11** A new preset shortcut is created

> Appendix A : Fine Tuning

**윈도윙**

\[Windowing\] 버튼을 클릭하면 OnDemand3D™에서 제공하는 윈도잉 프리셋을 확인할 수 있으며,

![텍스트, 스크린샷, 모니터이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image914.png)해당 프리셋은 모달리티별로 구성되어 있습니다. \[Windowing Presets\]에 새로운 탭 또는 모달리티를 추가하려면 \[Modality Tab Setting\]을 선택한 후, 윈도잉 너비(Window Width)와 레벨(Window Level) 값을 입력하고 \[OK\]를 클릭하십시오.

**Fig. A.12** Available windowing presets for CT images

## 추가 옵션

**자동 윈도잉**

\[Auto WWL\] 버튼을 클릭하면 2D 이미지의 윈도잉 너비 및 레벨이 자동으로 계산되어 설정됩니다.

**이미지 쉐이딩**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image919.jpeg)음영 효과가 적용된 이미지를 확인하려면 \[Shaded\] 버튼을 클릭하십시오.

**Fig. A.13** Unshaded (left) and Shaded Image (right) Difference.

## 부록B: 3D 셉 수식

## B.1 동기와 배경

세팔로메트릭 프로그램의 주요 목적은 정의된 함수(거리, 각도 등)에 따라 정확한 분석 결과를 제공하는 것입니다. 그러나 기존 프로그램에서는 새로운 분석을 추가하거나 수정하는 데 어려움이 있었습니다.

예를 들어, “측정 D는 시상면에 투영된 A점과 B점과 C점 사이의 중간점 간의 거리이다”와 같은 복잡하고 긴 정의를 이해해야 했습니다. 이러한 함수들이 수식(formula)으로 표현된다면, 사용자는 각 측정값의 의미를 보다 쉽게 이해할 수 있습니다.

예를 들어 위의 설명은 “distance (proj\[A\], sagittal), mid(\[B\], \[C\])”와 같이 표현할 수 있습니다. 또한 선(line)과 평면(plane)도 수식으로 정의할 수 있습니다. FZ 선은 “line(\[R FZP\], \[L FZP\])”, NFZ 평면은 “plane(\[N\], \[R FZP\], \[L FZP\])”으로 표현됩니다.

분석은 크게 두 가지로 구분됩니다.

첫 번째는 랜드마크(landmarks), 두 번째는 수식(formulas)입니다. 이때 수식은 참조(reference)와 측정(measurement)을 의미합니다.

참조는 재사용 가능한 요소를 의미하며, 측정은 분석 결과로 표시되는 요소를 의미합니다.

사용자는 \[Reference\] 탭에서 선과 평면을 정의할 수 있으며, 이는 이후 측정에 활용할 수 있습니다.

현재 기본 분석으로 “Dr. Cho’s Analysis”를 제공하며, 모든 측정값은 수식 형태로 표현됩니다. 또한 사용자는 본 부록에서 제공되는 설명을 참고하여 새로운 분석 수식을 추가하거나 기존 수식을 수정할 수 있습니다..

## B.2 예제

수식(formula)에 대한 이해를 돕기 위해, “Dr. Cho’s Analysis”의 예시 및 설명을 참조하시기 바랍니다.

(모든 랜드마크 포인트가 3D 볼륨 이미지에 배치된 것으로 가정합니다.) 수식에 대한 보다 정확한 정의 및 상세한 설명은 다음 섹션의 Appendix B.3 Syntax Details를 참조하시기 바랍니다.

**FZ line: line(\[R FZP\], \[L FZP\])**

R FZP와 L FZP를 지나는 직선

**R NFZ line: line(proj(\[N\], sagittal), proj(\[R FZP\], sagittal))**

시상면(sagittal plane)에 투영된 N점과 R FZP점을 지나는 직선

**NFZ plane: plane(\[R FZP\], \[L FZP\], \[N\])**

R FZP, L FZP, N점을 지나는 평면

**Midsagittal plane: plane(\[N\], \[NFZ plane\], frontal)**

N점을 지나며 NFZ 평면과 전두면(frontal plane)에 수직인 평면

**Occlusal plane: plane(mid(\[R U1CP\], \[R L1CP\]), mid(\[R U6CP\], \[R L6CP\]), mid(\[L U6CP\], \[L L6CP\]))**

R U1CP와 R L1CP의 중간점, R U6CP와 R L6CP의 중간점, L U6CP와 L L6CP의 중간점을 지나는 평면

**R Maxillary Oblique plane: rotate(\[MxS plane\], line(\[ANS\], vector(0, 0, 1)), 45)**

MxS 평면을 ANS의 수직 방향 기준으로 45도 회전한 평면

**A(y): \[A\](y)**

랜드마크 A의 Y 좌표값

**B(y) – A(y): \[B\](y) - \[A\](y)**

B의 Y값과 A의 Y값의 차이

**SNA: angle(proj(\[Sella\], sagittal), proj(\[N\], sagittal), proj(\[A\], sagittal))**

시상면에 투영된 Sella, N, A 점으로 이루어진 각도

(proj(\[N\], sagittal)은 각도를 측정하는 기준점)

**MxBW:distance(proj(\[R KRP\], \[MxF plane\]), proj(\[L KRP\], \[MxF plane\]))**

MxF 평면에 투영된 R KRP와 L KRP 간의 거리

**Mx / CB WR : \[MxBW\] / \[CBW\]**

MxBW 값과 CBW 값의 비율

**R U1VD: distance(\[R U1CP\], \[Maxillary plane\])**

R U1CP와 상악 평면(Maxillary plane) 간의 거리

**R L6SP : diff(\[Pog\](y), \[R L6CP\](y))**

Pog의 Y값과 R L6CP의 Y값 차이

(Abs(Pog - R L6CP)와 동일한 결과를 나타냄)

## B.3 문법 상세

본 문법은 가독성을 높이기 위해 최적화되어 있으며, 초보 사용자도 수식을 쉽게 이해할 수 있도록 하는 데 목적이 있습니다.

#### 참조

괄호로 묶인 항목은 이미 정의된 랜드마크(Landmark), 참조(Reference) 또는 측정(Measurement)을 의미합니다.

따라서 해당 이름을 괄호 안에 입력하여 사용할 수 있습니다.

\[name\]

예를 들어 랜드마크가 N, A, B로 정의된 경우,

C 선(line)은 다음과 같이 \[Reference\]에 추가할 수 있습니다.

**line(\[N\], \[A\])**

또한 측정값은 다음과 같은 수식으로 정의할 수 있습니다.

**distance(\[B\], \[C line\])**

위 수식은 다음 수식과 동일한 의미를 갖습니다.

**distance(\[B\], line(\[N\], \[A\]))**

#### 랜드마크의 정의

랜드마크는 3D 환경에서 정의된 이름을 가진 점(point)을 의미합니다. 사용자는 이름을 지정하여 랜드마크를 정의할 수 있으며, 두 점 사이의 중간점이나 회전된 점도 정의할 수 있습니다.

**mid(landmark, landmark)**

두 랜드마크 사이의 중간점

**proj(landmark, line)**

특정 직선에 투영된 새로운 랜드마크

**proj(landmark, plane)**

특정 평면에 투영된 새로운 랜드마크

**rotate(landmark, line, angle)**

특정 직선을 기준으로 각도만큼 회전된 랜드마크

**intersect(line, line)**

두 직선의 교차점

예시:

**mid(\[N\], \[A\])**

N과 A 사이의 중간점

**mid(mid(\[N\], \[A\]), \[B\])**

N과 A의 중간점과 B 사이의 중간점

**proj(\[N\], \[A line\])**

A 선에 투영된 N 점

**proj(\[N\], \[A plane\])**

A 평면에 투영된 N 점

**proj(mid(\[N\], \[A\]), \[A line\])**

N과 A의 중간점을 A 선에 투영한 점

**rotate(\[N\], \[A-vertical\], -45)**

A의 수직선(A-vertical)을 기준으로 N 점을 -45도 회전한 점

#### 선 정의

선(Line)은 일반적으로 3D 공간에서 두 점을 지나는 직선으로 정의됩니다. 그러나 3D Ceph 모듈에서 사용되는 선은 방향(direction)을 포함합니다. 이는 어떤 각도가 계산되는지를 보다 정확하게 표현하기 위함입니다. 선은 다양한 방법으로 정의할 수 있으며, 두 개의 랜드마크를 지나는 선이나 두 개의 평면을 지나는 선으로 정의할 수 있습니다.

**line(landmark, landmark)**

두 랜드마크를 지나는 선 (방향은 첫 번째 랜드마크에서 두 번째 랜드마크 방향으로 설정됨)

**line(plane, plane)**

두 평면을 지나는 선(방향은 임의로 설정됨)

**line(landmark, vector)**

하나의 점을 지나며 벡터 방향으로 정의되는 선

**proj(line, plane)**

평면에 투영된 선(방향은 해당 평면의 방향을 따름)

**rotate(line, line, angle)**

하나의 선을 기준으로 다른 선을 특정 각도만큼 회전시킨 선 (방향은 두 번째 선의 방향을 따름)

**! Line**

반대 방향의 선

예시:

**line(\[N\], \[A\])**

N과 A를 지나는 선

**! line(\[N\], \[A\])**

A에서 N 방향으로 정의된 선

**line(\[A plane\], \[B plane\])**

A 평면과 B 평면을 지나는 선

**proj(line(\[N\], \[A\]), \[C plane\])**

N과 A를 지나는 선을 C 평면에 투영한 선

**rotate(\[B line\], \[A-vertical\], 23.2)**

A-vertical 선을 기준으로 B 선을 23.2도 회전한 선

#### 평면 정의

평면은 평면 상의 한 점과 이에 수직인 벡터(perpendicular vector)로 정의됩니다. 평면은 다양한 방식으로 정의할 수 있습니다.

**plane(landmark, landmark, landmark)**

세 개의 랜드마크를 지나는 평면

**plane(landmark, plane, plane)**

하나의 랜드마크와 두 개의 평면을 포함하는 평면

**plane(landmark, landmark, plane)**

두 개의 랜드마크와 하나의 평면을 포함하는 평면

**plane(landmark, landmark, line)**

두 개의 랜드마크를 지나며 하나의 직선과 평행한 평면

**plane(landmark, plane)**

하나의 랜드마크를 지나며 하나의 평면과 평행한 평면

**rotate(plane, line, angle)**

특정 직선을 기준으로 일정 각도만큼 회전된 평면

**axial 또는 horizontal**

(0, 0, 0)을 지나며 수직 벡터가 (0, 0, 1)인 평면

**sagittal**

(0, 0, 0)을 지나며 수직 벡터가 (0, 1, 0)인 평면

**coronal 또는 frontal**

(0, 0, 0)을 지나며 수직 벡터가 (1, 0, 0)인 평면

예시:

**plane(\[N\], \[A\], \[B\])**

N, A, B를 지나는 평면

**rotate(\[A plane\], \[B-vertical\], 90)**

B-vertical 선을 기준으로 A 평면을 90도 회전한 평면

**plane(\[A\], axial)**

A 점을 지나며 축면(axial plane)과 평행한 평면.

#### 벡터 정의

벡터는 3D 공간에서 방향과 크기를 나타내는 요소입니다. 벡터는 다음과 같이 정의할 수 있습니다.

**vector(x, y, z)**

x, y, z 방향 성분을 가지는 벡터(x, y, z는 수치값으로 표현됨)

**vector(line)**

특정 직선의 방향을 따르는 벡터

**vector(plane)**

특정 평면의 법선 벡터(normal vector)

예시:

**vector(23, -45.2, 0)**

(0, 0, 0)에서 (23, -45.2, 0)으로 향하는 벡터

#### 거리

거리는 분석 결과 계산 시 가장 일반적으로 사용되는 측정값입니다. 두 점 간의 거리뿐만 아니라 특정 랜드마크의 좌표값(z 값 등)을 나타낼 수 있습니다. 정의는 다음과 같습니다.

**distance(landmark, landmark)**

두 랜드마크 간의 거리

**distance(landmark, line)**

랜드마크와 직선 사이의 최단 거리

**distance(landmark, plane)**

랜드마크와 평면 사이의 최단 거리

**landmark(x)**

랜드마크의 x 좌표값

**landmark(y)**

랜드마크의 y 좌표값

**landmark(z)**

랜드마크의 z 좌표값

예시:

**distance(\[N\], \[A\])**

N과 A 사이의 거리

**distance(\[N\], line(\[A\], \[B\]))**

N과 A-B 직선 간의 최단 거리

**distance(\[A\], axial)**

A 점과 축면(axial plane) 간의 거리

**\[A\](x)**

A 점의 x 좌표값

**proj(\[A\], sagittal)(y)**

시상면에 투영된 A 점의 y 좌표값:

#### 각도

각도는 분석에서 자주 사용되는 또 다른 측정값입니다. 사용자는 두 직선 간의 각도 또는 세 점 간의 각도를 계산할 수 있습니다. 각도는 두 직선의 방향에 의해 정의되므로, 원하는 각도를 계산하기 위해 반대 방향의 선(!line)을 사용할 수 있습니다.

**angle(line, line)**

두 직선 간의 각도

**angle(line, plane)**

직선과 평면 간의 각도

**angle(landmark, landmark, landmark)**

세 점 간의 각도 (가운데 랜드마크가 각도 계산의 기준점이 됨)

> ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image924.png)
>
> **Fig. B.1** Angle measurement:

예시:

**angle(\[A line\], \[B line\])**

A 선과 B 선 간의 각도

**angle(\[A line\], \![B line\])**

A 선과 B 선의 반대 방향 각도

**angle(\[A line\], frontal)**

A 선과 전두면(frontal plane) 간의 각도

**angle(\[A\], \[B\], \[C\])**

A-B 선과 B-C 선 사이의 각도

#### 비율

비율은 두 값 간의 비를 의미하며, 거리 또는 각도의 비율을 나타냅니다.

**distance / distance**

두 거리 간의 비율

**angle / angle**

두 각도 간의 비율

예시:

**distance(\[A\], \[B\]) / distance(\[B\], \[C\])**

A–B 거리와 B–C 거리 간의 비율

**\[A Angle\] / \[B Angle\]**

A 각도와 B 각도의 비율.

#### 연산자

사용자는 두 점 간의 거리 계산뿐만 아니라, 절댓값, 합 또는 차이 등 다양한 연산을 수행할 수 있습니다. 정의는 다음과 같습니다.

**distance + distance**

두 거리의 합

**distance – distance**

두 거리의 차이

**abs(value)**

거리, 각도 또는 비율의 절댓값

**diff(value, value)**

두 값 간의 절대 차이값

**-value**

값의 부호를 반대로 변환한 값 (예: +는 –로, –는 +로 표시됨)

예시:

**distance(\[A\], \[B\]) + distance(\[A\], \[C\])**

A–B 거리와 A–C 거리의 합

**abs(distance(\[A\], \[B\]) – distance(\[A\], \[C\]))**

A–B 거리와 A–C 거리의 절대 차이값

**diff(distance(\[A\], \[B\]), distance(\[A\], \[C\]))**

A–B 거리와 A–C 거리의 절대 차이값

**-distance(\[A\], \[B\])**

A–B 거리를 음수 값으로 표현

**\**

## 부록 C: 2D 셉 수식

## C.1 배경

2D 분석은 3D 분석과 달리 랜드마크, 선, 평면(x, y, z)을 사용하는 대신 (x, y) 좌표만을 사용하여 분석을 수행합니다. 따라서 2D 분석에서는 랜드마크와 선(Line)만 사용됩니다. 벡터(Vector)는 정의 및 활용이 가능하지만, 2차원 환경에서는 독립적으로 표현할 수 없으므로 별도로 정의하여 사용하는 데에는 제한이 있습니다.

## C.2 문법 상세

본 문법은 가독성을 향상시키기 위해 최적화되어 있으며, 초보 사용자도 수식을 쉽게 학습하고 측정값의 의미를 빠르게 이해할 수 있도록 설계되었습니다.

#### 참조

괄호로 묶인 항목은 이미 정의된 랜드마크(Landmark), 참조(Reference), 또는 측정값(Measurement)을 의미합니다. 따라서 해당 이름을 괄호 안에 입력하여 사용할 수 있습니다..

**\[name\]**

랜드마크가 N, A, B로 정의된 경우, C 선은 다음과 같이 정의할 수 있습니다

**line(\[N\], \[A\])**

측정값은 다음과 같이 정의할 수 있습니다

**distance(\[B\], \[C line\])**

위 수식은 다음과 동일한 의미를 가집니다. distance (\[B\], line (\[N\], \[A\]))

#### Defining landmarks랜드마크 정의

랜드마크는 2D 공간에서 정의된 이름을 가지는 점(point)을 의미합니다. 사용자는 이름을 지정하여 랜드마크를 정의할 수 있으며, 중간점 또는 회전된 점도 정의할 수 있습니다..

**point(x, y)**

(x, y) 좌표로 정의된 새로운 랜드마크

**mid(landmark, landmark)**

두 랜드마크 사이의 중간점

**proj (landmark, line)**

직선에 투영된 새로운 랜드마크

**rotate(landmark, landmark, angle)**

특정 기준점에 대해 각도만큼 회전된 랜드마크

**intersect(line, line)**

두 직선의 교차점

예제:

**mid(\[N\], \[A\])**

N과 A 사이의 중간점

**mid(mid(\[N\], \[A\]), \[B\])**

N–A의 중간점과 B 사이의 중간점

**proj(\[N\], \[A line\])**

A 선에 투영된 N 점

**proj(mid(\[N\], \[A\]), \[A line\])**

N과 A의 중간점을 A 선에 투영한 점

**rotate(\[N\], \[A-vertical\], -45)**

A의 수직선을 기준으로 N 점을 -45도 회전한 점

#### Defining lines

선은 2D 공간에서 두 점을 지나는 직선으로 정의됩니다. 3D Ceph와 마찬가지로, 각도 계산의 정확성을 위해 방향(direction)을 포함합니다.

**line(landmark, landmark)**

두 랜드마크를 지나는 선 (방향: 첫 번째 → 두 번째 랜드마크)

**line(landmark, vector)**

특정 점을 지나며 벡터 방향을 따르는 선

**rotate(line, landmark, angle)**

특정 점을 기준으로 회전된 새로운 선 (방향은 유지됨)

**!line**

반대 방향의 선

**X axis**

(0, 0)을 지나며 (1, 0) 방향의 선

**Y axis**

(0, 0)을 지나며 (0, 1) 방향의 선

예시

**line(\[N\], \[A\])**

N과 A를 지나는 선

**!line(\[N\], \[A\])**

A에서 N 방향의 선

**rotate(\[B line\], \[A\], 23.2)**

A 점을 기준으로 B 선을 23.2도 회전한 선

#### 벡터 정의

벡터는 2D 공간에서 방향과 크기를 나타냅니다.

**vector(x, y)**

x, y 방향 성분을 가지는 벡터

**vector(line)**

특정 직선의 방향을 따르는 벡터

예시

**vector(23, -45.2)**

(0, 0)에서 (23, -45.2)로 향하는 벡터

#### 거리

거리는 분석에서 가장 일반적으로 사용되는 측정값으로, 두 점 간의 거리를 나타냅니다.

**distance(landmark, landmark)**

두 점 간 거리

**distance(landmark, line, left)**

점과 직선 간 거리 (점이 직선의 좌측에 위치하면 양수, 우측이면 음수)

**distance(landmark, line, right)**

점과 직선 간 거리 (점이 직선의 우측에 위치하면 양수, 좌측이면 음수)

**distance(landmark, line)**

점과 직선 간 최단 거리

**landmark(x) / landmark(y)**

랜드마크의 좌표값

예시

**distance(\[N\], \[A\])**

N과 A 간 거리

**distance(\[N\], line(\[A\], \[B\]))**

N과 A-B 선 간 최단 거리

**\[A\](x)**

A 점의 x 좌표값

**proj(\[A\], sagittal)(y)**

시상면에 투영된 A 점의 y 좌표값

#### 각도

각도는 분석에서 자주 사용되는 측정값으로, 두 직선 또는 세 점 간의 각도를 계산할 수 있습니다.

각도는 직선의 방향에 따라 정의되므로, 원하는 각도를 계산하기 위해 반대 방향(!line)을 사용할 수 있습니다.

**angle(line, line)**

두 직선 간 각도

**angle(landmark, landmark, landmark)**

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image926.png)세 점 간 각도 (가운데 점이 기준점)

**Fig. C.1** Angle measurement

예시:

**angle(\[A line\], \[B line\])**

A 선과 B 선 간의 각도

**angle(\[A line\], ! \[B line\])**

A 선과 B 선의 반대 방향 각도

**angle(\[A\], \[B\], \[C\])**

A–B 선과 B–C 선 사이의 각도

#### 비율

비율은 값 간의 비를 의미하며, 거리 또는 각도의 비율을 나타냅니다.

**distance / distance**

두 거리 간의 비율

**angle / angle**

두 각도 간의 비율

예시

**distance(\[A\], \[B\]) / distance(\[B\], \[C\])**

A–B와 B–C 거리 간의 비율

**\[A Angle\] / \[B Angle\]**

A 각도와 B 각도의 비율

#### 연산자

사용자는 두 점 간 거리 계산뿐만 아니라 절댓값, 합, 차이 등 다양한 연산을 수행할 수 있습니다.

**distance + distance**

두 거리의 합

**distance – distance**

두 거리의 차이

**landmark + landmark**

두 랜드마크 좌표값의 합

**landmark – landmark**

두 랜드마크 좌표값의 차이

**landmark \* value**

랜드마크 좌표값에 상수를 곱한 값

**landmark / value**

랜드마크 좌표값을 상수로 나눈 값 (0이 아닌 값)

**abs(value)**

거리, 각도 또는 비율의 절댓값

**diff(value, value)**

두 값 간의 절대 차이값

**-value**

값의 부호를 반대로 변환한 값

(예: +는 –, –는 +로 변환)

예시:

**distance(\[A\], \[B\]) + distance(\[A\], \[C\])**

A–B 거리와 A–C 거리의 합

**abs(distance(\[A\], \[B\]) – distance(\[A\], \[C\]))**

A–B와 A–C 거리 간의 절대 차이값

**diff(distance(\[A\], \[B\]), distance(\[A\], \[C\]))**

A–B와 A–C 거리 간의 절대 차이값

**-distance(\[A\], \[B\])**

A–B 거리를 음수 값으로 표현

**\[A\] + \[B\]**

A와 B의 좌표값을 더하여 생성된 새로운 랜드마크

#### 비율

비율은 값 간의 비를 의미하며, 거리 또는 각도의 비율을 나타냅니다.

**distance / distance**

두 거리 간의 비율

**angle / angle**

두 각도 간의 비율

예시

**distance(\[A\], \[B\]) / distance(\[B\], \[C\])**

A–B 거리와 B–C 거리 간의 비율

**\[A Angle\] / \[B Angle\]**

A 각도와 B 각도의 비율

> Appendix D: Uninstalling OnDemand3D™

부록D: OnDemand3D™ 제거

업데이트하는 경우, 기존 버전을 먼저 제거한 후 진행하는 것을 권장합니다. 특히 소프트웨어 언어 변경 등과 같이 재설치가 필요한 경우에는 아래 제거 절차를 참고하시기 바랍니다..

**\| 1 \|** 소프트웨어가 실행 중인 경우, 먼저 프로그램을 종료하십시오.

**\| 2 \|** \[Configure OnDemand3D Application\]을 실행한 후 \[MasterDB\] 폴더 경로를 확인하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image928.png)**Fig. D.1** Select to start the un-installation process

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image929.jpeg)**\| Last step \|** 대기 후 확인하십시오.

**Fig. D.2** The process should take less than a minute

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)

> Appendix E :Data Back Up And Restoration

부록E: 데이터백업 및 복원

## E.1 Data Backup데이터 백업

데이터 손실 및 손상을 방지하기 위해 환자 데이터를 정기적으로 백업할 것을 권장합니다. 사용자는 필요 시 언제든지 수동으로 데이터를 백업할 수 있습니다. 데이터 백업을 수행하려면 아래 절차를 따르십시오

**\| 1 \|** \[Start\] 메뉴 → \[All Programs\] → \[OnDemand3D Application\] → \[Configure OnDemand3D Application\]으로 이동하십시오.

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image928.png)

**Fig. E.1** \[Configure OnDemand3D Application\] in the \[Start\] menu

**\| Step 2 \|** \[Configure OnDemand3D Application\]\*\*을 실행한 후 \[MasterDB\] 폴더 경로를 확인하십시오

![텍스트, 스크린샷, 모니터, 화면이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image930.png)**Fig. E.2** \[MasterDB\] folder path

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image931.jpeg)**\| 3 \|** 컴퓨터에서 \[MasterDB\] 위치를 확인하십시오.

**Fig. E.3** \[MasterDB\] location on the workstation

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image21.png)**\| 4 \|** 환자 데이터가 저장된 Master DB 폴더를 새로운 위치에 복사하여 백업을 수행하십시오.

## E.2 데이터 복구

기존 \[MasterDB\] 경로를 새로운 위치로 변경하거나 백업 데이터를 복원하려면 다음 절차를 따르십시오.

**\| 1 \|** \[Start\] → \[All Programs\] → \[OnDemand3D Application\] → \[Configure OnDemand3D Application\]을 실행하십시오.

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image932.png)**\| 2 \|** \[MasterDB\] 폴더의 새로운 위치를 선택하려면 해당 버튼을 클릭한 후 원하는 경로를 지정하십시오. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image933.png)

**Fig. E.4** Choose location for \[MasterDB\] folder

![텍스트이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image934.png)**\[ 3 \|** \[Yes\]를 선택하여 새로운 데이터베이스 생성 여부를 확인하십시오.

**Fig. E.5** OnDemand3DApp info dialog

![텍스트, 스크린샷, 모니터, 화면이(가) 표시된 사진 자동 생성된 설명](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image935.png)

**Fig. E.6** New \[MasterDB\] folder path

![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image936.png)

Appendix F : Troubleshooting & Contact Us

부록 F: 문제 해결 및 문의

## F.1 자주 묻는 질문

**Q1. OnDemand3D™와 Leaf Implant 라이브러리를 설치하였으나 정상적으로 설치되지 않습니다.**

A1. OnDemand3D™를 정상적으로 설치하려면 컴퓨터에 관리자(Admin) 권한으로 로그인되어 있어야 합니다. 설치 관련 문제가 지속될 경우, OnDemand3D™ 버전을 확인한 후 지역 대리점 또는 Cybermed Inc.에 문의하시기 바랍니다.

**Q2. 설치 후 프로그램 실행 시 “Can’t Read the User Information Database” 메시지가 나타나며 실행되지 않습니다.**

A2. 해당 오류는 관리자 권한으로 로그인되어 있지 않아 사용자 데이터베이스를 읽지 못하는 경우 발생합니다. 관리자 계정으로 로그인한 후 다시 실행하십시오.

**Q3. 이전에는 정상적으로 작동하던 OnDemand3D™가 현재 작동하지 않습니다.**

A3. OnDemand3D™는 사용 권한 확인을 위해 HASP 키(동글)를 사용합니다. HASP 키가 정상적으로 연결되어 있는지 확인하십시오.

**Q4. 일부 버튼이 화면에 표시되지 않거나 잘립니다.**

A4. 모니터 해상도가 권장 해상도(1920 × 1024)보다 낮게 설정된 경우 발생할 수 있습니다. 해상도를 권장 수준으로 설정하거나, 컴퓨터 설정에서 글꼴 크기를 조정하여 모든 버튼이 표시되도록 하십시오. 글꼴 크기 변경은 소프트웨어 기능에는 영향을 주지 않습니다.

추가 FAQ 및 해결 방법은 공식 웹사이트를 참고하시기 바랍니다. (www.ondemand3d.com)

## F.2 문의

문제 발생 또는 문의 사항이 있는 경우, 보다 신속하고 정확한 지원을 위해 다음 절차를 따르십시오.

**\| 1 \|** 문제 상황을 스크린샷 또는 가능한 모든 방법으로 기록하십시오. 특히 오류 메시지 또는 로그 파일을 반드시 포함하십시오.

**\| 2 \|** OnDemand3D™ 화면 좌측 하단의 아이콘을 클릭하여 버전 정보를 확인하십시오. 가능한 경우 \[Information\] 창을 캡처하여 이메일에 첨부하십시오. 불가능한 경우, 다음 정보를 함께 전달하십시오. ![](D:\Downloads\Data\OnDemand3D_Manual\testRelease\static\img\media/media/image937.png)

사용 중인 버전 정보, 사용 환경(네트워크 / 단일 워크스테이션), 운영체제(예: Windows 10 Professional 64-bit, English), 라이선스 정보(동글 또는 시리얼 키 등)

**\| 3 \|** 가능한 경우, 다른 데이터 또는 다른 작업 환경에서 동일 문제가 재현되는지 확인하십시오.

**\| 4 \|** 위 정보를 포함하여 상세한 문제 발생 과정을 설명한 후, 공식 웹사이트에 기재된 이메일로 문의하십시오. 사용자가 제공하는 정보가 많을수록 보다 신속한 문제 해결이 가능합니다.

## 부록 G: 단축키

## G.1 일반

이미지 창에서의 키 조작

[TABLE]

파인 튜닝에서 키 조작

[TABLE]

## G.2 데이터베이스 관리 모듈

환자 스터디에서의 키 조작

[TABLE]

## G.3 3D & 덴탈 모듈

MPR창에서의 키 조작

[TABLE]

> Appendix G : Shotrcut Keys

이미지 창에서의 마우스 왼쪽 버튼 조작

[TABLE]

이미지 창에서의 마우스 오른쪽 버튼 조작

[TABLE]

이미지 창에서의 마우스 가운데 버튼 조작

[TABLE]

## 

## G.4 Report리포트

리포트에서 키 조작

[TABLE]

## 부록 H: 소프트웨어 라이선스 사용 및 정책

## H.1 신규 라이선스 소개

OnDemand3D™ 버전 1.0.10.10470부터 라이선스 지원 및 정책이 변경되어,

동일한 기술을 기반으로 한 하드웨어 동글 드라이버리스 라이선스(HL) 및 \*\*소프트웨어 라이선스(SL)\*\*가 적용됩니다.

Flexera 라이선스는 해당 버전 이후 더 이상 지원되지 않습니다.

하드웨어 동글 드라이버리스 라이선스(HL)

2019년 이후 빈번해진 Windows 업데이트로 인한 드라이버 호환성 문제를 해결하기 위해 도입되었습니다. 기존 HASP 키와 동일한 기술을 사용하되, 별도의 드라이버 설치 없이 사용할 수 있으며,

Windows 업데이트에 영향을 받지 않아 보다 안정적이고 신뢰성이 높은 환경을 제공합니다.

소프트웨어 라이선스(SL)

동글과 동일한 기술을 기반으로 하며, c2v 파일을 이용하여 라이선스를 인식하고 소프트웨어를 실행합니다. HL과 동일하게 드라이버 설치가 필요 없으며, 동글 분실에 대한 우려 없이 편리하게 사용할 수 있습니다**.**

## H.2 라이선스 정책

본 계약에 따른 권리는 각 국가의 소비자 보호 법령에 의해 부여되는 권리와 별도로 적용됩니다.

1\. 정의(Definitions)

1.1 기밀 정보(Confidential Information) 다음에 해당하는 정보를 의미합니다.

A.본질적으로 기밀인 정보

B. Cybermed Inc.가 서면으로 기밀로 지정한 정보

C. 사용자에게 기밀로 인지되는 정보

D. Cybermed Inc.의 지식재산권과 관련된 정보

영구 라이선스(Perpetual License): 라이선스 조건을 준수하는 한, OnDemand3D™를 지속적으로 사용할 수 있는 라이선스

1.2 지식재산권저작권, 상표권, 특허, 영업비밀 등 모든 지적 활동에서 발생하는 권리를 의미합니다.

1.3 최종 사용자(End User)는 OnDemand3D™를 사용하는 모든 사용자을 의미합니다.

2\. 라이선스 의무

2.1 소프트웨어 사용 시 본 라이선스 정책에 동의한 것으로 간주됩니다. 정책을 준수하지 않을 경우, 라이선스 취소 또는 추가 라이선스 제공이 제한될 수 있습니다.

2.2 소프트웨어는 치과 진단, 수술 계획 및 연구 목적에 한하여 사용하여야 하며, 재컴파일, 복제 또는 보호된 데이터의 무단 사용은 금지됩니다.

3\. 지식재산권

3.1 OnDemand3D™에 대한 모든 지식재산권은 Cybermed Inc.에 있으며, 사용자는 소유권을 취득하지 않습니다.

4\. 책임의 제한

4.1 Cybermed Inc.는 소프트웨어 사용으로 인해 발생하는 손해에 대해 책임을 지지 않으며, 사용자는 이에 대한 모든 책임에서 Cybermed Inc.를 면책합니다.

5\. 기밀 유지

5.1 어느 일방도 본 계약 조건에 따른 경우를 제외하고, 상대방의 기밀 정보를 제3자에게 사용, 공개 또는 제공할 수 없습니다.

5.2 각 당사자는 상대방의 기밀 정보를 안전하게 보호하고 비밀로 유지하여야 하며, 다음의 경우에 한하여 예외적으로 공개할 수 있습니다.

A. 법률, 사법기관, 입법기관 또는 정부기관의 요구에 따라 공개가 필요한 경우

B. 상대방의 사전 서면 승인을 받은 경우(단, 해당 승인에서 정한 범위 및 조건에 따름)

5.3 본 조항은 계약 종료 이후에도 유효합니다.

6\. 면책 조항

6.1 관련 법령이 허용하는 범위 내에서, Cybermed Inc.는 자산(Asset)의 사용과 관련하여 발생하는 모든 손실 또는 손해(과실에 의한 경우 포함)에 대해, 직·간접 여부를 불문하고 최종 사용자 또는 제3자에게 어떠한 책임도 지지 않습니다.

6.2 해당 자산은 “현 상태(as is)”로 제공됩니다.

6.3 Cybermed Inc.는 자산 또는 그 일부의 사용과 관련하여 최종 사용자 또는 기타 제3자가 입은 어떠한 손실, 손해 또는 상해에 대해서도 책임을 지지 않습니다.

6.4 본 계약의 어떠한 내용에도 불구하고, Cybermed Inc.는 자산이 최종 사용자의 프로그램과 결합, 수정, 운영 또는 사용됨으로 인해 발생하는 어떠한 청구, 손해 또는 손실에 대해서도 책임을 지지 않습니다.

6.5 Cybermed Inc.는 자산이 특정 환경에서 정상적으로 작동함을 보증하지 않습니다.

6.6 최종 사용자는 다음 사항을 인지하고 동의합니다.

A. 해당 자산은 특정 사용자 또는 특정 요구사항을 충족하기 위해 제작된 것이 아닙니다.

B. 따라서 자산이 개별 요구사항을 충족하는지 여부를 확인하는 책임은 전적으로 최종 사용자에게 있습니다.

6.7 관련 법령이 허용하는 범위 내에서, Cybermed Inc.는 상품성 또는 특정 목적에의 적합성에 대한 묵시적 보증을 포함하여, 명시적 또는 묵시적 어떠한 보증이나 조건도 제공하지 않습니다.

7\. 권리 포기

7.1 권리 행사 지연 또는 미행사는 해당 권리 포기로 간주되지 않습니다.

8\. 준거법

8.1 본 계약은 대한민국 법률에 따르며, 대한민국 법원의 관할을 받습니다.

9\. 계약 종료

9.1 본 계약 및 이에 따라 부여된 라이선스는 개시일(Commencement Date)부터 효력이 발생하며,

Cybermed Inc.가 다음 각 호의 사유에 해당하는 경우를 제외하고 계약 기간 동안 유효합니다.

A. 최종 사용자가 본 라이선스 계약의 조건을 위반하고, Cybermed Inc.의 통지 후 7일 이내에 해당 위반을 합리적으로 만족할 수준으로 시정하지 않은 경우

B. 최종 사용자가 지급불능 상태가 되거나, 파산, 회생, 해산 등의 절차를 개시하거나 개시된 경우, 또는 채권자를 위한 재산 양도를 수행한 경우

C. 최종 사용자가 본 계약의 제3조 또는 제5조를 위반한 경우

9.2 본 조항에 따른 계약 종료는 Cybermed Inc.가 보유한 기타 권리 또는 구제 수단에 영향을 미치지 않습니다.

10\. 라이선스 비용

10.1 본 라이선스 계약에 따라 부여되는 라이선스의 대가로, 최종 사용자는 Cybermed Inc. 또는 공식 파트너와 협의된 라이선스 비용을 지급하여야 합니다. 본 계약은 최종 사용자가 라이선스를 사용하기 시작하는 시점부터 즉시 효력이 발생합니다.

10.2 본 계약에 따라 최종 사용자가 Cybermed Inc.에 지급하여야 하는 라이선스 비용 및 기타 금액에는 국내외 모든 세금이 포함되어 있지 않습니다. 해당 세금이 적용되는 경우, 별도로 청구되며 최종 사용자는 청구일로부터 30일 이내에 이를 지급하여야 합니다.

## H.3 라이선스 유형 및 이전

**라이선스 유형**

영구 라이선스(Perpetual License)

정책 준수 시 지속적으로 사용 가능 (HL, SL 지원)

기간제 라이선스(Time License)

지정된 기간 동안 사용 가능 (HL, SL 지원, SL 권장)

클라우드 라이선스(Cloud License)

(추후 제공 예정, 인터넷 연결 필요)

**라이선스 이동**

PC 교체 또는 장애 발생 시 라이선스를 다른 PC로 이전할 수 있으며, 웹사이트 고객지원 메일로 문의하여 지원을 받을 수 있습니다.

PC의 갑작스러운 고장 또는 오작동으로 인해 라이선스를 교체해야 하는 경우, Cybermed Inc.는 PC 교체를 증빙할 수 있는 공식 문서와 고장난 PC의 사진 제출을 요구할 수 있습니다. 이 경우, Cybermed Inc.는 5년 동안 최대 1회에 한하여 추가 비용 없이 라이선스를 교체할 수 있습니다

.

다만, 무상 교체 이전에 사용되던 라이선스가 계속 사용되는 경우, Cybermed Inc.는 기존 라이선스와 교체된 라이선스를 모두 비활성화할 수 있습니다. 또한, 라이선스의 불법 사용이 확인될 경우 국제 법규에 따라 소프트웨어 가격의 최대 3배에 해당하는 벌금(최대 USD 100,000) 및 소송 비용이 부과될 수 있습니다..

> APPENDIX I: Auto Update Policy

부록 I: 자동 업데이트 정책

**Authorized software and activation:** **소프트웨어 인증 및 활성화**

Auto Update 기능을 통해 알려진 오류 수정 사항이 배포되므로, 자동 업데이트 사용을 강력히 권장합니다. 이미 Auto Update를 통해 해결된 오류와 관련된 문제의 경우, 시스템에 등록되지 않은 사용자는 Cybermed Inc.로부터 직접적인 원격 지원 서비스를 제공받을 수 없습니다. 본 기능은 다음 조건을 충족하는 경우에 한하여 사용이 가능합니다.

정식 라이선스를 보유한 경우

시스템에 등록된 사용자일 경우

정품 라이선스 키 또는 기타 승인된 방법으로 소프트웨어가 정상적으로 활성화된 경우

Windows에 로그인하면, 소프트웨어는 자동으로 Cybermed Inc.에 접속하여 특정 장치와의 연동 여부를 확인합니다. 이후 업데이트 진행 여부를 사용자에게 확인하며, Auto Update를 통해 제공되므로 업데이트 진행을 권장합니다.

**개인정보**

Auto Update 사용에 동의함으로써, 사용자는 Cybermed Inc.의 개인정보 처리에 동의한 것으로 간주됩니다. 수집된 모든 개인정보는 개인 정보로서 안전하게 관리되며, 별도의 동의가 없는 한 제3자에게 제공되거나 공개되지 않습니다.

**수집 및 이용 목적**

수집된 개인정보는 내부 목적에 한하여 사용됩니다. Auto Update 사용에 동의함으로써, 사용자는 다음 사항에 동의합니다.

Cybermed Inc.의 제품 개발, 마케팅 및 기타 내부 활용

고객 문의 처리 및 분쟁 해결

법적 의무 이행

**수집 항목**

개인 식별 정보: 이름, 이메일, 전화번호 등

사용 경험, 기능 요구사항 등 사용자 이용 관련 정보

**보유 및 이용 기간**

개인정보는 Auto Update 사용 동의 시점부터 수집 및 이용되며, 서비스 이용 종료 후 최대 3년간 보관됩니다. 단, 사용자의 서면 요청이 있는 경우 해당 기간 이전에도 삭제될 수 있습니다.

OM – 05 (Rev 8.7)

2026\. 05

**Korea**┃**Cybermed lnc.**

**Headquatersㅤㅤ**6-26, Yuseong-daero 1205beon-gil, Yuseong-gu, Daejeon, Republic of Korea(34104)

**Sales Office**ㅤㅤ#901, 254, Beokkot-ro, Geumcheon-gu, Seoul, Republic of Korea(08511)

**\[Contact\]** ㅤ**Tel.**+82-2-6959-1553 **Fax.** +82-2-6959-1554

**E-mail**. info@ondemand3d.com / support@ondemand3d.com

**USA**┃**OnDemand3D Technology lnc.**

1382 Valencia Ave. Unit K, Tustin, CA 92780, USA

**\[Contact\]** ㅤ**Tel.**+1-949-341-0623 **Fax.** +1-949-334-1317

**E-mail**. info@ondemand3d.com / support@ondemand3d.com

**EU**┃**MT Promedt Consulting GmbH**

Ernst-Heckel-Straße 7, 66386 St. Ingbert, Germany

**\[Contact\]** ㅤ**Tel.** +49-6894-581020 **Fax.** +49-6894-581021

**E-mail**. info@mt-procons.com
