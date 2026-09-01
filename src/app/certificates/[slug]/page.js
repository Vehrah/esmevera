import Image from "next/image";
import Link from "next/link";

const certificates = {
  "ts-academy": {
    title: "TS Academy — Backend Development",
    image: "/certificates/ts-academy.png",
  },

  "nokia-entrepreneurship": {
    title: "Nokia — Entrepreneurship",
    image: "/certificates/nokia-entrepreneurship.png",
  },
};

export default async function CertificatePage({ params }) {
  const { slug } = await params;
  const certificate = certificates[slug];

  if (!certificate) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F0E8] px-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">
            Certificate not found.
          </h1>

          <Link
            href="/#certificates"
            className="mt-6 inline-block text-sm text-[#8A6047] hover:underline"
          >
            ← Back to Certificates
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F0E8] px-4 py-8 md:px-12 md:py-16">
      <div className="mx-auto max-w-5xl">

        {/* Back */}
        <Link
          href="/#certificates"
          className="text-sm text-[#5C554F] transition hover:text-[#8A6047]"
        >
          ← Back to Certificates
        </Link>

        {/* Title */}
        <h1 className="mt-6 text-xl font-semibold md:mt-8 md:text-3xl">
          {certificate.title}
        </h1>

        {/* Certificate */}
        <div className="mt-6 flex justify-center overflow-hidden rounded-[1.5rem] bg-white/50 p-3 shadow-sm md:mt-8 md:p-8">
          <Image
            src={certificate.image}
            alt={certificate.title}
            width={1200}
            height={850}
            priority
            className="h-auto max-h-[70vh] w-auto max-w-full object-contain"
          />
        </div>

        {/* Back button */}
        <div className="mt-6">
          <Link
            href="/#certificates"
            className="inline-flex rounded-full border border-[#171513]/15 px-5 py-2.5 text-sm text-[#171513] transition hover:bg-[#171513] hover:text-white"
          >
            Back to Certificates
          </Link>
        </div>

      </div>
    </main>
  );
}