---
id: Appendix-C-2D-Ceph-Formula
title: "부록 C: 2D 셉 수식"
sidebar_label: "부록 C: 2D 셉 수식"
sidebar_position: 17
---

## 부록 C: 2D 셉 수식

## C.1 배경

2D 분석은 3D 분석과 달리 랜드마크, 선, 평면(x, y, z)을 사용하는 대신 (x, y) 좌표만을 사용하여 분석을 수행합니다. 따라서 2D 분석에서는 랜드마크와 선(Line)만 사용됩니다. 벡터(Vector)는 정의 및 활용이 가능하지만, 2차원 환경에서는 독립적으로 표현할 수 없으므로 별도로 정의하여 사용하는 데에는 제한이 있습니다.

## C.2 문법 상세

본 문법은 가독성을 향상시키기 위해 최적화되어 있으며, 초보 사용자도 수식을 쉽게 학습하고 측정값의 의미를 빠르게 이해할 수 있도록 설계되었습니다.

#### 참조

괄호로 묶인 항목은 이미 정의된 랜드마크(Landmark), 참조(Reference), 또는 측정값(Measurement)을 의미합니다. 따라서 해당 이름을 괄호 안에 입력하여 사용할 수 있습니다..

**\[name\]**

랜드마크가 N, A, B로 정의된 경우, C 선은 다음과 같이 정의할 수 있습니다

**line(\[N\], \[A\])**

측정값은 다음과 같이 정의할 수 있습니다

**distance(\[B\], \[C line\])**

위 수식은 다음과 동일한 의미를 가집니다. distance (\[B\], line (\[N\], \[A\]))

#### Defining landmarks랜드마크 정의

랜드마크는 2D 공간에서 정의된 이름을 가지는 점(point)을 의미합니다. 사용자는 이름을 지정하여 랜드마크를 정의할 수 있으며, 중간점 또는 회전된 점도 정의할 수 있습니다..

**point(x, y)**

(x, y) 좌표로 정의된 새로운 랜드마크

**mid(landmark, landmark)**

두 랜드마크 사이의 중간점

**proj (landmark, line)**

직선에 투영된 새로운 랜드마크

**rotate(landmark, landmark, angle)**

특정 기준점에 대해 각도만큼 회전된 랜드마크

**intersect(line, line)**

두 직선의 교차점

예제:

**mid(\[N\], \[A\])**

N과 A 사이의 중간점

**mid(mid(\[N\], \[A\]), \[B\])**

N–A의 중간점과 B 사이의 중간점

**proj(\[N\], \[A line\])**

A 선에 투영된 N 점

**proj(mid(\[N\], \[A\]), \[A line\])**

N과 A의 중간점을 A 선에 투영한 점

**rotate(\[N\], \[A-vertical\], -45)**

A의 수직선을 기준으로 N 점을 -45도 회전한 점

#### Defining lines

선은 2D 공간에서 두 점을 지나는 직선으로 정의됩니다. 3D Ceph와 마찬가지로, 각도 계산의 정확성을 위해 방향(direction)을 포함합니다.

**line(landmark, landmark)**

두 랜드마크를 지나는 선 (방향: 첫 번째 → 두 번째 랜드마크)

**line(landmark, vector)**

특정 점을 지나며 벡터 방향을 따르는 선

**rotate(line, landmark, angle)**

특정 점을 기준으로 회전된 새로운 선 (방향은 유지됨)

**!line**

반대 방향의 선

**X axis**

(0, 0)을 지나며 (1, 0) 방향의 선

**Y axis**

(0, 0)을 지나며 (0, 1) 방향의 선

예시

**line(\[N\], \[A\])**

N과 A를 지나는 선

**!line(\[N\], \[A\])**

A에서 N 방향의 선

**rotate(\[B line\], \[A\], 23.2)**

A 점을 기준으로 B 선을 23.2도 회전한 선

#### 벡터 정의

벡터는 2D 공간에서 방향과 크기를 나타냅니다.

**vector(x, y)**

x, y 방향 성분을 가지는 벡터

**vector(line)**

특정 직선의 방향을 따르는 벡터

예시

**vector(23, -45.2)**

