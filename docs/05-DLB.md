---
id: 05-DLB
title: "5. Dynamic LightBox (DLB)"
sidebar_label: "05. DLB"
sidebar_position: 5
---

Dynamic Light Box displays the axial, sagittal and coronal planes generated from patient DICOM data. The DLB module also offers various additional tools for patient diagnosis and analysis including 3D Zoom and virtual endoscopy functions.

### ![A screenshot of a computer Description](/img/media/image142.jpeg)**Layout**

**Fig. 5.1** DLB Layout

![](/img/media/image143.jpeg)There are three tabs in DLB: Axial, Sagittal and Coronal. Navigate through the planes by selecting the appropriate tab, as shown in **Fig. 5.2.**

**Fig. 5.2** DLB Planes

### Tools

Use the toolbar, shown below, located on the upper right corner of the DLB layout to set slice spacing, thickness, and rendering. To set the number of images displayed, click on \[Layout\].

![](/img/media/image146.png)**Fig. 5.3** DLB Local Toolbar

![](/img/media/image147.jpeg)DLB includes the following three task tools:

\[Oblique Slice\], \[Cube\], and \[Endo\], as shown in below.

**Fig. 5.4** DLB task tools

**\[Oblique Slice\]**

![](/img/media/image148.jpeg)To create an oblique slice image, first click on \[Oblique Slice\] from the \[Task Tools\] section and click on a point on the image and drag it out, as shown in **Fig. 5.5.** The orthogonal section image created will appear on the right pane.

Drag out/in the squares at the edges of the orange reference line in the \[Axial\] pane to expand or shrink the region of interest. The same effect can be achieved by clicking on the edges of the square shown in the \[Oblique\] pane.

**Fig 5.5** Create an Oblique Slice

The orange circle in the reference line can be used to move the reference line to view other desired regions. Rotate the reference line to view different angles of the selected plane.

**\[Cube\]**

![](/img/media/image149.jpeg)![](/img/media/image150.jpeg)Create a 3D Zoom Cube by selecting \[Cube\] from \[Task Tools\] and clicking on the image and dragging it out as far as needed.

**Fig. 5.6** Zoom Cube

> 5\. Dynamic LightBox(DLB))

Move the square in the Axial pane by dragging the red \[X\] to view different areas of the image, and adjust the region of interest by placing the cursor over the green circle and dragging it out, or by the dragging the vertices on the edges of the cube in the 3D-Zoom pane. On the 3D-Zoom pane, users will be able to right-click and hold to rotate the cube and view it from different angles.

**\[Endo\]**

![](/img/media/image151.jpeg)The Endo tool offers a virtual Endo Camera to the interior of a selected structure. Select \[Endo from \[Task Tools\] and click on a point to observe as shown in **Fig. 5.7**.

Move the red \[X\] to view different areas. The camera angle can be rotated using the \[Viewing Point\], and the green circle can be used to expand or shrink the region of interest. Please refer to **Fig. 5.8. Fig. 5.7** Select Camera Position

![](/img/media/image152.jpeg)![](/img/media/image153.jpeg)

**Fig. 5.8** Endo Camera

## Dental

The Dental module is the standard for 3D dental reformatting. It contains six different layouts that include: Dental, Verification, MPR, Panorama, TMJ, Bilateral-TMJ, Orthodontic, and Airway.

Implant surgery can now be fully simulated using Dental with the help of our real-size library of implant fixtures and abutments, as well as intra-oral/3D model scan data alignment function.

### Dental (Layout)

![텍스트, 모니터, 화면, 컴퓨터이(가) 표시된 사진](/img/media/image154.png)

**Fig. 6.1** Dental Module – Dental Tab

![](/img/media/image16.png)

The default layout of the DVR module is the Dental tab. Users will be able to navigate easily between layouts using the tab bar along the top of the screen, as can be seen below.

![](/img/media/image155.png)

**Fig. 6.2** Dental Tab

> 6\. Dental

**\[Task Tools\]**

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

![](/img/media/image156.png)

</td>
<td >

Draw an arch/curve to obtain a Cross-Sectional and Panorama image choosing any of 3 methods. Either pick points manually or use the [Auto Arch] for automated arch generation and the [Axial Arch].

</td>
</tr>
<tr>
<td >

![](/img/media/image158.jpeg)

</td>
<td >

Allows users to mark the alveolar nerve path.

</td>
</tr>
<tr>
<td >

![](/img/media/image159.png)

</td>
<td >

Allows user to adjust the [Nerve], or [Arch/Curve].

</td>
</tr>
<tr>
<td >

![](/img/media/image160.png)

</td>
<td >

Start implant planning and simulation.

</td>
</tr>
<tr>
<td >

![](/img/media/image161.png)

</td>
<td >

Shown as two intersecting blue lines. It represents the currently selected area in the Axial, Cross-Sectional, and Panorama panes.

</td>
</tr>
<tr>
<td >

![](/img/media/image162.png)

</td>
<td >

Adjust axial slice position and range of view for reconstructing other images.

</td>
</tr>
<tr>
<td >

![](/img/media/image163.png)

</td>
<td >

Each measurement is added to the list upon being placed on the slice, and double-clicking on an entry will jump to the slice where the measurement is placed.

</td>
</tr>
<tr>
<td >

![](/img/media/image164.jpeg)

</td>
<td >

Adjust the original data axes to resplice original DICOM data.

</td>
</tr>
<tr>
<td >

![](/img/media/image165.png)

</td>
<td >

Set preferences.

</td>
</tr>
</tbody>
</table>

**\[Arch / Curve\]**

This tool is used to generate panoramic and cross-sectional images.

![텍스트이(가) 표시된 사진](/img/media/image166.jpeg)

Select \[Arch/Curve\] from \[Task Tools\] and click on a starting point. Click along the arch and then double click to finish drawing. Panoramic and cross-sectional images will be automatically generated using the arch drawn by the user.

**Fig. 6.3** Drawing an Arch on the Axial Pane

![텍스트, 모니터, 실내, 전자기기이(가) 표시된 사진](/img/media/image167.png)For automated arch generation, go to an axial slice where the full arch is visible, click and select. The low bound tooth density settings can also be changed for better results if needed. After the arch is drawn, the layout will fill in the images for the Cross Sectional and Panorama panes, as shown in **Fig. 6.4.**

**Fig. 6.4** the Dental Layout with Default Panes (Axial, Cross-Sectional, Panoramic, 3D)

![](/img/media/image42.png)

**\[Nerve\]**

![](/img/media/image42.png)![](/img/media/image169.jpeg)The \[Nerve\] tool enables the user to draw the inferior alveolar nerve path for diagnosis and treatment planning. Choose \[Nerve\] from \[Task Tools\] and click along the nerve path from either the Axial, Cross Sectional or Panorama panes. Double click to finish drawing, and the nerve will be automatically highlighted. To start over, press \[Esc\] on your keyboard.

**Fig. 6.5** Drawing along the nerve path


![](/img/media/image170.jpeg)
<figcaption>
