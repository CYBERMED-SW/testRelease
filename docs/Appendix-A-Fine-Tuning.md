---
id: Appendix-A-Fine-Tuning
title: "Appendix A: Fine Tuning"
sidebar_label: "Appendix A: Fine Tuning"
sidebar_position: 15
---

## Appendix A: Fine Tuning

![텍스트, 모니터, 스크린샷이(가) 표시된 사진](/img/media/image724.png)The 3D renderings on OnDemand3D™ are based on the \[Fine Tuning\] settings of density range, color, and opacity. The \[Fine Tuning\] bar can be found along the bottom of the screen. Tap the gray \[Fine Tuning\] bar to expand or shrink

**Fig. A.1** Fine Tuning Object List

## Object List

![텍스트, 스크린샷, 모니터, 은색이(가) 표시된 사진](/img/media/image725.png)

**Fig. A.2** The \[Object List\] displays the objects in the 3D volume. After segmentation, there could be any number of objects in the list. Users will be able to rename, delete and save objects as STL data by right-clicking. Also click on the color bar and change color and transparency settings if needed.

![텍스트이(가) 표시된 사진](/img/media/image726.png)

**Save to STL**

![텍스트, 스크린샷, 모니터, 검은색이(가) 표시된 사진](/img/media/image329.png)In the \[3D, Dental, In2Guide\] modules, users are allowed to save segmented data as STL files. After segmentation is complete, simply right-click on object of choice and select \[Save to STL file\]. The following menu should pop up.

**Fig. A.3** \[Surface Generation Options\]

**Change \[Color Tone\] and \[Transparency\]**

Click once on the color bar beside object name and the user will be prompted with a pop-up menu. The default settings are \[Opaque\] for transparency and \[Original\] for color tone.

**\[Save\] and \[Load\] Object Items**

Object list items can be saved as MKL (Mask List Files) data with the ![](/img/media/image727.png) icon and loaded using the ![](/img/media/image728.png) icon right beside it.

## 

> Appendix A : Fine Tuning

Fine Tuning Functions

Manually adjust settings using the Color (upper), Fine Tuning (middle) and Windowing (bottom) bars.![](/img/media/image729.png)

**Fig. A.4** \[Color\], \[Fine Tuning\] and \[Windowing\] bars.

**Fine Tuning Bar**

The \[Fine Tuning\] bar in the middle represents density and opacity levels. The X axis defines density values, and the Y axis defines opacity values. Any of the points circled in red in the above image can be used to drag and make changes to the trapezoid-like shapes, which represent the XY axis values.

Right-click on an opacity setting (trapezoid), and see the following menu:

![](/img/media/image730.png)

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
<td >

Add an Opacity setting (trapezoid).

</td>
</tr>
<tr>
<td >

Delete Opacity

</td>
<td >

Delete selected Opacity setting.

</td>
</tr>
<tr>
<td >

Edit Opacity

</td>
<td >

Edit selected Opacity setting.

</td>
</tr>
<tr>
<td >

Duplicate Opacity

</td>
<td >

Duplicate current Opacity setting.

</td>
</tr>
<tr>
<td >

Load from Preset

</td>
<td >

Load from a previously saved Opacity settings.

</td>
</tr>
<tr>
<td >

Save to Preset

</td>
<td >

Save current Opacity settings as a Preset.

</td>
</tr>
<tr>
<td >

Auto-Fit

</td>
<td >

Auto-fit to display the whole [Fine Tuning Bar].

</td>
</tr>
<tr>
<td >

Load Color Map

</td>
<td >

Load a previously saved Color Map to apply to current Opacity settings

</td>
</tr>
<tr>
<td >

Save Color Map

</td>
<td >

Save the current Color Map as a Preset.

</td>
</tr>
</tbody>
</table>

**Color Bar**

The \[Color Bar\] adjusts the color settings of the corresponding opacity levels. Click on the rectangular control points to make adjustments to the color applied to a certain density value; or right-click anywhere on the Color Bar and select \[Add Color Here\] to add color to the current location on the \[Opacity Bar\]. The user can also delete color masks, load and save color maps.

