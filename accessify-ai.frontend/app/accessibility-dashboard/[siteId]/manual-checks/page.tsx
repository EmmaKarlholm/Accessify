export default async function ManualChecksPage({
  params,
}: {
  params: Promise<{ siteId: string }>
}) {
  const { siteId } = await params
  return <main id="main-content"></main>
}
