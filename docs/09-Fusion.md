---
id: 09-Fusion
title: "9. Fusion Module"
sidebar_label: "09. Fusion"
sidebar_position: 9
---

Fusion is a visualization tool that utilizes an advanced registration technique to superimpose or stitch image data regardless of modalities such as CT, MRI and PET. The Fusion layout consists of MPR images of the Primary, Secondary and Fused patient data. Images reconstructed with Fusion can then be Resliced as new DICOM data

![](/img/media/image354.jpeg)To launch, select two series of data using the \[CTRL\] or \[Shift\] keys.

**Fig. 9.1** Select two series at once

![](/img/media/image356.jpeg)Click the \[Fusion\] icon on the module bar, once again select the two sets of data from the \[Loading Options\] dialog and press \[OK\].

![](/img/media/image357.jpeg)**Fig. 9.2** Reselect both data from \[Loading Options\] using either \[Shift\] or \[Select All\] (shown in red)

**Fig. 9.3** Swap primary and secondary volumes if necessary using the ![](/img/media/image358.jpeg) icon.

### ![Graphical user interface Description](/img/media/image359.jpeg)**Layout**

**Fig. 9.4** The Fusion module default layout consists of primary (top), secondary (middle) and fused MPR images (bottom)

![](/img/media/image360.png)At the bottom of the layout, users will see a fine tuning bar for both primary and secondary data

**Fig. 9.5** Configure color and intensity settings for the primary and secondary MPR images


![](/img/media/image361.jpeg)

<strong>Fig. 9.7</strong> Change pane orientation settings by clicking on the upper left corner of any pane




![](/img/media/image362.jpeg)

<strong>Fig. 9.6</strong> Color settings can also be accessed by clicking the color bar shown above in red, provided along the left margin of each MPR pane



Use the slider controller, shown in red on the image above, to set the ratio of visibility for both data

**\**

> 9\. Fusion

**Task Tool**

![](/img/media/image363.png)Users will be provided with the following tools on Fusion :

**Fig. 9.8** Fusion task tools

**\[Layout\]**

![](/img/media/image364.jpeg)![](/img/media/image365.jpeg)The default layout of Fusion includes primary MPR images at the top (for preoperative images), secondary MPR images in the middle(for post-operative images) and fused images at the very bottom(pre-operative and post-operative combined). To change the layout, click on the \[Layout\] tool and select a display of choice from the \[Choose Layout\] window.

**Fig. 9.9** Choose desired layout from either the \[Head\] or \[Whole Body\] tab

**\[Auto Registration\]**

The \[Auto Reg.\] automatically registers volume data using voxel information. The technology behind Fusion, known as MI or Mutual Information, calculates the statistical dependence between two volumes, the intensity and correlation values of entropy and compares the difference in the entropy of the sum of individual images and the joint entropy of combined images to fuse data together.

See next sections on superimposition and stitching for instructions on the correct use of this tool along with the workflow involved.

**\[Manual Registration\]**

If images fail to match due to a wide difference between the positions of the two images or if automatic registration is taking too long, users can match images manually by clicking \[Manual Reg.\]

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

<strong>[Manual Reg.] &gt; [Sync On]</strong>

</td>
<td><ul>
<li>
The Secondary image can be manipulated, while the Primary image position remains fixed. (However the Primary image can be manipulated from the Fusion pane)
</li>
<li>
The View tools (Pan, Rotate and Zoom), Scroll bar (Slice Number) and Cross-Line manipulation’s (Center drag, Rotate, Change Thickness) effect on the Primary and Secondary panes are synchronized.
</li>
</ul>


Note: Sync On mirrors the functionality of Manual Registration as found in previous versions of OnDemand3D™.

</td>
</tr>
<tr>
<td >

<strong>[Manual Reg.] &gt; [Sync Off]</strong>

