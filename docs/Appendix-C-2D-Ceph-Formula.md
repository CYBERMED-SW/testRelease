---
id: Appendix-C-2D-Ceph-Formula
title: "Appendix C: 2D Ceph Formulas"
sidebar_label: "Appendix C: 2D Ceph Formulas"
sidebar_position: 17
---

## Appendix C: 2D Ceph Formulas

## C.1 Background

A 2D analysis only uses (x, y) coordinates for analysis, unlike a 3D analysis which use Landmarks, Lines, and Planes (x, y, z). Therefore, only Landmarks and Lines are used in the 2D analysis. A Vector can be defined and utilized, but since it cannot be represented in a 2D setting, Vectors cannot be defined independently.

## C.2 Syntax Details

The Syntaxes are optimized to increase readability. The purpose for this is to allow first time users to easily learn the formulas, as well as allow the users to quickly understand that the Measurements stand for after learning the Formulas.

#### Referencing

The sections grouped together by parentheses refer to the Landmark, Reference, or Measurement already defined. Therefore the Landmark, Reference, or Measurement name can be inserted within the parentheses.

- **\[name\]**

> For example, if the Landmark is set as N, A, and B, add a line C in the \[References\]

- **line(\[N\], \[A\])**

> The Measurement can also be set in the following formula

- **distance(\[B\], \[C line\])**

> This formula has the same meaning as the formula distance (\[B\], line (\[N\], \[A\]))

#### Defining landmarks

A Landmark means a point in a 2D setting that has a defining name. The user can simply set a name to define a Land mark. The user can also find the central point between two points, or find a rotated point within an angle.

- **point(x, y)**

A new landmark defined by inputting the (x, y) coordinates

- **mid(landmark, landmark)**

A new landmark defining the middle of two landmark points

- **Proj (landmark, line)**

A new landmark line projected on a line

- **rotate(landmark, landmark, angle)**

A landmark rotated on a line in relation of the angle

- **intersect(line, line)**

An intersecting point between two lines

For example:

- **mid(\[N\], \[A\])**

A new landmark point between N and A

- **mid(mid(\[N\], \[A\]), \[B\])**

The point between B and between landmarks N and A

- **proj(\[N\], \[A line\])**

The point N projected on the A line

- **proj(mid(\[N\], \[A\]), \[A line\])**

A new landmark between point N and A projected on line A

- **rotate(\[N\], \[A-vertical\], -45)**

The point N rotated in -45 degrees according to the vertical line A

> Appendix C : 2D Ceph Formulas

Defining lines

A line is generally known as a straight line that passes between two points in a 2D setting. However, in 3D Ceph module, the lines used here include direction. The reason for this is to more accurately represent which angle is being calculated.

There are various ways to define the lines. The user can define a line passing two landmark points, or a line rotated according to a line rotated according to a defined landmark.

- **line(landmark, landmark)**

A line passing two landmark points

The direction of the line is from the first landmark to the second landmark

- **line(landmark, vector)**

A line passing a landmark point and in the direction of the vector

- **rotate(line, landmark, angle) A new line rotated to the angle of the landmark point**

The direction of the line is not affected

- **! Line A**

The line with going the opposite direction

- **X axis A**

The line that passes (0, 0) and heads in the direction of the (1, 0) vector

- **Y axis A**

The line that passes (0, 0) and heads in the direction of the (0, 1) vector

For example:

- **line(\[N\], \[A\])**

A line that passes the landmark points N and A

- **! line(\[N\], \[A\])**

A line that passes the landmark points A and N

- **rotate(\[B line\], \[A\], 23.2)**

The B line rotated 23.2 degrees according to the point A

#### Defining a vector

A Vector represents the direction and size in a 2D setting. The definitions are as follows:

- **vector(x, y)**

The vector in the x, y direction, represented in numbers

- **vector(line)**

The vector in the direction of the line

For example:

- **vector(23, -45.2)**

A vector from (0, 0) to (23, -45.2)

#### Distance

The Distance is a Measurement value commonly used when calculating results. It can represent the distance between two points and the definitions are as follows:

- **distance(landmark, landmark)**

The distance between two landmark points

- **distance(landmark, line, left)**

The distance between a landmark and a straight line (shown in + if the landmark and line is on the left, shown in – if the landmark and line is on the right)

- **distance(landmark, line, right)**

The distance between a landmark and a straight line (shown in + if the landmark and line is on the right, shown in – if the landmark and line is on the left)

- **distance(landmark, line)**

The shortest distance between a landmark and a line

- **landmark(x)**

The x value of a landmark point

