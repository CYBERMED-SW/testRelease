---
id: 10-3D-Ceph
title: "10. 3D Ceph (선택 모듈)"
sidebar_label: "10. 3D Ceph"
sidebar_position: 10
---

## 3D Ceph (옵션)

3D Ceph(세팔로메트릭)은 3차원 환경에서 랜드마크, 선, 평면 사이의 상대적 상관관계를 계산하여 더욱 정밀하고 정확한 수치들을 제공합니다. 사용자는 분석, 교정 및 심미 치료 계획 수립을 위해 점(랜드마크), 선, 면 그리고 분석 함수들을 직접 정의하고 설정할 수 있습니다. 또한 사용자는 수술 전후 데이터와 같이 두 개의 데이터 세트를 중첩하여 결과를 분석할 수 있으며, 2D 사진을 활용하여 3D 볼륨 매핑을 하거나 환자 상담용 2D 엑스레이 영상을 생성할 수도 있습니다.

### 레이아웃

![](/img/media/image473.jpeg)MPR(Multi-Planar Reformation) 및 3D 뷰로 구성되어 있으며, 아래 그림에서 빨간색으로 표시된 추가 메뉴에는 \[Mode\], \[View Direction\] 등 다양한 도구가 포함되어 있습니다

**Fig. 10.1** 3D Ceph layout

### 워크플로우

환자 데이터를 불러온 후 \[Reorientation\] 모드를 사용하여 기준 축을 설정하는 것부터 시작합니다.

필요한 워크플로우는 다음 페이지의 도표를 참고하십시오

![](/img/media/image474.jpeg)**Fig. 10.2** 3D Ceph workflow chart

![](/img/media/image476.png)

3D Ceph에서 제공하는 네 가지 모드는 실제 사용 순서에 따라 아래와 같이 확인할 수 있습니다.

**Fig. 10.3** From left to right: \[Reorientation\], \[Tracing\], \[Edit\] and \[Display\].

### 단일 볼륨

The 단일 볼륨을 사용하여 세팔로메트릭 분석을 진행할 때의 사용자의 워크플로우 예시입니다.

**\[재정렬\]**

3D 볼륨의 기준 축을 설정할 수 있습니다. \[Task Tools\]에서 \[reorientation\]와 \[Do reori\]를 클릭하십시오. \[Select Reorientation Method\] 대화상자에서 원하는 재정렬 방법을 선택하십시오.

<table>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th >

<strong>Orientation Method</strong>

</th>
<th >

<strong>Landmarks</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>FH plane based method</strong>


<strong>(4 landmarks)</strong>

</td>
<td>

<strong>N</strong> (비근), <strong>L Or</strong> (왼쪽안와), <strong>R Or</strong> (오른쪽 안와), <strong>R Po</strong> (오른쪽 외이도)

</td>
</tr>
<tr>
<td>

<strong>UOP method</strong>


<strong>(5 landmarks)</strong>

</td>
<td>

<strong>N</strong> (비근), <strong>L FZP</strong> (왼쪽 전두관골점), <strong>R FZP</strong> (오른쪽 전두관골점), <strong>R Or</strong> (오른쪽 안와), <strong>R Po</strong> (오른쪽 외이도)

</td>
</tr>
</tbody>
</table>

선호하는 재정렬 방법에 따라, 마우스 커서 아래에 표시되는 설명을 참고하여 필요한 랜드마크 포인트를 올바른 위치에 배치하십시오. 랜드마크를 배치하려면 클릭하고, 필요할 경우 MPR 패널에 제공되는 초록색 \[X\]를 사용하여 정밀하게 위치를 조정하십시오

![실내, 앉아있는, 모니터, 컴퓨터이(가) 표시된 사진](/img/media/image477.jpeg)**Fig. 10.4** Place landmark points with the help of zoom image (highlighted in red) and MPR images (highlighted in white)

![](/img/media/image478.jpeg)![](/img/media/image478.jpeg)![](/img/media/image479.jpeg)**Fig. 10.5** The landmark can also be adjusted using the green **\[x\]** shown on the MPR images

