---
id: 03-DBM
title: "3. DBM (데이터베이스 관리)"
sidebar_label: "03. DBM"
sidebar_position: 3
---

DICOM(Digital Imaging and Communication in Medicine)은 다양한 의료 영상 장비에서 사용되는 표준 형식입니다. DICOM 프로토콜은 1992년 북미방사선학회(RSNA) 회의에서 처음 제정되었습니다. 그 이후, 미국방사선학회 및 미국전기제조업체협회(ACR-NEMA)의 실무 그룹(Working groups)이 구성되어 국제 표준화 작업을 진행해 왔습니다. 현재는 DICOM 3.0 버전이 공개되어 의료 영상 파일 및 장비 간 네트워킹을 위한 표준 형식으로 확고히 자리 잡았습니다. 오늘날 대부분의 의료 및 치과 영상 장비는 DICOM 형식을 사용하며, OnDemand3D™ App 또한 예외는 아닙니다. OnDemand3D™를 사용하면 로컬 데이터베이스나 \[OnDemand3D Server\] 또는 \[원격 PACS 서버\]와 같은 원격 위치로 DICOM 데이터를 가져올 수(Import) 있습니다. 더불어, 멀티 프레임(Multi-frame) 및 스플릿 프레임(Split-frame) DICOM 데이터를 모두 지원할 뿐만 아니라, OnDemand3D™ 내에서 이 두 형식 간의 변환을 직접 수행할 수 있습니다.

### 화면 구성

![](/img/media/image39.png)

**Fig. 3.1** DBM layout

1.  데이터소스(Data Source) - 사용 가능한 데이터 소스 목록

2.  검색(Search) - 제공되는 옵션을 활용하여 데이터를 검색

3.  데이터베이스탐색기(Database Explorer)- 현재 선택된 데이터 소스 또는 검색 결과에 따른 DICOM 데이터 목록

4.  썸네일(Thumbnail) - 환자 검사(Study) 데이터에 포함된 DICOM 데이터 및 프로젝트 파일의 미리보기

5.  벡그라운드 작업(Background Jobs) - 백그라운드에서 진행 중인 가져오기(Import) 또는 내보내기(Export) 작업 목록

### 데이터 소스

![](/img/media/image40.png)DBM 모듈은 OnDemand3D™ 애플리케이션으로 데이터를 가져오거나(Import) 내보내는(Export) 데이터베이스 탐색기 역할을 합니다.

**Fig. 3.2** Data Source Structure

**\[OnDemand3D 서버\]**

