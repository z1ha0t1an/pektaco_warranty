import fs from 'fs';
import path from 'path';
import Script from 'next/script';

const contentPath = path.join(process.cwd(), 'app', 'content.html');
const pageHtml = fs.readFileSync(contentPath, 'utf8');

export default function Page() {
  return (
    <>
      <main dangerouslySetInnerHTML={{ __html: pageHtml }} />
      <Script src="/app.js" strategy="afterInteractive" />
    </>
  );
}
