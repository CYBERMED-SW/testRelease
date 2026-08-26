---
id: Appendix-A-Fine-Tuning
title: "부록 A: 파인 튜닝"
sidebar_label: "부록 A: 파인 튜닝"
sidebar_position: 15
---

## 부록 A: 파인 튜닝

![텍스트, 모니터, 스크린샷이(가) 표시된 사진](/img/media/image887.png) OnDemand3D™의 3D 렌더링은 밀도 범위, 색상 및 불투명도 설정으로 구성된 \[Fine Tuning\] 설정을 기반으로 생성됩니다. \[Fine Tuning\] 바는 화면 하단에 위치하며, 회색 \[Fine Tuning\] 바를 클릭하여 확장하거나 축소할 수 있습니다

**Fig. A.1** Fine Tuning Object List

## 객체 목록

![텍스트, 스크린샷, 모니터, 은색이(가) 표시된 사진](/img/media/image888.png)3D 볼륨 내 객체를 표시합니다. 세그멘테이션 이후에는 목록에 여러 개의 객체가 생성될 수 있습니다.

사용자는 마우스 오른쪽 버튼을 클릭하여 객체의 이름 변경, 삭제 및 STL 데이터로 저장을 수행할 수 있습니다. 색상 바를 클릭하여 객체의 색상 및 투명도 설정을 변경할 수 있습니다

**Fig. A.2** The \[Object List\] displays the objects in the 3D volume

**STL 저장**

![](/img/media/image890.png) \[3D, Dental, In2Guide\] 모듈에서는 세그멘테이션된 데이터를 STL 파일로 저장할 수 있습니다. 세그멘테이션이 완료된 후, 저장할 객체를 마우스 오른쪽 버튼으로 클릭하고 \[Save to STL file\]을 선택하십시오.

**Fig. A.3** \[Surface Generation Options\]

**\[칼라 톤\] 및 \[투명도\] 변경**

객체 이름 옆의 색상 바를 한 번 클릭하면 팝업 메뉴가 표시됩니다. 기본 설정은 투명도의 경우 \[Opaque\], 색상 톤의 경우 \[Original\]입니다..

**객체 항목 \[저장\] 및 \[로드\]**

객체 목록 항목은 아이콘을 사용하여 MKL(Mask List Files) 형식으로 저장할 수 있으며, 옆에 위치한 아이콘을 통해 해당 데이터를 불러올 수 있습니다. ![](/img/media/image892.png) ![](/img/media/image893.png)

## 파인 튜닝 함수

![](/img/media/image894.png)상단의 Color, 중앙의 Fine Tuning, 하단의 Windowing 바를 사용하여 설정을 수동으로 조정할 수 있습니다

**Fig. A.4** \[Color\], \[Fine Tuning\] and \[Windowing\] bars.

**파인 튜닝 바**

중앙의 \[Fine Tuning\] 바는 밀도(density) 및 불투명도(opacity) 값을 나타냅니다. X축은 밀도 값을, Y축은 불투명도 값을 의미합니다. 이미지에서 빨간색으로 표시된 각 포인트를 드래그하여 사다리꼴 형태를 조정할 수 있으며, 이는 X-Y 축 값의 변화를 나타냅니다.

불투명도 설정(사다리꼴 영역)에서 마우스 오른쪽 버튼을 클릭하면 메뉴가 표시됩니다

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

Add Opacity

</td>
<td>

불투명도 설정(사다리꼴)을 추가

</td>
</tr>
<tr>
<td >

Delete Opacity

</td>
<td>

택한 불투명도 설정을 삭제

</td>
</tr>
<tr>
<td >

Edit Opacity

</td>
<td>

선택한 불투명도 설정을 수정

</td>
</tr>
<tr>
<td >

Duplicate Opacity

</td>
<td>

현재 불투명도 설정을 복제

</td>
</tr>
<tr>
<td >

Load from Preset

</td>
<td>

저장된 불투명도 설정

</td>
</tr>
<tr>
<td >

Save to Preset

</td>
<td>

현재 불투명도 설정을 프리셋으로 저장

</td>
</tr>
<tr>
<td >

Auto-Fit

</td>
<td>

전체 [Fine Tuning] 바가 화면에 맞도록 자동 조정

</td>
</tr>
<tr>
<td >

Load Color Map

</td>
<td>

저장된 Color Map을 불러와 현재 불투명도 설정에 적용

</td>
</tr>
<tr>
<td >

Save Color Map

</td>
<td>현재 Color Map을 프리셋으로 저장합니다.</td>
</tr>
</tbody>
</table>

![](/img/media/image895.png)

**Color Bar색상 바**

![텍스트, 스크린샷, 모니터, 실내이(가) 표시된 사진](/img/media/image896.png)\[Color Bar\]는 해당 불투명도(opacity) 수준에 적용되는 색상 설정을 조정하는 기능입니다. 사각형 형태의 제어 포인트를 클릭하여 특정 밀도 값에 적용되는 색상을 변경할 수 있으며, 또는 Color Bar 영역에서 마우스 오른쪽 버튼을 클릭한 후 \[Add Color Here\]를 선택하여 현재 위치에 색상을 추가할 수 있습니다. 사용자는 색상 마스크를 삭제하거나, 색상 맵(Color Map)을 불러오고 저장할 수 있습니다. 색상 맵을 불러오려면, \[Color Bar\]에서 마우스 오른쪽 버튼을 클릭한 후 \[Load Color Map\]을 선택하고 제공된 메뉴에서 원하는 색상 맵을 선택하십시오.

