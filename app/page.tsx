import type { ReactNode } from 'react';
import Image from 'next/image';
import { AboutPresent } from '@/components/AboutPresent';
import { AsciiBackground } from '@/components/AsciiBackground';
import { EntryList } from '@/components/EntryList';
import { PageContainer } from '@/components/PageContainer';
import { EXPERIENCE } from '@/data/experience';
import { ORGANIZATIONS } from '@/data/organizations';

// Inline company mention: small logo followed by a softly underlined link
function CompanyLink({ href, logo, children }: { href: string; logo: string; children: ReactNode }) {
  return (
    <a href={href} className="group whitespace-nowrap">
      <Image src={logo} alt="" width={16} height={16} className="mr-1.5 inline-block rounded-sm align-[-3px] transition-transform duration-200 ease-out group-hover:-translate-y-1 group-focus-visible:-translate-y-1 motion-reduce:transition-none" />
      <span className="border-b border-neutral-400 group-hover:border-foreground">{children}</span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      {/* Kept outside PageContainer, whose reveal animation would clip it */}
      <AsciiBackground />
      <PageContainer>
        {/* Displays the introductory section with name and current time */}
        <AboutPresent />
        <hr className="my-10" />
        <div className="text-left">
          <h2 className="mb-2 text-xl font-bold">About Me</h2>
          <p className="mb-4 text-sm leading-relaxed text-secondary">
            hey! i'm dan, a senior studying math at ut austin, with minors in cs & business. this past
            summer i was a software engineer intern at{' '}
            <CompanyLink href="https://www.planview.com/" logo="/images/planview-logo.png">planview</CompanyLink> working
            on test automation. in the spring i worked on engineering & operations at{' '}
            <CompanyLink href="https://nookapp.xyz/" logo="/images/nook-logo.png">nook</CompanyLink>, and the
            fall before that i built data pipelines & fine-tuned llms at{' '}
            <CompanyLink href="https://sales.onegov.ai/" logo="/images/onegov-logo.png">onegov</CompanyLink>. before
            that, i built internal tools & client platforms at{' '}
            <CompanyLink href="https://studio23labs.com/" logo="/images/studio23labs-logo.png">studio23labs</CompanyLink>. right
            now i'm{' '}
            <mark className="bg-amber-200 box-decoration-clone px-0.5 text-inherit">
              exploring how ai can take repetitive work off people's plates
            </mark>
            .
          </p>
          <p className="mb-4 text-sm leading-relaxed text-secondary">
            i believe the best products come from staying close to the people you're building for. ai is
            making it possible for small teams to build what used to take whole companies, and i want to
            help make that happen, then start something of my own one day.
          </p>
          <p className="mb-8 text-sm leading-relaxed text-secondary">
            i'm graduating in may 2027 and looking for roles in product, forward deployed engineering, ai
            automation, growth, and bizops. outside of school, i'm usually taking photos, playing pool, or
            golfing.
          </p>

          {/* A call to action for visitors to connect */}
          <p className="text-secondary mb-8">
            feel free to{' '}
            <a href="https://linkedin.com/in/dantruong04" className="underline text-orange-500 hover:text-orange-600">DM</a> me
            to connect or discuss any of these topics!
          </p>

          <h2 className="mb-4 text-xl font-bold">Work Experience</h2>
          <EntryList entries={EXPERIENCE} />

          <h2 className="mt-8 mb-4 text-xl font-bold">Organizations</h2>
          <EntryList entries={ORGANIZATIONS} />
        </div>
      </PageContainer>
    </>
  );
}
