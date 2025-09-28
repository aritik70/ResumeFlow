import { useState } from "react";
import Header from "./Header";
import TemplateSelector, { Template } from "./TemplateSelector";
import ResumeForm, { ResumeData } from "./ResumeForm";
import ResumePreview from "./ResumePreview";
import ATSScore from "./ATSScore";
import { useToast } from "@/hooks/use-toast";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// todo: remove mock functionality - Templates should come from a database or API
const templates: Template[] = [
  {
    id: 'cascade',
    name: 'Cascade',
    category: 'traditional',
    description: 'Clean professional layout with clear hierarchy',
    colors: ['#2563EB', '#64748B', '#000000'],
    fontFamily: 'serif'
  },
  {
    id: 'modern-pro',
    name: 'Modern Pro',
    category: 'modern',
    description: 'Contemporary design with subtle accents',
    colors: ['#10B981', '#6B7280', '#111827'],
    fontFamily: 'sans'
  },
  {
    id: 'creative-edge',
    name: 'Creative Edge',
    category: 'creative',
    description: 'Bold design for creative professionals',
    colors: ['#F59E0B', '#EF4444', '#1F2937'],
    fontFamily: 'display'
  },
  {
    id: 'executive-elite',
    name: 'Executive Elite',
    category: 'executive',
    description: 'Sophisticated layout for senior positions',
    colors: ['#1E293B', '#64748B', '#0F172A'],
    fontFamily: 'serif'
  },
  {
    id: 'ats-standard',
    name: 'ATS Standard',
    category: 'ats',
    description: 'Simple, machine-readable format',
    colors: ['#000000', '#374151', '#9CA3AF'],
    fontFamily: 'sans'
  },
  {
    id: 'minimal-classic',
    name: 'Minimal Classic',
    category: 'traditional',
    description: 'Timeless design for conservative industries',
    colors: ['#1F2937', '#6B7280', '#9CA3AF'],
    fontFamily: 'serif'
  },
  {
    id: 'tech-modern',
    name: 'Tech Modern',
    category: 'modern',
    description: 'Perfect for technology professionals',
    colors: ['#3B82F6', '#64748B', '#0EA5E9'],
    fontFamily: 'sans'
  },
  {
    id: 'creative-studio',
    name: 'Creative Studio',
    category: 'creative',
    description: 'Artistic layout for design professionals',
    colors: ['#8B5CF6', '#EC4899', '#F59E0B'],
    fontFamily: 'display'
  },
  {
    id: 'photo-professional',
    name: 'Photo Professional',
    category: 'modern',
    description: 'Clean layout with prominent photo display',
    colors: ['#2563EB', '#64748B', '#1E293B'],
    fontFamily: 'sans'
  },
  {
    id: 'photo-creative',
    name: 'Photo Creative',
    category: 'creative',
    description: 'Bold design showcasing personality with photo',
    colors: ['#F59E0B', '#10B981', '#EF4444'],
    fontFamily: 'display'
  },
  {
    id: 'photo-executive',
    name: 'Photo Executive',
    category: 'executive',
    description: 'Premium executive template with professional photo',
    colors: ['#1E293B', '#475569', '#64748B'],
    fontFamily: 'serif'
  },
  {
    id: 'compact-modern',
    name: 'Compact Modern',
    category: 'modern',
    description: 'Space-efficient design with clean typography',
    colors: ['#0EA5E9', '#6B7280', '#1F2937'],
    fontFamily: 'sans'
  },
  {
    id: 'timeline-classic',
    name: 'Timeline Classic',
    category: 'traditional',
    description: 'Timeline-based layout for career progression',
    colors: ['#059669', '#6B7280', '#374151'],
    fontFamily: 'serif'
  },
  {
    id: 'sidebar-modern',
    name: 'Sidebar Modern',
    category: 'modern',
    description: 'Two-column layout with sidebar highlights',
    colors: ['#7C3AED', '#64748B', '#1F2937'],
    fontFamily: 'sans'
  },
  {
    id: 'minimal-elegant',
    name: 'Minimal Elegant',
    category: 'executive',
    description: 'Ultra-clean design for senior professionals',
    colors: ['#374151', '#6B7280', '#9CA3AF'],
    fontFamily: 'serif'
  },
  // Additional 20 professional templates
  {
    id: 'blue-professional',
    name: 'Blue Professional',
    category: 'traditional',
    description: 'Classic blue theme for corporate environments',
    colors: ['#1E40AF', '#64748B', '#0F172A'],
    fontFamily: 'sans'
  },
  {
    id: 'green-modern',
    name: 'Green Modern',
    category: 'modern',
    description: 'Fresh green accent for innovative professionals',
    colors: ['#059669', '#6B7280', '#111827'],
    fontFamily: 'sans'
  },
  {
    id: 'purple-creative',
    name: 'Purple Creative',
    category: 'creative',
    description: 'Bold purple design for creative minds',
    colors: ['#7C3AED', '#EC4899', '#F59E0B'],
    fontFamily: 'display'
  },
  {
    id: 'red-executive',
    name: 'Red Executive',
    category: 'executive',
    description: 'Strong red theme for leadership roles',
    colors: ['#DC2626', '#475569', '#64748B'],
    fontFamily: 'serif'
  },
  {
    id: 'orange-dynamic',
    name: 'Orange Dynamic',
    category: 'modern',
    description: 'Energetic orange for dynamic professionals',
    colors: ['#EA580C', '#6B7280', '#1F2937'],
    fontFamily: 'sans'
  },
  {
    id: 'teal-corporate',
    name: 'Teal Corporate',
    category: 'traditional',
    description: 'Professional teal for corporate positions',
    colors: ['#0D9488', '#64748B', '#374151'],
    fontFamily: 'serif'
  },
  {
    id: 'navy-executive',
    name: 'Navy Executive',
    category: 'executive',
    description: 'Deep navy for senior management roles',
    colors: ['#1E293B', '#475569', '#64748B'],
    fontFamily: 'serif'
  },
  {
    id: 'mint-fresh',
    name: 'Mint Fresh',
    category: 'modern',
    description: 'Clean mint design for tech professionals',
    colors: ['#10B981', '#6B7280', '#111827'],
    fontFamily: 'sans'
  },
  {
    id: 'rose-elegant',
    name: 'Rose Elegant',
    category: 'creative',
    description: 'Sophisticated rose theme for creative roles',
    colors: ['#E11D48', '#BE185D', '#F59E0B'],
    fontFamily: 'display'
  },
  {
    id: 'slate-minimal',
    name: 'Slate Minimal',
    category: 'ats',
    description: 'Clean slate design optimized for ATS systems',
    colors: ['#475569', '#64748B', '#9CA3AF'],
    fontFamily: 'sans'
  },
  {
    id: 'indigo-tech',
    name: 'Indigo Tech',
    category: 'modern',
    description: 'Tech-focused indigo theme for developers',
    colors: ['#4338CA', '#6366F1', '#8B5CF6'],
    fontFamily: 'sans'
  },
  {
    id: 'amber-warm',
    name: 'Amber Warm',
    category: 'creative',
    description: 'Warm amber tones for approachable professionals',
    colors: ['#D97706', '#F59E0B', '#FCD34D'],
    fontFamily: 'display'
  },
  {
    id: 'emerald-finance',
    name: 'Emerald Finance',
    category: 'traditional',
    description: 'Professional emerald for finance sector',
    colors: ['#059669', '#065F46', '#064E3B'],
    fontFamily: 'serif'
  },
  {
    id: 'cyan-digital',
    name: 'Cyan Digital',
    category: 'modern',
    description: 'Digital cyan for tech and digital roles',
    colors: ['#0891B2', '#0E7490', '#164E63'],
    fontFamily: 'sans'
  },
  {
    id: 'pink-marketing',
    name: 'Pink Marketing',
    category: 'creative',
    description: 'Vibrant pink for marketing professionals',
    colors: ['#EC4899', '#BE185D', '#9D174D'],
    fontFamily: 'display'
  },
  {
    id: 'gray-corporate',
    name: 'Gray Corporate',
    category: 'executive',
    description: 'Professional gray for corporate executives',
    colors: ['#374151', '#4B5563', '#6B7280'],
    fontFamily: 'serif'
  },
  {
    id: 'lime-energy',
    name: 'Lime Energy',
    category: 'modern',
    description: 'Energetic lime for dynamic careers',
    colors: ['#65A30D', '#84CC16', '#A3E635'],
    fontFamily: 'sans'
  },
  {
    id: 'violet-creative',
    name: 'Violet Creative',
    category: 'creative',
    description: 'Creative violet for artistic professionals',
    colors: ['#8B5CF6', '#A855F7', '#C084FC'],
    fontFamily: 'display'
  },
  {
    id: 'brown-classic',
    name: 'Brown Classic',
    category: 'traditional',
    description: 'Classic brown for traditional industries',
    colors: ['#92400E', '#B45309', '#D97706'],
    fontFamily: 'serif'
  },
  {
    id: 'steel-industrial',
    name: 'Steel Industrial',
    category: 'ats',
    description: 'Industrial steel theme for technical roles',
    colors: ['#475569', '#64748B', '#94A3B8'],
    fontFamily: 'sans'
  }
];