(0, 0)에서 (23, -45.2)로 향하는 벡터

#### 거리

거리는 분석에서 가장 일반적으로 사용되는 측정값으로, 두 점 간의 거리를 나타냅니다.

**distance(landmark, landmark)**

두 점 간 거리

**distance(landmark, line, left)**

점과 직선 간 거리 (점이 직선의 좌측에 위치하면 양수, 우측이면 음수)

**distance(landmark, line, right)**

점과 직선 간 거리 (점이 직선의 우측에 위치하면 양수, 좌측이면 음수)

**distance(landmark, line)**

점과 직선 간 최단 거리

**landmark(x) / landmark(y)**

랜드마크의 좌표값

예시

**distance(\[N\], \[A\])**

N과 A 간 거리

**distance(\[N\], line(\[A\], \[B\]))**

N과 A-B 선 간 최단 거리

**\[A\](x)**

A 점의 x 좌표값

**proj(\[A\], sagittal)(y)**

시상면에 투영된 A 점의 y 좌표값

#### 각도

각도는 분석에서 자주 사용되는 측정값으로, 두 직선 또는 세 점 간의 각도를 계산할 수 있습니다.

각도는 직선의 방향에 따라 정의되므로, 원하는 각도를 계산하기 위해 반대 방향(!line)을 사용할 수 있습니다.

**angle(line, line)**

두 직선 간 각도

**angle(landmark, landmark, landmark)**

![](/img/media/image926.png)세 점 간 각도 (가운데 점이 기준점)

**Fig. C.1** Angle measurement

예시:

**angle(\[A line\], \[B line\])**

A 선과 B 선 간의 각도

**angle(\[A line\], ! \[B line\])**

A 선과 B 선의 반대 방향 각도

**angle(\[A\], \[B\], \[C\])**

A–B 선과 B–C 선 사이의 각도

#### 비율

비율은 값 간의 비를 의미하며, 거리 또는 각도의 비율을 나타냅니다.

**distance / distance**

두 거리 간의 비율

**angle / angle**

두 각도 간의 비율

예시

**distance(\[A\], \[B\]) / distance(\[B\], \[C\])**

A–B와 B–C 거리 간의 비율

**\[A Angle\] / \[B Angle\]**

A 각도와 B 각도의 비율

#### 연산자

사용자는 두 점 간 거리 계산뿐만 아니라 절댓값, 합, 차이 등 다양한 연산을 수행할 수 있습니다.

**distance + distance**

두 거리의 합

**distance – distance**

두 거리의 차이

**landmark + landmark**

두 랜드마크 좌표값의 합

**landmark – landmark**

두 랜드마크 좌표값의 차이

**landmark \* value**

랜드마크 좌표값에 상수를 곱한 값

**landmark / value**

랜드마크 좌표값을 상수로 나눈 값 (0이 아닌 값)

**abs(value)**

거리, 각도 또는 비율의 절댓값

**diff(value, value)**

두 값 간의 절대 차이값

**-value**

값의 부호를 반대로 변환한 값

(예: +는 –, –는 +로 변환)

예시:

**distance(\[A\], \[B\]) + distance(\[A\], \[C\])**

A–B 거리와 A–C 거리의 합

**abs(distance(\[A\], \[B\]) – distance(\[A\], \[C\]))**

A–B와 A–C 거리 간의 절대 차이값

**diff(distance(\[A\], \[B\]), distance(\[A\], \[C\]))**

A–B와 A–C 거리 간의 절대 차이값

**-distance(\[A\], \[B\])**

A–B 거리를 음수 값으로 표현

**\[A\] + \[B\]**

A와 B의 좌표값을 더하여 생성된 새로운 랜드마크

#### 비율

비율은 값 간의 비를 의미하며, 거리 또는 각도의 비율을 나타냅니다.

**distance / distance**

두 거리 간의 비율

**angle / angle**

두 각도 간의 비율

예시

**distance(\[A\], \[B\]) / distance(\[B\], \[C\])**

A–B 거리와 B–C 거리 간의 비율

**\[A Angle\] / \[B Angle\]**

A 각도와 B 각도의 비율