![](/img/media/image480.png)드마크를 배치한 후, 파란색 화살표를 클릭하여 다음 랜드마크 포인트로 진행하십시오. 모든 랜드마크 배치가 완료되면 자동 재정렬(auto reorientation) 과정이 진행됩니다. \[Adjust orientation\] 대화상자를 사용하여 기준 축을 수동으로 조정할 수 있습니다

**Fig. 10.6** \[Adjust orientation\] dialog

**\[트레이싱\]**

![](/img/media/image481.jpeg)\[Orientation\]이 완료된 후, 안내 메시지가 표시되면 \[OK\]를 클릭하여 트레이싱(tracing) 단계로 진행하거나, 또는 \[Tracing\]을 클릭하여 제공된 3D 및 MPR 이미지를 사용해 나머지 랜드마크를 배치하십시오. 필요한 경우, 레이아웃 우측 상단에 있는 \[Undo\] 및 \[Redo\] 버튼을 사용할 수 있습니다..

**Fig. 10.7** Tracing the right hinge axis

![](/img/media/image21.png)\[List\]로 이동하면 전체 랜드마크 포인트 목록을 확인할 수 있으며, 필요할 때마다 포인트를 삭제할 수 있습니다

**\[편집\]**

높은 정확도를 위해 랜드마크 위치를 편집하려면 \*\*\[Edit\]\*\*를 누르고, 알파벳 순으로 정렬된 메뉴를 사용하여 각 포인트를 하나씩 확인하십시오. 랜드마크를 클릭하여 직접 편집하는 것도 가능합니다. 편집 모드에서는 빨간색 랜드마크 포인트가 노란색으로 표시됩니다. ![](/img/media/image482.jpeg)

**\[표시\]**

![실내, 전자기기, 앉아있는, 모니터이(가) 표시된 사진](/img/media/image483.jpeg)\[Display\]모드는 정의된 랜드마크, 선, 평면이 표시됩니다

**Fig. 10.8** 3D Ceph task tools can be accessed from \[Display\] mode

초기 트레이싱이 완료되면, 사용자는 \[Tools\] 섹션으로 이동하여 분석을 진행할 수 있습니다.

### 작업 도구

3D Ceph에서 제공되는 작업 도구(task tools)입니다

**\[챠트\]**

![](/img/media/image484.png)랜드마크 포인트를 이용해 계산된 분석 값을 표시합니다. OnDemand3D™에서는 기본적으로 ‘Dr.Cho’s Analysis’를 제공합니다. 분석 방법을 추가하거나 삭제할 수 있습니다.

**Fig. 10.9** Analysis values in mm

3D 볼륨에서 분석 값을 표시하려면 원하는 분석 값을 체크하거나 해제하십시오 \[Export\]를 클릭하면 분석 결과를 텍스트 파일 또는 엑셀 스프레드시트로 내보낼 수 있습니다.

**\[목록\]**

![텍스트, 스크린샷, 모니터이(가) 표시된 사진](/img/media/image485.png)랜드마크 포인트와 해당 좌표를 표시합니다

**Fig. 10.10** Landmark coordinates can also be exported

**\[사진\]**

사용자는 환자 사진을 3D 볼륨에 매핑할 수 있습니다. \[Photo\]를 클릭하면 \[Extract Surface\] 대화상자가 나타납니다. 파란색 윤곽선을 사용하여 Axial 이미지에서 관심 영역를 설정하십시오. 제공된 바를 사용하여 HU 임계값을 조정하면, 분홍색으로 강조된 영역이 환자의 피부 표면을 모두 덮을 때까지 조정할 수 있습니다. Axial 패널을 스크롤하여 모든 영역이 제대로 포함되었는지 확인하십시오

\[Generate\]를 클릭하여 환자의 표면 영역 모델을 렌더링하십시오. 3D 이미지가 생성된 후, 필요에 따라 조정한 뒤 \[OK\]를 눌러 다음 단계로 진행하십시오

![](/img/media/image486.png)

**Fig. 10.11** Adjust HU threshold for a surface model

환자 사진의 경로를 직접 지정한 후, 두 개의 주황색 원을 환자의 동공 위에 정확히 배치하십시오

![](/img/media/image487.jpeg)

![](/img/media/image488.jpeg)

**Fig. 10.12** Place the orange circles over the patient's pupils

\[Next\]를 클릭하십시오.

