---
id: Appendix-B-3D-Ceph-Formula
title: "Appendix B: 3D Ceph Formulas"
sidebar_label: "Appendix B: 3D Ceph Formulas"
sidebar_position: 16
---

## Appendix B: 3D Ceph Formulas

## B.1 Motivation and Background

The main objective of cephalometric programs is to provide accurate analysis results according to the defined functions (distance, angles, etc.). However, previous programs have made it difficult to modify or add new analyses. Doctors had to read through difficult and long explanations of measurement definitions such as **“Measurement D refers to the distance of the point A projected on the sagittal plane from the point between the points B and C.”**

If these functions are described in a formula, doctors would be able to easily figure out what the measurements stan d for. The example mentioned above can be expressed as “distance (proj\[A\], sagittal), mid(\[B\], \[C\]).” Lines and planes can also be defined by formulas. The FZ line is line (\[R FZP\], \[L FZP\]) and the NFZ plane is plane (\[N\], \[R FZP\], \[L FZP\]). Please refer to APPENDIX B.3 Syntax Details to learn more about syntaxes.

Analyses can be divided into two main groups. The first is landmarks, and the second is formulas. For an easier understanding, formula refers to the reference and measurement. Reference refers to the elements that can be reused, and the measurement refers to the elements that are shown as results of the analysis. The user can define lines and planes in the \[Reference\] tab, and in turn these will be usable for measurements.

Currently OnDemand3D™ offers “Dr. Cho’s Analysis” as a default analysis, and the measurements are represented as formulas. The user can also modify or add new analysis formulas using the explanations provided in this APPENDIX chapter.

## 

> Appendix B: 3D Ceph Formulas

B.2 Examples

For a better understanding of formulas, refer to the examples and descriptions of “Dr. Cho’s Analysis.” (Please assume that all the Landmark points have been placed in the 3D volume image.) For a detailed description and a more accurate definition of the formulas, please refer to Appendix B.3 Syntax details listed in the next section.

- **FZ line: line(\[R FZP\], \[L FZP\])**

> The straight line that passes R FZP and L FZP

- **R NFZ line : line(proj(\[N\], sagittal), proj(\[R FZP\], sagittal))**

> The line that passes the projection of the N point in the sagittal plane and the projection of the R FZP point in the sagittal plane

- **NFZ plane: plane(\[R FZP\], \[L FZP\], \[N\])**

> The plane that passes R FZP, L FZP, and N

- **Midsagittal plane: plane(\[N\], \[NFZ plane\], frontal)**

> The vertical plane of the NFZ plane and the frontal plane that passes the N

- **Occlusal plane : plane(mid(\[R U1CP\], \[R L1CP\]), mid(\[R U6CP\], \[R L6CP\]), mid(\[L U6CP\], \[L L6CP\]))**

> The plane that passes the point between the R U1CP and R L1CP, the point between the R U6CP and R L6CP, and the point between the L U6CP and L L6CP

- **R Maxillary Oblique plane: rotate(\[MxS plane\], line(\[ANS\], vector(0, 0, 1)), 45)**\
  The MxS plane rotated by 45 degrees to the vertical direction of the ANS

- **A(y) : \[A\](y)**

> The Y value of Landmark A

- **B(y) – A(y) : \[B\](y)-\[A\](y)**

> The difference between the Y value of B and the Y value of A

- **SNA : angle(proj(\[Sella\], sagittal), proj(\[N\], sagittal), proj(\[A\], sagittal))**

> The angle between the point of the Sella projected on the sagittal plane, the N point projected on the sagittal plane, and the A point projected on the sagittal plane.
>
> The (proj\[N\], sagittal) is the point that measures the angle.

- **MxBW : distance(proj(\[R KRP\], \[MxF plane\]), proj(\[L KRP\], \[MxF plane\]))**

> The distance between the R KRP point projected on the MxF plane and the L KRP point projected on the MxFplane

- **Mx / CB WR : \[MxBW\] / \[CBW\]**

MxBWvalue / CBW value

- **R U1VD : distance(\[R U1CP\], \[Maxillary plane\])**

The distance between the R U1CP and the Maxillary plane

- **R L6SP : diff(\[Pog\](y), \[R L6CP\](y))**

The difference between the Y value of the Pog and the Y value of the R L6CP

