import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export interface PdfOptions {
  filename?: string;
  quality?: number;
  format?: 'a4' | 'letter';
  orientation?: 'portrait' | 'landscape';
}

@Injectable({
  providedIn: 'root'
})
export class PdfService {

  async generatePDF(
    element: HTMLElement,
    options: PdfOptions = {}
  ): Promise<boolean> {
    try {
      const {
        filename = 'resume.pdf',
        quality = 2,
        format = 'a4',
        orientation = 'portrait'
      } = options;

      const originalDisplay = element.style.display;
      element.style.display = 'block';

      const canvas = await html2canvas(element, {
        scale: quality,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight
      });

      element.style.display = originalDisplay;

      const imgWidth = format === 'a4' ? 210 : 215.9;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const pageHeight = format === 'a4' ? 297 : 279.4;
      let heightLeft = imgHeight;
      let position = 0;

      const pdf = new jsPDF({
        orientation,
        unit: 'mm',
        format
      });

      const imgData = canvas.toDataURL('image/png');

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(filename);

      return true;
    } catch (error) {
      console.error('Error generating PDF:', error);
      return false;
    }
  }

  async generatePDFBlob(
    element: HTMLElement,
    options: PdfOptions = {}
  ): Promise<Blob | null> {
    try {
      const {
        quality = 2,
        format = 'a4',
        orientation = 'portrait'
      } = options;

      const canvas = await html2canvas(element, {
        scale: quality,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgWidth = format === 'a4' ? 210 : 215.9;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const pdf = new jsPDF({
        orientation,
        unit: 'mm',
        format
      });

      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

      return pdf.output('blob');
    } catch (error) {
      console.error('Error generating PDF blob:', error);
      return null;
    }
  }

  async printResume(element: HTMLElement): Promise<boolean> {
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');

      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        throw new Error('Could not open print window');
      }

      printWindow.document.write(`
        <html>
          <head>
            <title>Print Resume</title>
            <style>
              body {
                margin: 0;
                padding: 0;
              }
              img {
                width: 100%;
                height: auto;
              }
              @media print {
                body {
                  margin: 0;
                }
                img {
                  page-break-inside: avoid;
                }
              }
            </style>
          </head>
          <body>
            <img src="${imgData}" />
          </body>
        </html>
      `);

      printWindow.document.close();

      printWindow.onload = () => {
        printWindow.focus();
        printWindow.print();
        printWindow.close();
      };

      return true;
    } catch (error) {
      console.error('Error printing resume:', error);
      return false;
    }
  }

  generateFilename(name: string = 'Resume'): string {
    const timestamp = new Date().toISOString().split('T')[0];
    const sanitizedName = name.replace(/[^a-z0-9]/gi, '_');
    return `${sanitizedName}_${timestamp}.pdf`;
  }

  validateElement(element: HTMLElement): { valid: boolean; error?: string } {
    if (!element) {
      return { valid: false, error: 'Element not found' };
    }

    if (element.offsetWidth === 0 || element.offsetHeight === 0) {
      return { valid: false, error: 'Element has no dimensions' };
    }

    return { valid: true };
  }
}
