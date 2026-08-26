---
id: 13-X-Image
title: "13. 엑스-이미지 (선택 모듈)"
sidebar_label: "13. 엑스-이미지"
sidebar_position: 13
---

## 엑스-이미지(옵션) 

간편하면서도 강력한 X-Image 모듈을 통해 통합 데이터베이스 관리를 클릭 한 번으로 수행할 수 있습니다. OnDemand3D™에 저장된 2D 및 3D 데이터는 하나의 레이아웃에 통합되며, 모달리티에 따라 체계적으로 구성됩니다. X-Image는 직접 데이터 획득 기능을 제공하며, X-ray 장비부터 구강 내 센서(Intra-oral sensor)에 이르기까지 다양한 장비와 연동되도록 설정할 수 있습니다. 데이터를 가져오면 일반 이미지 파일은 자동으로 DICOM 형식(.dcm)으로 변환되어 PACS로 전송할 수 있습니다. 또한 사용자 정의가 가능한 필터 프리셋 선택 기능과 함께 다양한 이미지 조작 및 측정 도구가 제공됩니다.

### 레이아웃

기본 레이아웃은 8개의 섹션으로 구성되어 있으며, 각기 다른 모달리티를 포함하여 환자 데이터를 정리하고 확인할 수 있도록 설계되어 있습니다. 사용자는 전체 모달리티를 확인하거나, 해당 탭을 선택하여 특정 모달리티만 개별적으로 확인할 수 있습니다.

![](/img/media/image758.jpeg)

**Fig. 13.1** Each section shown (labeled in red)

![](/img/media/image759.jpeg) ![A screen shot of a television Description automatically generated](/img/media/image760.jpeg)

**Fig. 13.2** Intra Oral and Panorama tabs shown

**\[인트라 오랄\]**

X-Image에는 구강 내 데이터(Intra-oral data)를 위한 전용 뷰가 포함되어 있으며, 해당 모달리티 섹션에 특화된 다양한 기능을 제공합니다. X-Image에서 구강 내 이미지가 포함된 스터디를 처음 열면, 이미지들은 좌측 상단 이미지 박스에 스택(stack) 형태로 표시됩니다. 스택이 포함된 이미지 박스를 선택하면, 해당 내용이 측면 패널에 표시됩니다. 각 이미지를 적절한 위치로 드래그 앤 드롭하여 배치하면, 동일한 스터디를 다시 열 때 해당 배치 상태가 유지됩니다.

![](/img/media/image761.jpeg)

![](/img/media/image762.png)**Fig. 13.3** Entering New Patient information

**마우스 우측 클릭 메뉴**

![텍스트이(가) 표시된 사진](/img/media/image763.jpeg) Intra Oral의 우클릭 메뉴에는 두 가지 추가 기능(Acquisition, Diagnosis)이 포함되어 있습니다.

**Fig. 13.4** Right-Click menu for Intra Oral

### Tools 도구

일반 도구 섹션에서 사용할 수 있는 5가지 추가 특수 도구와, 4가지 작업 도구(Task Tools)가 제공됩니다.

<table >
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
<td >

![](/img/media/image764.png)

</td>
<td >

![흐림이(가) 표시된 사진](/img/media/image765.png)<strong>돋보기</strong>


관심 영역 위에 마우스를 올리면 해당 영역이 확대됩니다.


마우스 오른쪽 버튼을 클릭하면 가상 확대경이 해당 위치에 고정됩니다..

</td>
</tr>
<tr>
<td >

![](/img/media/image766.png)

</td>
<td >

![](/img/media/image767.png) <strong>등밀도</strong>


[Tool Options]에서 범위를 선택하면 동일한 밀도를 가진 영역이 이미지에서 강조 표시됩니다.


밀도 범위 값 옆의 색상 사각형을 클릭하여 다른 색상을 선택할 수 있습니다..

</td>
</tr>
<tr>
<td >

![](/img/media/image768.png)

</td>
<td >

![](/img/media/image769.png)<strong>보정</strong>


보정 도구를 사용하여 두 점 사이의 거리를 측정한 후, 해당 값(mm)을 입력하여 보정을 수행할 수 있습니다.


X-Image는 입력된 값에 따라 자동으로 보정됩니다.

</td>
</tr>
<tr>
<td >

![](/img/media/image770.png)

