export function generateStaticParams() {
  return ["runffee", "padelrank", "buinsoft"].map((slug) => ({ slug }))
}

export default async function ProjectRedirect({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=/en/projects/${slug}`} />
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace('/en/projects/${slug}')`,
        }}
      />
    </>
  )
}
