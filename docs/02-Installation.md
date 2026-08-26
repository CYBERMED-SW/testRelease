---
id: 02-Installation
title: "2. Installation & System Requirements"
sidebar_label: "02. Installation"
sidebar_position: 2
---

### System Requirements

<table>
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th >

CPU

</th>
<th >

Core i7+ or higher recommended

</th>
</tr>
</thead>
<tbody>
<tr>
<td >

RAM

</td>
<td >

8GB or higher (higher than 16GB recommended)

</td>
</tr>
<tr>
<td >

Dedicated Video Memory

</td>
<td >

4GB or higher (higher than 6GB recommended)

</td>
</tr>
<tr>
<td >

Video

</td>
<td >

1920x1080 or higher resolution

</td>
</tr>
<tr>
<td >

GPU

</td>
<td >

NVIDIA (GeForce 1060+ or later recommended) AMD (Radeon RX 460 or later recommended)


Note: “CPU Rendering” mode can be used with all GPU brands/cards.

</td>
</tr>
<tr>
<td >

OS

</td>
<td >

Microsoft Windows 10 Professional (64bit)


Microsoft Windows 11 Professional (64bit)


Note: For most CPUs, Windows 10 does not support 32-bit, and Windows 11 has not released 32-bit products.


Note: Microsoft Windows 10 Will Ended. (Oct 14, 2025)

</td>
</tr>
<tr>
<td >

.NET Framework

</td>
<td >

Microsoft .NET Framework 4.5 (or higher compatible version)

</td>
</tr>
<tr>
<td >

Runtime

</td>
<td >

Microsoft Visual Studio 2019 Runtime

</td>
</tr>
<tr>
<td >

Open GL

</td>
<td >

OpenGL 2.1 or higher

</td>
</tr>
<tr>
<td >

DirectX

</td>
<td >

DirectX 9.0c or higher

</td>
</tr>
<tr>
<td >

Accessibility Rights Req.

</td>
<td >

[Admin] account with full administration rights

</td>
</tr>
<tr>
<td >

Database

</td>
<td >

Microsoft Access 2016 Database Engine

</td>
</tr>
</tbody>
</table>

\*\* Large volume data will be rendered in lower resolution if video memory is insufficient.

![](/img/media/image15.png)

![](/img/media/image16.png)

### Installation of OnDemand3D™ App and LeafImplant

![Graphical user interface, application, website Description](/img/media/image17.jpeg)

<table >
<colgroup>
<col  />
<col  />
</colgroup>
<thead>
<tr>
<th >|Step1|</th>
<th>

Doubleclickonthe“Setup.exe” File in the Setup folder.

</th>
</tr>
</thead>
<tbody>
<tr>
<td >|Step2|</td>
<td>

Choose the language to install OnDemand3D™ in the dialog box

</td>
</tr>
<tr>
<td >|Step3|</td>
<td>

Follow the steps in [Cybermed Setup] and click [Next] to proceed as shown in the <strong>Fig. 2.1</strong>

</td>
</tr>
</tbody>
</table>

**Fig. 2.1** OnDemand3D™ Setup

![Graphical user interface, application Description](/img/media/image18.jpeg)

**Fig. 2.2** Successful Installation

### OnDemand3D™ License Activation

> ![](/img/media/image19.png)If you are user of Software License to activate it, please go enter the following address in your browser:
>
> <https://ondemand3d.prod.sentinelcloud.com/customer/login>
>
> Enter the serial number. Register your credentials and click activate online.

**Fig. 2.3** License Activation

> \*\*\* VERY IMPORTANT \*\*\*
>
> Please, refer to the APPENDIX H, to see the details about the software license use, activation, and upgrade and return policy.

### ![](/img/media/image20.png)

> 2\. INSTALLATION

**Configure Quick List & Toolbar**

**Fig. 2.4** Select which modules to display

Quick list is module bar on the left of the OnDemand3D layout. Click on ![](/img/media/image22.png) icon and select ![](/img/media/image23.png) to configure which modules and the number thereof to display. The Quick list and toolbar positions can also be configured using the \[Toolbar Position\] tab.

![](/img/media/image24.png)Right-click and select \[Insert to Quick List\] to add, or vice versa to remove. After the module has been added to the Quick List, use the ![](/img/media/image25.png) buttons to move it up or down in the Quick List in accordance to the user's preferred order of appearance.

![](/img/media/image26.png)**Fig. 2.5** Right-click and select \[Insert\] or \[Remove\] to customize

**Fig. 2.6** Choose preferred positioning of both the \[Quick List\] and \[Toolbar\]

### ![](/img/media/image27.jpeg)**Updated User Interface Color Scheme**

**Fig. 2.7** Update User Interface Color Scheme

OnDemand3D’s User Interface has been updated with a new color scheme.

A darker toned palette has been implemented to enhance appearance and reduce visual fatigue during use over prolonged periods.

All icons and menu positions have been retained in order to provide the user with the same familiar OnDemand3D user experience.

**\**

## 

> 3\. DBM (Database Manager)

DBM (Database Manager)

