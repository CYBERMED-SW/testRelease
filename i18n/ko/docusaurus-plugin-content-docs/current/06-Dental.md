---
id: 06-Dental
title: "6. 덴탈"
sidebar_label: "06. 덴탈"
sidebar_position: 6
---

Dental 모듈은 3D 치과 재구성을 위한 표준 모듈입니다. 이 모듈은 Dental, Verification, MPR, Panorama, TMJ, Bilateral-TMJ, Orthodontic, Airway를 포함한 6가지 이상의 다양한 레이아웃을 제공합니다. 실제 크기의 임플란트 픽스처 및 어버트먼트 라이브러리와 구강 내/3D 모델 스캔 데이터 정렬 기능을 활용하여 Dental 모듈에서 임플란트 수술을 완벽하게 시뮬레이션할 수 있습니다.

### 덴탈(레이아웃)

![텍스트, 모니터, 화면, 컴퓨터이(가) 표시된 사진](/img/media/image184.png)

**Fig. 6.1** Dental Module – Dental Tab

![](/img/media/image21.png)

DVR 모듈의 기본 레이아웃은 Dental 탭입니다. 사용자는 아래와 같이 화면 상단의 탭 바를 사용하여 레이아웃 사이를 쉽게 이동할 수 있습니다.

![](/img/media/image185.png)

**Fig. 6.2** Dental Tab

**\[작업 도구\]**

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

![](/img/media/image193.png)

</td>
<td >

세 가지 방법 중 하나를 선택하여 아치/곡선을 그림으로써 단면(Cross-Sectional) 및 파노라마 영상을 얻습니다. 수동으로 점을 찍거나, **[Auto Arch]**를 이용한 자동 생성 또는 [Axial Arch] 기능을 사용할 수 있습니다.

</td>
</tr>
<tr>
<td >

![](/img/media/image188.jpeg)

</td>
<td >

사용자가 하치조 신경(Alveolar nerve)의 경로를 표시할 수 있습니다.

</td>
</tr>
<tr>
<td >

![](/img/media/image189.png)

</td>
<td >

사용자가 [Nerve] 또는 [Arch/Curve]를 수정할 수 있습니다.

</td>
</tr>
<tr>
<td >

![](/img/media/image190.png)

</td>
<td >

임플란트 식립 계획 및 시뮬레이션을 시작합니다.

</td>
</tr>
<tr>
<td >

![](/img/media/image191.png)

</td>
<td >

교차하는 두 개의 파란색 선으로 표시됩니다. Axial, Cross-Sectional, Panorama 창에서 현재 선택된 영역을 나타냅니다.

</td>
</tr>
<tr>
<td >

![](/img/media/image192.png)

</td>
<td >

다른 영상을 재구성하기 위해 Axial 슬라이스의 위치와 시야 범위를 조정합니다.

</td>
</tr>
<tr>
<td >

![](/img/media/image195.png)

</td>
<td >

슬라이스에 측정값이 배치될 때마다 목록에 추가되며, 항목을 더블 클릭하면 해당 측정이 위치한 슬라이스로 즉시 이동합니다.

</td>
</tr>
<tr>
<td >

![](/img/media/image196.jpeg)

</td>
<td >

원본 데이터의 축을 조정하여 원본 DICOM 데이터를 다시 슬라이싱합니다.

</td>
</tr>
<tr>
<td >

![](/img/media/image197.png)

</td>
<td >

사용자 환경 설정을 지정합니다.

</td>
</tr>
</tbody>
</table>

**\[아치/ 커브\]**

This tool is used to generate panoramic and cross-sectional images. 이 도구는 파노라마 및 단면(Cross-sectional) 영상을 생성하는 데 사용됩니다.

![텍스트이(가) 표시된 사진](/img/media/image198.jpeg)

\[Task Tools\]에서 \[Arch/Curve\]를 선택하고 시작 지점을 클릭하십시오. 아치 경로를 따라 클릭한 후, 마지막 지점에서 더블 클릭하여 그리기를 완료합니다. 사용자가 그린 아치를 기반으로 파노라마 및 단면 영상이 자동으로 생성됩니다.

**Fig. 6.3** Drawing an Arch on the Axial Pane