사진과 표면 모델에서 최소 네 개 이상의 대응점(corresponding points)을 선택하십시오. 각 데이터에서 점을 선택하면 해당 영역이 확대되어 \[Image Zoom\] 패널에 표시됩니다. 최적의 매핑 결과를 얻으려면 눈의 가장자리, 입, 코 중앙 등에서 대응점을 선택하는 것이 좋습니다.

![](/img/media/image489.jpeg)

![](/img/media/image21.png)**Fig. 10.13** Place corresponding points to map photo onto patient data

After최소 네 개 이상의 대응점을 배치한 후 \[Next\]를 클릭하십시오.

제공된 도구을 사용하여 불필요한 영역이나 왜곡된 부분을 제거할 수 있습니다. ![](/img/media/image490.png) ![](/img/media/image491.png)

![](/img/media/image492.jpeg) ![](/img/media/image493.png)

**Fig. 10.14** Use the provided tools to get rid of unnecessary areas

최종 이미지를 확인한 후에 \[OK\]를 클릭하여 매핑을 완료하고 매인화면으로 돌아가십시오.

![](/img/media/image494.jpeg)

**Fig. 10.15** The opacity levels and visibility of the photo can be adjusted using the slide bar provided (highlighted in red)

**\[엑스레이 이미지 생성\]**

\[Task Tools\]의 \[Preference\] 메뉴를 사용하여 X-ray 이미지 생성에 대한 환경 설정을 지정하십시오. 환경 설정이 완료되면 \[Make X-Ray\]를 클릭하십시오. \[Select Position\] 대화상자가 나타나면 원하는 X-ray 방향을 선택하고 \[OK\]를 클릭하여 X-ray 이미지 생성을 시작하십시오.

제공되는 네 가지 방향은 \[Lateral\], \[Frontal\], \[SMV: Submento Vertex\], \[Panoramic\]입니다.![](/img/media/image497.jpeg)

**Fig. 10.16** Lateral and SMV X-ray images generated using 3D Ceph

파노라마 X-ray의 경우, \[Draw Arch\] 대화상자가 나타납니다. 먼저 파노라마의 임계값(threshold) 값을 설정한 후, 제공된 Axial 패널에서 아치를 그리십시오. Sagittal 패널에서 ROI(관심 영역)를 설정한 뒤, 확인 후 \[OK\]를 누르십시오

![](/img/media/image499.jpeg)**Fig. 10.17** Generate a panoramic X-ray image by drawing an arch

X-ray 모드에서는 사용자가 연조직 프로필(soft tissue profilography)과 환자의 다각형 차트(polygonal chart)를 생성할 수 있습니다.화면 우측 상단의 \[Show/Hide\]를 사용하여 2D 이미지에서 랜드마크 포인트의 표시 여부를 설정할 수 있습니다. 또한, 화면 우측 상단의 \[Filter\] 또는 \[X-Ray Image\] 패널 우측 상단의 필터 옵션을 사용하여 2D 이미지의 필터를 조정할 수 있습니다.

**2D 챠트**

\[2D Chart\]에서 다양한 분석 방법에 따라 환자의 다각형 차트를 확인할 수 있습니다.

![텍스트, 스크린샷, 모니터이(가) 표시된 사진](/img/media/image500.png)제공된 드롭다운 메뉴에서 원하는 분석 방법을 선택하십시오. 용 가능한 분석 방법에는 COGS, Downs, Jarabak, Kim, McNamara, Ricketts, Steiner가 있습니다.

**Fig. 10.18** Select a preferred analysis method and \[Export\] if necessary

**내보내기**

생성된 X-ray 이미지는 제공된 \[Export\] 작업 도구를 사용하여 내보낼 수 있습니다. 허용되는 형식은 JPEG와 DICOM입니다

**세팅**

![](/img/media/image501.png) \[Settings\]를 클릭하면 아래에 표시된 \[Analysis Management\] 대화상자가 나타납니다. 네 개의 탭은 \[2DLandmark\], \[2DReference\], \[2DAnalysis\], \[2DProfileline\]입니다 각 탭에는 랜드마크, 기준점, 분석, 프로필라인의 이름과 해당 세부 정보 및 설정이 나열됩니다. 기존 값을 변경하려면, 다른 옵션을 선택한 후 \[Save changes\]를 클릭하십시오