// Sample data for template preview
const sampleData: ResumeData = {
  personalInfo: {
    fullName: 'John Anderson',
    email: 'john.anderson@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/johnanderson',
    website: 'www.johnanderson.dev',
    summary: 'Results-driven Software Engineer with 5+ years of experience developing scalable web applications. Passionate about creating efficient solutions and leading cross-functional teams to deliver high-quality products.',
    photo: ''
  },
  experience: [
    {
      id: '1',
      title: 'Senior Software Engineer',
      company: 'TechCorp Solutions',
      duration: 'Jan 2022 - Present',
      description: 'Led development of microservices architecture serving 1M+ users daily. Implemented CI/CD pipelines reducing deployment time by 60%. Mentored junior developers and conducted code reviews.'
    },
    {
      id: '2',
      title: 'Software Engineer',
      company: 'StartupXYZ',
      duration: 'Jun 2020 - Dec 2021',
      description: 'Built responsive web applications using React and Node.js. Optimized database queries improving performance by 40%. Collaborated with product team to deliver features on tight deadlines.'
    }
  ],
  education: [
    {
      id: '1',
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of California, Berkeley',
      year: '2020',
      description: 'Graduated Magna Cum Laude. Relevant coursework: Data Structures, Algorithms, Software Engineering.'
    }
  ],
  skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'PostgreSQL', 'Git', 'Agile/Scrum'],
  certifications: [
    {
      id: '1',
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023',
      expiryDate: '2026'
    }
  ],
  projects: [
    {
      id: '1',
      name: 'E-commerce Platform',
      description: 'Full-stack web application with payment integration and real-time inventory management.',
      technologies: 'React, Node.js, PostgreSQL, Stripe API',
      link: 'github.com/john/ecommerce-platform'
    }
  ],
  languages: [
    {
      id: '1',
      name: 'English',
      proficiency: 'Native'
    },
    {
      id: '2',
      name: 'Spanish',
      proficiency: 'Conversational'
    }
  ],
  customSections: [],
  sectionOrder: ['personal', 'experience', 'education', 'skills', 'certifications', 'projects', 'languages']
};