사용자는 환자 데이터 및 프로젝트 파일을 OnDemand3D™ Server에 저장할 수 있으며, 인터넷이 연결된 환경이라면 다른 작업장에서도 해당 데이터에 접근할 수 있습니다. 구매 방법에 대한 자세한 내용은 지역 대리점에 문의하시거나 당사 이메일(info@ondemand3d.com)로 직접 문의해 주시기 바랍니다. 당사 웹사이트([www.ondemand3d.com](https://www.ondemand3d.com/))에서도 관련 정보를 확인하실 수 있습니다.

![](/img/media/image41.png)OnDemand3D™ Server에 저장된 DICOM 파일을 불러오려면 \[Data Source\] 창에서 \[OnDemand3D–Server\] 아이콘을 클릭하십시오. Fig3.3과 같이 \[Server Log-in\] 창이 나타나면 사용자 ID, 비밀번호, 서버 주소(서버 컴퓨터 IP)를 입력한 후 \[Connect\]을 누릅니다.

**Fig. 3.3** OnDemand3D Server Log-In

여러 서버를 사용하는 경우, 각 서버에 대한 프로필을 생성한 후 \[Select Profile\] 메뉴를 사용하여 로그인하면 더 쉽게 접속할 수 있습니다. 서버 프로필을 추가하거나 편집할 수 있습니다, ![](/img/media/image42.png)

\[OnDemand3D-Server\]를 기본 데이터 소스로 설정하려면 \[OnDemand3D™ Application Environment Settings\]에서 \[Start to OnDemand3D Gate Server\]를 활성화하십시오.

**\[마스터 데이터베이스\]**

> \[Master Database\]는 특정 워크스테이션에 저장되는 사용자 고유의 데이터베이스입니다. 이 데이터베이스는 소프트웨어 업데이트의 영향을 받지 않습니다. 사용자는 DICOM CD/DVD 또는 USB를 실행하여 해당 데이터를 \[Master Database\]로 가져올(Import) 수 있습니다.
>
> 단순히 드래그 앤 드롭하거나 우클릭 후 \[Import\]를 선택하여 데이터를 가져올 수 있습니다. 또한 \[Import depth\]를 선택하여 가져올 하위 디렉토리의 깊이를 설정할 수도 있습니다. 우클릭 후 \[Add Attachment\]를 선택하여 PDF, 이미지, X-report 데이터 등의 환자 관련 파일을 환자 검사(Study) 데이터에 첨부할 수 있습니다. 또는 우클릭 후 \[Import 3D Model (STL)\]을 선택하여 3D 모델(STL)을 첨부할 수 있습니다. 환자 검사 데이터를 내보낼(Export) 때, 모든 첨부 파일이 포함된 별도의 \[Attachment\] 폴더가 함께 생성됩니다.

![](/img/media/image47.png)

**Fig. 3.4** \[Master Database\] by default (left), disabled (right)

**\[로컬 데이터베이스\]**

로컬 데이터베이스(Local Databases)는 아카이빙 기능을 제공하며, 현재 기본 \[Master Database\]의 용량이 너무 커지거나 특정 임계값에 도달하여 처리 속도가 저하되고 특정 환자 데이터를 찾거나 탐색하는 데 어려움이 발생할 때 사용됩니다.

우클릭 후 새 데이터베이스 생성 또는 기존 데이터베이스 추가를 선택하기만 하면, 사용자는 자신만의 로컬 데이터베이스를 생성하고 기존 \[Master Database\] 데이터를 더 많은 여유 공간이 있는 안전한 드라이브로 아카이브 및 재배치할 수 있습니다.

간단한 드래그 앤 드롭을 통한 데이터 가져오기(Import), 환자 관련 파일 첨부, 로컬 데이터베이스에 데이터 저장 등 \[Master Database\]에서 제공하는 모든 기능을 동일하게 사용할 수 있습니다. \[PrivateDB\]가 기본 로컬 데이터베이스로 제공되지만, 다른 데이터베이스를 추가로 생성할 수도 있습니다. \[Local Databases\]는 OnDemand3D Application Environment Settings에서 비활성화할 수 있습니다..

**\**

![](/img/media/image46.jpeg)![](/img/media/image50.png)

> ![](/img/media/image51.png)

**Fig. 3.5** Create/Add New Database

![](/img/media/image53.png)

**Fig. 3.6** Local Database List (highlight in red)

새 데이터베이스를 생성하려면 \[Local Database\]를 우클릭한 후 \[Create a New Database\]를 클릭하십시오. "Create a New Database" 창이 나타나면 새 "Local Database"의 경로를 선택하고 데이터베이스 이름을 입력한 후 \[OK\]를 누르십시오. 새 로컬 데이터베이스를 추가한 후에는 생성된 데이터베이스의 목록과 위치를 확인할 수 있습니다.

**\[원격PACS서버\]**

![](/img/media/image54.png) 원격 서버를 추가하려면 아래 그림과 같이 \[Remote PACS Servers\]를 우클릭한 후 \[Add a Remote Server\]를 선택하십시오.

**Fig. 3.7** Add a new remote PACS Server

해당 필드에 AE Title, IP 주소, 포트 번호를 입력한 후 \[OK\]를 누르십시오.

![](/img/media/image55.png)

**Fig. 3.8** Add remote server information

![](/img/media/image57.png)

**\[DICOM CD\]**

CD/DVD에 저장된 DICOM 데이터는 사용자의 \[Master Database\]로 가져오거나(Import) 직접 확인할 수 있습니다. DICOM CD/DVD를 컴퓨터 디스크 드라이브에 삽입하면, \[Data Source\] 섹션의 \[DICOM CD\] 항목 아래에 해당 DICOM CD/DVD 정보가 자동으로 나타납니다.

![](/img/media/image59.png)

**\[CD / DVD / USB 쓰기\]**

컴퓨터에 CD/DVD-R 또는 CD/DVD-RW 드라이브가 설치되어 있는 경우, OnDemand3D™ App을 사용하여 백업 CD를 생성할 수 있습니다. 데이터베이스 중 한 곳이나 OnDemand3D-Server에서 원하는 환자 데이터를 선택한 후, \[Data Source\] 창의 \[CD/DVD/USB Writer\] 탭으로 드래그하십시오. 또는 항목을 우클릭한 후 \[Copy To\] \> \[CD/DVD/USB Writer\]를 선택해도 됩니다.

![](/img/media/image60.png)**Fig. 3.9** Recording Options

**레코딩 및 굽기 옵션**

<table>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th>

<strong>Function</strong>

</th>
<th>

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>Joliet 디렉토리 포함</strong>

</td>
<td>

긴 파일 이름 및 비로마자 문자(예: 한글 등)와의 호환성을 지원하기 위해 "Joliet"이라는 표준 파일 시스템을 사용합니다. 이 옵션을 선택하지 않고 CD를 제작할 경우 호환성 문제가 발생할 수 있습니다.

</td>
</tr>
<tr>
<td>

<strong>버퍼 보호 사용</strong>

</td>
<td>

버퍼 언더런(Buffer Under Run)" 오류를 방지하기 위해 이 기능을 사용합니다

</td>
</tr>
<tr>
<td>

<strong>CD 종료</strong>

</td>
<td>

CD의 "멀티 세션(Multi-Session)" 기록을 비활성화합니다. 한 번 구워진 데이터(CD-RW의 경우)를 변경하려면 전체를 다시 포맷해야 합니다

</td>
</tr>
<tr>
<td>

<strong>DICOMDIR</strong>

</td>
<td>

파일을 참조하며, CD에 포함된 모든 환자 검사(Study)에 대한 설명 및 접근 정보를 포함합니다.

</td>
</tr>
</tbody>
</table>

![](/img/media/image61.png)

**Fig. 3.10** Burning Options

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th>

<strong>Function</strong>

</th>
<th>

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>미디어 정보</strong>

</td>
<td>CD/DVD의 정보를 표시합니다.</td>
</tr>
<tr>
<td>

<strong>미디어 삭제</strong>

</td>
<td>

기록 매체가 CD/DVD-RW인 경우, 저장된 내용을 삭제할 수 있습니다.

</td>
</tr>
<tr>
<td >

<strong>감지</strong>

</td>
<td>기록할 데이터의 크기를 감지합니다</td>
</tr>
<tr>
<td>

<strong>모두 삭제</strong>

</td>
<td>

가져온 데이터를 모두 삭제하여 스풀(Spool) 디렉토리를 비웁니다.


*데이터를 드래그하여 CD를 굽기 전에 한 번 실행하는 것을 권장합니다.

</td>
</tr>
<tr>
<td>

<strong>CD/DVD 기록</strong>

</td>
<td>

CD/DVD 굽기를 시작합니다

</td>
</tr>
<tr>
<td>

<strong>USB Drive 기록</strong>

</td>
<td>선택한 데이터를 USB, 네트워크 드라이브 등에 기록합니다.</td>
</tr>
</tbody>
</table>

아래 드롭다운 메뉴를 사용하여 CD-ROM 드라이브와 기록 속도를 선택하십시오.

볼륨 명칭(Volume Name)은 환자의 이름으로 자동 지정되지만, 사용자가 직접 변경할 수도 있습니다.

![](/img/media/image62.png)**Fig. 3.11** CD Options

**\[내 컴퓨터 또는 네트워크\]**

\[My Computer\]를 클릭하여 컴퓨터에 저장된 데이터를 확인하거나 가져오기/내보내기를 할 수 있으며, \[My Network Places\]를 클릭하여 로컬 네트워크로 연결된 폴더나 다른 컴퓨터를 확인할 수 있습니다.

**검색 옵션**

검색옵션을 확장하려면 ![](/img/media/image63.png) ![](/img/media/image64.png) 아이콘 버튼을 누르세요

**Fig. 3.12** Search Options

OnDemand3D™에서는 환자 ID, 이름, 양상(Modality), 성별, 생성 날짜, 나이, 설명 및 비고 항목을 통해 환자 데이터를 검색할 수 있습니다.

![](/img/media/image65.png)**\[빠른 실행 최근 항목\]**

**Fig. 3.13** Recently accessed patient data can now be accessed with a simple mouse-click

**\[빠른 실행: 검색 바로가기\]**

빠른 실행을 위한 검색 바로가기를 추가하려면, \[Shortcuts\] 아이콘을 클릭하고 \[Configure Search – Shortcut Buttons\] 창에 바로가기 정보를 입력하십시오.

![](/img/media/image66.png)**Fig. 3.14** Configure search shortcuts for easy access

최대 10개의 바로가기를 지원하며, 설정된 바로가기는 \[Search\] 바 옆의 \[Shortcuts, TMJ, Implants\] 등을 통해 마우스 클릭 한 번으로 간편하게 사용할 수 있습니다.

**\[추가 옵션\]**

사용자는 \[Search\] 바에 제공되는 \[Unexamined, All\] 아이콘을 사용하여 \[미검사(Unexamined)\] 데이터만 표시하거나 \[전체(All)\] 데이터를 표시할 수 있습니다. \[Unexamined Only\] 옵션을 사용하면 검색 결과에도 동일하게 적용할 수 있습니다.

표시된 검색 결과 내에서 다시 검색을 수행하려면 \[Search within results\] 옵션을 선택하십시오.

### 데이터베이스 탐색기

![](/img/media/image71.jpeg) \[Database 탐색기\]는 선택된 \[Data Source\]의 DICOM 데이터를 보여줍니다. 사용자는 이 섹션에서 환자 데이터를 가져오거나(Import) 내보낼(Export) 수 있으며, 모듈로 로드할 환자 데이터를 선택할 수 있습니다. 치료 계획 수립이나 환자 진단 및 분석을 시작하려면, 먼저 \[Database Explorer\]에서 환자 데이터를 클릭한 후 원하는 모듈을 선택하십시오.

**Fig. 3.15** Load selected data onto the module

**\[DICOM (로딩 옵션)\]**

![](/img/media/image69.jpeg) 환자 데이터를 모듈로 불러올 때, **그림 3.16**과 같은 **\[Loading Options\]** 대화 상자가 나타납니다.

**Fig. 3.16** If necessary, use the blue rectangular outline provided on the \[ROI and Range\] images and the slider bar provided at the bottom to adjust region and range of interest.

![](/img/media/image57.png)

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th>

<strong>Function</strong>

</th>
<th ><strong>Description</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>감지된 서브 시리즈</strong>

</td>
<td>

DBM(데이터베이스 매니저)에서 여러 시리즈를 선택하면, 모든 시리즈가 [Detected Subseries] 목록에 나타납니다. 둘 이상의 시리즈를 선택하려면 [Shift] 또는 [Ctrl] 키를 누른 상태에서 클릭하십시오. 왼쪽 하단의 [Select All] 버튼을 사용하면 모든 서브시리즈를 한꺼번에 선택할 수 있습니다.

</td>
</tr>
<tr>
<td>

<strong>관심영역(ROI)</strong>

</td>
<td>

세 가지 뷰(View)에 표시되는 파란색 상자의 파라미터를 드래그하여, 모듈로 불러올 관심 영역(Region of Interest)을 설정합니다.

</td>
</tr>
<tr>
<td>

<strong>서브 시리즈 필터링</strong>

</td>
<td>

볼륨 렌더링 모델을 생성하는 데 사용되지 않는 비볼륨(Non-volume) 서브시리즈를 필터링하여 제외합니다.

</td>
</tr>
<tr>
<td>

<strong>현재 볼륨을 메모리에 유지</strong>

</td>
<td>

이 옵션을 선택하면 메모리에 로드된 기존 볼륨 데이터가 삭제되지 않습니다. 새 데이터를 불러온 후, 툴바 상단의 [Volume] 버튼을 클릭하여 저장된 볼륨 데이터를 선택하고 불러올 수 있습니다.

</td>
</tr>
<tr>
<td>

<strong>범위</strong>

</td>
<td>

파란색 슬라이드 바의 끝부분을 드래그하여 선택한 시리즈 내의 이미지 범위를 조절합니다. 바의 위치는 현재 선택된 이미지들을 나타냅니다.

</td>
</tr>
</tbody>
</table>

**\[프로젝트 파일(로딩 옵션)\]**

![](/img/media/image70.jpeg) \[Database Explorer\]에서 프로젝트 파일을 더블 클릭하여 불러옵니다. 그림 3.17과 같이 \[Project Info\] 창이 나타나면, \[Open\]을 클릭하여 해당 DICOM 데이터와 함께 프로젝트 파일을 로드하십시오.

![](/img/media/image21.png)**Fig. 3.17** \[Project Info\] dialog

![](/img/media/image59.png)**\[DICOM (데이터베이스 탐색기) 옵션\]**

DICOM 폴더를 마우스 우클릭하면 다음과 같은 드롭다운 메뉴가 나타납니다.

![](/img/media/image73.png)

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th>

<strong>Function</strong>

</th>
<th ><strong>Description</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>가져오기</strong>

</td>
<td>

서버 또는 [Master Database]로 데이터를 가져옵니다.

</td>
</tr>
<tr>
<td>

<strong>가져오기 깊이</strong>

</td>
<td>

가져올 하위 디렉터리의 단계를 선택합니다.

</td>
</tr>
<tr>
<td>

<strong>Analyzer 변환</strong>

</td>
<td>

환자 검사 정보를 [DICOM Analyzed View] 모드에서 확인합니다.

</td>
</tr>
<tr>
<td>

<strong>열기</strong>

</td>
<td>

현재 폴더를 엽니다.

</td>
</tr>
<tr>
<td>

<strong>상위 디렉토리</strong>

</td>
<td>

상위 디렉터리 폴더로 이동합니다.

</td>
</tr>
<tr>
<td>

<strong>작은 아이콘</strong>

</td>
<td>

아이콘 크기를 작게 변경합니다 (기본값).

</td>
</tr>
<tr>
<td>

<strong>큰 아이콘</strong>

</td>
<td>

아이콘 크기를 크게 변경합니다.

</td>
</tr>
</tbody>
</table>

![](/img/media/image74.jpeg)

\[Database 탐색기\]에서 환자 시리즈를 마우스 우클릭하면 다음과 같은

메뉴가 나타납니다.

**Fig. 3.19** Patient series 'drop down menu’

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th>

<strong>Function</strong>

</th>
<th>

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>DB에서 삭제</strong>

</td>
<td>

[Master Database]에서 선택한 데이터를 삭제합니다.

</td>
</tr>
<tr>
<td>

<strong>완료로 설정</strong>

</td>
<td>

해당 검사를 검사 완료 데이터로 설정합니다.


(Patient ID가 일반 글꼴 크기로 표시)

</td>
</tr>
<tr>
<td>

<strong>미완료로 설정</strong>

</td>
<td>

해당 검사를 미검사 데이터로 설정합니다.


(Patient ID가 굵은 글꼴로 표시)

</td>
</tr>
<tr>
<td>

<strong>복사</strong>

</td>
<td>

선택한 데이터를 서버, Private DB 또는 CD/DVD/USB Writer로 복사합니다.

</td>
</tr>
<tr>
<td>

<strong>이동</strong>

</td>
<td>

선택한 데이터를 서버로 이동합니다.

</td>
</tr>
<tr>
<td>

<strong>내보내기</strong>

</td>
<td>

선택한 데이터를 USB 드라이브, 외장 하드 드라이브, 바탕 화면 등 외부 저장 장치로 내보냅니다.

</td>
</tr>
<tr>
<td>

<strong>보내기</strong>

</td>
<td>

선택한 데이터를 [Remote PACS Server]로 전송합니다.

</td>
</tr>
<tr>
<td>

<strong>속성</strong>

</td>
<td>

환자 나이, 이름, 이미지 수와 같은 DICOM 속성을 확인합니다.

</td>
</tr>
<tr>
<td>

<strong>수정</strong>

</td>
<td>

선택한 데이터의 DICOM 태그 정보를 수정하거나 프레임 정보를 변환합니다.


![](/img/media/image75.png)


<strong>Fig. 3.20</strong> [Edit] data information


상기 [Edit Information] 대화 상자에서 사용자는 환자 ID, 성별, 이름, 나이, 검사(Study) ID 등의 정보를 다시 입력할 수 있습니다. DICOM 프레임 정보를 변환하려면 [Original], [Split-frame], [Multi Frame] 중 하나를 선택한 후 [Send]를 누르십시오.


환자 데이터를 익명화하려면 [Anonymize]를 누르고, 기본 정보로 되돌리려면 [Default]를 누르십시오.

</td>
</tr>
<tr>
<td>

<strong>3D 모델 가져오기 (STL)</strong>

</td>
<td>

3D 모델(STL) 데이터를 Cybermed Surface Mesh(.CSM) 데이터로 가져옵니다. (OnDemand3D의 모든 3D 모델 기능에서 컬러 .PLY 파일 형식 지원)

</td>
</tr>
<tr>
<td>

<strong>첨부파일 추가</strong>

</td>
<td>

환자 검사 시리즈(Patient study series) 아래에 JPEG, PNG, PDF 또는 STL과 같은 파일을 추가합니다.


![](/img/media/image76.emf)![](/img/media/image77.emf)첨부된 파일은 [Master Database]에 저장되며, 데이터를 내보낼(Export) 때 환자 폴더에 함께 포함됩니다.


<strong>Fig. 3.21</strong> Patient with attached PNG and STL data as [Master Database]에서 확인되는 모습(왼쪽 이미지)과 내보낸 데이터(Export)에서 확인되는 모습(오른쪽 이미지)입니다.

</td>
</tr>
</tbody>
</table>

### 썸네일

![](/img/media/image21.png) Database Explorer\] 창에서 환자 시리즈를 선택하면, DBM 레이아웃의 \[Thumbnail\] 섹션에서 해당 데이터의 프리뷰를 확인할 수 있습니다. \[Thumbnail\] 섹션에서는 DICOM 데이터, 프로젝트 파일, 리포트 및 가져온 STL 데이터를 미리 보여줍니다.

### 백그라운드 작업

\[Import\] 명령을 실행하면 그림 3.22와 같은 대화 상자가 나타납니다. 이 팝업창이 열려 있는 동안에는 OnDemand3D™ 앱을 사용할 수 없으므로, 그림 3.22와 같이 상단 아이콘을 클릭하여 화면 하단으로 축소해 두시기 바랍니다.

![](/img/media/image78.png)

**Fig. 3.22** \[Importing\] dialog

![](/img/media/image79.png)

**Fig. 3.23** \[In Progress Jobs\] running in the background
