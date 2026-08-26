---
id: 10-3D-Ceph
title: "10. 3D Ceph (선택 모듈)"
sidebar_label: "10. 3D Ceph"
sidebar_position: 10
---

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
