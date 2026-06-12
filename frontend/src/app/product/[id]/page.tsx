export default async function ProductPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Товар {params.id}</h1>
      <p className="text-lg text-muted-foreground">Страница товара в разработке</p>
    </div>
  )
}