</td>
<td><ul>
<li>
Both the Primary and Secondary can be manipulated independently of each other.
</li>
<li>
The View tools (Pan, Rotate and Zoom), Scroll bar (Slice Number) and Cross-Line manipulation (Center drag, Rotate, Change Thickness) can be used independently on the Primary and Secondary panes.
</li>
</ul>


Note: Turning off “Sync Off” will automatically synchronize the Secondary pane’s view with the Primary pane’s view, but any image movement changes will be retained.

</td>
</tr>
</tbody>
</table>

**\**

> 9\. Fusion

![](/img/media/image366.jpeg)![](/img/media/image367.jpeg)

**Fig. 9.10** Click and drag to reposition (left); Use mouse-wheel to slightly rotate the image (right)

![](/img/media/image369.png)**Fig. 9.11** Hovering over the pane will reveal a *scrollbar* on the side. Manipulating this *scrollbar* changes the slice number viewed.

> **Fig. 9.12** Degree of Rotation can be set at the top-right of the Title bar during Manual Registration only*.*
>
> ![](/img/media/image370.png)**Reset View:** Resets the *View* changed by Pan, Rotation and Zoom tools.
>
> **Reset Move:** Resets *Image Position* changes made via Manual Registration.
>
> **Reset All:** Resets *Image Position* and *View* changes made.

**Fig. 9.13** Reset Button at the top-right of the Title bar.

**\[Reslicing\]**

![](/img/media/image371.jpeg)The fused set of data can be converted into DICOM format and saved in the user’s database or remote server. To do this, choose \[Resicing\] from \[Task Tools\] and the following menu will pop up.

**Fig. 9.14** Reslice data using the \[DICOM Store\] dialog.

Users will be able to input different patient, study or series information in the fields provided. To anonymize the data, Press \[Anonymize\] and the DICOM will be automatically renamed as ‘Anonymous’. In the \[DICOM Frame\] section, choose whether to keep the original frame settings or whether to convert to either split-frame or multi-frame.

The \[Options\] menu section presents the user with the following choices to reslice the fused DICOM data.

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

<strong>Secondary Only</strong>

</td>
<td >

Save the secondary data only, as realigned to the primary data.

</td>
</tr>
<tr>
<td >

<strong>Merged</strong>

</td>
<td >

Primary and secondary image data are merged and saved.

</td>
</tr>
<tr>
<td >

<strong>Subtraction</strong>

</td>
<td >

Reslice the data as a subtraction of the secondary from the primary.

</td>
</tr>
<tr>
<td >

<strong>MIP</strong>

</td>
<td >

The overlapping regions of the two data are saved.

</td>
</tr>
</tbody>
</table>

**\[3D ROI\]**

Select \[3D ROI\] and an ellipsoid outline overlay in blue will appear on the MPR images, while the statistical data related to the pixel values inside of the ellipsoid will be displayed in the \[3D ROI Information\] window. While this tool is being used, the maximum value of the current secondary volume and the slider controller for adjusting the threshold can be accessed at the top right corner of the screen.

Use the exterior control points to drag in/out and resize the ellipsoid and the point in the center to reposition as shown below.

![](/img/media/image372.jpeg)

**Fig. 9.15** Adjust region of interest by resizing and repositioning.

> 9\. Fusion

**\[Match WWL\]**

![](/img/media/image373.jpeg)Once primary and secondary volumes aligned using Manual/Auto Registration, select \[Match WWL\] to automatically match the secondary volume WWL to the primary volume WWL. To save secondary volume with the adjusted WWL settings, save the volume as a new DICOM with the help of \[Reslicing\] tool and make sure \[Rescale Image (Primary windowing based)\] and \[Secondary Only\] are checked in the \[Options\], before pressing \[OK\]

**Fig. 9.16** Before (left) and after (right) \[Match WWL\]

### Superimposition

Superimpose pre-operative and post-operative patient data using Fusion's registration technology to draw comparisons for post-operative analysis. The following is a step by step guide on how this can be achieved.

![](/img/media/image354.jpeg)**\|Step 1\|** Launch both data from DBM using the \[Ctrl\] or \[Shift\] keys to select both as shown below.