![텍스트, 모니터, 실내, 전자기기이(가) 표시된 사진](/img/media/image199.png)자동 아치 생성을 위해 아치 전체가 잘 보이는 Axial 슬라이스로 이동한 뒤 아이콘을 클릭하여 선택하십시오. 필요한 경우 더 나은 결과를 위해 치아 밀도 하한값(Low bound tooth density) 설정을 변경할 수 있습니다. 아치가 생성되면 Cross Sectional 및 Panorama 창에 영상이 자동으로 채워집니다.

**Fig. 6.4** the Dental Layout with Default Panes (Axial, Cross-Sectional, Panoramic, 3D)

![](/img/media/image59.png)

**\[신경선\]**

![](/img/media/image202.jpeg) \[Nerve\] 도구를 사용하여 진단 및 치료 계획 수립을 위한 하치조 신경(Inferior alveolar nerve) 경로를 그릴 수 있습니다. \[Task Tools\]에서 \[Nerve\]를 선택한 후, Axial, Cross Sectional, Panorama 창 중 원하는 곳에서 신경 경로를 따라 클릭하십시오. 더블 클릭하면 그리기가 완료되며 신경이 자동으로 강조 표시됩니다. 작업을 취소하고 다시 시작하려면 키보드의 \[Esc\] 키를 누르십시오.

![](/img/media/image59.png)**Fig. 6.5** Drawing along the nerve path

![](/img/media/image203.jpeg)![](/img/media/image204.emf)\[Cross Sectional\] 창을 사용하여 그리려면, \[Task Tools\] 메뉴에서 \[Nerve\]를 선택한 후 아래 그림과 같이 \[Cross Sectional\] 창의 시작 지점을 클릭하십시오. 마우스 휠을 스크롤하여 슬라이스 이미지 사이를 이동하며 다음 연결 지점을 클릭합니다. 동일한 과정을 \[Axial\] 창에서도 반복할 수 있습니다.

**Fig. 6.6** Drawing nerve path in Axial and Cross Sectional panes

![](/img/media/image205.jpeg)

**Fig. 6.7** Results as shown in \[Panorama\] view

**\[수정\]**

![](/img/media/image206.jpeg)![](/img/media/image207.jpeg) 그려진 신경 경로 또는 아치/곡선을 수정하려면 \[수정\] 을 클릭한 후 원하는 항목을 선택합니다. 아래와 같이 경로를 따라 있는 포인트들을 조작할 수 있습니다.

**Fig. 6.8** Modify arch/curve in \[Axial\] view

컨트롤 포인트를 하나씩 재배치하거나 전체 아치/커브를 이동할 수 있습니다. 또한 마우스 오른쪽 버튼을 클릭하여 컨트롤 포인트를 추가로 삽입하거나, 선택한 컨트롤 포인트를 삭제하거나, 전체 아치/커브를 삭제할 수 있습니다. 신경 경로도 동일하게 적용됩니다. 작업이 완료되면 \[Esc\] 키를 누르십시오.

![](/img/media/image208.jpeg)![](/img/media/image209.jpeg)

**Fig. 6.9** Modify nerve markers as shown on \[Panorama\] (left) and \[Axial\] (right) panes

**\[임플란트\]**

Dental 탭에서는 임플란트 계획 수립 및 수술 시뮬레이션을 수행할 수 있습니다. OnDemand3D™의 임플란트 라이브러리에는 주요 제조사의 실제 크기 임플란트 픽스처 및 어버트먼트가 포함되어 있습니다.이 탭에서 사용할 수 있는 분석 도구로는 \[Bone Density Graph\] 및 \[Deviation\] 등이 있습니다.

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th ></th>
<th >

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td >

![](/img/media/image210.png)![](/img/media/image211.png)![](/img/media/image212.png)![](/img/media/image213.png)![](/img/media/image214.png)![](/img/media/image215.png)![](/img/media/image216.png)

</td>
<td >

임플란트 라이브러리에서 임플란트 픽스처를 선택하여 배치할 수 있습니다.

</td>
</tr>
<tr>
<td ></td>
<td >

이전에 선택한 임플란트를 배치할 수 있습니다.

</td>
</tr>
<tr>
<td ></td>
<td >

임플란트 내부 및 주변의 골 밀도 정보를 그래프 및 색상 맵으로 표시합니다.

</td>
</tr>
<tr>
<td ></td>
<td >

배치된 임플란트의 속성을 확인할 수 있습니다.

</td>
</tr>
<tr>
<td ></td>
<td >

