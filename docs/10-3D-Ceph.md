---
id: 10-3D-Ceph
title: "10. 3D Ceph (Optional)"
sidebar_label: "10. 3D Ceph"
sidebar_position: 10
---

## 3D Ceph (Optional)

3D Ceph (Cephalometric) calculates the relative functions between landmarks, lines, and planes in a three- dimensional setting to provide more precise and accurate values. The user can define the landmarks, lines, planes, and functions in accordance to their needs.

The user can also do a superimposition of two sets of image data, such as pre and post-operative treatment data to analyze results as well as using a 2D photo for 3D volume mapping or generate a 2D X-ray for patient consultation. For workflow and instruction related to superimposition on 3D Ceph, please refer to the last part of this section **(Section 10.5: Dual Volume)**

### Layout

![](/img/media/image391.jpeg)The 3D Ceph layout consists of MPR (Multi-Planar Reformation) and 3D views along with an additional menu (shown in red below) which includes tools such as \[Mode\] and \[View Direction\].

**Fig. 10.1** 3D Ceph layout

### Workflow

The workflow of the 3D Ceph module starts by loading the patient’s data and setting the orientation axis using \[Reorientation\] mode.

See the chart on the next page for the necessary workflow.

**\**


![](/img/media/image392.jpeg)


10. 3D Ceph (Optional)




**Fig. 10.2** 3D Ceph workflow chart

![](/img/media/image393.png)

The four modes provided on 3D Ceph can be seen in their appropriate order of usage.

**Fig. 10.3** From left to right: \[Reorientation\], \[Tracing\], \[Edit\] and \[Display\].

### Single Volume

