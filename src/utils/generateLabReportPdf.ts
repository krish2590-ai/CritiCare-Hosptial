import { jsPDF } from 'jspdf';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { LabReportItem } from '../types/hospital';

function sanitizePdfText(value: string): string {
  return value
    .replace(/µ/g, 'u')
    .replace(/[–—]/g, '-')
    .replace(/×/g, 'x')
    .replace(/·/g, '|')
    .replace(/’/g, "'");
}

function toSafeFilename(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function downloadLabReportPdf(report: LabReportItem, patientLabel: string): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;

  // Hospital letterhead banner
  doc.setFillColor(11, 37, 69); // #0B2545
  doc.rect(0, 0, pageWidth, 88, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text(sanitizePdfText(HOSPITAL_INFO.fullName), margin, 40);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(203, 213, 225);
  doc.text(sanitizePdfText('Department of Pathology & Diagnostic Services'), margin, 58);
  doc.text(
    sanitizePdfText(`24x7 Helpline: ${HOSPITAL_INFO.primaryEmergencyPhone} | ${HOSPITAL_INFO.email}`),
    margin,
    72
  );

  // Subtle medical blue accent rule
  doc.setFillColor(15, 82, 186); // #0F52BA
  doc.rect(0, 88, pageWidth, 4, 'F');

  // Report title
  let y = 126;
  doc.setTextColor(11, 37, 69);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('LABORATORY DIAGNOSTIC REPORT', margin, y);

  // Patient & report metadata card
  y += 16;
  doc.setFillColor(244, 247, 250);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 74, 6, 6, 'FD');

  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.text('PATIENT / ACCOUNT', margin + 14, y + 20);
  doc.text('REPORT ID', margin + contentWidth * 0.56, y + 20);
  doc.text('ORDERED BY', margin + 14, y + 48);
  doc.text('REPORT DATE & STATUS', margin + contentWidth * 0.56, y + 48);

  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.text(sanitizePdfText(patientLabel), margin + 14, y + 34, {
    maxWidth: contentWidth * 0.5,
  });
  doc.text(sanitizePdfText(report.id.toUpperCase()), margin + contentWidth * 0.56, y + 34);
  doc.text(sanitizePdfText(report.orderedBy), margin + 14, y + 62);
  doc.text(
    sanitizePdfText(`${report.date} (${report.status})`),
    margin + contentWidth * 0.56,
    y + 62
  );

  // Test name heading
  y += 104;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 82, 186);
  doc.text(sanitizePdfText(report.testName), margin, y);

  // Results table header
  y += 14;
  const colParam = margin + 12;
  const colResult = margin + contentWidth * 0.52;
  const colRange = margin + contentWidth * 0.74;

  doc.setFillColor(11, 37, 69);
  doc.rect(margin, y, contentWidth, 26, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('PARAMETER', colParam, y + 16.5);
  doc.text('RESULT', colResult, y + 16.5);
  doc.text('REFERENCE RANGE', colRange, y + 16.5);

  y += 26;
  report.values.forEach((val, index) => {
    const rowHeight = 28;
    if (index % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y, contentWidth, rowHeight, 'F');
    }
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y + rowHeight, margin + contentWidth, y + rowHeight);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    doc.text(sanitizePdfText(val.parameter), colParam, y + 18);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 82, 186);
    doc.text(sanitizePdfText(val.result), colResult, y + 18);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(sanitizePdfText(val.range), colRange, y + 18);

    y += rowHeight;
  });

  // Clinical summary box
  y += 24;
  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(191, 219, 254);
  const summaryLines = doc.splitTextToSize(sanitizePdfText(report.summary), contentWidth - 28);
  const summaryHeight = 36 + summaryLines.length * 14;
  doc.roundedRect(margin, y, contentWidth, summaryHeight, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(11, 37, 69);
  doc.text('CLINICAL INTERPRETATION', margin + 14, y + 19);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  doc.text(summaryLines, margin + 14, y + 36);

  // Sample disclaimer & footer
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, pageHeight - 68, pageWidth - margin, pageHeight - 68);

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    'This is a digitally generated sample laboratory report for preview purposes. Please consult your physician for clinical correlation.',
    margin,
    pageHeight - 50
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(sanitizePdfText(HOSPITAL_INFO.address), margin, pageHeight - 34, {
    maxWidth: contentWidth,
  });

  const fileName = `${toSafeFilename(report.testName)}-${toSafeFilename(report.id)}.pdf`;
  doc.save(fileName);
}