어버트먼트 라이브러리를 제공합니다.

</td>
</tr>
<tr>
<td ></td>
<td >

두 임플란트 간의 편차를 계산할 수 있습니다.

</td>
</tr>
<tr>
<td ></td>
<td >

가상 치아를 생성할 수 있습니다.

</td>
</tr>
</tbody>
</table>

**선택 및 배치**

![](/img/media/image217.png)\[Implant Library\] 창에서는 제조사 목록, 제품 라인 목록, 미리보기 창 및 개별 임플란트 모델을 선택할 수 있는 영역을 제공합니다.

**Fig. 6.10** \[Implant Library\] Window

![](/img/media/image223.png)**Fig. 6.11** Add to favorites

![](/img/media/image220.png)‘제조사(Manufacturers)’ 섹션에는 \[즐겨찾기\], \[전체\], \[사용자 정의\]의 세 가지 탭이 있습니다. 제품 라인 또는 임플란트를 \[즐겨찾기\]에 추가하려면, 해당 항목을 마우스 오른쪽 버튼으로 클릭한 후 \[Add Favorite\]을 선택하십시오. 사용자는 \[사용자 정의(Custom)\] 탭으로 이동하여 직접 임플란트를 생성할 수도 있습니다. \[New Implant\] 창에서 새 임플란트의 이름과 파라미터를 입력한 후 \[OK\]를 누르십시오.

**Fig. 6.12** Create custom implants

**배치**

![](/img/media/image222.jpeg)임플란트 픽스처를 배치하려면, 가상 임플란트를 배치할 위치를 클릭한 후, 아래에 표시되는 대화 상자에서 해당하는 치아 번호를 선택하십시오. 기본 치아 번호 체계는 필요에 따라 \[Preference\] 메뉴에서 변경할 수 있습니다.

임플란트 픽스처가 삽입된 후에는, 제공되는 모든 창에서 임플란트의 위치를 조정하거나 재배치할 수 있습니다.마우스로 클릭한 후 드래그하여 조정하십시오.

![](/img/media/image224.jpeg)더 정밀한 위치 조정을 위해서는 \[Verification\] 탭으로 이동하십시오.

**Fig 6.14** Implant Placing Simulation

**골밀도 그래프**

이 도구는 각 임플란트에 대한 골밀도 정보를 그래프로 제공합니다. 해당 정보는 두 가지 방향으로 표시됩니다: 상악-하악 방향(위쪽 두 그래프)과 임플란트 수직 방향(아래쪽 그래프)입니다. \[Implant Task Tools\]에서 \[Bone Density\] 그래프를 클릭한 후, 해당 임플란트의 ID를 선택하십시오. 사용자는 임플란트 픽스처 내부와 외부의 골밀도 정보를 모두 확인할 수 있습니다. \[Thickness\]는 임플란트 주변의 껍질 두께를 의미하며, 이 두께를 기준으로 골밀도 값이 산출됩니다. \[Bone Density Graph\]가 열린 상태에서 임플란트에 변경 사항이 발생하면, 해당 내용이 그래프에 즉시 반영되어 업데이트됩니다.

![](/img/media/image225.jpeg)

**Fig. 6.15** Bone Density Information shown in graph and color map form

<table >
<colgroup>
<col  />
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th >

<strong>Lekholm and Zarb Scale</strong>

</th>
<th >

<strong>Lower Bound</strong>

</th>
<th >

<strong>Upper Bound</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td >

<strong>D1</strong>

</td>
<td >

1250 HU 이상

</td>
<td ></td>
</tr>
<tr>
<td >

<strong>D2</strong>

</td>
<td >

850 HU

</td>
<td >

1250 HU

</td>
</tr>
<tr>
<td >

<strong>D3</strong>

</td>
<td >

350 HU

</td>
<td >

850 HU

</td>
</tr>
<tr>
<td >

<strong>D4</strong>

</td>
<td >

150 HU

</td>
<td >

350 HU

</td>
</tr>
<tr>
<td >

<strong>D5</strong>

</td>
<td ></td>
<td >

150 HU 이하

</td>
</tr>
</tbody>
</table>

![](/img/media/image227.png)

![](/img/media/image228.png)추가 옵션을 확인하려면 임플란트 픽스처를 마우스 오른쪽 버튼으로 클릭하십시오. 그러면 아래와 같은 드롭다운 메뉴가 나타납니다.