**Fig. A.5** Object given \[Red Blue\] color mask

**윈도잉 바**

\[Windowing Bar\]는 2D 창의 윈도잉(Windowing) 설정을 조정하는 기능입니다. 바를 클릭한 후 드래그하여 윈도잉 값을 조정할 수 있습니다. 윈도잉 설정의 최대값과 최소값은 \*\*\[Windowing Bar\]\*\*에 표시됩니다. 불투명도 설정(사다리꼴 영역)에서 마우스 오른쪽 버튼을 클릭하면 메뉴가 표시됩니다.

## 프리셋 메뉴

기본 \[Teeth\] 아이콘을 클릭하여 다른 프리셋을 선택하십시오.

![](/img/media/image897.jpeg) **Fig. A.6** Select preferred type of volume rendering

기본적으로 제공되는 프리셋은 적용된 상태로 확인할 수 있습니다.

![](/img/media/image904.jpeg)

**Fig. A.7** Rendering options**\**

## 프리셋 옵션 메뉴

![](/img/media/image910.png) 사용자의 편의를 위해, 볼륨 렌더링 옵션에 대한 빠른 프리셋 메뉴(Quick Preset Menu)가 제공됩니다.

**Fig. A.8** \[Preset Menu\]

**자동 맞춤**

\[Auto-Fit\]을 클릭하면 Fine Tuning Bar가 전체 영역이 보이도록 자동으로 축소되어, 좌우로 스크롤할 필요를 최소화할 수 있습니다.

**자동 프리셋**

\[Auto Preset\]을 클릭하면 선택한 렌더링 유형에 대해 적절한 불투명도(opacity) 및 밀도(density) 값이 자동으로 계산되어 설정됩니다.

**로드 프리셋**

이 도구를 사용하여 이전에 저장한 프리셋을 불러올 수 있습니다. \[Choose Opacity Preset\] 대화 상자가 표시되며, 사용자는 CT 제조사별로 분류된 기본 프리셋 또는 사용자 정의 \[User Defaults\]에서 프리셋을 선택하여 불러올 수 있습니다.

![](/img/media/image911.png)

**Fig. A.9** \[Load Preset\] Dialog

프리셋을 선택하려면 해당 항목을 클릭한 후 \[OK\]를 누르십시오. 또한 사용자는 마우스 오른쪽 버튼을 클릭하여 프리셋을 삭제, 이름 변경, 내보내기 또는 기본값으로 설정할 수 있습니다. 창 좌측에 표시된 카테고리를 우클릭하면 새로운 카테고리 및 모달리티를 추가할 수도 있습니다.**\**

**프리셋 저장**

해당 버튼을 누르면 현재 Fine Tuning 값으로 새로운 프리셋이 생성됩니다. 표시되는 \[Save Preset\] 창에서 프리셋 이름을 입력하고, 보다 쉽게 식별할 수 있도록 스크린샷을 함께 저장할 수 있습니다.

![](/img/media/image912.jpeg)사용자는 2D 창을 포함한 다양한 스크린샷 옵션 중에서 선택할 수 있습니다. 또한 프리셋을 \[Set as Default\]로 설정할 경우, 동일한 장비에서 획득된 데이터에 대해 동일한 Fine Tuning 값이 기본적으로 적용됩니다.

**Fig. A.10** Give the preset a name and include a screenshot for easier access.

![](/img/media/image913.jpeg)이와 같이 저장된 프리셋은 \[Load Preset\]의 \[User\] 카테고리의 \[User\] 폴더에 저장됩니다. 각 CT 장비 모델별로 별도의 폴더가 생성되며, 프리셋은 해당 폴더에 LPF 데이터 형식으로 저장됩니다. \[Preset\] 창에서 아래로 스크롤하면, 아래 그림과 같이 저장된 프리셋을 확인할 수 있습니다.

**Fig. A.11** A new preset shortcut is created

> Appendix A : Fine Tuning

**윈도윙**

\[Windowing\] 버튼을 클릭하면 OnDemand3D™에서 제공하는 윈도잉 프리셋을 확인할 수 있으며,

![텍스트, 스크린샷, 모니터이(가) 표시된 사진](/img/media/image914.png)해당 프리셋은 모달리티별로 구성되어 있습니다. \[Windowing Presets\]에 새로운 탭 또는 모달리티를 추가하려면 \[Modality Tab Setting\]을 선택한 후, 윈도잉 너비(Window Width)와 레벨(Window Level) 값을 입력하고 \[OK\]를 클릭하십시오.

**Fig. A.12** Available windowing presets for CT images

## 추가 옵션

**자동 윈도잉**

\[Auto WWL\] 버튼을 클릭하면 2D 이미지의 윈도잉 너비 및 레벨이 자동으로 계산되어 설정됩니다.

**이미지 쉐이딩**

![](/img/media/image919.jpeg)음영 효과가 적용된 이미지를 확인하려면 \[Shaded\] 버튼을 클릭하십시오.

**Fig. A.13** Unshaded (left) and Shaded Image (right) Difference.
