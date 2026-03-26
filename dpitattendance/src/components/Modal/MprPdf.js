import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const downloadPDF = (data) => {
  const doc = new jsPDF();

  // Header
  doc.setFontSize(12);
  doc.text("Government of India", 105, 20, { align: "center" });
  doc.text("Ministry of Defence", 105, 27, { align: "center" });
  doc.text("Department of Defence Production", 105, 34, { align: "center" });
  doc.text("DPIT Division", 105, 41, { align: "center" });

  // Project Info
  doc.setFontSize(11);
  doc.text(`Project Name:- ${data.ProjectName}`, 14, 55);
  doc.text(`WO Number:- ${data.workOrderNo}`, 14, 62);

  // Subject
  doc.setFont("helvetica", "bold");
  doc.text(`Subject:- Monthly Progress Report For the Month of ${data.Month}`, 14, 72);
  doc.setFont("helvetica", "normal");

  // Table Header
  const headers = [
    [
      "S.No.",
      "Employee Name",
      "Description",
      "Place Of Posting",
      "Period From",
      "Period To",
      "Leaves Taken (if any)",
      "Remark"
    ]
  ];

  // Table Rows from data.mprData
  const rows = data.mprData.map((emp, index) => [
    index + 1,
    emp.name,
    emp.Description,
    "DPIT-DMRC", // or replace with actual value if available
    emp.periodFrom,
    emp.periodTo,
    emp.leave,
    ""
  ]);

  autoTable(doc, {
    startY: 80,
    head: headers,
    body: rows,
    theme: "grid",
    headStyles: { fillColor: [200, 200, 200] },
    styles: {
      fontSize: 10,
      valign: "middle",
      cellPadding: 3,
    },
  });

  // Remarks Section
  const finalY = doc.lastAutoTable.finalY + 10;
  doc.setFontSize(10);
  doc.text(
    "Performance of the above mentioned candidates has been found suitable",
    14,
    finalY
  );
  doc.text(
    "*Excluding 1 leave allowed per month as per NICS terms and conditions",
    14,
    finalY + 6
  );

  // Signature Block
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.text(data.ManagerName, 150, 270);
  doc.setFont("helvetica", "normal");
  doc.text(data.Designation, 150, 276);
  doc.text(
    "(Authorized Signatory With Sign, Stamp & Signature date)",
    105,
    284,
    { align: "center" }
  );

  // Save PDF
  doc.save(`MPR_${data.ProjectName}_${data.Month}.pdf`);
};

export default downloadPDF;




// import React from "react";
// import jsPDF from "jspdf";
// import autoTable from "jspdf-autotable"; // ✅ Import like this


//   const downloadPDF = ({data}) => {
// console.log(data,"data");

//    const doc = new jsPDF();

//     // Centered Header
//     doc.setFontSize(12);
//     doc.text("Government of India", 105, 20, { align: "center" });
//     doc.text("Ministry of Defence", 105, 27, { align: "center" });
//     doc.text("Department of Defence Production", 105, 34, { align: "center" });
//     doc.text("DPIT Division", 105, 41, { align: "center" });

//     // Project Info
//     doc.setFontSize(11);
//     doc.text("Project Name:- C231116MPND", 14, 55);
//     doc.text("WO Number:- M2305672", 14, 62);

//     // Subject
//     doc.setFont("helvetica", "bold");
//     doc.text("Subject:- Monthly Progress Report For the Month of June 2025", 14, 72);
//     doc.setFont("helvetica", "normal");

//     // Table Headers and Body
//     const headers = [
//       ["S.No.", "Employee Name", "Description", "Place Of Posting", "Period From", "Period To", "Leaves Taken (if any)", "Remark"]
//     ];

//     const rows = [
//       [
//         "1",
//         "Uma Shankar",
//         "Level 8 (Minimum work experience 5 years) Tier - 3",
//         "DPIT-DMRC",
//         "01-06-2025",
//         "30-06-2025",
//         "0",
//         ""
//       ]
//     ];

//     autoTable(doc, {
//       startY: 80,
//       head: headers,
//       body: rows,
//       theme: "grid",
//       headStyles: { fillColor: [200, 200, 200] },
//       styles: {
//         fontSize: 10,
//         valign: "middle",
//         cellPadding: 3,
//       },
//     });

//     // Remarks Section
//     const finalY = doc.lastAutoTable.finalY + 10;
//     doc.setFontSize(10);
//     doc.text(
//       "Performance of the above mentioned candidates has been found suitable",
//       14,
//       finalY
//     );
//     doc.text(
//       "*Excluding 1 leave allowed per month as per NICS terms and conditions",
//       14,
//       finalY + 6
//     );

//     // Signature Block
//     doc.setFontSize(11);
//     doc.setFont("helvetica", "bold");
//     doc.text("Gurpreet Singh", 150, 270);
//     doc.setFont("helvetica", "normal");
//     doc.text("(Deputy Manager)", 150, 276);
//     doc.text("(Authorized Signatory With Sign, Stamp & Signature date)", 105, 284, { align: "center" });

//     // Save PDF
//     doc.save("MPR_June_2025.pdf");
//   };
  

 

// export default downloadPDF;
