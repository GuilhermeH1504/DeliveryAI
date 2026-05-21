import type { DashboardData } from '../types'

export const mockData: DashboardData = {
  hoje: new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
  total_entregas: 1284,
  em_transito: 47,
  concluidas: 1198,
  atrasadas: 12,
  entregas_recentes: [
    { id: 4821, cidade_origem: 'São Paulo', uf_origem: 'SP', cidade_destino: 'Rio de Janeiro', uf_destino: 'RJ', status: 'transit' },
    { id: 4820, cidade_origem: 'Curitiba', uf_origem: 'PR', cidade_destino: 'Florianópolis', uf_destino: 'SC', status: 'done' },
    { id: 4819, cidade_origem: 'Belo Horizonte', uf_origem: 'MG', cidade_destino: 'Salvador', uf_destino: 'BA', status: 'delay' },
    { id: 4818, cidade_origem: 'Porto Alegre', uf_origem: 'RS', cidade_destino: 'Campinas', uf_destino: 'SP', status: 'transit' },
    { id: 4817, cidade_origem: 'Recife', uf_origem: 'PE', cidade_destino: 'Fortaleza', uf_destino: 'CE', status: 'done' },
  ],
  volume_por_dia: [
    { dia: '01', total: 28 }, { dia: '02', total: 35 }, { dia: '03', total: 22 },
    { dia: '04', total: 41 }, { dia: '05', total: 38 }, { dia: '06', total: 15 },
    { dia: '07', total: 19 }, { dia: '08', total: 44 }, { dia: '09', total: 51 },
    { dia: '10', total: 39 }, { dia: '11', total: 47 }, { dia: '12', total: 33 },
    { dia: '13', total: 29 }, { dia: '14', total: 52 }, { dia: '15', total: 61 },
    { dia: '16', total: 48 }, { dia: '17', total: 55 }, { dia: '18', total: 43 },
  ],
  top_transportadoras: [
    { nome: 'Transportes Alfa', total: 312, pct: 100 },
    { nome: 'LogEx Express',    total: 245, pct: 79  },
    { nome: 'Rápido Sul',       total: 189, pct: 61  },
    { nome: 'CargoMax',         total: 134, pct: 43  },
    { nome: 'Veloz Fretes',     total: 98,  pct: 31  },
  ],
  previsoes: [
    { rota: 'SP → RJ', dias: 2, conf: 'Alta'  },
    { rota: 'BH → SSA', dias: 4, conf: 'Média' },
    { rota: 'POA → CWB', dias: 3, conf: 'Alta' },
    { rota: 'REC → FOR', dias: 2, conf: 'Alta' },
    { rota: 'MAN → BEL', dias: 6, conf: 'Baixa'},
  ],
}