</td>
<td >

![텍스트이(가) 표시된 사진](/img/media/image771.jpeg)<strong>윈도잉</strong>


커서를 드래그하여 이미지의 윈도잉을 조정할 수 있으며, 이에 따라 곡선이 변경되고 이미지가 실시간으로 업데이트됩니다. 이 도구가 활성화되면 이미지의 히스토그램과 Gamma/Windowing 값이 우측 하단에 표시됩니다.

</td>
</tr>
<tr>
<td >

![](/img/media/image772.png)

</td>
<td >

![](/img/media/image773.jpeg)<strong>감마</strong>


커서를 드래그하여 감마 값을 조정할 수 있으며, 이에 따라 곡선이 변경되고 이미지가 실시간으로 업데이트됩니다.


이 도구가 활성화되면 이미지의 히스토그램과 Gamma/Windowing 값이 우측 하단에 표시됩니다.

</td>
</tr>
</tbody>
</table>

### 작업 도구

**\[신규 환자\]**

![텍스트, 스크린샷, 모니터, 검은색이(가) 표시된 사진](/img/media/image774.png)New Patient\] 도구는 데이터 획득(acquisition) 등 작업을 준비하기 위해 새로운 환자 스터디를 생성하는 데 사용됩니다. \[Save\]를 클릭하면 X-Image의 화면은 초기화되며, 이전에 선택된 스터디는 더 이상 적용되지 않습니다. 새로 생성된 환자 스터디는 데이터가 획득되거나 가져오기(import)가 수행되기 전까지 DBM에 추가되지 않습니다.

**Fig. 13.5** Entering New Patient information

![](/img/media/image775.png)

**Fig. 13.6** After creating New Patient, a blank study with no data and the New Patient information

**\[비교 (비교 뷰어)\]**

\[Compare Viewer\]는 하나의 활성 세션에서 서로 다른 모달리티 또는 서로 다른 스터디의 이미지를 동시에 확인하고 비교하는 데 사용됩니다. 이미지를 비교하려면 먼저 우클릭 메뉴의 \[Add to compare\]를 사용하여 이미지를 \[Compare Viewer\] 라이브러리에 추가해야 합니다.

\[Compare\] 버튼을 클릭하여 \[Compare Viewer\]를 실행하십시오. 사용자는 측면 패널에서 마우스를 이용해 \[Ctrl\] 또는 \[Shift\] 키를 누른 상태로 여러 이미지를 선택하여, 이미지를 하나씩 또는 나란히 비교할 수 있습니다. 이미지 선택을 해제하면 이전 보기 상태로 돌아갑니다.

라이브러리에서 이미지를 제거하려면, 측면 패널에서 마우스 오른쪽 버튼을 클릭한 후 \[Delete\] 또는 \[Delete All\]을 선택하십시오.

또한 필요에 따라 이미지를 시각적으로 향상시키기 위한 다양한 필터 기능이 제공됩니다..

![](/img/media/image59.png)![](/img/media/image774.jpeg)**Fig. 13.7** Compare Viewer – window divides as more images are selected to be compared side by side.

**\[프리셋 (인트라 오랄, 파노라마, 세팔로)\]**

양한 필터를 적용하고, 필터 수준을 사용자 정의하며, 적용 전 미리보기를 확인한 후 Intra oral, Panorama, Cephalometric 모달리티에 기본값으로 적용할 수 있는 기능을 제공합니다. 좌측 섹션의 \[Filters used\]와 \[Filters available\] 영역 간에 버튼을 사용하여 필터를 이동시킬 수 있습니다. ![](/img/media/image780.png)

각 필터에 대해 최대 3개의 파라미터를 변경할 수 있으며, 이를 통해 필터의 시각적 효과를 조정할 수 있습니다.

각 파라미터의 적용 범위는 우측 섹션에 표시됩니다. \[Review\] 버튼을 사용하면 필터 적용 전후를 비교할 수 있으며, \[Apply\]를 클릭하면 해당 필터를 특정 이미지 모달리티의 기본 보기로 적용할 수 있습니다.

각 모달리티(Intra oral, Panorama, Cephalometric)는 별도의 설정 영역을 가지며, Task Tools 메뉴 또는 Preset 설정 창 하단의 탭을 통해 선택하여 접근할 수 있습니다.