Reselect the data from the \[Loading Options\] dialog.

**Fig. 9.17** Fusion module layout

![Graphical user interface Description](/img/media/image359.jpeg)**Fig. 9.18** Fusion module layout

**\|Step 2\|** Change layout, color and windowing settings to suit needs.

**\|Step 3\|** Start superimposition**.**

For bigger sized data, make sure to draw a volume of interest (VOI) overlay over the area that involves as little anatomic change as possible for the patient's pre-operative and post-operative data. This will ensure the highest accuracy for the superimposition.

![](/img/media/image374.jpeg)Click from \[View Tools\] and adjust the volume of interest by dragging in the sides as shown below.

**Fig. 9.19** Drag in each side on the MPR panes provided and use the small square in the middle of the \[VOI\] overlay to reposition if necessary.

![모니터, 전자기기, 실내, 사진이(가) 표시된 사진](/img/media/image376.jpeg)**\|Step 4\|** Click \[Auto Reg.\] to start automatic registration

![텍스트, 모니터, 전자기기, 화면이(가) 표시된 사진](/img/media/image377.jpeg)**Fig. 9.20** Registering the two volumes

**Fig. 9.21** After successful superimposition

Click ![](/img/media/image69.jpeg) again to hide the \[VOI\] outline.

**\|Step 5\|** If necessary, proceed with manual registration by clicking \[Manual Reg.\]

**\|Final step\|** Press \[Reslicing\] to Reslice data with new patient information and select options to save the data as either \[Merged\], \[Subtraction\], \[MIP\] or \[Secondary Only\].

### 

> 9\. Fusion

**Stitching**

The Fusion module has the capability to stitch together small FOV data using the same advanced technology used for superimposition. To stitch together more than two sets of data, simply stitch the data two at a time, and reslice them as \[Merged\].

The following is a step by step guide on how to stitch a number of small FOV data.

![](/img/media/image378.png)**\|Step 1\|** To start, select the data to stitch from DBM as shown below and select both data from the \[Loading Options\] dialog again.

**Fig. 9.22** Select the first two data series to stitch

![](/img/media/image379.jpeg)

**\|Step 2\|** Change layout, color and windowing settings to suit needs.

**Fig. 9.23** \[Layout\] was changed to \[3 x 3\], and windowing preferences were set

**\|Step 3\|** Click on \[Manual Reg.\] and first roughly align the secondary data to the primary. Click and drag to move and use mouse-wheel to rotate secondary data.

![](/img/media/image380.jpeg)

**Fig. 9.24** The secondary image is roughly aligned to the primary

**\|Step 4\|** Click on \[Match WWL\] to automatically match the secondary volume WWL to the primary volume WWL.

![모니터, 사진, 화면, 컴퓨터이(가) 표시된 사진](/img/media/image381.jpeg)**\|Step 5\|** Press \[Auto Reg.\] to proceed with automatic registration.

![](/img/media/image382.jpeg)**Fig. 9.25** The two data are automatically aligned using voxel information

**Fig. 9.26** (Left) Check results in 3D view by clicking on the upper left corner of a pane and selecting \[3D\]; the \[Fine Tuning\] settings of both the primary and secondary can be set as shown above (right)

> 9\. Fusion

There will be no obvious outlines on the 3D volume after merging is complete

![](/img/media/image384.png)

**\|Step 6\|** Use the \[Reslicing\] tool to Reslice data using \[Merged\] option.

**Fig. 9.27** Input new DICOM tag information, if necessary, select \[Merged\] and press \[OK\]

**\|Step 7\|** Stitch the remaining data using the method prescribed above and merging.

**\|Final results\|** Open up the final stitched DICOM from DBM.

![](/img/media/image385.jpeg)

**Fig. 9.28** All five separate data before stitching

![](/img/media/image390.jpeg)

**Fig. 9.29** Final results as shown on the \[DVR\] module
