import { message } from 'antd';
import axios from 'axios';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
//import { notification } from 'antd';


export const generatePDF = async (conferenceId) => {
  const fetchParticipants = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/participants/participants/conference/${conferenceId}`
      );
      return response.data;
    } catch (error) {
      console.error("Erreur lors de la récupération des participants:", error);
      message.error({
        message: 'Erreur',
        description: 'Erreur lors de la récupération des participants.',
        placement: 'topRight',
      });
      return { participants: [] };
    }
  };

  const simulateProgress = (onProgress) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress > 100) progress = 100;
      onProgress(Math.floor(progress));
      if (progress === 100) clearInterval(interval);
    }, 200);
    return interval;
  };

  const messageKey = 'pdfProgress';
  message.loading({ content: 'Génération du PDF: 0%', key: messageKey, duration: 0 });

  const progressInterval = simulateProgress((progress) => {
    message.loading({ content: `Génération du PDF: ${progress}%`, key: messageKey, duration: 0 });
  });

  const { participants } = await fetchParticipants();
  const conferenceDetails = participants[0]?.conferenceDetails;

  if (!conferenceDetails) {
    clearInterval(progressInterval);
    message.error({ content: 'Les détails de la conférence n\'ont pas été trouvés.', key: messageKey });
    return;
  }

  if (participants.length === 0) {
    clearInterval(progressInterval);
    message.error({ content: 'Aucun participant trouvé.', key: messageKey });
    return;
  }

  const doc = new jsPDF("landscape");
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;

  const leftLogo = "public/UF.png";
  doc.addImage(leftLogo, "PNG", 15, 15, 25, 25);

  const rightLogo = "public/CA2E.png";
  doc.addImage(rightLogo, "PNG", pageWidth - 40, 15, 22, 22);

  const title = "FICHE DE PRESENCE";
  const titleX = (pageWidth - doc.getTextWidth(title)) / 2;

  doc.setFontSize(12);
  doc.text(title, titleX, 40);

  doc.setFontSize(10);
  doc.text(`Intitulé de la conférence : ${conferenceDetails.titre}`, 14, 50);

  doc.setFontSize(10);
  doc.text("Date de la conférence: " + new Date().toLocaleDateString(), 14, 58);

  doc.setFontSize(10);
  doc.text("Intervenant : ", 14, 66);

  const tableColumn = [
    "N°",
    "Nom et Prénom(s)",
    "Adresse e-mail",
    "Sexe",
    "Etablissement",
    "Niveau d'étude",
    "Emmargement",
  ];

  const tableRows = participants.map((participant, index) => {
    const numero = String(index + 1).padStart(2, "0");
    const nom = participant.id_utilisateur?.nom || "Inconnu";
    const prenom = participant.id_utilisateur?.prenom || "Inconnu";
    const email = participant.id_utilisateur?.email || "Inconnu";
    const sexe = participant.sexe || "Inconnu";
    const filiere = participant.filiere || "Inconnu";
    const niveau = participant.niveau || "Inconnu";
    const emargement = "";

    const nomEtPrenom = `${nom} ${prenom}`;

    return [numero, nomEtPrenom, email, sexe, filiere, niveau, emargement];
  });

  const tableStartY = 74;

  doc.autoTable({
    head: [tableColumn],
    body: tableRows,
    startY: tableStartY,
    theme: "grid",
    tableLineColor: [102, 102, 102],
    tableLineWidth: 0.1,
    headStyles: {
      fillColor: [1, 152, 164],
      textColor: [255, 255, 255],
      fontSize: 10,
      halign: "center",
    },
    styles: {
      fontSize: 10,
      halign: "left",
    },
    columnStyles: {
        0: { halign: "center" },
        3: { halign: "center" }, 
        5: { halign: "center" }, 
      },
  });

  try {
    const fileHandle = await window.showSaveFilePicker({
      suggestedName: "liste_participants.pdf",
      types: [
        {
          description: "PDF Document",
          accept: {
            "application/pdf": [".pdf"],
          },
        },
      ],
    });

    const writableStream = await fileHandle.createWritable();
    const pdfBlob = doc.output("blob");
    await writableStream.write(pdfBlob);
    await writableStream.close();    
    
    clearInterval(progressInterval);
    message.success({ content: 'PDF enregistré avec succès !', key: messageKey });

    setTimeout(() => {
      const pdfURL = URL.createObjectURL(pdfBlob);
      window.open(pdfURL, "_blank");  
    }, 3000);

  } catch (error) {
    clearInterval(progressInterval);
    console.error("Erreur lors de l'enregistrement :", error);
    message.error({ content: 'Erreur lors de l\'enregistrement du PDF.', key: messageKey });
  }
};