- **landmark(y)**

The y value of a landmark point

For example:

- **distance(\[N\], \[A\])**

The distance between the points N and A

- **distance(\[N\], line(\[A\], \[B\]))**

The shortest distance between point N and the line that passes A, B

- **\[A\](x)**

The x value of point A

- **proj(\[A\], sagittal)(y)**

The y value of point A projected on the sagittal plane

#### Angle

The Angle is another value commonly used in finding the results of a measurement. The user can find the angle between two lines or the angle of three points. The angle is defined by two straight lines, and the angle is defined by the direction of the lines. Therefore, the user has to use the value use the formula (! Line) to make the line face the opposite direction to calculate an angle. The definitions are as follows:

- **angle(line, line)**

The angle between two straight lines

- **angle(landmark, landmark, landmark)**

The angle between three landmark points

![](/img/media/image749.png)The middle landmark acts as the point to calculate the angle

**Fig. C.1** Angle measurement

> Appendix C : 2D Ceph Formulas

For example:

- **angle(\[A line\], \[B line\])**

The angle between line A and B

- **angle(\[A line\], ! \[B line\])**

The opposite angle between line A and B

- **angle(\[A\], \[B\], \[C\])**

The angle between the line that passes point A, B, and the line that passes point B, C

#### Ratio

The Ratio stands for the ratio of the values, and shows the ratio of the distance or the angle.

- **distance / distance**

The ratio between two distances

- **angle / angle**

The ratio between two angles

For example:

- **distance(\[A\], \[B\]) / distance(\[B\], \[C\])**

The distance ratio between A, B and B, C

- **\[A Angle\] / \[B Angle\]**

The ratio between Angle A and Angle B

#### Operators

The user can calculate the distance between two points as well as calculate the absolute value, the sum, or difference of two values. The definitions are as follows:

- **distance + distance**

The sum of two distances

- **distance – distance**

The difference to two distances

- **landmark + landmark**

The sum of two landmark points

- **landmark – landmark**

The difference of two landmark points

- **landmark \* value**

The landmark multiplied by the value

- **landmark / value**

The landmark divided by the value (non-zero)

- **abs(value)**

The absolute value of a distance, angle or ratio

- **diff(value, value)**

The absolute difference value between two values

- **-value**

The value shown with the opposite sigh (+ is shown as -, and vice versa)

For example:

- **distance(\[A\], \[B\]) + distance(\[A\], \[C\])**

The sum of the distance of A, B and A, C

- **abs(distance(\[A\], \[B\]) – distance(\[A\], \[C\]))**

The absolute difference value of the distance of A, B and A, C

For example:

- **angle(\[A line\], \[B line\])**

The angle between line A and B

- **angle(\[A line\], \![B line\])**

The opposite angle between line A and B

- **angle(\[A\], \[B\], \[C\])**

The angle between the line that passes point A, B, and the line that passes point B, C

#### Ratio

The Ratio stands for the ratio of the values, and shows the ratio of the distance or the angle.

- **distance / distance**

The ratio between two distances

- **angle / angle**

The ratio between two angles

For example:

- **distance(\[A\], \[B\]) / distance(\[B\], \[C\])**

The distance ratio between A, B and B, C

- **\[A Angle\] / \[B Angle\]**

The ratio between Angle A and Angle B

> Appendix C : 2D Ceph Formulas

Operators

The user can calculate the distance between two points as well as calculate the absolute value, the sum, or difference of two values. The definitions are as follows:

- **distance + distance**

The sum of two distances

- **distance – distance**

The difference to two distances

- **landmark + landmark**

The sum of two landmark points

- **landmark – landmark**

The difference of two landmark points

- **landmark \* value**

The landmark multiplied by the value

- **landmark / value**

The landmark divided by the value (non-zero)

- **abs(value)**

The absolute value of a distance, angle or ratio

- **diff(value, value)**

The absolute difference value between two values

- **-value**

The value shown with the opposite sigh (+ is shown as -, and vice versa)

For example:

- **distance(\[A\], \[B\]) + distance(\[A\], \[C\])**

> The sum of the distance of A, B and A, C

- **abs(distance(\[A\], \[B\]) – distance(\[A\], \[C\]))**

The absolute difference value of the distance of A, B and A, C

- **Diff (distance(\[A\], \[B\]), distance(\[A\], \[C\]))**

The absolute difference value of the distance of A, B and A, C

- **-distance (\[A\], \[B\])**

The distance between A, B, shown in a negative value

- **\[A\]+ \[B\]**

A new landmark point created by adding the x, y values of point A and B