**Fig. 6.16** Implant Right-click menu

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

<strong>제조사 임플란트 목록</strong>

</td>
<td >

동일 제조사의 다른 임플란트로 기존 임플란트를 교체할 수 있는 빠른 메뉴를 제공합니다.

</td>
</tr>
<tr>
<td >

<strong>임플란트 복사</strong>

</td>
<td >

![](/img/media/image229.png)선택한 임플란트를 각도 및 거리 설정과 함께 복사할 수 있습니다.<br />
[Distance]는 원본 임플란트 픽스처에서 복사된 픽스처까지의 거리를 의미합니다.<br />
[Direction]은 복사된 임플란트가 원본 임플란트의 오른쪽 또는 왼쪽에 배치될지 선택합니다.<br />
[Linked]를 선택하면 복사된 임플란트가 원본과 동일한 각도를 유지합니다.<br />
[Unlink]를 하려면 임플란트를 마우스 오른쪽 버튼으로 클릭한 후 [Unlink Implant]를 선택하십시오.<br />
[Amount]는 복사할 임플란트의 개수를 의미합니다.

</td>
</tr>
<tr>
<td >

<strong>임플란트 재배치</strong>

</td>
<td >

라이브러리에서 다른 임플란트로 교체할 수 있습니다.

</td>
</tr>
<tr>
<td >

<strong>임플란트 회전</strong>

</td>
<td >

임플란트를 회전할 수 있습니다.

</td>
</tr>
<tr>
<td >

<strong>임플란트 숨기기</strong>

</td>
<td >

선택한 임플란트를 숨길 수 있습니다.

</td>
</tr>
<tr>
<td >

<strong>임플란트 제거</strong>

</td>
<td >

선택한 임플란트를 삭제할 수 있습니다.

</td>
</tr>
<tr>
<td >

<strong>임플란트 고정</strong>

</td>
<td >

선택한 임플란트의 위치와 정보를 잠글 수 있습니다.

</td>
</tr>
<tr>
<td >

<strong>임플란트 속성</strong>

</td>
<td >

![](/img/media/image230.jpeg)임플란트 속성을 확인 및 편집할 수 있습니다. [Modify Implant] 대화 상자가 열리며 주요 속성을 모두 확인할 수 있습니다.<br />
[Change]를 선택하면 ‘Tooth Number’ 정보도 변경할 수 있습니다.

</td>
</tr>
</tbody>
</table>

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th >

<strong>어버트먼트 붙이기</strong>

</th>
<th >

어버트먼트를 부착할 수 있습니다.

</th>
</tr>
</thead>
<tbody>
<tr>
<td >

<strong>어버트먼트 회전</strong>

</td>
<td >

선택한 어버트먼트를 회전할 수 있습니다.

</td>
</tr>
<tr>
<td >

<strong>어버트먼트 제거</strong>

</td>
<td >

선택한 어버트먼트를 제거할 수 있습니다.

</td>
</tr>
<tr>
<td >

<strong>뼈 밀도 그래프</strong>

</td>
<td >

임플란트 [Bone Density Graph]로 바로 이동할 수 있으며, 선택한 임플란트 픽스처 내부 및 주변의 골밀도 정보를 표시합니다.

</td>
</tr>
<tr>
<td >

<strong>임플란트 색깔 변경</strong>

</td>
<td >

![](/img/media/image233.jpeg)선택한 임플란트의 색상을 변경하여 색상 구분이 가능합니다.


<strong>Fig. 6.19</strong> Change implant color

</td>
</tr>
<tr>
<td >

<strong>어버트먼트 색깔 변경</strong>

</td>
<td >

선택한 어버트먼트의 색상을 변경할 수 있습니다

</td>
</tr>
</tbody>
</table>

**목록**

![](/img/media/image235.png) 이 도구는 현재 배치된 모든 임플란트에 대한 정보를 제공합니다. 임플란트 ID, 근단/치관 직경(apical/coronal diameters), 각 임플란트의 길이 등이 포함됩니다.\
이 창에서 \[Show\], \[Hide\], \[Remove\], \[Locate\] 기능을 모두 사용할 수 있습니다.

**Fig. 6.20** \[Implant Manager\]

**어버트먼트**

사용자는 라이브러리에서 임플란트 픽스처에 어버트먼트를 배치할 수 있습니다.

**편차**

