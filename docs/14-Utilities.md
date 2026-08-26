---
id: 14-Utilities
title: "14. Other Utilities"
sidebar_label: "14. Utilities"
sidebar_position: 14
---

## Other Utilities

### OnDemand3D™ Application Environment Settings

Go to \[Start\] menu -\> OnDemand3DApp -\> Configure OnDemand3DApp to make changes to the Environment Settings of OnDemand3DApp.

![텍스트이(가) 표시된 사진](/img/media/image717.png)**Fig. 14.1** Make sure the application is closed before continuing

There are a total of five menu options available in the Environment Settings window: \[Database Engine\], \[DICOM Set tings\], \[DBM\], \[Miscellaneous\] and \[MPR Options\].

**\[Database Engine\]**

![텍스트이(가) 표시된 사진](/img/media/image718.png)Configure Database Engine

**Fig. 14.2** \[Database Engine\] Settings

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

<strong>Use Microsoft Access 2000 Database Engine (MDE)</strong>

</td>
<td >

The default database engine for OnDemand3D™is MDE (Microsoft Database Engine). Users have the option to switch to MS-SQL. Unless the contents in the [Master Database] exceed 2GB, it is recommended to use MDE.

</td>
</tr>
<tr>
<td >

<strong>Use Another Database Engine (such as MS-SQL Database)</strong>

</td>
<td >

To switch database engine:


<ul>
<li>
Install MS-SQL Server (Express) software
</li>
<li>
Create a new Database for OnDemand3D™ in the MS-SQL Server (Express)
</li>
<li>
Select second option [Use Another Database Engine (such as MS-SQL
</li>
<li>
Database)]
</li>
<li>
Create a path to the database in the MS-SQL Server (Express).
</li>
</ul></td>
</tr>
<tr>
<td >

<strong>Disable Database Engine</strong>

</td>
<td >

Click to disable default data source 🡪 [Master Database].


In case default data source 🡪 [Master Database] is disabled, make sure to enable [Start to OnDemand3D Gate Server] see page <a href="#ondemand3d-application-environment-settings">182</a> <strong>(Section 14.1: OnDemand3D™ Application Environment Settings: DBM)</strong> to set [OnDemand3D-Server] as the data source.

</td>
</tr>
<tr>
<td >

<strong>Enable Local Databases</strong>

</td>
<td >

Local databases are enabled by default. Uncheck to disable.

</td>
</tr>
</tbody>
</table>

> 14\. Other Utilities

**\[DICOM Settings\]**

![텍스트, 스크린샷, 모니터, 검은색이(가) 표시된 사진](/img/media/image719.png)Configure DICOM SCP and log storage settings.

**Fig. 14.3** Configure \[DICOM Settings\]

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

DICOM SCP

</td>
<td >

Turn on/off the DICOM SCP process. DICOM SCP is off on default.

</td>
</tr>
<tr>
<td >

Network Settings

</td>
<td >

DICOM SCP settings:


AE Title, Max PDU Size, Port Number, and Time Out.

</td>
</tr>
<tr>
<td >

Miscellaneous Settings

</td>
<td >

Set Log Storage days.

</td>
</tr>
<tr>
<td >

Private Tag Group Conveying Application-Specific Data

</td>
<td >

Binary address of private tag group conveying Application-Specific Data.

</td>
</tr>
</tbody>
</table>

**\[DBM\]**

![텍스트, 스크린샷, 모니터, 화면이(가) 표시된 사진](/img/media/image720.png)Configure Settings for the DBM Module.

**Fig. 14.4** Configure \[DBM\]

Users can set their preferences for their local and remote database UI using the DBM menu.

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

Expand the Search-Bar all the time.

</td>
<td >

Set the search bar to be expanded all the time whenOnDemand3D™ is run.

</td>
</tr>
<tr>
<td >

Enable Search-Shortcut Buttons

</td>
<td >

Enable search shortcuts and select how many to display.

</td>
</tr>
<tr>
<td >

Display Study(Series)-time


with data on Date-field

</td>
<td >

Display date only or display date with time in DBM.

</td>
</tr>
<tr>
<td >

Start to OnDemand3D Gate Server

</td>
<td >

Set default data source for OnDemand3D™.


The default data source is [Master Database]. If this field is checked, [OnDemand3D-Server] will be set as the data source.

</td>
</tr>
</tbody>
</table>

> 14\. Other Utilities

Press \[Set to Default\] to restore original settings.

**\[Miscellaneous\]**

![텍스트, 스크린샷, 모니터, 화면이(가) 표시된 사진](/img/media/image721.png)Configure miscellaneous GUI (Graphical User Interface) settings.

**Fig. 14.5** Configure \[Miscellaneous\] GUI Settings.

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

Opacity Transfer Curve’s


Anchor Size in Fine-Tuning

</td>
<td >

Adjust the Opacity curve anchor point size.


Small / Middle / Large

</td>
</tr>
<tr>
<td >

Orientation Overlay Type

</td>
<td >

Orientation overlay in 3D view.


<ul>
<li>
Cube Type (<strong>H F A P L R</strong> mark on each side)
</li>
<li>
Arrow Type (X, Y, Z coordinate lines)
</li>
</ul></td>
</tr>
<tr>
<td >

Notify No-Printer to users

</td>
<td >

Display [No-Printer] warning message in Report module when Printer is not set.

</td>
</tr>
<tr>
<td >

Use arrow line for measure

</td>
<td >

Enable/disable arrow shaped annotations for measurements.

</td>
</tr>
<tr>
<td >

Use original


DICOM windowing

</td>
<td >

Use original WL (Window Level) and WW (Window Width) values

</td>
</tr>
<tr>
<td >

DBM data list View Type

</td>
<td >

Select whether to view by patient or study.

</td>
</tr>
<tr>
<td >

Enable NVIDIA 3D Vision


in In2Guide module

</td>
<td >

Click to enable NVIDIA 3D Vision, an option for the In2Guide module.

</td>
</tr>
<tr>
<td >

Show automatic


volume resizing dialog

</td>
<td >

Display volume resizing warning message when loading big size data.

</td>
</tr>
<tr>
<td >

Enable GPU Rendering

</td>
<td >

Turn on/off GPU Rendering. GPU is disabled by default.


Check to enable GPU rendering. Click [Detect] to calculate available video memory on hardware. Warning appears when GPU is low.

</td>
</tr>
</tbody>
</table>

Press \[Set to Default\] to restore original settings.

**\[MPR Options\]**

![텍스트, 스크린샷, 모니터이(가) 표시된 사진](/img/media/image722.png)Configure settings for MPR images, such as slice thickness limit and image size limits.

**Fig. 14.6** Configure \[MPR Options\]

### 

> 14\. Other Utilities

**Initial Display Configuration**

Users can set preferences for multi-monitor use by going to \[Start\] menu -\> \[OnDemand3DApp\] -\> \[Initialize Display Configuration\].

![](/img/media/image723.png)To modify the default layout click on the monitor icons. Users will be able to enable or disable screens and set one screen to display rows and columns by selecting \[Modify Layout\].

**Fig. 14.7** Configure \[Multi Monitor Settings\]
