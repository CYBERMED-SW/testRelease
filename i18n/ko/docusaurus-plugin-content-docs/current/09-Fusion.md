---
id: 09-Fusion
title: "9. 퓨전"
sidebar_label: "09. 퓨전"
sidebar_position: 9
---

CT, MRI, PET 등 영상 모달리티에 관계없이 영상 데이터를 중첩(superimpose)하거나 결합(stitch)할 수 있는 고급 정합(registration) 기법을 활용한 시각화 도구입니다. Fusion 레이아웃은 Primary, Secondary, Fused 환자 데이터에 대한 MPR 영상으로 구성됩니다. Fusion을 통해 재구성된 영상은 새로운 DICOM 데이터로 리슬라이스할 수 있습니다.

![](/img/media/image430.jpeg)실행하려면 \[CTRL\] 또는 \[Shift\] 키를 사용하여 두 개의 데이터 시리즈를 선택하십시오.

**Fig. 9.1** Select two series at once

![](/img/media/image426.jpeg)모듈 바에서 \[Fusion\] 아이콘을 클릭한 후, \[Loading Options\] 대화상자에서 다시 두 개의 데이터 세트를 선택하고 \[OK\]를 누르십시오.

![](/img/media/image427.jpeg)**Fig. 9.2** Reselect both data from \[Loading Options\] using either \[Shift\] or \[Select All\] (shown in red)

**Fig. 9.3** Swap primary and secondary volumes if necessary using the ![](/img/media/image428.jpeg) icon.

### ![Graphical user interface Description automatically generated](/img/media/image429.jpeg)**레이아웃**

**Fig. 9.4** The Fusion module default layout consists of primary (top), secondary (middle) and fused MPR images (bottom)

![](/img/media/image430.png)레이아웃 하단에는 Primary 데이터와 Secondary 데이터 각각에 대한 미세 조정(Fine Tuning) 바가 표시됩니다.

**Fig. 9.5** Configure color and intensity settings for the primary and secondary MPR images

![](/img/media/image432.jpeg)![](/img/media/image434.jpeg)빨간색으로 표시된 슬라이더 컨트롤을 사용하여 두 데이터의 가시성 비율을 설정할 수 있습니다.

### 작업 도구 

![](/img/media/image435.png) 사용자에게 다음과 같은 도구가 제공됩니다.

### Fig. 9.8 Fusion task tools

**\[레이아웃\]**

![](/img/media/image436.jpeg)![](/img/media/image437.jpeg)상단에 Primary MPR 이미지(수술 전 이미지), 중간에 Secondary MPR 이미지(수술 후 이미지), 하단에 Fused 이미지(수술 전후 결합 이미지)로 구성되어 있습니다. 레이아웃을 변경하려면 \[Layout\] 도구를 클릭하고 \[Choose Layout\] 창에서 원하는 표시 방식을 선택하십시오

**Fig. 9.9** Choose desired layout from either the \[Head\] or \[Whole Body\] tab

**\[자동 정합\]**

복셀(voxel) 정보를 이용하여 볼륨 데이터를 자동으로 정합(registration)합니다. Fusion의 기반 기술인 MI(Mutual Information, 상호 정보량)는 두 볼륨 간의 통계적 상관관계, 엔트로피의 강도 및 상관값을 계산하고, 개별 영상의 엔트로피 합과 결합 영상의 결합 엔트로피 차이를 비교하여 데이터를 융합합니다. 정확한 사용 방법과 워크플로우는 다음의 중첩(Superimposition) 및 스티칭(Stitching) 섹션을 참고하십시오.

**\[수동 정합\]**

두 영상의 위치 차이가 너무 크거나 자동 정합이 오래 걸려 매칭이 실패하는 경우, 사용자는 \[Manual Reg.\]를 클릭하여 수동으로 이미지를 정합할 수 있습니다.

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th >

<strong>Tool</strong>

</th>
<th >

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td >

<strong>[수동 정합] &gt; [동기화 온]</strong>

</td>
<td>

Secondary 이미지는 조작할 수 있지만, Primary 이미지의 위치는 고정됩니다. (단, Primary 이미지는 Fusion 패널에서 조작할 수 있습니다.) View 도구(Pan, Rotate, Zoom), 스크롤 바(Slice Number), Cross-Line 조작(Center drag, Rotate, Change Thickness)은 Primary와 Secondary 패널 모두에 동기화되어 적용됩니다.


Note: Sync On은 이전 버전의 OnDemand3D™에서 제공되던 Manual Registration 기능과 동일하게 동작합니다.

</td>
</tr>
<tr>
<td >

<strong>[수동 정합] &gt; [동기화 오프]</strong>

</td>
<td>

Primary와 Secondary 이미지는 서로 독립적으로 조작할 수 있습니다. View 도구(Pan, Rotate, Zoom), 스크롤 바(Slice Number), Cross-Line 조작(Center drag, Rotate, Change Thickness)은 Primary와 Secondary 패널에서 각각 독립적으로 사용할 수 있습니다.


