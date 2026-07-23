import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";

import { profile } from "@/data/profile";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Resume",
  description: `View and download ${profile.name}'s resume.`,
};

export default function ResumePage() {
  return (
    <>
      <PageHeader
        eyebrow="Resume"
        title="My resume"
        description="View my full resume below, or download a copy to keep."
        actions={
          <div className="flex gap-3">
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" />}
            >
              <ExternalLink data-icon="inline-start" />
              Open in new tab
            </Button>
            <Button nativeButton={false} render={<a href={profile.resumeUrl} download />}>
              <Download data-icon="inline-start" />
              Download PDF
            </Button>
          </div>
        }
      />

      <section className="container-page py-12 sm:py-16">
        <Reveal>
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <div className="hidden aspect-[8.5/11] w-full sm:block sm:aspect-auto sm:h-[85vh]">
              <object data={profile.resumeUrl} type="application/pdf" className="h-full w-full">
                <div className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center">
                  <p className="text-sm text-muted-foreground">
                    Your browser can&apos;t preview PDFs inline.
                  </p>
                  <Button nativeButton={false} render={<a href={profile.resumeUrl} download />}>
                    <Download data-icon="inline-start" />
                    Download PDF instead
                  </Button>
                </div>
              </object>
            </div>

            <div className="flex flex-col items-center gap-4 p-10 text-center sm:hidden">
              <p className="text-sm text-muted-foreground">
                Inline preview isn&apos;t available on this device. Open or download the PDF to view it.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button
                  variant="outline"
                  nativeButton={false}
                  render={<a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" />}
                >
                  <ExternalLink data-icon="inline-start" />
                  Open PDF
                </Button>
                <Button nativeButton={false} render={<a href={profile.resumeUrl} download />}>
                  <Download data-icon="inline-start" />
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
