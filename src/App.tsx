import { useQuery } from '@tanstack/react-query'
import { api } from './api'
import CreatePageForm from './components/CreatePageForm'

export default function App() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['articles'],
    queryFn: async () => (await api.get('/jsonapi/node/article')).data,
  })

  if (isLoading) return <p>Loading…</p>
  if (error) return <p>Error: {(error as any).message}</p>

  const items = data?.data ?? []
  console.log(items);
  
  return (
    <div style={{ padding: 24 }}>
      <h1>Articles</h1>
      <CreatePageForm />
      <ul>
        {items.map((n:any) => 
        <div>
          <li key={n.id}>{n.attributes.title}</li>
          <p>{n.attributes.body.processed}</p>
        </div>
        )}
      </ul>
    </div>
  )
}