Note: Sync Off를 해제하면 Secondary 패널의 뷰가 Primary 패널의 뷰와 자동으로 동기화되지만, 이미지 이동 등 변경 사항은 그대로 유지됩니다.

</td>
</tr>
</tbody>
</table>

![](/img/media/image440.jpeg)

**Fig. 9.10** Click and drag to reposition (left); Use mouse-wheel to slightly rotate the image (right)

![](/img/media/image442.jpeg)

![](/img/media/image443.png)**Fig. 9.11** Hovering over the pane will reveal a *scrollbar* on the side. Manipulating this *scrollbar* changes the slice number viewed.

> **Fig. 9.12** Degree of Rotation can be set at the top-right of the Title bar during Manual Registration only*.*
>
> ![](/img/media/image444.png)**Reset View:** Pan, Rotation, Zoom 도구로 변경된 뷰(View)를 초기화합니다.
>
> **Reset Move:** Manual Registration을 통해 변경된 이미지 위치(Image Position)를 초기화합니다.
>
> **Reset All:** 이미지 위치와 뷰(View) 변경 사항을 모두 초기화합니다

**Fig. 9.13** Reset Button at the top-right of the Title bar.

**\[리슬라이싱\]**

![](/img/media/image445.jpeg) 결합된(fused) 데이터 세트는 DICOM 형식으로 변환하여 사용자의 데이터베이스 또는 원격 서버에 저장할 수 있습니다. 이 작업을 수행하려면 \[Task Tools\]에서 \[Reslicing\]을 선택하면 다음과 같은 메뉴가 나타납니다.

**Fig. 9.14** Reslice data using the \[DICOM Store\] dialog.

제공된 입력란에 환자 정보, 검사(Study) 정보, 시리즈(Series) 정보를 각각 입력할 수 있습니다. 데이터를 익명화하려면 \[Anonymize\]를 누르십시오. 그러면 DICOM 파일명이 자동으로 ‘Anonymous’로 변경됩니다. \[DICOM Frame\] 섹션에서는 원본 프레임 설정을 유지할지, Split-frame 또는 Multi-frame으로 변환할지 선택할 수 있습니다. \[Options\] 메뉴 섹션에서는 사용자가 결합된(fused) DICOM 데이터를 리슬라이싱(reslice)할 때 다음과 같은 선택지를 제공합니다.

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

<strong>Secondary Only</strong>

</td>
<td >

보정된 상태의 Secondary 데이터만 저장

</td>
</tr>
<tr>
<td >

<strong>Merged</strong>

</td>
<td >

Primary와 Secondary 이미지 데이터를 병합하여 저장

</td>
</tr>
<tr>
<td >

<strong>Subtraction</strong>

</td>
<td >

Primary에서 Secondary를 뺀 결과로 데이터를 리슬라이싱

</td>
</tr>
<tr>
<td >

<strong>MIP</strong>

</td>
<td >

두 데이터의 중첩된 영역만 저장

</td>
</tr>
</tbody>
</table>

**\[3D 관심영역\]**

![](/img/media/image446.jpeg)MPR 영상에 파란색 타원형 오버레이가 표시되고, 타원 내부 픽셀 값에 대한 통계 정보가 \[3D ROI Information\] 창에 표시됩니다. 이 도구를 사용하는 동안, 화면 우측 상단에서 현재 Secondary 볼륨의 최대값과 임계값 조정용 슬라이더 컨트롤을 확인할 수 있습니다. 외곽의 컨트롤 포인트를 드래그하여 타원형의 크기를 조절하고, 중앙의 포인트를 사용하여 위치를 재조정할 수 있습니다.

**Fig. 9.15** Adjust region of interest by resizing and repositioning.

**\[매치 윈도우잉값\]**