이 도구는 두 임플란트 간의 편차(각도, 전체, 측방, 깊이 편차 분석 포함)를 계산할 수 있습니다.

![](/img/media/image237.jpeg)

**가상 치아**

가상 치아(Virtual Tooth)를 삽입하려면, 먼저 임플란트 픽스처와 어버트먼트를 배치해야 합니다. 작업 표시줄(Task Bar)에서 \[Implant\]를 클릭한 후 \[Virtual Tooth\]를 클릭하여 모델을 생성하십시오. 3D 평면에서는 가상 치아를 이동, 크기 조정 및 회전할 수 있습니다.

![A picture containing text, several Description automatically generated](/img/media/image238.jpeg)![](/img/media/image240.png)

**Fig. 6.22** \[Virtual Tooth\] Generation **Fig. 6.23** \[Virtual Tooth\] Generation on 4 main panes of OnDemand3D™

**참조**

![](/img/media/image243.jpeg)두 개의 파란색 선이 교차하는 지점을 \[Reference\] 포인트라고 하며, 이는 \[Cross Sectional\] 창에 표시됩니다. 더 자세히 확인하려면 \[Task Tools\]에서 \[Reference\]를 선택한 후 원하는 위치를 클릭하십시오. 임플란트 픽스처를 배치하기 전에 이 도구를 사용하는 것이 권장됩니다.

**Fig. 6.24** \[Reference\] lines and the \[Cross Sectional\] pane

![](/img/media/image245.jpeg)**스카우트**

사용자는 \[Scout\] 이미지를 활용하여 다른 Axial 슬라이스로 전환하거나, 전체 CT 데이터 중에서 관심 영역을 조정할 수 있습니다. 파노라마 이미지에 부비동(sinus)이 과도하게 표시되는 경우, 해당 도구를 사용하여 관심 영역을 조정할 수 있습니다

Fig. 6.25, 파란색 선은 Axial 슬라이스의 위치를 나타냅니다. 주황색 사각형 내부는 사용자가 지정한 관심 영역입니다. 전체 두개골이 필요하지 않은 경우, 주황색 사각형의 영역을 변경하여 관심 영역을 설정할 수 있습니다.

> **Fig. 6.25** \[Scout\] View

**측정 목록**

각 측정값은 슬라이스에 배치될 때마다 목록에 추가됩니다. 목록의 항목을 더블 클릭하면 해당 측정이 위치한 슬라이스로 즉시 이동할 수 있습니다.

![](/img/media/image246.png)

**Fig. 6.26** Double-click on an entry in the \[Measure List\] to jump to the slice with the measurement.

**축 및 리슬라이싱**

이 도구는 CT 데이터의 축을 조정하는 데 사용합니다. 파란색 참조선을 드래그하여 축을 재조정한 후, \[Reslice\]를 클릭하면 새로 정렬된 DICOM 데이터로 재슬라이싱할 수 있습니다. 보다 쉽게 확인하려면 \[Show Grids\]를 체크하여 그리드를 활용하시기 바랍니다. 회전 각도는 \[Axial\] 창에 노란색으로 표시되며, \[3D\] 창의 노란색 선은 치아의 수평면을 나타냅니다. 사용자가 재슬라이싱을 선택할 경우, 대부분의 레이아웃 설정과 미리 그려진 아치 정보가 함께 초기화된다는 점에 유의하시기 바랍니다.

![](/img/media/image247.jpeg)**Fig. 6.27** To temporarily change the axes instead of reslicing, press \[OK\]

**환경 설정**

대부분의 사용자 소프트웨어 환경 설정은 이 메뉴에서 지정하며, 모든 향후 프로젝트에 적용됩니다.

![](/img/media/image257.png)아래와 같이 \[Preferences(환경 설정)\] 메뉴에는 \[View(보기)\], \[Settings(설정)\], \[Color(색상)\]의 세 가지 탭이 있습니다. 기본 \[View\] 탭에서는 해시 라인, 신경 세그먼트, 임플란트 안전 실린더 등의 표시 여부를 설정할 수 있습니다. \[Settings(설정)\] 탭에서는 신경의 기본 반경(단위: mm), 치아 번호 체계, Auto Pano(자동 파노라마) 설정 등 고급 환경 설정을 지정할 수 있습니다. 곡선, 신경, 참조선의 색상을 변경하려면 \[Color(색상)\] 탭을 참조하시기 바랍니다.

