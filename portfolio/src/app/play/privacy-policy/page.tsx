import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const metadata = {
  title: 'Privacy Policy - Mobile Applications | Dhanunjaya Suppa',
  description: 'Privacy Policy for mobile applications developed by Dhanunjaya Suppa.',
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
        <div className="mb-8">
          <Link 
            href="/" 
            className={cn(buttonVariants({ variant: "ghost" }), "pl-0 hover:bg-transparent hover:underline")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>
        
        <article className="prose prose-neutral dark:prose-invert max-w-none">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground mb-8">Last updated: July 2026</p>

          <p>
            Dhanunjaya Suppa ("I", "me", "my") operates various mobile applications (the "Apps") available on the Google Play Store. This page informs you of my policies regarding the collection, use, and disclosure of personal data when you use these Apps and the choices you have associated with that data.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information Collection and Use</h2>
          <p>
            I am committed to protecting your privacy. I do not directly collect Personally Identifiable Information (PII). The Apps do not require you to provide personal information unless explicitly stated within a particular App. Any information entered or generated locally by an App is stored on your device and is not transmitted to or collected by me, unless explicitly stated otherwise for that particular App.
          </p>
          
          <h3 className="text-xl font-medium mt-6 mb-2">Log Data</h3>
          <p>
            I do not independently collect analytics, diagnostic, or log data from users unless explicitly disclosed for a particular App.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Data Retention and Deletion</h2>
          <p>
            I generally do not maintain servers containing users' personal information. Because data is stored locally by an App on your device, it can generally be removed simply by clearing the App's data in your device settings or by uninstalling the App entirely. If you have any privacy or data-related questions or requests, you may contact me directly.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Security</h2>
          <p>
            I value your trust. Although I do not generally collect personal information, reasonable measures are taken when designing the Apps to protect your privacy and security. However, please remember that no method of transmission over the internet or method of electronic storage is 100% secure and reliable, and I cannot guarantee absolute security.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Links to Other Sites</h2>
          <p>
            These Apps may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by me. Therefore, I strongly advise you to review the Privacy Policy of these websites. I have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Children's Privacy</h2>
          <p>
            These Apps are not specifically directed at children under the age of 13 unless explicitly stated otherwise. I do not knowingly collect personally identifiable information from children under 13. In the case I discover that a child under 13 has provided me with personal information, I will take reasonable steps to have it deleted where applicable. If you are a parent or guardian and you are aware that your child has provided me with personal information, please contact me so that I will be able to take the necessary actions.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Changes to This Privacy Policy</h2>
          <p>
            I may update my Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. I will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately after they are posted on this page.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">7. Contact Me</h2>
          <p>
            If you have any questions or suggestions about my Privacy Policy, do not hesitate to contact me.
          </p>
          <p className="mt-4">
            <strong>Developer:</strong> Dhanunjaya Suppa<br />
            <strong>Email:</strong> Dhanunjaysuppa@gmail.com
          </p>
        </article>
      </div>
    </div>
  );
}
