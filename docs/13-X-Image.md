---
id: 13-X-Image
title: "13. X-Image (Optional)"
sidebar_label: "13. X-Image"
sidebar_position: 13
---

## X-Image (Optional)

Integrated database management is a mouse-click away in OnDemand3D™ with the simple and powerful X-Image module. Both 2D and 3D data stored in OnDemand3D™ are integrated into one layout and organized according to modality. X-Image has direct acquisition capabilities and can be configured to interface with a variety of devices ranging from X-Ray units to Intra-oral sensors. Upon importation, common image files are automatically converted into DICOM format (.dcm) for transmitting to PACS. Support functions such as a selection of customizable Filter Presets along with a variety of image manipulation and measurement tools are also provided.

### Layout

The default layout of X-Image consists of eight sections, containing different modalities, for organizing and viewing patient data.

![](/img/media/image635.jpeg)

**Fig. 13.1** Each section shown (labeled in red)

The user can view all modalities or view an individual modality by selecting the corresponding tab.

![](/img/media/image636.jpeg) ![A screen shot of a television Description](/img/media/image637.jpeg)

**Fig. 13.2** Intra Oral and Panorama tabs shown

> 13\. X-Image (Optional)

**\[Intra oral\]**

X-Image includes a specialized view for Intra-oral data that includes a number of functions unique to this modality section.

![](/img/media/image638.jpeg)Upon first opening a study with a collection of Intra Oral images in X-Image, the images will appear as a “stack” in the most upper-left image box. Selecting an image box containing a “stack” will show the contents in the side panel. After each image has been dragged and dropped to the correct location, the allocated locations will be retained upon opening the same study again in X-Image.

![](/img/media/image639.png)**Fig. 13.3** Entering New Patient information

**Right-Click Menu**