**Fig. 6.28** Dental \[Preferences\]

![](/img/media/image21.png)

**추가 도구**

구강 내 스캔 또는 3D 모델 스캔 정렬을 위해, 사용자는 Dental 탭 상단의 회색 바에 제공된 \[Model\] 및 \[Maxilla\] 버튼을 사용할 수 있습니다.

**\[정렬\]**

\[Align(정렬)\] 기능은 구강 내 스캔 또는 3D 모델 스캔 데이터를 환자의 DICOM 데이터와 병합하는 데 사용됩니다. 아래는 구강 내 스캔/3D 모델 스캔을 환자 DICOM 데이터와 정렬하는 사용자의 워크플로우 예시입니다.

**\| 1 \|** 상단 회색 바에서 \[Maxilla\]를 클릭한 후, \[Maxilla\] 또는 \[Mandible\]을 선택하여 볼륨 클리핑 방향을 지정하십시오. \[Align Model Wizard Step\] 단계에서는 3D 창의 왼쪽에 있는 스크롤 바를 사용하여 클리핑할 볼륨의 범위를 조정할 수 있습니다.

> ![](/img/media/image261.jpeg)

**Fig. 6.29** Clipping Direction \[Maxilla\] (left), \[Mandible\] (right)

![](/img/media/image253.jpeg)**\| 2 \|** \[Model\]을 클릭한 후 \[Align\]을 선택하십시오.

**Fig. 6.30** Align Model Wizard Step

**\| 3 \|** 모델 데이터 불러오기: DBM에서 바로 구강 내/3D 모델 STL 파일을 불러오거나, 오른쪽 하단의 \[…\] 버튼을 클릭하여(빨간색 및 파란색 표시 참고) PC에서 파일을 선택하십시오.

![](/img/media/image267.jpeg)**\| 3(A) \|** Align Type 선택: Align Type(정렬 유형)을 선택할 때 DICOM 데이터에 대해 Bone 또는 Soft Tissue 중 하나를 선택하십시오. Bone에 정렬을 선택하면 STL의 색상이 자동으로 Soft Tissue로 지정되고, Soft Tissue에 정렬을 선택하면 STL의 색상이 자동으로 Bone White로 지정됩니다.

**Fig. 6.31** Align Type - Bone (left) VS Soft Tissue (right)

![](/img/media/image256.png)**\| 3(B) \|** 표면 밀도 조정: \[Density for Surface\]를 사용하여 밀도(임계값) 설정을 조정해 환자의 이미지를 선명하게 만드십시오. 밀도 바를 좌우로 이동하여 값을 조정할 수 있습니다. 최적의 결과를 얻으려면 산란과 노이즈가 최소화된 가장 선명한 이미지를 만들도록 조정하십시오.

**Fig. 6.32** Density for Surface

![](/img/media/image59.png)

**\| 4 \|** **대응점 지정**\
STL 데이터를 불러오고 Align Type 및 Density for Surface를 조정한 후, 각 데이터셋에서 3~10개의 대응점을 더블 클릭하여 3D와 3D Surface에서 선택하십시오. Align Model Wizard Step 창의 왼쪽에 있는 툴바를 사용하여 초기화, 회전, 이동, 확대/축소, 윈도잉 조정, SR 포인트 전체 삭제 등을 수행할 수 있습니다. 정렬을 진행하고 정확한 결과를 얻으려면 RMSE(Root Mean Square Error)가 1.000(mm) 미만이어야 합니다. 대응점이 허용 범위 내에 있으면 RMSE 값이 녹색으로 표시되고, 그렇지 않으면 빨간색으로 표시됩니다. 일반적으로 RMSE가 0.200(mm) 미만일 때 최상의 결과를 얻을 수 있습니다.

![](/img/media/image265.jpeg)

**Fig. 6.33** Three corresponding points have been selected on the 3D and 3D Surface

![](/img/media/image266.jpeg)![](/img/media/image59.png)

**Fig. 6.34** RMSE of 0.088

**\| 5 \|** \[Next\]를 클릭하여 다음 단계로 진행하거나, \[Cancel\]을 클릭하여 Align Model Wizard Step 창을 닫으십시오.

