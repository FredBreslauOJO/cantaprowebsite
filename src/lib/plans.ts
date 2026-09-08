// Basic is stored as "base" in the app. Keep public plan comparisons here.
// Sources: Songs, Setlists, JoinSetlist, OnlineLyricsSearch, PlaySong,
// SetlistEdit, TimecodeEditor and SyncStatus in the cantapro repository.
export const planFeatures = [
  { id: 'songs', feature_name: 'Letras na biblioteca', plan_free: 'Até 10', plan_basic: 'Ilimitadas', plan_pro: 'Ilimitadas' },
  { id: 'setlists', feature_name: 'Repertórios próprios ou por convite', plan_free: '1 no total', plan_basic: 'Ilimitados', plan_pro: 'Ilimitados' },
  { id: 'scroll', feature_name: 'Teleprompter com rolagem automática e velocidade ajustável', plan_free: 'Incluído', plan_basic: 'Incluído', plan_pro: 'Incluído' },
  { id: 'invite', feature_name: 'Enviar convites de repertório', plan_free: 'Não incluído', plan_basic: 'Incluído', plan_pro: 'Incluído' },
  { id: 'collaborate', feature_name: 'Acesso a repertórios recebidos por convite', plan_free: 'Somente leitura', plan_basic: 'Leitura e edição', plan_pro: 'Leitura e edição' },
  { id: 'search', feature_name: 'Busca e importação de letras online', plan_free: 'Não incluído', plan_basic: 'Incluído', plan_pro: 'Incluído' },
  { id: 'timecode', feature_name: 'Editor de timecode e notas de palco por bloco', plan_free: 'Não incluído', plan_basic: 'Não incluído', plan_pro: 'Incluído' },
  { id: 'dividers', feature_name: 'Adicionar separadores ao repertório', plan_free: 'Não incluído', plan_basic: 'Não incluído', plan_pro: 'Incluído' },
  { id: 'pdf', feature_name: 'Exportar repertório em PDF', plan_free: 'Não incluído', plan_basic: 'Não incluído', plan_pro: 'Incluído' },
  { id: 'sync', feature_name: 'Sincronização pré-show', plan_free: 'Não incluído', plan_basic: 'Não incluído', plan_pro: 'Incluído — confira o acesso offline antes do show' },
];