![](/img/media/image782.jpeg)

**Fig. 13.8** Preset Setting Layout

![](/img/media/image783.jpeg)

**Fig. 13.9** Preview after pressing \[Review\] button

**\**

**\[입출력 설정\]**

다음 항목을 설정할 수 있습니다

**스캐너**

![텍스트이(가) 표시된 사진](/img/media/image784.png) 구강 내 스캐너(Intraoral Scanner)는 스캐너 장비의 IP 주소를 입력하여 설정합니다. IO Scanner 데이터 획득 과정은 X-Image의 Intra Oral 패널 또는 탭에서 우클릭 메뉴 \[Acquisition\] → \[Scanner\]를 선택하여 실행할 수 있습니다.

**Fig. 13.10** Intraoral Scanner Acquisition Con Figuration by IP address

**\[획득 실행\]**

![](/img/media/image787.jpeg) Acquisition Configuration\] 도구를 사용하여 Launcher 프로그램의 경로를 설정한 후, \[Launch\]를 클릭하면 데이터 획득을 위한 프로그램이 실행됩니다.

**Fig. 13.11** OnDemand3D™executes the Launcher Program to jumpstart the acquisition

**\[획득 설정\]**

본 도구를 사용하여 OnDemand3D™를 영상 장비로부터 직접 데이터를 획득하도록 설정할 수 있습니다. 두 가지 주요 프로토콜을 선택할 수 있습니다.

**트와인**

이미지 스캐너와 같은 디지털 영상 장비와 소프트웨어 간의 통신을 규정하는 응용 프로그램 인터페이스(API) 및 통신 프로토콜인 TWAIN을 사용합니다. 해당 프로토콜의 설정은 아래와 같이 구성됩니다. 감지된 TWAIN 장치는 \[Device Information\] 섹션에 표시되며, 사용자는 \[Select Device\] 메뉴를 통해 각 장치를 적절한 항목에 할당할 수 있습니다.

필요한 경우 장치의 가로 및 세로 보정값(Width/Height)을 입력하여 보정을 수행할 수 있습니다. ![텍스트, 스크린샷, 모니터, 검은색이(가) 표시된 사진](/img/media/image789.png)

**Fig. 13.12** Fill in information to set up

**런처**

런처 프로그램과 연동할 수 있습니다. 장비 제조사를 선택한 후, 실행 파일(Launcher)의 경로를 설정하고 이미지 저장 경로를 지정하십시오. 런처 프로그램이 이미지를 처리하여 지정된 폴더에 저장하면, OnDemand3D™는 사용자가 설정한 경로를 통해 해당 이미지를 자동으로 가져옵니다.

![텍스트, 스크린샷, 모니터이(가) 표시된 사진](/img/media/image790.png)

**Fig. 13.13** Select Manufacturer and set up launch file path

### Additional Tools추가 도구

**\[뷰(원본 뷰)\]**

![](/img/media/image791.jpeg) 파란색으로 강조 표시된 모든 이미지를 토글(toggle) 방식으로 선택하여 \[Original Viewer\]에서 열 수 있습니다. 이미지를 마우스 오른쪽 버튼으로 클릭한 후 \[View\]를 선택하거나, 이미지를 더블 클릭하여 Viewer(Original Viewer)를 실행할 수 있습니다.

**Fig. 13.14** All selected images that are highlights in blue are added to the Original Viewer

![텍스트, 모니터, 스크린샷이(가) 표시된 사진](/img/media/image792.jpeg)

**Fig. 13.15** Original Viewer with one image selected

![](/img/media/image59.png)

**\[가져오기\]**

이미지(DCM, JPG, BMP, PNG, TIF) 및 3D 모델(STL, PLY, PCM)과 같은 추가 환자 데이터를 스터디에 추가할 수 있습니다. X-Image에서 가져온 모든 이미지 및 3D 모델은 표준 DICOM(.dcm) 형식으로 저장되며, 외부 PACS로 전송할 수 있습니다.

**\[****획득(인트랄 오랄 센서 / 스캐너 전용)\]**

구강 내 이미지 획득을 시작하려면, 마우스 오른쪽 버튼을 클릭한 후 \[Acquisition\]을 선택하고, 획득 방식에 따라 \[Sensor\] 또는 \[Scanner\]를 선택하십시오.![](/img/media/image793.png)