![](/img/media/image269.jpeg)**\| 6 \|** 최종 단계에서 Axial 및 Cross-Sectional 뷰를 스크롤하여 STL 데이터가 환자 데이터와 밀착되어 있는지 확인하십시오. Axial 및 Cross-Sectional 창에 표시된 색상 윤곽선이 STL 데이터를 나타냅니다. 윤곽선이 올바르게 정렬되었음을 확인한 후 \[OK\]를 클릭하여 정렬을 완료하십시오.

**Fig. 6.35** 108 Alignment Verification (STL data is tightly in contact with the patient data)

![](/img/media/image59.png)

**\[3D 모델\]**

\[Model\]을 클릭한 후 \[3D Model\]을 선택하면 사용 가능한 3D 모델 목록을 확인하고 편집할 수 있습니다.

\[Import\]를 클릭하여 정렬된 데이터에 3D 모델을 가져올 수 있습니다. 객체 이름을 입력하고, 3D 모델을 \[Patient\] 데이터에 가져올지, 이전에 정렬된 STL 데이터(\[Guide/Stone\])에 가져올지 선택할 수 있습니다.

![테이블이(가) 표시된 사진](/img/media/image272.png) ![](/img/media/image273.png)

**Fig. 6.37** 3D Model List **Fig. 6.38** Input object name and select import type

가져온 3D 모델의 가시성, 색상, 윤곽선은 사용자의 환경에 맞게 조정할 수 있습니다. 해당 설정을 변경하려면, 전구 아이콘을 클릭하여 가시성을, 색상 막대를 클릭하여 색상을, 치아 아이콘을 클릭하여 윤곽선을 변경할 수 있습니다.

![](/img/media/image274.jpeg)![](/img/media/image272.png)

![](/img/media/image275.png)**Fig. 6.39** Adjust visibility, color and contour line **Fig. 6.40** Select 3D Model Color

**Fig. 6.40** Final result of implant planning and 3D model alignment performed in the \[Dental Tab\]

### 검증(레이아웃)

![](/img/media/image276.png)DVR 모듈은 3D 치과 재구성을 위한 표준 모듈입니다. 이 모듈은 파노라마, 검증, TMJ, 교정 교합, 양측 TMJ, Airway 등 6가지의 다양한 레이아웃을 포함하고 있습니다. DVR에서는 실제 크기의 임플란트 픽스처 및 어버트먼트 라이브러리, 그리고 구강 내/3D 모델 스캔 데이터 정렬 기능을 활용하여 임플란트 수술을 시뮬레이션할 수 있습니다.

**Fig. 6.41** \[Verification Tab\] Layout

![](/img/media/image277.png)특정 임플란트 픽스처에 대해 \[Verification\]에 접근하려면, \[Dental\] 탭에서 임플란트를 먼저 클릭한 후 \[Verification\] 탭을 클릭하거나, 임플란트에서 마우스 오른쪽 버튼을 클릭하여 \[Verification\]을 선택할 수 있습니다. 두 개 이상의 임플란트가 있는 경우, 아래 그림과 같이 네 개의 창 위에 위치한 툴바에서 임플란트 ID를 사용하여 임플란트 간 전환이 가능합니다.

**Fig. 6.42** \[Verification Tab\] Top Toolbar

> ![](/img/media/image278.jpeg) 위에 표시된 ![](/img/media/image279.png)아이콘은 임플란트의 재정렬(orientation) 기능을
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
> ![](/img/media/image280.png)
>
> 설정한 모든 변경 사항은 아이콘을 사용하여 되돌릴 수 있습니다.
>
> ![](/img/media/image281.png)

**Fig. 6.43** \[Reorientation\]

\[검증\] 탭에는 두 가지 작업 도구만 포함되어 있습니다.

\- \[Axis & Reslice\]: DICOM 데이터를 재슬라이싱하고 축을 재설정하는 기능입니다.

\- 소프트웨어 환경 설정에 접근하는 기능입니다.

> ![](/img/media/image282.jpeg)

**Fig. 6.44** Verification Task Tools

### MPR (레이아웃)

![A picture containing text, monitor, screen, electronics Description automatically generated](/img/media/image283.jpeg) \[MPR\] 탭에서는 Coronal, Sagittal, Axial, 3D 등 네 가지 뷰의 렌더링을 제공합니다. \[MPR\] 탭을 통해 사용자는 관심 영역을 쉽게 탐색할 수 있습니다. X, Y 파란색 축을 회전하거나 이동하여 진단이 필요한 각도와 영역을 손쉽게 조정할 수 있습니다.

