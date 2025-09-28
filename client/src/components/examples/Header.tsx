import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header 
      onPreviewToggle={() => console.log('Preview toggled')}
      onExportPDF={() => console.log('PDF export triggered')}
      showPreview={true}
    />
  );
}