**Fig. 13.16** Acquisition menu for Intra Oral (right-click)

![](/img/media/image21.png)

**\[진단 (인트라 오랄 센서 전용)\]**

![](/img/media/image59.png)![](/img/media/image796.jpeg) 구강 내 이미지를 마우스 오른쪽 버튼으로 클릭한 후 \[Diagnosis\]를 선택하면, 중앙에 원본 이미지가 표시되고 그 주변에 서로 다른 방향에서 강조된 8개의 이미지가 함께 표시되는 Viewer가 나타납니다.

**\[****비교에 추가하기\]**

이미지를 \[Compare Viewer\] 라이브러리에 추가하여 비교할 수 있습니다. 하나의 활성 세션에서 서로 다른 모달리티 및 서로 다른 스터디의 여러 이미지를 라이브러리에 추가할 수 있습니다. 이때 마우스 오른쪽 버튼으로 선택한 특정 이미지만 추가되며, 강조 표시된 테두리로 선택된 다른 이미지는 추가되지 않습니다. \[Compare Viewer\]는 \[Compare\] Task Tool 버튼을 통해 실행할 수 있습니다.

**\[삭제\]**

환자 스터디에서 이미지를 영구적으로 삭제합니다..

**\[기타\]**

**이미지 옵션**

![](/img/media/image803.png)두 Viewer 상단 우측에는 사용자의 영상 확인을 지원하고 향상시키기 위한 다양한 이미지 옵션 메뉴가 제공됩니다.

**Fig. 13.18** Image options and available menus

**3D 모델 보기**

![텍스트, 파란색이(가) 표시된 사진](/img/media/image808.jpeg)3D 모델은 \[Original Viewer\] 또는 \*\*\[Compare Viewer\]\*\*에서 확인할 수 있습니다. 3D 모델을 더블 클릭하면 X-Image의 \[Original Viewer\]가 실행되며, 또는 마우스 오른쪽 버튼을 클릭한 후 \[Add to compare\]를 선택하고, \[Compare\] Task Tool 버튼을 클릭하여 \[Compare Viewer\]를 실행할 수 있습니다.

**Fig. 13.19** 3D Model mesh in \[Original Viewer\]

### 다른 스터디간 데이터 비교

![](/img/media/image810.png)**\| 1 \|** 첫 번째 스터디를 열고 \[Add to compare\]를 선택하십시오

**Fig. 13.20** First study (Patient ID: 00000001)

![](/img/media/image812.png)**\| 2 \|** 두 번째 스터디를 연 후 동일하게 \[Add to compare\]를 선택하십시오.

**Fig. 13.21** Second study (Patient ID: 00000002)

**\| 3 \|** 이후 \[Task Tools\]에서 \[Compare (Compare Viewer)\]를 선택하십시오

![](/img/media/image813.jpeg)

**\| 4 \|** Compare Viewer를 사용한 데이터 확인 및 비교합니다.

![](/img/media/image815.jpeg)Compare Viewer를 사용하여 서로 다른 데이터(모달리티 또는 스터디)를 확인하고 비교할 수 있습니다.

**Fig. 13.22** Comparison of data from the 2 different studies

### 획득 절차 (인트라 오랄 센서/스캐너 전용)

**\[센서 획득\]**

1\. \[Prepare device\] 버튼을 클릭하여 X-ray 촬영을 시작하십시오.

2\. X-ray가 촬영되면 이미지가 화면에 표시됩니다.

3\. 여러 이미지를 연속적으로 촬영할 수 있습니다.

![](/img/media/image828.jpeg)4. 데이터 획득이 완료되면 \[Cancel device\] 버튼을 클릭하십시오.

**Fig. 13.23** Sensor Acquisition procedure (dotted arrow represents continuous acquisition)

![](/img/media/image857.jpeg)

**Fig. 13.24** Browse and Get image procedure for Quick Scan

> 13\. X-Image (Optional)

**\[ 스캐너: 이미지 지우기(퀵스캔)\]**

**1)** 저장 후, 원하는 이미지를 선택한 다음 \[Delete selected\] 버튼을 클릭하십시오.

(삭제하지 않은 경우, 스캔 데이터는 장치에 그대로 유지됩니다.)![](/img/media/image870.png)

**Fig. 13.25** Image deletion procedure for Quick Scan