The Abs(\[Pog\](y)-\[R L6CP\](y)) formula shows the same result

- **R L6SP : diff(\[Pog\](y), \[R L6CP\](y))**

The difference between the Y value of the Pog and the Y value of the R L6CP

The Abs(\[Pog\](y)-\[R L6CP\](y)) formula shows the same result

## B.3 Syntax Details

The syntaxes are optimized to increase readability. The purpose for this is to allow first time users to easily learn the formulas.

#### Referencing

The sections grouped together by parentheses refer to the Landmark, Reference, or Measurement already defined. Therefore the Landmark, Reference, or Measurement name can be inserted within the parentheses.

- **\[name\]**

> For example, if the Landmark is set as N, A, and B, the C line should be added in the \[References\]

- **line(\[N\], \[A\])**

> The Measurement can also be set in the following formula

- **distance(\[B\], \[C line\])**

> This formula has the same meaning as the formula distance (\[B\], line(\[N\], \[A\]))

#### Defining a landmark

A Landmark means a point in a 3D setting that has a defining name. The user can simply set a name to define a Land mark. The user can also find the point between two points, or find a rotated point within an angle.

- **mid(landmark, landmark)**

> A point between two landmark points

- **proj(landmark, line)**

> A new landmark projected on a line

- **proj(landmark, plane)**

> A new landmark projected on a plane

- **rotate(landmark, line, angle)**

> A landmark rotated on a line in relation of the angle

- **intersect(line, line)**

> An intersection between two lines

For example:

- **mid(\[N\], \[A\])**

> The landmark point between N and A

- **mid(mid(\[N\], \[A\]), \[B\])**

> The point between N and A and between the point B

- **proj(\[N\], \[A line\])**

> The point of N projected on the A line

- **proj(\[N\], \[A plane\])**

> The point of N projected on the A plane

- **proj(mid(\[N\], \[A\]), \[A line\])**

> The point between N and A projected on the A line

- **rotate(\[N\], \[A-vertical\], -45)**

> The N point rotated in a -45 degree according to the A vertical line.
>
> Appendix B: 3D Ceph Formulas

Defining lines

A line is generally known as a straight line that passes two points in a 3D setting. However, in 3D Ceph module, the lines used here include direction.

The reason for this is to more accurately represent which angle is being calculated.

There are various ways to define the lines. The user can define a line passing two landmark points, or a line passing two planes.

- **line(landmark, landmark)**

> A line that passes two landmark points
>
> The direction of the line is from the first landmark to the second landmark

- **line(plane, plane)**

> A line that passes two planes
>
> The direction is set randomly

- **line(landmark, vector)**

> A line that passes one point in the direction of the vector

- **proj(line, plane)**

> A line projected on a plane. The direction follows the direction of the plane

- **rotate(line, line, angle)**

> A second line rotated to the angle of the first line. The direction follows the direction of the second line

- **! Line**

> A line in the opposite direction

For example:

- **line(\[N\], \[A\])**

> A line that passes the points N and A

- **! line(\[N\], \[A\])**

> A line that passes the points A and N

- **line(\[A plane\], \[B plane\])**

> The line that passes the A plane and B plane

- **proj(line(\[N\], \[A\]), \[C plane\])**

> A line that passes the N and A points projected in the C plane

- **rotate(\[B line\], \[A-vertical\], 23.2)**

> The B line rotated 23.2 degrees according to the A-vertical line

#### Defining a plane

A plane is defined by a point in a flat plane and a perpendicular vector. There are various ways to define a Plane.

- **plane(landmark, landmark, landmark)**

> A plane that passes three landmark points

- **plane(landmark, plane, plane)**

> A plane that passes a single landmark point in two planes

- **plane(landmark, landmark, plane)**

> A plane that passes two landmark points in a single plane

- **plane(landmark, landmark, line)**

> A plane that passes two landmark points and is parallel to a single line

- **plane(landmark, plane)**

> A plane that passes one landmark point and is parallel to a single plane

- **rotate(plane, line, angle)**

> A plane rotated according to the angle of a line

- **axial or horizontal**

> A plane that passes (0, 0, 0) and has a perpendicular vector of (0, 0, 1)

- **Sagittal**

> A plane that passes (0, 0, 0) and has a perpendicular vector of (0, 1, 0)