**Fig. 6.45** \[MPR Tab\] Layout

![](/img/media/image284.jpeg)Sagittal 평면을 선택하면 \[3D-Zoom\]으로 전환되어, 아래 그림과 같이 관심 있는 부위만 집중적으로 분석할 수 있습니다. 영역의 크기는 \[3D Zoom\] 큐브 끝에 있는 네비게이션 포인트로 쉽게 조정할 수 있으며, \[x\]를 이동하여 원하는 위치로 조정할 수 있습니다. MPR 뷰로 돌아가려면 작업 표시줄에서 \[3D MPR\]을 클릭하십시오

**Fig. 6.46** \[3D Zoom\]

### 파노라마 (레이아웃)

\[Panorama\] 탭에서는 파노라마 영상에 대해 Panorama, Panorama Thickness MPR, Panorama VR, Panorama MIP의 네 가지 렌더링 방식을 제공합니다. 화면의 오른쪽에서는 Axial 및 3D 패널을 확인할 수 있습니다.

![](/img/media/image285.png).**Fig. 6.47** \[Panorama Tab\] Layout

### 측두하악관절 (레이아웃)

사용자가 측두하악관절(Temporomandibular Joint)을 분석할 수 있도록 **Axial**, **3D**, **Coronal**, **Sagittal**의 네 가지 뷰를 제공하도록 설계되었습니다. \[TMJ\] 레이아웃에서는 다음의 두 가지 작업 도구가 특화된 기능으로 제공됩니다.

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

![](/img/media/image286.png)

</td>
<td >

[Arch/Curve] 도구는 [Axial] 패널의 TMJ 영역에 반(半) 육각형 형태의 아치/커브를 그리는 데 사용되며, 이를 통해 [Coronal] 및 [Sagittal] 평면의 영상이 생성됩니다

</td>
</tr>
<tr>
<td >

![](/img/media/image287.png)

</td>
<td >

아치/커브를 수정하는 데 사용됩니다

</td>
</tr>
</tbody>
</table>

![](/img/media/image288.png)**Fig. 6.48** \[TMJ Tab\] Layout

![](/img/media/image59.png)

### 양쪽-측두하악관절(레이아웃)

TMJ\] 레이아웃에서 이미 그려진 아치/커브를 반대쪽에 대칭으로 표시합니다. 아치/커브를 변경하려면 \[Task Tools\]의 **\[Modify\] 도구**를 사용하십시오

![](/img/media/image291.png)

**Fig. 6.49** \[Bilateral TMJ Tab\] Layout

### 교정 (레이아웃)

환자의 교합 상태 및 전반적인 대칭성을 재구성된 영상으로 제공합니다. 해당 레이아웃은 Panorama, Axial, 3D의 세 가지 영상 패널로 구성됩니다. 여기 표시된 것과 같이 \[Arch/Curve\] 도구를 다시 사용하여 치아 사이에 반육각형 형태의 아치/커브를 그리십시오.

![](/img/media/image292.jpeg)

**Fig. 6.50** Draw Arches from Task Bar to use Orthodontic tab

![](/img/media/image294.png)

### 기도 (레이아웃)

기도 용적을 쉽게 계산하고 상태를 분석하는 데 사용됩니다. 기도를 계산하려면 작업 표시줄에서 \[Auto Detect\]를 클릭하거나, 인두(pharynx) 영역의 상부부터 하부 끝까지 \[Manual Path\]에서 4개의 지점을 설정하십시오.

> ![](/img/media/image296.png)\[3D View\]를 사용하면 \[3D\] 뷰의 표시 방식을 Volume 또는 Surface Only로 변경할 수 있습니다.
>
> \[Endo / Graph\]는 우측 하단 Endo 패널의 레이아웃을 Endo와 Airway Graph 간에 전환합니다.
>
> \[Color\] 옵션은 기도 각 영역 또는 단면별 색상을 설정하는 데 사용됩니다.
>
> \[MinArea\]는 기도의 가장 협소한 영역으로 관심 지점을 이동합니다.
>
> \[Remove\] 옵션은 메쉬를 제거하고 기도 계산을 처음부터 다시 수행하는 데 사용됩니다.
>
> ![](/img/media/image297.jpeg)
>
> **Fig. 6.53** \[Airway\] Layout