![](/img/media/image447.jpeg)Manual/Auto Registration을 사용하여 Primary와 Secondary 볼륨을 정렬한 후, \[Match WWL\*을 선택하면 Secondary 볼륨의 WWL(Window Width/Level)이 Primary 볼륨의 WWL과 자동으로 일치하게 됩니다. 조정된 WWL 설정으로 Secondary 볼륨을 저장하려면 \[Reslicing\] 도구를 사용하여 볼륨을 새로운 DICOM으로 저장하고, \[Options\]에서 \[Rescale Image (Primary windowing based)\]와 \[Secondary Only\]가 선택되어 있는지 확인한 후 \[OK\]를 누르십시오.

**Fig. 9.16** Before (left) and after (right) \[Match WWL\]

### 중첩

Fusion의 정합(registration) 기술을 활용하여 수술 전·후 환자 데이터를 중첩(superimpose)함으로써, 수술 후 분석을 위한 비교가 가능합니다. 다음은 이를 수행하는 단계별 절차입니다.

![](/img/media/image430.jpeg)**\| 1 \|** \[Ctrl\] 또는 \[Shift\] 키를 사용하여 DBM에서 두 개의 데이터를 모두 선택하여 실행하십시오. \[Loading Options\] 대화상자에서 데이터를 다시 선택하십시오

**Fig. 9.17** Fusion module layout

![Graphical user interface Description automatically generated](/img/media/image429.jpeg)**Fig. 9.18** Fusion module layout

**\| 2 \|** 필요에 따라 레이아웃, 색상, 윈도잉(Windowing) 설정을 변경하십시오.

**\| 3 \|** 중첩을 시작하십시오

데이터가 클 경우, 환자의 수술 전·후 데이터에서 해부학적 변화가 가장 적은 영역에 VOI(Volume of Interest) 오버레이를 그려주십시오. 이렇게 하면 중첩(Superimposition)의 정확도를 가장 높일 수 있습니다. \[View Tools\]에서 선택한 후, 측면을 드래그하여 관심 영역(VOI, Volume of Interest)을 조정하십시오.

![](/img/media/image450.jpeg)

**Fig. 9.19** Drag in each side on the MPR panes provided and use the small square in the middle of the \[VOI\] overlay to reposition if necessary.

![모니터, 전자기기, 실내, 사진이(가) 표시된 사진](/img/media/image452.jpeg)**\| 4 \|** \[Auto Reg.\]를 클릭하여 자동 정합(automatic registration)을 시작하십시오.

**Fig. 9.20** Registering the two volumes

![](/img/media/image87.jpeg) 클릭하여 **\[VOI\]** 윤곽선을 숨기십시오.

**Fig. 9.21** After successful superimposition

**\| 5 \|** 필요한 경우 \[Manual Reg.\]를 클릭하여 수동 정합을 진행하십시오.

**\| 마지막 단계 \|** \[Reslicing\]을 눌러 새로운 환자 정보를 포함하여 데이터를 리슬라이싱(Reslice)하십시오. 데이터를 \[Merged\], \[Subtraction\], \[MIP\], \[Secondary Only\] 중 원하는 옵션으로 저장할 수 있습니다.

### 스티칭

Fusion 모듈은 중첩(Superimposition)에 사용되는 것과 동일한 고급 기술을 활용하여 작은 FOV 데이터를 스티칭(stitching)할 수 있습니다. 두 세트 이상의 데이터를 스티칭하려면, 데이터를 두 개씩 순차적으로 스티칭한 후 \[Merged\]로 리슬라이싱(Reslice)하면 됩니다.

여러 개의 작은 FOV 데이터를 스티칭(stitching)하는 단계별 안내입니다.

![](/img/media/image454.png)**\| 1 \|** DBM에서 스티칭할 데이터를 선택하고, \[Loading Options\] 대화상자에서 두 데이터를 다시 선택하십시오.

**Fig. 9.22** Select the first two data series to stitch

![텍스트, 모니터, 전자기기, 화면이(가) 표시된 사진](/img/media/image454.jpeg)**\| 2 \|** 레이아웃, 색상 및 윈도잉(windowing) 설정을 필요에 맞게 변경하십시오.

![](/img/media/image455.jpeg)**Fig. 9.23** \[Layout\] was changed to \[3 x 3\], and windowing preferences were set

**\| 3 \|** \[Manual Reg.\]를 클릭하여 먼저 Secondary 데이터를 Primary 데이터에 대략적으로 정렬하십시오. 클릭 후 드래그하여 Secondary 데이터를 이동시키고, 마우스 휠을 사용하여 Secondary 데이터를 회전시킬 수 있습니다.

![](/img/media/image456.jpeg)

**Fig. 9.24** The secondary image is roughly aligned to the primary

**\| 4 \| \[**Match WWL\]을 클릭하여 Secondary 볼륨의 WWL(Window Width/Level)을 Primary 볼륨의 WWL과 자동으로 일치하게 하십시오.

![모니터, 사진, 화면, 컴퓨터이(가) 표시된 사진](/img/media/image457.jpeg)**\| 5 \|** \[Auto Reg\]를 눌러 자동 정합(automatic registration)을 진행하십시오. 병합이 완료된 후에는 3D 볼륨에서 뚜렷한 경계선이 나타나지 않습니다

![](/img/media/image462.jpeg)**Fig. 9.25** The two data are automatically aligned using voxel information

**Fig. 9.26** (Left) Check results in 3D view by clicking on the upper left corner of a pane and selecting \[3D\]; the \[Fine Tuning\] settings of both the primary and secondary can be set as shown above (right)

![](/img/media/image460.png)**\| 6 \|** \[Reslicing\] 도구를 사용하여 \[Merged\] 옵션으로 데이터를 리슬라이싱하십시오.

**Fig. 9.27** Input new DICOM tag information, if necessary, select \[Merged\] and press \[OK\]

**\| 7 \|** 병합(Merge) 기능을 활용하여 나머지 데이터를 순차적으로 스티칭(stitching)하십시오

**\| 결과 \|** 최종적으로 스티칭된 DICOM 데이터를 DBM에서 열어 확인하십시오

![](/img/media/image467.jpeg)

**Fig. 9.28** All five separate data before stitching

![](/img/media/image472.jpeg)

**Fig. 9.29** Final results as shown on the \[DVR\] module
