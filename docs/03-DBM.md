---
id: 03-DBM
title: "3. DBM (Database Manager)"
sidebar_label: "03. DBM"
sidebar_position: 3
---

</figcaption>


**Fig. 3.8** Add remote server information

![](/img/media/image15.png)

**\[DICOM CD\]**

DICOM data stored on a CD/DVD can be imported into the user’s \[Master Database\] or viewed directly. Insert a DICOM CD/DVD into the computer disc drive, and the DICOM CD/DVD information will automatically appear in the \[Data Source\] section underneath \[DICOM CD\].

![](/img/media/image42.png)

**\[CD / DVD / USB Writer\]**

A backup CD can be created using OnDemand3D™ App if there is a CD/DVD-R or CD/DVD-RW driver installed on the computer. From one of the Databases or OnDemand3D-Server, select the desired patient data and drag it into the \[CD/DVD/USB Writer\] tab in the \[Data Source\] window. Or alternatively, right-clicking and select \[Copy To\] \> \[CD/DVD/USB Writer\].

![](/img/media/image43.png)**Recording & Burning Options**

**Fig. 3.9** Recording Options

**\**

<table>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th>

<strong>Function</strong>

</th>
<th>

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>Include Joliet Directories</strong>

</td>
<td>

The standard file system named “Joliet” is used to support long file names and compatibility with non-Roman characters. A CD made without checking this option may result in compatibility problems.

</td>
</tr>
<tr>
<td>

<strong>Use Buffer Protection</strong>

</td>
<td>

This function is used to prevent a “Buffer Under Run” error.

</td>
</tr>
<tr>
<td>

<strong>Finalize CD</strong>

</td>
<td>

Disables “Multi-Session” recording on a CD. The CD-RW must be reformatted entirely to change data once it has been burned.

</td>
</tr>
<tr>
<td>

<strong>DICOMDIR</strong>

</td>
<td>

References files and contains a description and access information for all the studies on the CD.

</td>
</tr>
</tbody>
</table>

![](/img/media/image44.png)

**Fig. 3.10** Burning Options

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th>

<strong>Function</strong>

</th>
<th>

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>Media Info</strong>

</td>
<td>Shows CD/DVD information.</td>
</tr>
<tr>
<td>

<strong>Erase Media</strong>

</td>
<td>

If the medium is a CD/DVD-RW, the user can erase the contents of the CD.

</td>
</tr>
<tr>
<td >

<strong>Detect</strong>

</td>
<td>Detects the size of the data to be recorded.</td>
</tr>
<tr>
<td>

<strong>Delete All</strong>

</td>
<td>

Delete all imported data to clear spool directory.


<em><strong>** Recommended to use once before dragging in data and burning CD.</strong></em>

</td>
</tr>
<tr>
<td>

<strong>Record CD/DVD</strong>

</td>
<td>

Start burning the CD/DVD.

</td>
</tr>
<tr>
<td>

<strong>Record USB Drive</strong>

</td>
<td>Record the selected data to a USB, network drive, etc.</td>
</tr>
</tbody>
</table>

Select CD-ROM drive and burn speed using the drop-down menus shown below.

![](/img/media/image45.png)Volume Name is automatically labeled with the (first) Patient’s Name, but can be changed by the user.

**Fig. 3.11** CD Options

**\[My Computer and Network Places\]**

Click on \[My Computer\] to view or import/export data stored on the computer or click \[My Network Places\] to view folders or other computers linked through the local network

### 

> 3\. DBM (Database Manager)

**Search Options**

![](/img/media/image46.png)Click the ![](/img/media/image47.png) Icon beside ![](/img/media/image48.png) to expand the search options.

**Fig. 3.12** Search Options

OnDemand3D™ allows the user to search patient data by patient ID, name, data modality, sex, date created, patient age, description and comments.

![](/img/media/image49.png)**\[Quick Access Recently Opened\]**

**Fig. 3.13** Recently accessed patient data can now be accessed with a simple mouse-click

**\[Quick Access: Search Shortcuts\]**

