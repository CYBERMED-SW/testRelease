---
id: 14-Utilities
title: "14. 기타 유틸리티"
sidebar_label: "14. 기타 유틸리티"
sidebar_position: 14
---

## 기타 유틸리티

### 애플리케이션 환경 설정

\[Start\] 메뉴 → OnDemand3DApp → Configure OnDemand3DApp로 이동하여 OnDemand3DApp의 환경 설정(Environment Settings)을 변경할 수 있습니다.

![텍스트이(가) 표시된 사진](/img/media/image880.png)**Fig. 14.1** Make sure the application is closed before continuing

환경 설정(Environment Settings) 창에는 총 다섯 가지 메뉴 옵션이 제공됩니다.

\[Database Engine\], \[DICOM Settings\], \[DBM\], \[Miscellaneous\], \[MPR Options\].

**\[Database Engine\]**

데이터베이스 엔진 설정

![텍스트이(가) 표시된 사진](/img/media/image881.png)**Fig. 14.2** \[Database Engine\] Settings

<table>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th></th>
<th >

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>Use Microsoft Access 2000 Database Engine (MDE)</strong>

</td>
<td >

기본 데이터베이스 엔진은 MDE(Microsoft Database Engine)입니다. 사용자는 필요에 따라 MS-SQL로 전환할 수 있습니다. 단, [Master Database]의 용량이 2GB를 초과하지 않는 경우에는 MDE 사용을 권장합니다.

</td>
</tr>
<tr>
<td>

<strong>Use Another Database Engine (such as MS-SQL Database)</strong>

</td>
<td >

데이터베이스 엔진을 변경하려면 다음 절차를 따르십시오.


- MS-SQL Server(Express) 소프트웨어를 설치합니다.


- MS-SQL Server(Express)에서 OnDemand3D™용 새 데이터베이스를 생성합니다.


- 옵션을 [Use Another Database Engine (such as MS-SQL)]로 선택합니다.


- MS-SQL Server(Express) 내 데이터베이스 경로를 설정합니다.

</td>
</tr>
<tr>
<td>

<strong>Disable Database Engine</strong>

</td>
<td >

기본 데이터 소스인 [Master Database]를 비활성화하려면 해당 옵션을 클릭하십시오. 기본 데이터 소스([Master Database])가 비활성화된 경우에는, [OnDemand3D-Server]를 데이터 소스로 설정하기 위해 [Start to OnDemand3D Gate Server] 옵션을 활성화해야 합니다.

</td>
</tr>
<tr>
<td>

<strong>Enable Local Databases</strong>

</td>
<td >

로컬 데이터베이스(Local databases)는 기본적으로 활성화되어 있으며, 필요 시 체크 해제를 통해 비활성화할 수 있습니다.

</td>
</tr>
</tbody>
</table>

**\[DICOM 설정\]**

![텍스트, 스크린샷, 모니터, 검은색이(가) 표시된 사진](/img/media/image882.png)SCP 및 로그 저장 설정 구성합니다.

**Fig. 14.3** Configure \[DICOM Settings\]

<table>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th >

<strong>Function</strong>

</th>
<th >

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

DICOM SCP

</td>
<td >

SCP 프로세스를 활성화/비활성화할 수 있습니다. 기본 설정에서는 DICOM SCP가 비활성화되어 있습니다.

</td>
</tr>
<tr>
<td>

Network Settings

</td>
<td >

DICOM SCP 설정 항목은 AE Title, Max PDU Size, Port Number, Time Out 입니다.

</td>
</tr>
<tr>
<td>

Miscellaneous Settings

</td>
<td >

로그 저장 기간(Log Storage days)을 설정할 수 있습니다.

</td>
</tr>
<tr>
<td>

Private Tag Group Conveying Application-Specific Data

</td>
<td >

애플리케이션 전용 Private Tag그룹의 바이너리 주소를 설정할 수 있습니다.

</td>
</tr>
</tbody>
</table>

**\[데이터 베이스 매니저\]**

![텍스트, 스크린샷, 모니터, 화면이(가) 표시된 사진](/img/media/image883.png)DBM 모듈 설정 구성할 수 있습니다. 사용자는 DBM 메뉴를 통해 로컬 및 원격 데이터베이스 UI에 대한 환경 설정을 지정할 수 있습니다.

**Fig. 14.4** Configure \[DBM\]

<table>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th >

<strong>Function</strong>

</th>
<th >

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

Expand the Search-Bar all the time.

</td>
<td>

검색창이 항상 확장된 상태로 표시되도록 설정할 수 있습니다.

</td>
</tr>
<tr>
<td>

Enable Search-Shortcut Buttons