The following is a representation of the user's workflow when using a single volume for cephalometric analysis. The following is a representation of the user's workflow when using a single volume for cephalometric analysis. Please refer to page [113](#_Ref102501221) **(Section 10.5: Dual Volume**) for workflow related information for using two volumes of data.

As seen in **Fig. 10.3** the first step in 3D Ceph is \[Reorientation\].

**\[****Reorientation\]**

Use this tool, set the orientation axis of the 3D volume. Click on \[reorientation\] and \[Do reori.\] from \[Task Tools\]. Select preferred reorientation method from the \[Select Reorientation Method\] dialog.

<table>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th >

<strong>Orientation Method</strong>

</th>
<th >

<strong>Landmarks</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td >

<strong>FH plane based method</strong>


<strong>(4 landmarks)</strong>

</td>
<td >

<strong>N</strong> (Nasion), <strong>L Or</strong> (Left Orbitale), <strong>R Or</strong> (Right Orbitale), <strong>R Po</strong> (Right Porion)

</td>
</tr>
<tr>
<td >

<strong>UOP method</strong>


<strong>(5 landmarks)</strong>

</td>
<td >

<strong>N</strong> (Nasion), <strong>L FZP</strong> (Left Frontozygomatic Point), <strong>R FZP</strong> (Right Frontozygomatic Point), <strong>R Or</strong> (Right Orbitale), <strong>R Po</strong> (Right Porion)

</td>
</tr>
</tbody>
</table>

According to the preferred reorientation method, place the necessary landmark points in their proper location by referring to the description shown beneath the mouse cursor. Click to place the landmark, and if necessary, reposition using the green **\[x\]** provided on the MPR panes for precision.

![실내, 앉아있는, 모니터, 컴퓨터이(가) 표시된 사진](/img/media/image394.jpeg)**Fig. 10.4** Place landmark points with the help of zoom image (highlighted in red) and MPR images (highlighted in white)

![](/img/media/image395.jpeg)![](/img/media/image395.jpeg)![](/img/media/image396.jpeg)**Fig. 10.5** The landmark can also be adjusted using the green **\[x\]** shown on the MPR images

After placing a landmark, click on the blue arrow to proceed to the next landmark point. When finished, the auto reorientation process will progress.

![](/img/media/image397.png)If needed, adjust the orientation axis manually, using the \[Adjust orientation\] dialog shown in **Fig. 10.6**

**Fig. 10.6** \[Adjust orientation\] dialog

> 10\. 3D Ceph (Optional)

**\[Tracing\]**

![](/img/media/image398.jpeg)After orientation, click \[OK\] when prompted to continue onto tracing or simply click \[Tracing\] to place remaining landmarks using the 3D and MPR images provided. Use the \[Undo\] and \[Redo\] buttons at the top right corner of the layout if needed.

**Fig. 10.7** Tracing the right hinge axis

![](/img/media/image16.png)Go to \[List\] for a full list of landmark points, and erase points whenever necessary.

**\[Edit\]**

To start editing landmark positions for higher accuracy, press \[Edit\] and use the ![](/img/media/image399.jpeg) menu provided, which is sorted in alphabetical order, to go over points one by one. Simply clicking on a landmark to edit will also work. Red landmark points will appear yellow when in editing mode.

**\[Display\]**

![실내, 전자기기, 앉아있는, 모니터이(가) 표시된 사진](/img/media/image400.jpeg)The \[Display\] mode shows the defined landmarks, lines and planes.

**Fig. 10.8** 3D Ceph task tools can be accessed from \[Display\] mode

When initial tracing is done, users can go use the \[Tools\] section for analysis.

### Tools

The following are task tools provided in 3D Ceph.

**\[Chart\]**

![](/img/media/image401.png)The \[chart\] tool displays the analysis values calculated using the landmark points. OnDemand3D™ offers ‘Dr.Cho’s Analysis’ by default. To add or remove analysis methods, please refer to **Fig. 10.9** (Subsection: Landmark DB).

**Fig. 10.9** Analysis values in mm

Check or uncheck analysis values to view on the 3D volume

Click \[Export\] to export out analysis results as either a text file or an excel spreadsheet.

**\[List\]**

![텍스트, 스크린샷, 모니터이(가) 표시된 사진](/img/media/image402.png)The \[List\] tool displays landmark points and their appropriate coordinates.

**Fig. 10.10** Landmark coordinates can also be exported

> 10\. 3D Ceph (Optional)

**\[Photo\]**

Allow users to map a patient photograph to the 3D volume. Click \[Photo\] and the \[Extract Surface\] dialog should appear. Set the ROI (region of interest) on the axial image shown using the blue outline. Adjust the HU (Hounsfield unit) threshold values using the bar provided until the area highlighted pink covers the patient’s skin surface. Scroll the axial pane to make sure all areas are covered.

![](/img/media/image403.jpeg)Click \[Generate\] to render a surface area model of the patient. After the 3D image is generated, make adjustments if necessary and press \[OK\] to continue onto the next stage.

**Fig. 10.11** Adjust HU threshold for a surface model

![](/img/media/image404.jpeg)Direct path to the patient’s photo and place the two orange circles directly over the patient’s pupils.

**Fig. 10.12** Place the orange circles over the patient's pupils

Click \[Next\]

![](/img/media/image406.jpeg)Pick at least four corresponding points on the photo and the surface model. When a point is chosen on either data, the area is enlarged and shown in the \[Image Zoom\] pane. The edges of the eyes, the mouth, or the center of the nose are recommended for the best mapping results

**Fig. 10.13** Place corresponding points to map photo onto patient data

![](/img/media/image16.png)

After placing at least four points, click \[Next\].

![](/img/media/image408.jpeg)In the next stage use the ![](/img/media/image410.png) or ![](/img/media/image411.png) tools provided to remove unnecessary areas or any distortion

**Fig. 10.14** Use the provided tools to get rid of unnecessary areas

![모니터, 실내, 텔레비전, 화면이(가) 표시된 사진](/img/media/image412.jpeg)Verify the final image and click \[OK\] to finish mapping and return to the main window.

**Fig. 10.15** The opacity levels and visibility of the photo can be adjusted using the slide bar provided (highlighted in red)

**\[Make X-Ray\]**

First, set preferences for X-ray image generation using the \[Preference\] menu from \[Task Tools\]. Please refer to page [110](#CephPreference) **(Subsection: Preference)** for more instructions.

> 10\. 3D Ceph (Optional)

![](/img/media/image413.jpeg)![](/img/media/image414.jpeg)

After preferences have been set, click \[Make X-Ray\]. After the \[Select Position\] dialog appears, choose desired X-ray orientation and click \[OK\] to start generating the X-ray image. The four orientations provided are \[Lateral\], \[Frontal\], \[SMV: Submento Vertex\], and \[Panoramic\].

**Fig. 10.16** Lateral and SMV X-ray images generated using 3D Ceph

![](/img/media/image415.jpeg)For panoramic X-rays, a \[Draw Arch\] dialog appears. First, set the threshold values for the panorama and draw an arch on the axial pane provided. Set the ROI in the sagittal pane and press \[OK\] after verifying.

**Fig. 10.17** Generate a panoramic X-ray image by drawing an arch

In X-ray mode, users are able to generate the soft tissue profilography as well as the polygonal chart of the patient. Use the \[Show/Hide\] along the top right corner of the screen to show or hide landmark points on the 2D image. Use the \[Filter\] in the top right corner of the screen or filter option in the top right corner of the \[X-Ray Image\] pane to adjust filter of the 2D image.

**2D Chart**

![텍스트, 스크린샷, 모니터이(가) 표시된 사진](/img/media/image416.png)Click on \[2D Chart\] to view a polygonal chart based on different analysis methods. Select preferred analysis method from the drop down menu provided. The available analysis methods are as follows: COGS, Downs, Jarabak, Kim, McNamara, Ricketts and Steiner.

**Fig. 10.18** Select a preferred analysis method and \[Export\] if necessary

**Export**

The generated X-ray image can then be exported using the \[Export\] task tool provided. The allowed formats are JPEG and DICOM.

**Settings**

![](/img/media/image417.png)Click \[Settings\] to view the \[Analysis Management\] dialog, shown below.

**Fig. 10.19** 2D analysis settings

The four tabs included are \[2DLandmark\], \[2DReference\], \[2DAnalysis\] and \[2DProfileline\].

Names of landmarks, references, analyses and profile line are listed with their corresponding details and settings. To make changes to existing values, simply select a different option and click \[Save changes\]

**Other options**:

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

<strong>Add</strong>

</td>
<td >

Add a value (landmark, reference, etc.) to the list. For landmarks, set corresponding 3D landmarks.

</td>
</tr>
<tr>
<td >

<strong>Remove</strong>

</td>
<td >

Remove value.

</td>
</tr>
<tr>
<td >

<strong>Export</strong>

</td>
<td >

Landmarks can be exported as OLF (Ortho Landmark File), while analyses are saved in OAF (Ortho Analysis File) format and a profilography as an Ortho Profile line File.

</td>
</tr>
<tr>
<td >

<strong>Import</strong>

</td>
<td >

Import files in OAF and OLF format to add to library.

</td>
</tr>
</tbody>
</table>

> 10\. 3D Ceph (Optional)

**\[Bilateral TMJ\]**

![](/img/media/image418.jpeg)As its name suggests, this view generates a bilateral view of the patient’s TMJ cross sections. Click on \[Bilateral TMJ\] and use the \[Arch/Curve\] to draw out a polygonal shape over the patient’s condyle. The TMJ views will be generated according to the arch/curve drawn, so use the \[Modify Curve\] to modify the arch/curve if necessary.

**Fig. 10.20** Bilateral TMJ layout

**\[TMJ\]**

![](/img/media/image419.jpeg)\[TMJ\] creates a singular view of one condyle, unlike \[Bilateral TMJ\].

**Fig. 10.21** TMJ view on 3D Ceph

![](/img/media/image420.png)**\[Preference\]**

Click \[Preference\] from \[Task Tools\] to set Options for X-ray generation.

**Fig. 10.22** 3D Ceph preferences

<table>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th ></th>
<th >

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td >

<strong>Perspective</strong>

</td>
<td >

After reorientation, if Right position (R Po) landmark is traced, the X-ray image is generated from the coordinates set by the R Po (X, Z),

</td>
</tr>
<tr>
<td >

<strong>Parallel</strong>

</td>
<td >

The X-ray image is generated using various parallel rays instead of a set coordinate.

</td>
</tr>
<tr>
<td >

<strong>X-ray Source to Film</strong>

</td>
<td >

If the X-ray method is chosen as [Perspective], the user can adjust the distance the X-ray source to the film.


(Range: 1000 – 2000 mm / Default: 1650 mm)

</td>
</tr>
<tr>
<td >

<strong>Center of Ear Rods to Film</strong>

</td>
<td >

If the X-ray method is chosen as [Perspective], the user can adjust the distance from the center of the Ear Rods to the film.


(Range: 10 – 300 mm / Default: 150 mm)

</td>
</tr>
<tr>
<td >

<strong>X-Ray Resolution</strong>

</td>
<td >

The resolution of the X-Ray in mm/pixel. (Range: 0.05 – 1 mm / Default: 0.50 mm)


<em>Note: The smaller the resolution, the higher the quality &amp; the larger the image</em>

</td>
</tr>
<tr>
<td >

<strong>Inverse X-ray</strong>


<strong>camera position</strong>

</td>
<td >

Inverse X-ray camera position.


(E.g.: lateral is set left to right instead of right to left)

</td>
</tr>
</tbody>
</table>

> 10\. 3D Ceph (Optional)

**Landmark DB**

![](/img/media/image421.png)Click on \[Landmark DB\] on the bottom left corner of the \[Preference\] menu to define landmarks, references and analysis methods in the user’s library, as well as their relations, such as distance and angle.

**Fig. 10.23** 3D landmarks, references, and analyses

Click and drag landmarks to change the order of appearance or uncheck to exclude. Changes can be made to the description, view position and clip plane settings of each landmark, and saved using the \[Save changes\] button provided.

![](/img/media/image422.png)Similarly to the 2D analysis settings on page [108](#CephSettings) **(Subsection: Settings)**, users can add their own landmark points, references and analysis methods using the \[Add\] button or remove unwanted ones using \[Remove\]. The information needed to add a landmark, reference or analysis method differs, as shown in **Fig. 10.23.**

**Fig. 10.24** Landmarks (left) require view position and clip plane settings, while references (middle), and analyses (right) require a description and a formula to match. Please refer to (Appendixes B and C) for more information on formulas used in 3D Ceph for both 2D and 3D cephalometric analyses.

![](/img/media/image425.jpeg)

**Fig. 10.25** For landmarks that are seen better on MPR panes, the software shows a MPR overlay on top of the 3D volume. When inputting custom landmarks, the user can use the \[View Position\] and \[Clip Plane\] (see **Fig. 10.24**) settings to set the corresponding landmarks' ideal visualization settings Users can also use the \[Import\] and \[Export\] buttons import and export landmark point, reference and analysis information as OLF or OAF data.

**\[Additional Tools\]**

**View Direction.**![](/img/media/image426.emf)![](/img/media/image427.emf)![](/img/media/image428.png)![](/img/media/image429.jpeg)![](/img/media/image430.png)

![](/img/media/image431.jpeg)![](/img/media/image432.jpeg)![](/img/media/image433.jpeg)**Fig. 10.26** Select preferred viewing direction

**Landmark**

![](/img/media/image434.png)Options for landmarks include \[Show All\] or \[Show Visible Only\], as well as settings such as the visibility of the names, coordinates and plane/lines of traced landmark points.

**Fig. 10.27** Landmark

**Visibility Settings**

> ![](/img/media/image435.png)Choose to view the axis or grid and the grid orientation.
>
> If the user uses photo mapping, the transparency settings of the photo can be set using the slide bar provided.
>
> The MPR windows can also be hidden if necessary.

**Fig. 10.28** Set visibility of axis, grid, photo and MPR

**Clip Plane**

![](/img/media/image436.png)The \[Clip plane\] tool allows the user to clip certain planes on the 3D volume according to the tracing done by the user.

Select a plane to clip from the drop down menu. To clip the other side of the plane, check \[Reverse\].

Click \[Go\] to view from an adjusted camera angle and use the slider bar to further adjust the position of the plane.

**Fig. 10.29** Clip a plane on 3D Ceph

**Fusion Scale**

> ![](/img/media/image437.png)In case two sets of volume data are loaded onto 3D Ceph, the user can adjust the scale of Primary to Secondary data using the slider bar.

**Fig. 10.30** The scale rate of the two volumes

> 10\. 3D Ceph (Optional)

**Dual Volume**

3D Ceph can be used to superimpose two sets of data and perform cephalometric tracing. The following is the workflow associated with loading two volumes of data onto 3D Ceph.

![](/img/media/image438.png)

![](/img/media/image439.png)First, select two sets of data from DBM, as shown in **Fig. 10.31**.

**Fig. 10.31** Select two sets of data using the \[Ctrl\] key

![](/img/media/image440.jpeg)In the \[Loading Options\] window, make sure to reselect both data and press \[OK\]

**Fig. 10.32** The software will load the primary data first, allowing the user to switch between primary and secondary using the menu provided on the top right corner. After superimposition, users will also be able to switch to Fused mode.

![](/img/media/image441.jpeg)Press \[Superimposition\] to launch the Fusion wizard, as shown below.

**Fig. 10.33** Set which data is Primary and which is Secondary; SWAP if needed

Click \[Next\] to proceed with manual registration.![](/img/media/image442.jpeg)

**Fig. 10.34** Use the mouse cursor to align; drag or scroll to rotate

Drag Secondary data and use the mouse scroll to rotate and align the two volumes.

![](/img/media/image443.jpeg)Click \[Next\] again and set the VOI (volume of interest) of the data. The VOI is needed for automatic registration. Adjust the size of VOI box using the axial, sagittal and coronal panes provided. It is recommended to place the VOI in a relatively stable area, such as the Nasion or Sella.

**Fig. 10.35** Set VOI over a fairly stable area for highest accuracy

![](/img/media/image42.png)


![](/img/media/image444.jpeg)


10. 3D Ceph (Optional)




**Fig. 10.36** Automatically registered data

![](/img/media/image445.jpeg)Click \[Next\] to proceed with automatic registration and press \[OK\] to finish. Users can also go over previous steps with the \[Prev.\] button if necessary.

**Fig. 10.37** Automatically registered data

![](/img/media/image446.jpeg)Click \[Next\] to proceed with automatic registration and press \[OK\] to finish. Users can also go over previous steps with the \[Prev.\] button if necessary.

**Fig. 10.38** MPR 2x3 views is generated

The following task tools are available:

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

<strong>Wizard</strong>

</td>
<td >

Return to the Fusion wizard.

</td>
</tr>
<tr>
<td >

<strong>Change Pri.</strong>

</td>
<td >

Swap Primary and Secondary data.

</td>
</tr>
<tr>
<td >

<strong>Point Red.</strong>

</td>
<td >

Register the two sets of image data using reference points. Landmarks can be used as reference points.

</td>
</tr>
<tr>
<td >

<strong>Reset</strong>

</td>
<td >

Reset the orientation of the two sets of image data.

</td>
</tr>
<tr>
<td >

<strong>Finish</strong>

</td>
<td >

Finish and go back to 3D Ceph mode

</td>
</tr>
</tbody>
</table>

Click \[Finish\] to go return to the 3D Ceph main layout

Proceed with \[Reorientation\] and \[Tracing\] as shown starting on page [101](#Reorientation) **(Subsection: Reorientation)**.

To trace, users can first trace landmarks on the Primary data and click \[Copy from\] from \[Task Tools\] to copy them onto the Secondary data.

![](/img/media/image447.png)

**Fig. 10.39** Check landmarks and use the \[\>\] button to copy over to the Secondary data

To trace on the Secondary data, simply use the \[Current Volume: Primary\] on the top right corner of the layout and select \[Secondary\]. Landmarks on the Secondary data can also be copied onto the Primary data.

After the user has reached the \[Display\] mode, the \[Current Volume\] can be changed to \[Fused\] to see superimposed data.

**\[Measurement Formulas\]**

Please refer two pages [194](#appendix-b-3d-ceph-formulas) and [202](#appendix-c-2d-ceph-formulas) **(Appendix B: 3D Ceph Formulas, Appendix C: 2D Ceph Formulas)** for more information.

> 11\. X-Report

X-Report

X-Report provided by OnDemand3D™ is based on XML, while basic reports generated with the Report module are based on HTML. This makes it a much more advanced option for users who would like to create their own custom templates to increase efficiency and ease.

Custom templates created using X-Report Template Designer, detailed in the second part of this chapter starting on page [122](#x-report-template-designer) **(Section 11.2: X-Report Template Designer)**, can be accessed from any module on OnDemand3D™. Users will be able to easily insert images onto the report using simple drag and drop motions. X-Report also supports real-size printing and can be exported as PPT, HTML or PDF files.

### X-Report Tool

![](/img/media/image448.png)![](/img/media/image449.jpeg)Load patient data onto any module, press ![](/img/media/image450.jpeg) from \[Output Tools\] and click ![](/img/media/image451.png) in the \[Local Report\] window, as shown below.

**Fig. 11.1** Create new report with template

![](/img/media/image452.jpeg)To make customized templates using \[X-Report Template Designer\], please refer to page [122](#x-report-template-designer) **(Section 11.2: X-Report Template Designer)**

**Fig. 11.2** Template files are saved as XFM data

To add X-Report templates in XFM format saved on the computer, users can also choose to \[Add\].

Select a template from the desired category and press \[OK\] to see it generated in the \[Local Report\] window as shown in **Fig. 11.2**

<table >
<colgroup>
<col  />
<col  />
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th></th>
<th><strong>Description</strong></th>
<th><strong>Tool</strong></th>
<th><strong>Description</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>![](/img/media/image451.png)</td>
<td>[New]</td>
<td>![](/img/media/image453.png)</td>
<td>[Open]</td>
</tr>
<tr>
<td>![](/img/media/image454.png)</td>
<td>[Save]]as XFM.</td>
<td>![](/img/media/image455.png)</td>
<td >

[Export] as PDF,



HTM,PPT, etc.
</td>
</tr>
<tr>
<td>![](/img/media/image456.png)</td>
<td>[Print[</td>
<td>![](/img/media/image457.png)</td>
<td>[Reset] template</td>
</tr>
</tbody>
</table>

![](/img/media/image458.png)

| **Icon** | **Description** |
|:---|:---|
| **\[Expand\]** | Expand window for more tools, See page [120](#XReportExpandWindow). **(Subsection: Expand)** |
| **\[Bind\]** | When using templates with ‘bound’ information, press to apply. See page [124](#XReportDataElementBinding) **(Subsection: Data Element Binding)** |
| **\[Hide\]** | Hide window. |

**Fig. 11.3** New \[Local Report\] window is created

**Inserting images**

To insert images, simply drag and drop from the screen into the image boxes on the report. For cross-sectional images, OnDemand3D™ allows for inserting a series of images into the report at once. Users can do this by simply changing the layout of the \[Cross Sectional\] pane to show more images and dragging the first image into the report.

![](/img/media/image459.jpeg)The image boxes after it will automatically fill.

**Fig. 11.4** Simply drag and drop images into the image boxes on the \[Local Report\] window.

Another way to import a series of images is to click on the images wanted to select and then to drag the first image in. The selected images following will automatically fill in. When a cross-sectional image is selected, users will see a light gray check mark on the image

> 11\. X-Report

**Tool Options**

Users also have tool options for this function, as can be seen below the \[Task Tools\] section in **Fig. 11.5.**

This image options menu contains settings specifically for the X-Report window. Select here, if the images to be dragged in are to be ‘True Size’, ‘Shown Size’ or ‘Whole Image’

![](/img/media/image460.jpeg)![](/img/media/image461.png)

As seen on pane

![](/img/media/image462.png)

True Size 🡪 Shown Size 🡪 Whole Image

![](/img/media/image463.jpeg)**Fig. 11.5** Tool options

**Fig. 11.6** Comparison of the original image in pane and images in X-Report with different options selected

**\[True Size\]** the image will be true to its original size.

**\[Shown Size\]** the image will be the same size as shown in the actual OnDemand3D™ pane.

**\[Whole Image\]** the whole image will be resized to fit the image box.

**\[Overlay Font\]** settings refer to the text settings of the image being dragged and dropped.

**\[Image Only\]** imports the image without any overlays, annotations or reference lines.

Overlays include: patient information, scan details, directional displayer, slice number, directional indicators (R/L or B/L), reference lines, and outline/plane/MPR overlays.

**\[Only Annotation\]** displays only measurements, notes, Hash line & numbers and reference lines without patient information, scan details and direction displayer.

**\[Automatic, 8, 10, 12, 14, 16\]** automatically changes font size for patient information, scan details, slice number, and direction indicator (R/L or B/L).

Annotation and Hash number font size need to be changed in the \[Annotation Settings\] which can be accessed with the \[Tool Settings\] icon in the top left corner of the Measure section of the Tools on the sidebar. Please refer to **(Section 4.1 General Tools: Annotation Settings)** for more information

![](/img/media/image91.jpeg)**Fig. 11.7** Annotation Settings

**\[Expand\] window**

![](/img/media/image464.jpeg)\[Expand\] the window using the \[Expand\] icon and utilize the basic editing tools to finish the report. The editing tools provided will be similar to the ones in \[X-Report Template Designer\]. Users will be able to delete or add pages to the template alongside with adding a new template to the current one. Add in additional image boxes and edit the text in the report

**Fig. 11.8** Tools for editing text on X-Report

![](/img/media/image465.png)Scale options for the image boxes can again be edited in this window. Use the ![](/img/media/image466.png) icon to scale an image to \[Real Size\], or ![](/img/media/image467.png) icon to scale the whole image to fit the window. Click on the ![](/img/media/image468.png) icon and drag up or down on an image to zoom in and out. To pan an image, use the ![](/img/media/image469.png) icon provided.

**Fig. 11.9** Expanded \[X-Report\] window



> 11\. X-Report

Additional tools for editing provided on X-Report are as follows

<table>
<colgroup>
<col  />
<col  />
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

![](/img/media/image470.png)

</td>
<td >

Zoom to fit screen

</td>
<td >

![tool_sty17](/img/media/image471.png)

</td>
<td >

Set line width

</td>
</tr>
<tr>
<td >

![](/img/media/image472.png)

</td>
<td >

Zoom to fit width

</td>
<td >

![tool_sty18](/img/media/image473.png)

</td>
<td >

Set line style

</td>
</tr>
<tr>
<td >

![](/img/media/image474.png)

</td>
<td >

Bring to the very front

</td>
<td >

![tool_sty19](/img/media/image475.png)

</td>
<td >

Add shadow effect

</td>
</tr>
<tr>
<td >

![](/img/media/image476.png)

</td>
<td >

Send to the very back

</td>
<td >

![tool_sty20](/img/media/image477.png)

</td>
<td >

Add 3D effect

</td>
</tr>
<tr>
<td >

![](/img/media/image478.png)

</td>
<td >

Bring to front

</td>
<td >

![tool_img03](/img/media/image479.png)

</td>
<td >

Image layout

</td>
</tr>
<tr>
<td >

![](/img/media/image480.png)

</td>
<td >

Send to back

</td>
<td >

![](/img/media/image481.png)

</td>
<td >

Ruler Overlay

</td>
</tr>
</tbody>
</table>

**Save X-Report**

![](/img/media/image482.png)Click \[Save\] and provide details such as name, keywords, comments and whether to use password protection, as shown in **Fig. 11.10**. Saved reports can be accessed from DBM under the patient series, shown as XFM data. Double click and open with X-Report to edit.

**Fig. 11.10** X-Report Save

**Export X-Report**

Reports can then be exported as PPT, JPG, HTM, or PDF data. Simply click \[Export\], select file destination along with file format, input name and press \[Save\].

**Print X-Report**

Select \[Print\] to print report. Please refer to page [88](#printer-options) **(Section 8.4: Printer Options)** for more on printing options.

### X-Report Template Designer

![](/img/media/image483.jpeg)Design your very own custom templates using X-Report Template Designer. Create specialized report styles for each patient’s needs and increase the efficiency of writing a report. To start X-Report Template Designer in Windows, press \[Start\] → \[All Programs\] → \[OnDemand3DApp\] → \[X-Report Template Designer\] as shown below.

**Fig. 11.11** Run X-Report Template Designer from the Start menu

X-Report Template Designer provides functions to create and manage report templates. Based on XML, X-Report makes it possible to bind data elements such as patient ID, name, sex and etc. to a control. Please read further for more information.

![](/img/media/image484.png)**\[Layout\]**

**Fig. 11.12** \[OnDemand3D Report Designer\] layout

**\[Tools\]**

![](/img/media/image485.png)The tools included in X-Report Template Designer are similar to tools found on general word processors. Please refer to page [121](#XReportAdditionalToolsTable) **(Table: Additional tools)** for more info.

**Fig. 11.13** Editing toolbar provided on X-Report Template Designer

> 11\. X-Report

**Create new template**

Press ![](/img/media/image486.png) or go to \[File\] → \[New\], input file name, paper size and paper orientation information in the \[New File\] dialog and users will see a screen like **Fig. 11.14**. Another way to create a new file is to click the \[+\] icon in the ‘Template’ section at the bottom left corner of the screen.

Users can manage their report templates using the \[+\] and \[-\] icons provided in the ‘File’, ‘Data Element’ and ‘Page’ sections. Press the \[+\] button to add or the \[-\] button to delete. Add any number of categories and templates to the template database and organize them for easier access.

**Save template**

To save the current template, click ![](/img/media/image487.png) in the toolbar or select \[Save\] from the \[File\] menu.

**Load template**

Double click on a template in the ‘File’ section, or click ![](/img/media/image488.png) from the toolbar.

**\[Adding Controls\]**

After a new template has been added and opened, users can simply drag and drop controls from the \[Controls\] section on the upper right side of the screen.

![](/img/media/image489.png)**Fig. 11.14** Drag and drop controls onto template

After the controls are dragged in, resize and re-position as needed. Users are provided with a grid for easier positioning, which will not be visible on the actual report template. To configure grid settings, go to the \[View\] menu and set preferences.

Right-click on any control or double-click and choose \[Properties\] to change settings such as fill and border color, text style, or effects such as shadow and 3D.

![](/img/media/image490.png)

![](/img/media/image491.png)

**Fig. 11.15** \[Properties\] window

Drag to position and align controls, or use the alignment tools provided on the upper toolbar

| **Tool** | **Description** | **Tool** | **Description** |
|:---|:---|:---|:---|
| ![tool_ali05](/img/media/image492.png) | Align left | ![tool_ali10](/img/media/image493.png) | Align to bottom |
| ![tool_ali06](/img/media/image494.png) | Align center | ![tool_ali11](/img/media/image495.png) | Equal width |
| ![tool_ali07](/img/media/image496.png) | Align right | ![tool_ali12](/img/media/image497.png) | Equal length |
| ![tool_ali08](/img/media/image498.png) | Align to top | ![](/img/media/image499.png) | Change tab order |
| ![tool_ali09](/img/media/image500.png) | Align vertical center | ![](/img/media/image501.png) | Zoom in/out |

**\[Data Element Binding\]**

Combine controls with data elements such as the patient ID, name, sex and even images. If a control is bound, the corresponding information will be automatically entered from the DICOM data when the user writes a report

**Loading Data Elements**

![텍스트이(가) 표시된 사진](/img/media/image503.jpeg)![](/img/media/image504.png)Data elements are saved in XSD file format. Click the \[+\] icon from the \[Data Element\] section on the upper left side of the screen, choose \[Local XSD\] and open the \[XReportDICOM.xsd\] file. This file contains the header information of DICOM data such as the patient ID, name and etc.

**Fig. 11.16** Importing XSD data

**Binding Data Elements**

Drag a data element from the menu and drop into a control on the report. The two will be automatically bound. Bound controls will have a small comment on the upper right corner, such as \[PatientComments\] while controls that have not been bound will have a sign indicating \[name\].

**\[Controls\]**

Create custom templates using the controls provided and bind them to data elements for easier and simpler reporting.

**Caption**

![](/img/media/image505.png)Create a box to display text labels. Click inside the box and enter text. Right-click and choose \[Properties\] or double-click to change settings.

**Fig. 11.17** \[Properties\] window

> 11\. X-Report

**Text**

Create a box for inputting single-line text. To set a default text to display, go to the \[Properties\] menu and in the \[Data and Option\] tab, enter the default text to display. **Fig. 11.16** shows two text boxes.

![](/img/media/image506.png)

**Fig. 11.18** shows two text boxes

One showing a default value of \[Name:\] while the other one has been bound to the data element \[PatientName\].

**Text Area**

![](/img/media/image507.png)Create a multi-line text box.

**Fig. 11.19** More than one line of text can be input into a \[Text Area\]

**Calendar** Create a pop-up style calendar box. Calendar boxes can also be bound to the \[PatientBirthDate\] data element.

![](/img/media/image508.png)

**Fig. 11.20** For easier input of dates

**Check Box**

A check box may be used to answer a yes or no value or for a basic checklist as shown in **Fig. 11.21**. Drag in check boxes and click to edit the labels.

Any number of items can be selected in a checklist, and the user can also set it up so that some of the check boxes

![](/img/media/image509.png)are checked in default with the \[Data and Options\] tab in \[Properties\].

**Fig. 11.21** Create a simple checklist

**Radio Button**

![](/img/media/image510.png)![](/img/media/image511.png)Create a group of choices where only one item can be selected. Users will be prompted to put in their radio button values in the \[Insert Radio Button\] dialog, as shown below. Use the \[Add\] button to add in new values and \[Modify\], \[Remove\] or \[Move up\] if necessary. Select the default value as well, and as shown in **Fig. 11.22**, it will be set as the first choice.

**Fig. 11.22** \[Insert Radio Button\] dialog

**Combo Box**

Create a \[Combo Box\] control that can be used to present a list of options in the form of a drop- down menu.

**List Box**

![](/img/media/image512.png)Create a \[List Box\] to present a scrollable list of text items. To insert items, double click and go to the \[Data and Option\] tab

**Fig. 11. 23** Creating a \[List Box\]

**Switch Group**

Add a control that allows for switching between tabs. Enter a different control or different menu options for each tab.

![](/img/media/image513.png)

**Fig. 11.24** Create a \[Switch Group\]

> 11\. X-Report

**Table**

![](/img/media/image514.png)Create a table and click to enter text. Each cell can be bound to a data element. Dragging a data element folder of choice into the report and choosing \[Table\] will automatically create a table with the bound data elements, as shown below.

**Fig. 11.25** Creating a data element \[Table\]

**Repeated Table**

![](/img/media/image517.png)Create a table with rows that can be repeatedly added onto the table along with the information contained. Drag the control onto the report and follow the same steps as with a \[Table\]. Go to \[Properties\] and on the \[Data and Option\] tab, choose the number of rows to be ‘repeatable’

**Fig. 11.26** \[Repeated Table\]

Repeated Tables\] on the actual report will include a small![](/img/media/image518.png)beside a table row. Click on it and choose where to insert the additional row.

![](/img/media/image519.png)**Repeated Groups** Create a group for repeated table elements as shown below.

**Fig. 11.27** \[Repeated Group\]

![](/img/media/image520.jpeg)**Picture** Create a picture box to be used for company logos, patient photos and etc.

**Fig. 11.28** \[Picture\] box

![](/img/media/image521.png)**Image** Create an image box to display an image.

**Fig. 11.29** \[Image\] box bound to data element \[Axial\]

**Multiple image** Create an image box to display multiple images from OnDemand3D™ by inserting different images into each cell.

![120-2](/img/media/image522.png)**Fig. 11.30** \[Multiple Image\] box

To change the layout of an image box, use the ![120-3](/img/media/image523.png) in the upper toolbar

**Series Image** Create an image box to display a series of images from OnDemand3D<sup>™</sup>. With this, the user would only have to drag the first image in, and the others will fill up automatically

![120-4](/img/media/image524.png)**Fig. 11.31** \[Series Image\] box


![](/img/media/image525.png)
<figcaption>
