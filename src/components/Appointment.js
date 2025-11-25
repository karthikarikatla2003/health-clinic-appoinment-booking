import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import '../styles/DashboardMainContent.css';

export default function Appointment({ user = null, selectedDoctor = null, prefill = null, setPrefill = () => {}, onBook = () => {}, onNavigate = () => {} }) {
  const [submitting, setSubmitting] = useState(false);
  const [pdfStatus, setPdfStatus] = useState('idle'); // idle | generating | ready | error
  const [pdfUrl, setPdfUrl] = useState(null);
  const [showPdfModal, setShowPdfModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const appt = {
      id: Date.now(),
      name: form.name.value,
      phone: form.phone.value,
      email: form.email.value,
      doctor: form.doctor.value,
      insurance: form.insurance.value,
      policy: form.policy.value,
      datetime: form.datetime.value,
      notes: form.notes.value,
    };
    setSubmitting(true);
    // basic validation
    if (!appt.name || !appt.phone || !appt.datetime) {
      alert('Please provide your name, phone and preferred date/time.');
      setSubmitting(false);
      return;
    }
    onBook(appt);
    setSubmitting(false);
    // clear any prefill after successful booking
    try { setPrefill(null); } catch (e) {}
    // navigate back to Home so upcoming schedule shows
    onNavigate('Home');
  };

  const downloadIntakePDF = (e) => {
    e && e.preventDefault && e.preventDefault();
    setPdfStatus('generating');
    // cleanup previous url
    if (pdfUrl) {
      try { URL.revokeObjectURL(pdfUrl); } catch (err) {}
      setPdfUrl(null);
    }
    // Build the data from form values if present in DOM, otherwise use defaults
    const form = document.querySelector('.appointment-form');
    const data = {
      name: form?.name?.value || (user ? user.name : ''),
      phone: form?.phone?.value || '',
      email: form?.email?.value || (user ? user.email : ''),
      doctor: form?.doctor?.value || (selectedDoctor ? selectedDoctor.name : ''),
      datetime: form?.datetime?.value || '',
      insurance: form?.insurance?.value || '',
      policy: form?.policy?.value || '',
      notes: form?.notes?.value || '',
    };

    try {
      // use jsPDF imported from the npm package
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 20;
      const titleY = 18;
      doc.setFontSize(16);
      doc.text('Patient Intake Form', pageWidth / 2, titleY, { align: 'center' });
      doc.setFontSize(11);

      const tableX = margin;
      const labelW = 48;
      const valueX = tableX + labelW + 8;
      const maxValueW = pageWidth - valueX - margin;
      let y = titleY + 12;
      const lineHeight = 7;

      const rows = [
        ['Name', data.name || '-'],
        ['Phone', data.phone || '-'],
        ['Email', data.email || '-'],
        ['Doctor', data.doctor || '-'],
        ['Preferred Date/Time', data.datetime || '-'],
        ['Insurance', data.insurance || '-'],
        ['Policy', data.policy || '-'],
      ];

      // draw rows
      rows.forEach(([label, val]) => {
        doc.setFont(undefined, 'bold');
        doc.text(label + ':', tableX, y);
        doc.setFont(undefined, 'normal');
        const valueLines = doc.splitTextToSize(String(val), maxValueW);
        doc.text(valueLines, valueX, y);
        y += Math.max(lineHeight, valueLines.length * lineHeight);
      });

      // notes as a block with heading
      y += 6;
      doc.setFont(undefined, 'bold');
      doc.text('Notes:', tableX, y);
      doc.setFont(undefined, 'normal');
      const notes = data.notes || '-';
      const noteLines = doc.splitTextToSize(String(notes), pageWidth - margin * 2);
      y += lineHeight;
      doc.text(noteLines, tableX, y);
      y += noteLines.length * lineHeight;

      // footer/meta
      y += 8;
      doc.setFontSize(10);
      const gen = new Date();
      doc.text(`Generated: ${gen.toLocaleString()}`, margin, y);

      // produce blob so we can give the user an inline preview/open option
      const blob = doc.output('blob');
      const url = URL.createObjectURL(blob);
      setPdfUrl(url);
      setPdfStatus('ready');
      return;
    } catch (err) {
      setPdfStatus('error');
      // fallback: build a text file
      const text = `Patient Intake\n\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nDoctor: ${data.doctor}\nDate/Time: ${data.datetime}\nInsurance: ${data.insurance}\nPolicy: ${data.policy}\n\nNotes:\n${data.notes}`;
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      setPdfUrl(url);
      setPdfStatus('ready');
    }
  };

  const openPdf = () => {
    if (!pdfUrl) return;
    setShowPdfModal(true);
  };

  const formatFilename = () => {
    const name = (document.querySelector('.appointment-form')?.name?.value || 'patient').replace(/\s+/g,'_');
    const doctor = (document.querySelector('.appointment-form')?.doctor?.value || selectedDoctor?.name || 'clinic').replace(/\s+/g,'_');
    const dt = (document.querySelector('.appointment-form')?.datetime?.value || '').replace(/[:\.]/g, '');
    const suffix = dt ? `_${dt}` : '';
    return `intake-${name}_${doctor}${suffix}.pdf`;
  };

  const downloadPdfFromUrl = () => {
    if (!pdfUrl) return;
    const a = document.createElement('a');
    a.href = pdfUrl;
    a.download = formatFilename();
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const clearPdf = () => {
    if (pdfUrl) {
      try { URL.revokeObjectURL(pdfUrl); } catch (e) {}
    }
    setPdfUrl(null);
    setPdfStatus('idle');
    setShowPdfModal(false);
  };

  return (
    <main className="dashboard-main-content">
      <div className="page-header">
        <h2>Book Appointment</h2>
        <p className="lead">Please complete the form below. Bring insurance card to your visit.</p>
      </div>

      <form className="appointment-form" onSubmit={handleSubmit}>
        <label>
          Full name
          <input name="name" defaultValue={user ? user.name : ''} required />
        </label>

        <label>
          Phone
          <input name="phone" defaultValue={user ? user.phone || '' : ''} required />
        </label>

        <label>
          Email
          <input name="email" type="email" defaultValue={user ? user.email : ''} />
        </label>

        <label>
          Doctor
          <input name="doctor" defaultValue={selectedDoctor ? selectedDoctor.name : ''} readOnly={!!selectedDoctor} />
        </label>

        <label>
          Insurance provider
          <select name="insurance">
            <option value="">-- Select (optional) --</option>
            <option>BlueCare</option>
            <option>HealthPlus</option>
            <option>InsuranceCo</option>
          </select>
        </label>

        <label>
          Policy number
          <input name="policy" />
        </label>

        <label>
          Preferred date & time
          <input name="datetime" type="datetime-local" defaultValue={prefill || ''} required />
        </label>

        <label>
          Notes
          <textarea name="notes" />
        </label>

          <div className="intake-row">
            <p style={{margin:0}}><strong>Required:</strong> Name, Phone, Preferred date & time.</p>
            <div>
              <a href="/patient-intake.pdf" target="_blank" rel="noreferrer">Blank intake PDF</a>
              <button type="button" className="secondary" onClick={downloadIntakePDF} style={{marginLeft:8}} disabled={pdfStatus === 'generating'}>
                {pdfStatus === 'generating' ? 'Generating…' : (pdfStatus === 'ready' ? 'Generate again' : 'Download filled intake PDF')}
              </button>
              {pdfStatus === 'ready' && pdfUrl ? (
                <span style={{marginLeft:8}}>
                  <button type="button" className="secondary" onClick={openPdf}>Preview</button>
                  <button type="button" className="secondary" onClick={downloadPdfFromUrl} style={{marginLeft:6}}>Download</button>
                  <button type="button" className="secondary" onClick={clearPdf} style={{marginLeft:6}}>Remove</button>
                </span>
              ) : null}
            </div>
          </div>

          <button className="primary" type="submit" disabled={submitting}>{submitting ? 'Booking...' : 'Submit Appointment'}</button>
      </form>
      {showPdfModal && pdfUrl ? (
        <div className="pdf-modal-overlay" role="dialog" aria-modal="true" aria-label="PDF preview">
          <div className="pdf-modal">
            <div className="pdf-modal-header">
              <strong>Intake PDF Preview</strong>
              <div>
                <button className="secondary" onClick={downloadPdfFromUrl}>Download</button>
                <button className="secondary" onClick={clearPdf} style={{marginLeft:8}}>Close</button>
              </div>
            </div>
            <div className="pdf-modal-body">
              <iframe title="PDF Preview" src={pdfUrl} style={{width:'100%', height:'100%'}} />
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