**Fig. 10.19** 2D analysis settings

**기타 옵션**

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

<strong>Add</strong>

</td>
<td>

값을 목록에 추가합니다(랜드마크, 기준점 등). 랜드마크의 경우, 해당 3D 랜드마크를 함께 설정하십시오.

</td>
</tr>
<tr>
<td >

<strong>Remove</strong>

</td>
<td>

값을 삭제합니다.

</td>
</tr>
<tr>
<td >

<strong>Export</strong>

</td>
<td>

랜드마크는 OLF(Ortho Landmark File) 형식으로, 분석 결과는 OAF(Ortho Analysis File) 형식으로, 프로필로그래피는 Ortho Profile line File 형식으로 내보낼 수 있습니다.

</td>
</tr>
<tr>
<td >

<strong>Import</strong>

</td>
<td>

OAF 및 OLF 형식의 파일을 라이브러리에 추가할 수 있습니다.

</td>
</tr>
</tbody>
</table>

**\[양측 측두하악관절\]**

![](/img/media/image502.jpeg)환자의 TMJ(측두하악관절) 단면을 양측으로 표시합니다. \[Bilateral TMJ\]를 클릭한 후, \[Arch/Curve\] 도구를 사용하여 환자의 관절돌기(콘딜) 위에 다각형 형태를 그리십시오. TMJ 뷰는 그려진 아치/커브에 따라 생성되며, 필요할 경우 \[Modify Curve\] 도구를 사용하여 아치/커브를 수정할 수 있습니다

**Fig. 10.20** Bilateral TMJ layout

**\[측두하악관절\]**

![](/img/media/image503.jpeg) \[Bilateral TMJ\]와 달리 한쪽 관절돌기에 대한 단일 뷰를 생성합니다.

**Fig. 10.21** TMJ view on 3D Ceph

**\[설정\]**

\[Task Tools\]에서 \[Preference\]를 클릭하여 X-ray 생성 옵션을 설정하십시오

![](/img/media/image504.png)**Fig. 10.22** 3D Ceph preferences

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

<strong>Perspective</strong>

</td>
<td>

재정렬 후, Right position(R Po) 랜드마크가 트레이싱되면 X-ray 이미지는 R Po(X, Z) 좌표에서 생성됩니다.

</td>
</tr>
<tr>
<td>

<strong>Parallel</strong>

</td>
<td>

X-ray 이미지는 고정된 좌표 대신 다양한 평행 광선을 사용하여 생성됩니다.

</td>
</tr>
<tr>
<td>

<strong>X-ray Source to Film</strong>

</td>
<td>

IX-ray 방식이 [Perspective]로 선택된 경우, X-ray 소스와 필름 간의 거리를 조정할 수 있습니다. (범위: 1000–2000 mm / 기본값: 1650 mm)

</td>
</tr>
<tr>
<td>

<strong>Center of Ear Rods to Film</strong>

</td>
<td>

X-ray 방식이 [Perspective]로 선택된 경우, Ear Rods 중심에서 필름까지의 거리를 조정할 수 있습니다. (범위: 10–300 mm / 기본값: 150 mm)

</td>
</tr>
<tr>
<td>

<strong>X-Ray Resolution</strong>

</td>
<td>

X-ray의 해상도(mm/pixel). (범위: 0.05–1 mm / 기본값: 0.50 mm)


(해상도가 낮을수록 품질이 높고 이미지 크기가 커집니다.)

</td>
</tr>
<tr>
<td>

<strong>Inverse X-ray</strong>


<strong>camera position</strong>

</td>
<td>

X-ray 카메라 위치 반전.


(예: lateral이 오른쪽에서 왼쪽이 아닌 왼쪽에서 오른쪽으로 설정됨)

</td>
</tr>
</tbody>
</table>

**Landmark DB**

