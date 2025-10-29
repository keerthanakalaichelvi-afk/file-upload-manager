IBM Node.js File Upload Manager Project
Author:N. KEERTHANA
College: A.V.C College of Engineering

Project Overview:
The File Upload Manager is a full-stack web application that combines frontend technologies (HTML, CSS, JavaScript) with a Node.js backend to provide seamless file management. Users can upload single or multiple files through the browser, which are then processed and stored on the server using Node.js file system modules.

Aim:
To design and develop a File Upload Manager using Node.js with a user-friendly frontend interface that enables users to upload, view, and manage files efficiently and securely.

Features:
1.Upload single or multiple files  
2.View list of uploaded files  
3.Delete unwanted files  
4.Validate file types and sizes  
5.Built using Node.js, Express, and Multer  
6.IBM Cloud / Local deployment support  

Technology Stack:

Frontend:	        HTML, CSS, JavaScript	
Backend:	        Node.js	
Modules Used:	    HTTP, FS (File System), Path, Multer (if used)	
Database:	        (Optional / Local File Storage)	
Tools / Platform:	Visual Studio Code, GitHub, Node.js Runtime

Project Structure:
File-Upload-Manager/
│
├── server.js             # node.js server
├── index.html            # main html form
├── style.css             # css for styling
├── script.js             # js for file upload manager
└── README.md             # project documentation

How to run locally

Clone the Repository:
git Clone:
https://github.com/keerthanakalaichelvi-afk/file-upload-manager.git

Navigate to the project folder:
D:\file upload manager\backend

Install Dependencies:
npm install

Start the Server:
node server.js

Open index.html in your browser and test the form



Challenges and Solutions:

Challenges:Handling file uploads using Node.js
Solution:Used Node.js built-in modules such as fs (File System) and path to read, write, and store uploaded files securely. Implemented proper file handling logic to prevent errors during upload.

Challenges:Validating file types and sizes
Solutions:Added validation checks in the backend to restrict uploads to specific file formats and limit file size to prevent server overload.

References:
Node.js Documentation

MDN Web Docs - JavaScript

License:
This project is free to use, modify, and share this project for learning and non-commercial use.