</td>
<td>

검색 바로가기 기능을 활성화하고, 표시할 개수를 선택할 수 있습니다..

</td>
</tr>
<tr>
<td>

Display Study(Series)-time


with data on Date-field

</td>
<td>

DBM에서 날짜만 표시하거나 날짜와 시간을 함께 표시하도록 설정할 수 있습니다.

</td>
</tr>
<tr>
<td>

Start to OnDemand3D Gate Server

</td>
<td>

기본 데이터 소스를 설정할 수 있습니다. 기본 데이터 소스는 [Master Database]입니다. 해당 항목을 체크하면 [OnDemand3D-Server]가 데이터 소스로 설정됩니다.

</td>
</tr>
</tbody>
</table>

\[Set to Default\]를 클릭하면 설정이 기본값으로 복원됩니다.

**\[기타 설정\]**

![텍스트, 스크린샷, 모니터, 화면이(가) 표시된 사진](/img/media/image884.png)기타 그래픽 사용자 인터페이스 설정 구성할 수 있습니다.

**Fig. 14.5** Configure \[Miscellaneous\] GUI Settings.

<table>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th >

<strong>Function</strong>

</th>
<th >

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

Opacity Transfer Curve’s


Anchor Size in Fine-Tuning

</td>
<td>

불투명도 곡선(Opacity curve)의 앵커 포인트 크기를 조정할 수 있습니다.


Small / Middle / Large

</td>
</tr>
<tr>
<td>

Orientation Overlay Type

</td>
<td>

3D 뷰에서 방향 오버레이를 설정할 수 있습니다..


- Cube Type (각 면에 H, F, A, P, L, R 표시)


- Arrow Type (X, Y, Z 좌표 축 표시)

</td>
</tr>
<tr>
<td>

Notify No-Printer to users

</td>
<td>

프린터가 설정되지 않은 경우, Report 모듈에서 [No-Printer] 경고 메시지 표시 여부를 설정할 수 있습니다.

</td>
</tr>
<tr>
<td>

Use arrow line for measure

</td>
<td>

측정 시 화살표 형태의 주석(annotation) 표시 여부를 설정할 수 있습니다

</td>
</tr>
<tr>
<td>

Use original


DICOM windowing

</td>
<td>

원본 WL(Window Level) 및 WW(Window Width) 값을 사용할지 여부를 설정할 수 있습니다.

</td>
</tr>
<tr>
<td>

DBM data list View Type

</td>
<td>

환자 기준 또는 스터디 기준으로 표시할지 선택할 수 있습니다.

</td>
</tr>
<tr>
<td>

Enable NVIDIA 3D Vision


in In2Guide module

</td>
<td>

In2Guide 모듈에서 사용할 수 있는 NVIDIA 3D Vision 기능을 활성화할 수 있습니다..

</td>
</tr>
<tr>
<td>

Show automatic


volume resizing dialog

</td>
<td>

대용량 데이터 로딩 시 볼륨 리사이징 경고 메시지 표시 여부를 설정할 수 있습니다.

</td>
</tr>
<tr>
<td>

Enable GPU Rendering

</td>
<td>

GPU 렌더링 사용 여부를 설정할 수 있습니다. (기본값: 비활성화)


GPU 렌더링을 사용하려면 해당 옵션을 체크하십시오.


[Detect]를 클릭하면 사용 가능한 비디오 메모리를 확인할 수 있으며, GPU 성능이 낮을 경우 경고 메시지가 표시됩니다.

</td>
</tr>
</tbody>
</table>

\[Set to Default\]를 클릭하면 설정이 기본값으로 복원됩니다.

**\[다중 평면 재구성 옵션\]**

슬라이스 두께 제한 및 이미지 크기 제한 등 MPR 이미지에 대한 설정을 구성할 수 있습니다.

![텍스트, 스크린샷, 모니터이(가) 표시된 사진](/img/media/image885.png)

**Fig. 14.6** Configure \[MPR Options\]

### 디스플레이 구성 초기화

\[Start\] 메뉴 → \[OnDemand3DApp\] → \*\*\[Initialize Display Configuration\]\*\*로 이동하여 멀티 모니터 사용 환경을 설정할 수 있습니다.

![](/img/media/image886.png) 기본 레이아웃을 변경하려면 모니터 아이콘을 클릭하십시오.

사용자는 화면의 활성화/비활성화를 설정할 수 있으며,

\[Modify Layout\]\*\*를 선택하여 특정 화면에 표시할 행(Row)

및 열(Column) 구성을 지정할 수 있습니다.

**Fig. 14.7** Configure \[Multi Monitor Settings\]
