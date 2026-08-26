---
id: 05-DLB
title: "5. 다이나믹 라이트 박스(DLB)"
sidebar_label: "05. DLB"
sidebar_position: 5
---

Dynamic Light Box는 환자의 DICOM 데이터로부터 생성된 Axial, Sagittal, Coronal 평면을 표시합니다. DLB 모듈은 환자 진단 및 분석을 위해 3D Zoom 및 가상 내시경(Virtual Endoscopy) 기능을 포함한 다양한 추가 도구를 제공합니다.

### 레이아웃

![A screenshot of a computer Description automatically generated with low confidence](/img/media/image169.jpeg)**Fig. 5.1** DLB Layout

![](/img/media/image173.jpeg)DLB에는 Axial, Sagittal, Coronal의 세 가지 탭이 있습니다. 적절한 탭을 선택하여 각 평면 사이를 탐색할 수 있습니다.

**Fig. 5.2** DLB Planes

### 도구

DLB 레이아웃 우측 상단에 위치한 툴바를 사용하여 슬라이스 간격, 두께 및 렌더링을 설정할 수 있습니다. 표시되는 이미지의 개수를 설정하려면 \[Layout\]을 클릭하십시오

![](/img/media/image176.png)**Fig. 5.3** DLB Local Toolbar

DLB에는 그림 5.4와 같이 \[Oblique Slice\], \[Cube\], \[Endo\]의 세 가지 작업 도구가 포함되어 있습니다.

![](/img/media/image177.jpeg)**Fig. 5.4** DLB task tools

**\[사선 슬라이스\]**

사선 슬라이스 이미지를 생성하려면 먼저 **\[Task Tools\]** 섹션에서 \[Oblique Slice\]를 클릭한 후, 이미지 상의 한 점을 클릭하고 드래그하십시오. 생성된 직교 단면 이미지는 오른쪽 창에 나타납니다. **\[Oblique\]** 창에 표시된 사각형의 가장자리를 클릭해도 동일한 효과를 얻을 수 있습니다. 참조선 내의 주황색 원을 사용하여 참조선을 이동함으로써 원하는 다른 영역을 볼 수 있습니다. 참조선을 회전시켜 선택한 평면의 다양한 각도를 확인할 수 있습니다.


![](/img/media/image178.jpeg)

<strong>Fig 5.5</strong> Create an Oblique Slice



**\[정육면체\]**

\[Task Tools\]에서 \[Cube\]를 선택하고 이미지 위를 클릭한 채 필요한 만큼 드래그하여 **3D Zoom Cube**를 생성합니다.

![](/img/media/image179.jpeg)![](/img/media/image180.jpeg)**Fig. 5.6** Zoom Cube

Axial 창에서 빨간색 \[X\]를 드래그하여 사각형을 이동시켜 이미지의 다른 영역을 볼 수 있습니다. 녹색 원 위에 커서를 놓고 드래그하거나, 3D-Zoom 창에 있는 큐브 가장자리의 정점을 드래그하여 관심 영역을 조정할 수 있습니다. 3D-Zoom 창에서 마우스 우클릭을 유지한 채 드래그하면 큐브를 회전시켜 다양한 각도에서 볼 수 있습니다.

**\[내시경\]**

![](/img/media/image181.jpeg)선택한 구조 내부를 관찰할 수 있는 가상 내시경 카메라 기능을 제공합니다. Task Tools\]에서 \[Endo\]를 선택하고 관찰하려는 지점을 클릭하십시오.

**Fig. 5.7** Select Camera Position

빨간색 \[X\]를 이동하여 다른 영역을 볼 수 있으며, \[Viewing Point\]를 사용하여 카메라 각도를 회전할 수 있습니다. 녹색 원을 사용하여 관심 영역을 확장하거나 축소할 수 있습니다.

![](/img/media/image182.jpeg)![](/img/media/image183.jpeg)

**Fig. 5.8** Endo Camera
