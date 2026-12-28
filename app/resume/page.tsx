import { statSync } from 'fs';
import path from 'path';

import { PageContainer } from '@/components/PageContainer';
import { RESUME_PATH, SITE_NAME } from '@/data/site';

const resumeFileName = path.basename(RESUME_PATH);

// Read at build time so the label always matches the PDF in /public
function getResumeSizeLabel() {
  const { size } = statSync(path.join(process.cwd(), 'public', RESUME_PATH));
  return `${Math.round(size / 1024)} KB`;
}

export default function ResumePage() {
  return (
    <PageContainer title="Resume" description="View my resume" wide>
      <div className="mb-8">
        {/* File explorer-style container */}
        <div className="border border-gray-300 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-600">
          {/* Header for the file explorer */}
          <div className="flex items-center p-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
            <svg className="w-5 h-5 text-gray-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
              <path d="M6 12a2 2 0 012-2h8a2 2 0 012 2v2a2 2 0 01-2 2H2h2a2 2 0 002-2v-2z" />
            </svg>
            <span className="font-medium text-gray-700 dark:text-gray-300">Resume File</span>
          </div>

          {/* Container for the PDF viewer and download link */}
          <div className="p-4">
            {/* Information bar for the PDF file */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:mb-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center min-w-0">
                <svg className="shrink-0 w-8 h-8 text-red-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="font-medium break-all">{resumeFileName}</p>
                  <p className="text-sm text-secondary">PDF Document • {getResumeSizeLabel()}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <a
                  href={RESUME_PATH}
                  className="sm:hidden px-4 py-2 border border-gray-300 rounded text-sm"
                >
                  Open
                </a>
                <a
                  href={RESUME_PATH}
                  download
                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
                >
                  Download
                </a>
              </div>
            </div>

            {/* Embedded PDF viewer; phone browsers render PDFs poorly inline, so they get the Open link */}
            <div className="hidden sm:block border border-gray-200 rounded-lg overflow-hidden dark:border-gray-600">
              <iframe
                src={RESUME_PATH}
                loading="lazy"
                className="w-full h-[800px]"
                title={`${SITE_NAME} Resume`}
              />
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