- **coronal or frontal**

> A plane that passes (0, 0, 0) and has a perpendicular vector of (1, 0, 0)

For example:

- **plane(\[N\], \[A\], \[B\])**

> A plane that passes the points N, A, and B

- **rotate(\[A plane\], \[B-vertical\], 90)**

> The A plane rotated in a 90 degree angle according to the B-vertical line

- **plane(\[A\], axial)**

> A plane that passes the A point and is parallel to the axial plane

#### Defining a vector

A vector represents the direction and size in a 3D setting. The definitions are as follows:

- **vector(x, y, z)**

> The vector in the x, y, and z direction
>
> The x, y and z are shown as numbers

- **vector(line)**

> The vector in the direction of the line

- **vector(plane)**

> A normal vector of a plane

For example:

- **vector(23, -45.2, 0)**

A vector from (0, 0, 0) to (23, -45.2, 0)

**\**

#### 

> Appendix B: 3D Ceph Formulas

Distance

The Distance is a Measurement value commonly used when calculating results. It can represent the distance between two points, or the z value of a certain landmark point. The definitions are as follows:

- **distance(landmark, landmark)**

> The distance between two landmark points

- **distance(landmark, line)**

> The shortest distance between a landmark and a line

- **distance(landmark, plane)**

> The shortest distance between a landmark and a plane

- **landmark(x)**

> The x value of a landmark point

- **landmark(y)**

> The y value of a landmark point

- **landmark(z)**

The z value of a landmark point

For example:

- **distance(\[N\], \[A\])**

> The distance between the points N and A

- **distance(\[N\], line(\[A\], \[B\]))**

> The shortest distance between N and the line A and B

- **distance(\[A\], axial)**

> The distance between the point A and the axial plane

- **\[A\](x)**

> The x value of point A

- **proj(\[A\], sagittal)(y)**

> The y value of the A landmark projected on the sagittal plane

#### Angle

The angle is another value commonly used in analyses. The user can find the angle between two lines or the angle of three points. The angle is defined by two straight lines, and the angle is defined by the direction of the lines. Therefore, the user has to use the value for the opposite line (! line) to find the desired angle. The definitions are as follows:

- **angle(line, line)**

> The angle between two lines

- **angle(line, plane)**

> The angle between a line and a plane

- **angle(landmark, landmark, landmark) The angle between three points**

> ![](/img/media/image748.png)The middle landmark acts as the point to calculate the angle

**Fig. B.1** Angle measurement:

For example:

- angle(\[A line\], \[B line\])

> **The angle between A and B line**

- angle(\[A line\], \![B line\])

> **The opposite angle between A and B line**

- angle(\[A line\], frontal)

> **The angle between the A line and the frontal plane**

- angle(\[A\], \[B\], \[C\])

> **The angle between the line that pass between A and B point, and the line between B and C point**

#### Ratio

The ratio stands for the ratio of the values, and shows the ratio of the distance or the angle.

- **distance / distance**

> The ratio between the two distances

- **angle / angle**

> The ratio between the two angles

For example:

- **distance(\[A\], \[B\]) / distance(\[B\], \[C\])**

> The distance ratio between A, B and B, C

- **\[A Angle\] / \[B Angle\]**

> The ratio between angle A and angle B

#### 

> Appendix B: 3D Ceph Formulas

Operators

The user can not only calculate the distance between two points, but also calculate the absolute value, or the sum or difference of two values. The definitions are as follows:

- **distance + distance**

> The sum of two distances

- **distance – distance**

> The difference between two distances

- **abs(value)**

> The absolute value of a distance, angle, or ratio

- **diff(value, value)**

> The absolute difference value between two values

- **Value**

> The value shown with the opposite sign (+ is shown as -, and vice versa)

For example:

- **distance(\[A\], \[B\]) + distance(\[A\], \[C\])**

> The sum of the distance of A, B and A, C

- **abs(distance(\[A\], \[B\]) – distance(\[A\], \[C\]))**

> The absolute difference value of the distance of A, B and A, C

- **diff(distance(\[A\], \[B\]), distance(\[A\], \[C\]))**

> The absolute difference value of the distance of A, B and A, C

- **-distance(\[A\], \[B\])**

> The distance between A and B, shown in a negative value

**\**