![텍스트, 스크린샷, 모니터, 실내이(가) 표시된 사진](/img/media/image731.png)To load a color map, right-click on the \[Color Bar\], choose \[Load Color Map\] and select a color map of choice from the provided menu.

**Fig. A.5** Object given \[Red Blue\] color mask

**Windowing Bar**

The \[Windowing Bar\] adjusts the windowing settings of the 2D panes. Click on the bar and drag it to adjust windowing settings. Maximum and minimum values of the windowing settings are shown in the \[Windowing Bar\]

Right-click on an opacity setting (trapezoid), and see the following menu:

## Preset Menu

Click the default \[Teeth\] icon to select a different preset. The following dialog should pop up.

![](/img/media/image732.jpeg) **Fig. A.6** Select preferred type of volume rendering

The presets available by default can be seen applied below as mentioned in **Fig. A.7.**

![](/img/media/image733.jpeg)**Fig. A.7** Rendering options**\**

## 

> Appendix A : Fine Tuning

Preset Options Menu

![](/img/media/image739.png)For easier access, users are provided with a quick preset menu for volume rendering options on OnDemand3D™.

**Fig. A.8** \[Preset Menu\]

**Auto-Fit**

Pressing \[Auto-Fit\] will shrink the Fine Tuning Bar to be displayed in its entirety, minimizing the need to scroll back and forth.

**Auto Preset**

Pressing \[Auto Preset\] will automatically calculate and set appropriate opacity and density values for the chosen rendering type.

**Load Preset**

Use this tool to load a previously saved preset. The \[Choose Opacity Preset\] dialog will appear as shown below. Users will be able to load a preset from OnDemand3D™’s library of presets categorized by CT manufacturers, or from the user’s own \[User Defaults\].

![](/img/media/image740.png)

**Fig. A.9** \[Load Preset\] Dialog

To select a preset, simply click and press \[OK\].

The user is also able to delete, rename export or set presets as default by right-clicking. New categories and modalities can also be added by simply right-clicking on a category, shown on the left side of the window.**\**

**SAVE Preset**

Pressing this will create a new preset with the current fine-tuning value. Use the \[Save Preset\] window (shown below) and give the preset a name and include a screenshot for easier access. Users will be able to select between a few screenshot options which also include 2D panes.

![](/img/media/image741.jpeg)If the preset is \[Set as Default\], the same fine tuning values will apply to all data opened on OnDemand3D™ taken with the same equipment as the current preset.

**Fig. A.10** Give the preset a name and include a screenshot for easier access.

Presets saved this way are saved in the \[User\] category of \[Load Preset\] and the \[User\] folder in \[C:\\OnDemand3DAPP\Preset\]. Each CT equipment model is assigned a separate folder and presets are saved as LPF data in corresponding folders.

![](/img/media/image742.jpeg)

Scroll down in the \[Preset\] window, and see saved presets, as shown in the figure below

**Fig. A.11** A new preset shortcut is created

> Appendix A : Fine Tuning

**Windowing**

![텍스트, 스크린샷, 모니터이(가) 표시된 사진](/img/media/image743.png)The \[Windowing\] button offers windowing presets available on OnDemand3D™, organized by modalities, as shown below in **Fig. A.12**

**Fig. A.12** Available windowing presets for CT images

To add more tabs/modalities to \[Windowing Presets\], select \[Modality Tab Setting\], input windowing width and level values and press \[OK\].

## Additional Options

**Auto Windowing**

The \[Auto WWL\] button will automatically calculate and adjust the 2D image windowing width and levels.

**Image Shading**

![](/img/media/image744.jpeg)![](/img/media/image746.jpeg)For shaded images, press \[Shaded\] button. The difference between shaded and unshaded volume images can be seen below in **Fig. A.13**

**Fig. A.13** Unshaded (left) and Shaded Image (right) Difference.