To add search shortcuts for quick access, click on the \[Shortcuts\] icon and input shortcut information in the \[Configure Search – Shortcut Buttons\] window.

![](/img/media/image50.png)**Fig. 3.14** Configure search shortcuts for easy access

OnDemand3D™ allows for up to 10 shortcuts, which will then be easily accessible by a quick click of the mouse \[Shortcuts, TMJ, and Implants\] right along the \[Search\] bar.

**\[Additional Options\]**

Users have the option to display only \[Unexamined\] data or \[All\] using the \[Unexamined, All\] icons provided on the \[Search\] bar. The same can be applied to search results using the \[Unexamined Only\] option.

To perform another search within the shown search results, simply check the \[Search within results\] option.

### Database Explorer

The \[Database Explorer\] shows DICOM data from the selected \[Data Source\]. The user will be able to import/export patient data, or select patient data to load into a module from this section.

![](/img/media/image51.jpeg)To start treatment planning or patient diagnosis and analysis, first click on the patient data in the \[Database Explorer\] and then click on a module of choice.

**Fig. 3.15** Load selected data onto the module

**\[DICOM (Loading Options)\]**

![](/img/media/image53.jpeg)When patient data is loaded onto a module, the \[Loading Options\] dialog shown in **Fig. 3.16** should pop up.

![](/img/media/image15.png)**Fig. 3.16** If necessary, use the blue rectangular outline provided on the \[ROI and Range\] images and the slider bar provided at the bottom to adjust region and range of interest.

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th>

<strong>Function</strong>

</th>
<th ><strong>Description</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>Detected Subseries</strong>

</td>
<td>

When multiple series are selected in the DBM, all of the series are listed in [Detected Subseries]. To select two or more series, click while holding down the [Shift] or [Ctrl] key. Use the [Select All] button provided at the bottom left to select all sub-series.

</td>
</tr>
<tr>
<td>

<strong>ROI</strong>


<strong>(Region Of Interest)</strong>

</td>
<td>

Select the region of interest to be loaded onto the module by dragging the parameters of the blue box shown in all three views.

</td>
</tr>
<tr>
<td>

<strong>Filter out the non-volume</strong>


<strong>Subseries</strong>

</td>
<td>

Filter out the non-volume sub-series which are not used to create volume rendered


models.

</td>
</tr>
<tr>
<td>

<strong>Keep the current volume(s) in memory</strong>

</td>
<td>

If this option is selected, the current volumes in memory will not be removed. After loading a new data, click the [Volume] button at the top of the toolbar to select and load stored volume data.

</td>
</tr>
<tr>
<td>

<strong>Range</strong>

</td>
<td>

Adjust the range of images in the selected series by dragging the tips of the blue slide bar. The bars indicate the images that are currently selected.

</td>
</tr>
</tbody>
</table>

> 3\. DBM (Database Manager)

**\[Project File (Loading Options)\]**

![](/img/media/image54.jpeg)Double click on a Project File from \[Database Explorer\] to load. When the \[Project Info\] window appears as shown in Fig. 3.17, click \[Open\] to load the Project File with the corresponding DICOM data.

**Fig. 3.17** \[Project Info\] dialog

![](/img/media/image16.png)

![](/img/media/image42.png)**\[DICOM (Database Explorer) Options\]**

![텍스트이(가) 표시된 사진](/img/media/image55.png)Right-clicking on a DICOM folder will show the following drop-down menu.

<table >
<caption>
Fig. 3.18 DICOM folder drop-down menu
</caption>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th>

<strong>Function</strong>

</th>
<th ><strong>Description</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>Import</strong>

</td>
<td>

Import data to <strong>Server</strong> or the [Master Database].

</td>
</tr>
<tr>
<td>

<strong>Import Depth</strong>

</td>
<td>

Select the number of sub-directories to be imported.

</td>
</tr>
<tr>
<td>

<strong>Convert to Analyzer</strong>

</td>
<td>

View patient study information in the DICOM Analyzed View.

</td>
</tr>
<tr>
<td>

<strong>Open</strong>

</td>
<td>

Open current folder.