![](/img/media/image505.png) \[Preference\] 메뉴의 좌측 하단에 있는 \[Landmark DB\]를 클릭하여, 사용자의 라이브러리에 랜드마크, 기준점, 분석 방법 및 이들 간의 관계(예: 거리, 각도 등)를 정의할 수 있습니다. 랜드마크의 순서를 변경하려면 클릭하여 드래그하거나, 제외하려면 체크를 해제하십시오. 각 랜드마크의 설명, 뷰 위치, 클립 평면 설정 등도 변경할 수 있으며, 변경 사항은 \[Save changes\] 버튼을 사용하여 저장할 수 있습니다. 2D 분석 설정과 마찬가지로, 사용자는 \[Add\] 버튼을 사용하여 직접 랜드마크, 기준점, 분석 방법을 추가하거나, \[Remove\]를 사용하여 불필요한 항목을 삭제할 수 있습니다. 랜드마크, 기준점, 분석 방법을 추가할 때 필요한 정보는 각각 다릅니다.

**Fig. 10.23** 3D landmarks, references, and analyses

랜드마크는 뷰 위치(view position)와 클립 평면(clip plane) 설정이 필요하며, 기준점과 분석은 설명(description)과 수식(formula)이 필요합니다

![](/img/media/image509.png)

**Fig. 10.24** Landmarks (left) require view position and clip plane settings, while references (middle), and analyses (right) require a description and a formula to match. Please refer to (Appendixes B and C) for more information on formulas used in 3D Ceph for both 2D and 3D cephalometric analyses.

3D 볼륨 위에 MPR 오버레이를 표시합니다. 사용자가 커스텀 랜드마크를 입력할 때는 \[View Position\]과 \[Clip Plane\]설정을 사용하여 해당 랜드마크의 이상적인 시각화 설정을 지정할 수 있습니다 \[Import\] 및 \[Export\] 버튼을 사용하여 랜드마크 포인트, 기준점, 분석 정보 등을 OLF 또는 OAF 데이터로 가져오거나 내보낼 수 있습니다.

![](/img/media/image512.jpeg)

**Fig. 10.25** For landmarks that are seen better on MPR panes, the software shows a MPR overlay on top of the 3D volume. When inputting custom landmarks, the user can use the \[View Position\] and \[Clip Plane\] (see **Fig. 10.24**) settings to set the corresponding landmarks' ideal visualization settings Users can also use the \[Import\] and \[Export\] buttons import and export landmark point, reference and analysis information as OLF or OAF data.

**\[Additional Tools\]**

![](/img/media/image521.png)**뷰 방향**

**Fig. 10.26** Select preferred viewing direction

**랜드마크**

![](/img/media/image529.png)\[Show All\] 또는 \*\*\[Show Visible Only\]\*\*가 포함되어 있으며, 랜드마크 포인트의 이름, 좌표, 평면/선의 표시 여부 등도 설정할 수 있습니다

**Fig. 10.27** Landmark

**가시성 설정**

> ![](/img/media/image530.png)Choose 랜드마크, 축, 그리드, 사진, MPR 등의 표시 여부를 설정할 수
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

![](/img/media/image531.png)\[Clip plane\] 도구를 사용하면 사용자가 트레이싱한 결과에 따라 3D 볼륨의 특정 평면을 클립(자르기)할 수 있습니다. 드롭다운 메뉴에서 클립할 평면을 선택하십시오. 반대쪽 평면을 클립하려면 \[Reverse\]를 체크하십시오. \[Go\]를 클릭하면 조정된 카메라 각도에서 볼 수 있으며, 슬라이드 바를 사용해 평면의 위치를 추가로 조정할 수 있습니다.

**Fig. 10.29** Clip a plane on 3D Ceph

**퓨전 스케일**

> ![](/img/media/image532.png)두 세트의 볼륨 데이터가 3D Ceph에 로드된 경우, 사용자는 슬라이드 바를 사용하여 Primary 데이터와 Secondary 데이터의 스케일을 조정할 수 있습니다..

**Fig. 10.30** The scale rate of the two volumes

### 이중 볼륨

두 세트의 데이터를 동시에 불러와 중첩(superimposition) 및 비교 분석을 수행하는 방법을 다룹니다. 이중 볼륨 분석은 수술 전·후 데이터, 치료 전·후 데이터 등 두 가지 볼륨을 비교하여 정밀한 세팔로메트릭 분석 및 결과 평가에 활용할 수 있습니다.

![](/img/media/image533.png)

![](/img/media/image534.png) DBM에서 두 세트의 데이터를 선택하십시오.

**Fig. 10.31** Select two sets of data using the \[Ctrl\] key