// Empty initial data for actual form filling
const initialData: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    summary: '',
    photo: ''
  },
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  projects: [],
  languages: [],
  customSections: [],
  sectionOrder: ['personal', 'experience', 'education', 'skills', 'certifications', 'projects', 'languages']
};

export default function ResumeBuilder() {
  const [selectedTemplate, setSelectedTemplate] = useState('cascade');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [resumeData, setResumeData] = useState<ResumeData>(sampleData);
  const [showPreview, setShowPreview] = useState(true);
  const [showATSScore, setShowATSScore] = useState(false);
  const [showTemplates, setShowTemplates] = useState(true);
  const [isTemplateSelectionMode, setIsTemplateSelectionMode] = useState(true);
  const { toast } = useToast();

  const currentTemplate = templates.find(t => t.id === selectedTemplate) || templates[0];

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    const template = templates.find(t => t.id === templateId);
    if (!isTemplateSelectionMode) {
      toast({
        title: "Template Changed",
        description: `Switched to ${template?.name} template`,
      });
    }
  };

  const handleContinueWithTemplate = () => {
    setIsTemplateSelectionMode(false);
    setResumeData(initialData);
    setShowTemplates(false); // Hide templates on mobile after selection
    toast({
      title: "Let's Build Your Resume",
      description: "Now fill in your personal details to create your professional resume.",
      duration: 4000,
    });
  };

  const handleExportPDF = async () => {
    try {
      const resumeElement = document.querySelector('[data-testid="resume-preview"]') as HTMLElement;
      if (!resumeElement) {
        toast({
          title: "Error",
          description: "Resume preview not found. Please make sure the preview is visible.",
          variant: "destructive"
        });
        return;
      }

      toast({
        title: "Generating PDF",
        description: "Please wait while we prepare your resume for download...",
      });

      // Create canvas from the resume element
      const canvas = await html2canvas(resumeElement, {
        scale: 2, // Higher resolution
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });

      // Create PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      // Calculate dimensions to fit A4
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      
      // Generate filename from user's name or use default
      const fileName = resumeData.personalInfo.fullName 
        ? `${resumeData.personalInfo.fullName.replace(/[^a-zA-Z0-9]/g, '_')}_Resume.pdf`
        : 'Resume.pdf';
      
      pdf.save(fileName);

      toast({
        title: "Download Complete",
        description: "Your resume has been downloaded successfully!",
      });
    } catch (error) {
      console.error('PDF generation error:', error);
      toast({
        title: "Download Failed",
        description: "There was an error generating your PDF. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handlePreviewToggle = () => {
    setShowPreview(!showPreview);
  };

  const handleATSToggle = () => {
    setShowATSScore(!showATSScore);
  };

  const handleTemplatesToggle = () => {
    setShowTemplates(!showTemplates);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header 
        onPreviewToggle={handlePreviewToggle}
        onExportPDF={handleExportPDF}
        onATSToggle={handleATSToggle}
        onTemplatesToggle={handleTemplatesToggle}
        showPreview={showPreview}
        showATSScore={showATSScore}
        showTemplates={showTemplates}
        isTemplateSelectionMode={isTemplateSelectionMode}
      />
      
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Template Selector - Always visible in template selection mode */}
        {(showTemplates || isTemplateSelectionMode) && (
          <div className="w-full md:w-80 flex-shrink-0 border-b md:border-b-0 md:border-r" id="template-sidebar">
            <TemplateSelector
              templates={templates}
              selectedTemplate={selectedTemplate}
              onTemplateSelect={handleTemplateSelect}
              selectedCategory={selectedCategory}
              onCategorySelect={setSelectedCategory}
              isTemplateSelectionMode={isTemplateSelectionMode}
              onContinue={handleContinueWithTemplate}
            />
          </div>
        )}

        {/* Form and Preview */}
        <div className="flex-1 flex flex-col lg:flex-row">
          {/* Form - Hidden in template selection mode */}
          {!isTemplateSelectionMode && (
            <div className={`w-full ${showPreview ? 'lg:w-2/5' : 'lg:flex-1'} border-b lg:border-b-0 lg:border-r bg-background`}>
              <ResumeForm data={resumeData} onChange={setResumeData} />
            </div>
          )}

          {/* Preview and ATS Score */}
          {(showPreview || showATSScore || isTemplateSelectionMode) && (
            <div className={`${isTemplateSelectionMode ? 'flex-1' : 'w-full lg:flex-1'} overflow-auto bg-muted p-3 md:p-6 space-y-6`}>
              {(showPreview || isTemplateSelectionMode) && (
                <ResumePreview data={resumeData} template={currentTemplate} />
              )}
              {showATSScore && !isTemplateSelectionMode && (
                <ATSScore data={resumeData} />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}