DICOM (Digital Imaging and Communication in Medicine) is a standard format used for a variety of medical imaging equipment. DICOM protocol was established by the RSNA (Radiological Society of North America) meeting in 1992. Since then, working groups of the ACR-NEMA (American College of Radiology - National Electrical Manufacturers’ Association) have been established to work on international standardization. Currently, DICOM 3.0 has been made public and consolidated as the standard format for medical image files and inter-equipment networking.

Today, most medical or dental imaging equipment utilize DICOM format and OnDemand3D™ App is no exception. OnDemand3D™ lets you import DICOM data to your local database or a remote location such as \[OnDemand3D Server\] or a \[Remote PACS Server\]. In addition to supporting both multi-frame and split-frame DICOM data, users will be able to convert one from the other straight on OnDemand3D™.

### Layout

![](/img/media/image30.png)

**Fig. 3.1** DBM layout

1.  **Data Source** - List of available data sources

2.  **Search** - Search through data using the options available

3.  **Database** Explorer- List of DICOM data from the currently selected Data Source or search results

4.  **Thumbnail** - A preview of the DICOM data and Project Files contained in the patient study

5.  **Background Jobs** - List of importing or exporting jobs in the background

### Data Sources

The DBM module acts as a database explorer to import to and export from OnDemand3D™ Application.

![](/img/media/image31.png)**Fig. 3.2** Data Source Structure

**\[OnDemand3D Server\]**

Users are able to save patient data and Project Files on OnDemand3D™ Server, which would be accessible from other workplaces as long as an Internet connection is available. For more info on how to purchase, please contact local distributor or contact us directly at [info@ondemand3d.com](mailto:info@ondemand3d.com%20) and visit our website at [<u>www.ondemand3d.com</u>](http://www.ondemand3d.com/)

To load DICOM files saved on OnDemand3D™ Server, click the \[OnDemand3D–Server\] icon in the \[Data Source\] window. When the \[Server Log-in\] window appears as shown in **Fig. 3.3**, input User ID, Password, Server Address (Server Computer IP) and press \[Connect\].

![](/img/media/image32.png)

**Fig. 3.3** OnDemand3D Server Log-In

When using multiple servers, users can simply make a profile for each server, and then log-in using the \[Select Profile\] menu for easier access. To add or edit server profiles for easier access, click on the ![](/img/media/image33.png) button.

To set \[OnDemand3D-Server\] as the default data source, enable \[Start to OnDemand3D Gate Server\] in the \[OnDemand3D™ Application Environment Settings\] see page [182](#ondemand3d-application-environment-settings) (**Section 14.1: OnDemand3D™ Application Environment Settings: DBM)** to automatically login to the \[OnDemand3D-Server\], check \[Auto login\] option in \[Edit Profile\].

> 3\. DBM (Database Manager)

**\[Master Database\]**

> The \[Master Database\] is a user’s own database on a certain workstation. This database will not be affected by software updates. The user can run DICOM CD/DVDs or USBs and import the data into their \[Master Database\].
>
> Import data by a simple drag and drop motion or right-click and select \[Import\]. Users can also set the depth of sub-directories to be imported by selecting \[Import depth\]. Attach patient-related files, such as PDF, images, and X-report data to the patient study by right-clicking and selecting \[Add Attachment\]. Or attach a 3D model (STL) by right-clicking and selecting \[Import 3D Model (STL)\]. When the patient study is exported, a separate \[Attachment\] folder containing all attachments will be created.
>
> To disable or hide \[Master Database\] see page [182](#ondemand3d-application-environment-settings) **(Section 14.1: OnDemand3D™ Application Environment Settings: Database Engine).**

![](/img/media/image34.png)

**Fig. 3.4** \[Master Database\] by default (left), disabled (right)

**\[Local Databases\]**

Local Databases have an archiving feature and are used when the current default \[Master Database\] is becoming too large or reaches a specific threshold, which in its turn slows down the process and cause difficulties finding particular patient data or shift through the patients’ data.

Users can create their own local databases, archive and relocate existing \[Master Database\] data to a secure drive with more space by simply right clicking and selecting whether to create new database or add an existing one. All the functions and features of the \[Master Database\] such as importing data by a simple drag and drop, patient-related files attachment, saving the data to the local databases are available. \[PrivateDB\] is the default Local Database, however others can be created. \[Local Databases\] can be disabled in the OnDemand3D Application Environment Settings.

**\**

![](/img/media/image36.jpeg)![](/img/media/image37.png)

> ![](/img/media/image38.png)

**Fig. 3.5** Create/Add New Database

![](/img/media/image39.png)

**Fig. 3.6** Local Database List (highlight in red)

To create new database rights click on \[Local Database\], then click \[Create a New Database\]. “Create a New Database” window will pop up, select the path for the new “Local Database” and enter the name for the database, then press \[OK\]. After adding a new local database it is able to see the list and the location of the databases created.

**\[Remote PACS Server\]**

![](/img/media/image40.png)Right-click on the \[Remote PACS Servers\] and select \[Add a Remote Server\] as shown below to add a remote server.

**Fig. 3.7** Add a new remote PACS Server

Input the AE Title, IP Address, Port number into the corresponding fields, and press \[OK\].


![](/img/media/image41.png)
<figcaption>