</td>
</tr>
<tr>
<td>

<strong>Upper Directory</strong>

</td>
<td>

Move to the upper directory folder.

</td>
</tr>
<tr>
<td>

<strong>Small Icon</strong>

</td>
<td>

Change icon size to small (default).

</td>
</tr>
<tr>
<td>

<strong>Big Icon</strong>

</td>
<td>

Change icon size to large.

</td>
</tr>
</tbody>
</table>

![](/img/media/image56.jpeg)Right-click on a patient series in \[Database Explorer\] and see the following menu:

**Fig. 3.19** Patient series 'drop down menu’

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th>

<strong>Function</strong>

</th>
<th>

<strong>Description</strong>

</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<strong>Delete from DB</strong>

</td>
<td>

Delete selected data from the [Master Database].

</td>
</tr>
<tr>
<td>

<strong>Set as Examined</strong>

</td>
<td>

Set the study as examined data.


(The Patient ID is shown in a normal sized font)

</td>
</tr>
<tr>
<td>

<strong>Set as Unexamined</strong>

</td>
<td>

Set the study as unexamined data.


(The Patient ID is shown in a bold font)

</td>
</tr>
<tr>
<td>

<strong>Copy to</strong>

</td>
<td>

Copy selected data to the <strong>Server, Private DB and CD/DVD/USB Writer</strong>

</td>
</tr>
<tr>
<td>

<strong>Move to</strong>

</td>
<td>

Move selected data to the <strong>Server</strong>.

</td>
</tr>
<tr>
<td>

<strong>Export</strong>

</td>
<td>

Export selected data to a remote source such as an USB drive, external hard drive, <strong>Desktop</strong>, etc.

</td>
</tr>
<tr>
<td>

<strong>Send to</strong>

</td>
<td>

Send selected data to [Remote PACS Server].

</td>
</tr>
<tr>
<td>

<strong>Properties</strong>

</td>
<td>

View DICOM properties such as patient age, name, and number of images.

</td>
</tr>
<tr>
<td>

<strong>Edit</strong>

</td>
<td>

Edit DICOM tag information of selected data or convert frame information.


![](/img/media/image57.png)


<strong>Fig. 3.20</strong> [Edit] data information


In the [Edit Information] dialog shown above, users will be able to re-enter information such as patient ID, patient sex, patient name, age, study ID, etc. To convert DICOM frame information, simply choose between [Original], [Split-frame] or [Multi Frame] and press [Send].


To anonymize patient data, press [Anonymize] or press [Default] to revert back to default info.

</td>
</tr>
<tr>
<td>

<strong>Import 3D Model (STL)</strong>

</td>
<td>

Import 3D Model (STL) data as Cybermed Surface Mesh (.CSM) data. (Color .PLY file type is supported for all 3D Model functions in OnDemand3D.)

</td>
</tr>
<tr>
<td>

<strong>Add Attachment</strong>

</td>
<td>

Add files such as JPEG, PNG, PDF, or STL under a patient study series.


![](/img/media/image58.emf)![](/img/media/image59.emf)The attached files are saved in the [Master Database] and are included in the patient folder when exported out.


<strong>Fig. 3.21</strong> Patient with attached PNG and STL data as seen in [Master Database] (left image) and seen as exported data (right image).

</td>
</tr>
</tbody>
</table>

> 3\. DBM (Database Manager)

### Thumbnail

![](/img/media/image16.png)When a patient series is selected in the \[Database Explorer\] window, the user should see a preview of the data contained in the \[Thumbnail\] section of the DBM layout. The \[Thumbnail\] sections previews DICOM data, Project Files, reports, and imported STL data.

### Background Jobs

![](/img/media/image60.png)When an \[import\] command is given, the following dialog will pop up. OnDemand3D™ App will not be accessible when this pop up is open, so please click on ![](/img/media/image61.png) to collapse it to the bottom of the screen, as seen in **Fig. 3.22**.

**Fig. 3.22** \[Importing\] dialog

![](/img/media/image62.png)

**Fig. 3.23** \[In Progress Jobs\] running in the background