![텍스트이(가) 표시된 사진](/img/media/image640.jpeg)The right-click menu for Intra Oral contains 2 extra functions (Acquisition, Diagnosis). Please refer to page [177](#XImageAcquisitionSensorScanner) **(Section 13.4: Additional Tools: Acquisition (Sensor/Scanner), Diagnosis)** for more information.

**Fig. 13.4** Right-Click menu for Intra Oral

### Tools

The X-Image module has five additional special tools in the general section, and four task tools available for use.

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

![](/img/media/image641.png)

</td>
<td >

![흐림이(가) 표시된 사진](/img/media/image642.png)<strong>Magnification.</strong>


Hover over region of interest to magnify.


Right click to lock the virtual magnifying glass in place.

</td>
</tr>
<tr>
<td >

![](/img/media/image643.png)

</td>
<td >

![](/img/media/image644.png)<strong>Isodensity.</strong>


Select a range from [Tool Options] and the image will highlight areas with the same density.


Choose a different color by clicking on the colored rectangle beside the density range value.

</td>
</tr>
<tr>
<td >

![](/img/media/image645.png)

</td>
<td >

![](/img/media/image646.png)<strong>Calibration.</strong>


Use the calibration tool to measure a distance between two points and input a corresponding value (mm) for calibration. X-Image will adjust accordingly.

</td>
</tr>
<tr>
<td >

![](/img/media/image647.png)

</td>
<td >

![텍스트이(가) 표시된 사진](/img/media/image648.jpeg)<strong>Windowing.</strong>


Manipulate the windowing of the image by dragging the cursor and the line’s curve will change along with a real-time visual update of the image.


The image’s histogram and Gamma/Windowing levels will appear in the bottom-right when this tool is activated.

</td>
</tr>
<tr>
<td >

![](/img/media/image649.png)

</td>
<td >

![](/img/media/image650.jpeg)<strong>Gamma.</strong>


Manipulate the gamma levels by dragging the cursor and the line’s curve will change along with a real-time visual update of the image. The image’s histogram and Gamma/Windowing levels will appear in the bottom-right when this tool is activated.

</td>
</tr>
</tbody>
</table>

> 13\. X-Image (Optional)

**Task Tools**

**\[New Patient\]**

The \[New Patient\] tool is used for creating a new patient study as preparations for tasks such as an acquisition.

![텍스트, 스크린샷, 모니터, 검은색이(가) 표시된 사진](/img/media/image651.png)After clicking \[Save\], X-Image’s contents will become blank and any previously selected study will be ignored. The new patient study will not be added to the DBM until data is acquired or imported.

**Fig. 13.5** Entering New Patient information

![](/img/media/image652.png)

**Fig. 13.6** After creating New Patient, a blank study with no data and the New Patient information

**\[Compare (Compare Viewer)\]**

The \[Compare Viewer\] can be used to view and compare images from different modalities and even different studies during a single active session. Images need to first be added to the \[Compare Viewer\] library by using the right-click menu \[Add to compare\]. Please refer page [178](#XImageAddtocompare) **(Section 13.4: Additional Tools: Add to compare)** for more information.

Open the \[Compare Viewer\] by clicking the \[compare\] button. The user can compare the images in the library either one by one or side by side by holding \[CTRL\] or \[SHIFT\] and selecting a range of images in the side panel with the mouse. Deselecting the images will return to the previous view.

To remove an image from the library, right-click the side panel and select \[Delete\] or \[Delete All\]. A selection of Filters is also provided to visually enhance the images upon need.

![](/img/media/image653.jpeg)**Fig. 13.7** Compare Viewer – window divides as more images are selected to be compared side by side.

![](/img/media/image42.png)

> 13\. X-Image (Optional)

**\[Preset (Intra oral, Panorama, Cephalometric)\]**

The \[Preset\] tool is a powerful center to view the application of multiple filters, customize filter levels, preview and then apply filters by default to the Intra oral, Panorama, Cephalometric modalities.

Simply move the filters between the \[Filters used\] and \[Filters available\] sections on the left section, by using the ![](/img/media/image657.png) buttons.

For each filter, up to 3 Parameters can be changed which alters the filter’s visual effect (the available range of each Parameter is shown in the section to the right).

Use the \[Review\] button to see a comparison of before and after the application of the filters, and \[Apply\] to add the filters to the default view of the specific image modality.

![](/img/media/image658.jpeg)Each modality (Intra oral, Panorama, Cephalometric) has its own section that can be accessed by selection on the Task Tools menu or by the tabs above the lower section of the Preset Setting window.

**Fig. 13.8** Preset Setting Layout

![](/img/media/image659.jpeg)

**Fig. 13.9** Preview after pressing \[Review\] button

**\**

**\[IO ConFig.\]**

Click \[IO ConFig.\] to configure:

**Scanner**

![텍스트이(가) 표시된 사진](/img/media/image660.png)Intraoral Scanner is configured by entering the IP address of the Scanner unit. The IO Scanner acquisition process is activated by selecting \[Acquisition\] \> \[Scanner\] front the right-click menu on the Intra Oral pane or tab in X-Image.

**Fig. 13.10** Intraoral Scanner Acquisition Con Figuration by IP address

**\[Acq. Launch\]**

![](/img/media/image661.jpeg)After a path to the Launcher program has been set up using the \[Acquisition Configuration\] tool, simply click \[launch\] to the program for data acquisition.

**Fig. 13.11** OnDemand3D™executes the Launcher Program to jumpstart the acquisition

**\[Acq. Configuration\]**

Configure OnDemand3D™ to directly acquire from imaging devices using the tool. There are two main protocols to choose from.

> 13\. X-Image (Optional)

**TWAIN**

X-Image makes use of TWAIN, an “applications programming interface (API) and communications protocol that regulates communication between software and digital imaging devices” such as image scanning devices.

The configuration for this protocol is shown in the image below. Detected TWAIN protocol devices will be listed in the \[Device Information\] section and the user will be able to allocate devices to the appropriate sections using the \[Select Device\] menu.

![텍스트, 스크린샷, 모니터, 검은색이(가) 표시된 사진](/img/media/image663.png)Input width and height calibration info for the device if needed.

**Fig. 13.12** Fill in information to set up

**Launch**

Another option is to use \[Launch\] to integrate OnDemand3D™ with a launcher. Choose the equipment manufacturer and set up the launch file path. Then set up image path designations.

![텍스트, 스크린샷, 모니터이(가) 표시된 사진](/img/media/image664.png)

**Fig. 13.13** Select Manufacturer and set up launch file path

When the launcher program processes images and saves them in a designated folder, OnDemand3D™acquires them using the paths set up by the user.

### Additional Tools

**\[View (Original Viewer)\]**

![](/img/media/image665.jpeg)Open the Original Viewer with all images that are highlighted in blue, by “toggle” style selection. Viewer (Original Viewer) can be activated by right-clicking and selecting View or double-clicking an image.

**Fig. 13.14** All selected images that are highlights in blue are added to the Original Viewer

![텍스트, 모니터, 스크린샷이(가) 표시된 사진](/img/media/image666.jpeg)

**Fig. 13.15** Original Viewer with one image selected

![](/img/media/image42.png)

> 13\. X-Image (Optional)

**\[Import\]**

Use the Import tool to add any additional patient data such as image (DCM, JPG, BMP, PNG, TIF) and 3D Model (STL, PLY, PCM) to the study. Any image or 3D Model that is imported with X-Image is wrapped in a DICOM header and saved as standard DICOM (.dcm) format that can be transmitted to an external PACS.

**\[****Acquisition (Sensor/Scanner) \[Intra Oral only\]\]**

Acquisition imports Intra Oral image/s into the same Intra Oral image box that the right-click was activated from.

![](/img/media/image667.png)To begin an Intra Oral acquisition, right-click and selected \[Acquisition\] then \[Sensor\] or \[Scanner\] according to the desired method of acquisition (as seen below).

**Fig. 13.16** Acquisition menu for Intra Oral (right-click)

Please refer to page [180](#acquisition-procedures-sensorscanner-intra-oral-only) **(Section 13.6: Acquisition Procedures: Sensor/Scanner \[Intra Oral only\])** for more instructions.

![](/img/media/image16.png)

**\[****Diagnosis \[Intra Oral only\]\]**

![](/img/media/image668.jpeg)Right-clicking on an Intra Oral image and selecting Diagnosis will show a Viewer with the original imager in the center, surrounded by 8 images embossed from different directions.

![](/img/media/image42.png)

**\[****Add to compare\]**

Add the image to the \[Compare Viewer\] library for viewing. Multiple images from different modalities and even different studies can be added to the library during a single active session. Only the specific image that is right-clicked is added and the previously selected images designated by the highlighted border are ignored. The \[Compare Viewer\] itself can be opened from the \[Compare\] Task Tool button.

Please refer to page [179](#_Ref102504417) **(Section 13.5: Compare Viewer: Compare data from different studies)** for more instructions.

**\[Delete\]**

Permanently delete image from patient study.

**\[Other\]**

**Image Options**

![](/img/media/image670.png)In the top right corner of both Viewers are a set of Image option menus to aid and enhance the user’s viewing experience.

**Fig. 13.18** Image options and available menus

**3D Model Viewing**

![텍스트, 파란색이(가) 표시된 사진](/img/media/image675.jpeg)3D Models can be viewed with Original Viewer or Compare Viewer. Double click on a 3D Model to open up the \[Original Viewer\] in X-Image, or use the right-click menu \[Add to compare\] and then proceed to open the Compare Viewer with the \[Compare\] Task Tool button.

**Fig. 13.19** 3D Model mesh in \[Original Viewer\]

> 13\. X-Image (Optional)

**Compare Viewer: Compare data from different studies**

![](/img/media/image676.png)**\|Step 1\|** Open first study and Add to compare

**Fig. 13.20** First study (Patient ID: 00000001)

![](/img/media/image677.png)**\|Step 2\|** Open second study and Add to compare

**Fig. 13.21** Second study (Patient ID: 00000002)

**\|Step 3\|** Select Compare (Compare Viewer) from Task Tools

![](/img/media/image678.jpeg)

![](/img/media/image679.jpeg)**\|Step 4\|** Use Compare Viewer to view and compare data

**Fig. 13.22** Comparison of data from the 2 different studies

### Acquisition Procedures: Sensor/Scanner \[Intra Oral only\]

**\[Sensor Acquisition\]**

1\. Click \[Prepare device\] button to begin taking an X-ray.

2\. When an X-ray is captured, the image is displayed on screen.

3\. You can capture multiple images continuously (dotted arrow).

![](/img/media/image680.jpeg)4. When acquisition is complete, click \[Cancel device\] button.

**Fig. 13.23** Sensor Acquisition procedure (dotted arrow represents continuous acquisition)

![](/img/media/image692.jpeg)**Fig. 13.24** Browse and Get image procedure for Quick Scan

> 13\. X-Image (Optional)

**\[Scanner: Delete Image (Quick Scan)\]**

**1)** After saving, select the desired image/s and click the \[Delete selected\] button.

![](/img/media/image709.png) (\* Scan will remain on the device if it is not deleted)

**Fig. 13.25** Image deletion procedure for Quick Scan
