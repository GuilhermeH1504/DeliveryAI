# DeliveryAI Dashboard

React + TypeScript + Vite frontend para o painel de entregas.

## Início rápido

```bash
npm install
npm run dev
```

Acesse http://localhost:5173

## Stack

- **React 18** + **TypeScript**
- **Vite** — HMR instantâneo
- **@tabler/icons-react** — ícones do sidebar e métricas
- **lucide-react** — ícones dos cards e estados vazios

## Conectar ao backend Django

Os dados mockados estão em `src/data/mock.ts`.  
Para conectar à API, substitua em `src/App.tsx`:

```ts
// Trocar mockData por:
const [data, setData] = useState<DashboardData | null>(null)

useEffect(() => {
  fetch('/api/dashboard/')
    .then(r => r.json())
    .then(setData)
}, [])
```

## Estrutura

```
src/
├── components/     # Cada seção do dashboard é um componente
├── data/mock.ts    # Dados de exemplo
├── hooks/          # useCounter, useInView
├── styles/         # globals.css com todos os tokens CSS
└── types/          # Interfaces TypeScript
```
