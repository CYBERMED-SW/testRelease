---
id: Appendix-B-3D-Ceph-Formula
title: "부록 B: 3D 셉 수식"
sidebar_label: "부록 B: 3D 셉 수식"
sidebar_position: 16
---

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

> ![](/img/media/image924.png)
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