![](/img/media/image535.jpeg)\[Loading Options\] 창에서 두 데이터를 다시 선택한 후 \[OK\]를 누르십시오.

**Fig. 10.32** The software will load the primary data first, allowing the user to switch between primary and secondary using the menu provided on the top right corner. After superimposition, users will also be able to switch to Fused mode.

![](/img/media/image536.jpeg)\[Superimposition\]를 눌러 Fusion 마법사를 실행하십시오. Fusion 마법사가 시작됩니다.

**Fig. 10.33** Set which data is Primary and which is Secondary; SWAP if needed

\[Next\]를 클릭하여 수동 정합(manual registration) 단계로 진행하십시오.![](/img/media/image537.jpeg)

**Fig. 10.34** Use the mouse cursor to align; drag or scroll to rotate

Secondary 데이터를 드래그하여 이동시키고, 마우스 스크롤을 사용하여 회전시켜 두 볼륨을 정렬하십시오

\[Next\]를 클릭하여 데이터의 VOI(Volume of Interest, 관심 영역)를 설정하십시오.

![](/img/media/image538.jpeg)VOI는 자동 정합(automatic registration)에 필요합니다. 제공된 Axial, Sagittal, Coronal 패널을 사용하여 VOI 박스의 크기를 조정하십시오. VOI는 해부학적 변화가 적은 안정적인 영역(예: Nasion 또는 Sella)에 설정하는 것이 권장됩니다.

![](/img/media/image59.png)**Fig. 10.35** Set VOI over a fairly stable area for highest accuracy

![](/img/media/image539.jpeg)\[Next\]를 클릭하여 자동 정합(automatic registration) 단계로 진행한 후, \[OK\]를 눌러 마무리하십시오. 필요한 경우 \[Prev.\] 버튼을 사용하여 이전 단계로 돌아갈 수도 있습니다.

**Fig. 10.36** Automatically registered data

![](/img/media/image540.jpeg)

![](/img/media/image541.jpeg)**Fig. 10.37** Automatically registered data

**Fig. 10.38** MPR 2x3 views is generated

다음과 같은 작업도구가 제공됩니다.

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
<td >

<strong>Wizard</strong>

</td>
<td>

Fusion 마법사로 돌아갑니다.

</td>
</tr>
<tr>
<td >

<strong>Change Pri.</strong>

</td>
<td>

Primary와 Secondary 데이터를 전환합니다.

</td>
</tr>
<tr>
<td >

<strong>Point Red.</strong>

</td>
<td>

기준점을 사용하여 두 세트의 이미지를 정합합니다. 랜드마크를 기준점으로 사용할 수 있습니다.

</td>
</tr>
<tr>
<td >

<strong>Reset</strong>

</td>
<td>

두 세트의 이미지 데이터의 방향을 초기화합니다

</td>
</tr>
<tr>
<td >

<strong>Finish</strong>

</td>
<td>

작업을 마치고 3D Ceph 모드로 돌아갑니다.

</td>
</tr>
</tbody>
</table>

\[Finish\]를 클릭하여 3D Ceph 메인 레이아웃으로 돌아가십시오. \[Reorientation\] 및 \[Tracing\] 단계는 재정렬부터 설명된 순서대로 진행하십시오. 트레이싱을 할 때, 사용자는 먼저 Primary 데이터에서 랜드마크를 트레이싱한 후, \[Task Tools\]의 \[Copy from\]을 클릭하여 해당 랜드마크를 Secondary 데이터로 복사할 수 있습니다.

![](/img/media/image542.png)

**Fig. 10.39** Check landmarks and use the \[\>\] button to copy over to the Secondary data

Secondary 데이터에서 트레이싱을 하려면, 레이아웃 우측 상단의 \[Current Volume: Primary\] 메뉴를 사용하여 \[Secondary\]를 선택하십시오. Secondary 데이터의 랜드마크도 Primary 데이터로 복사할 수 있습니다. 사용자가 \[Display\] 모드에 도달한 후에는 \[Current Volume\]을 \[Fused\]로 변경하여 중첩된 데이터를 확인할 수 있습니다

**\[측정식\]**

자세한 내용은 Appendix B: 3D Ceph Formulas, Appendix C: 2D Ceph Formulas를 참고하십시오.
