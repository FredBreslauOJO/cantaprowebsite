import {useState,useEffect} from 'react'
import PartnerHome from './PartnerHome'
import {terms,version} from './terms'
import {useOffer} from './useOffer'
const api='https://app.canta.pro/api/'
const date=x=>new Date(x).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'})

export default function Panel({user,client,initialCode}){
 const [alias,choose]=useState(initialCode)
 async function send(action,fields={}){
  const {data:{session}}=await client.auth.getSession()
  if(!session)throw Error('Entre novamente.')
  const checkout=action==='checkout'
  const res=await fetch(api+(checkout?'checkout':'partners'),{method:'POST',cache:'no-store',signal:AbortSignal.timeout(25000),headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify(checkout?fields:{action,...fields})})
  if(res.status===401||res.status===403)throw Error('Para sua segurança, saia e entre novamente.')
  if(res.status===422)throw Error('Código reservado ou inválido. Escolha outro.')
  const result=await res.json().catch(()=>null)
  if(result?.code==='UNAVAILABLE')throw Error('Código já usado ou conta já cadastrada. Atualize o painel ou escolha outro código.')
  if(!res.ok||!result)throw Error('Não foi possível confirmar a operação. Atualize o painel antes de tentar novamente.')
  return result
 }
 async function openBilling(action,fields){
  const result=await send(action,fields)
  const target=new URL(result.url)
  if(target.origin!=='https://checkout.stripe.com')throw Error('Destino de pagamento não reconhecido.')
  location.assign(target.href)
 }
 const userName=user?.user_metadata?.full_name||user?.user_metadata?.name||""
 const offer=useOffer(api+'offer','pt')
 const [notice,notify]=useState('')
 const [busy,setBusy]=useState(false)
 const [checked,check]=useState('')
 async function verify(id){
   if(busy)return
   setBusy(true);warn(false)
   check('');notify('Conferindo pagamento…')
   try{
     const {state,recipient}=await send('verify',{id})
     notify(state==='clear'&&!recipient?'Aguarde a data de liberação. Não faça o Pix.':state==='clear'?'Cobrança confirmada. Confira a chave Pix antes de pagar.':state==='refunded'?'Estorno integral. Comissão anulada.':'Revisão manual necessária. Não faça o Pix.')
     if(state==='clear'&&recipient&&!document.hidden)check({id,recipient})
     if(state==='refunded')set(await send('status'))
   }catch(e){notify(e.message+' Não faça o Pix.')}finally{setBusy(false)}
 }
 const [data,set]=useState(null)
 const [error,warn]=useState(false)
 async function run(action,fields){
  if(busy)return
  setBusy(true);warn(false);check('');notify('')
  try{set(await send(action,fields))}
  catch(e){warn(action==='settle'?'Registro não confirmado. Atualize a lista e confira o comprovante antes de continuar. Não repita o Pix. '+e.message:e.message)}
  finally{setBusy(false)}
 }
 useEffect(()=>{if(!checked)return;const timer=setTimeout(()=>check(''),60000);const hide=()=>{if(document.hidden)check('')};document.addEventListener('visibilitychange',hide);return()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',hide)}},[checked])
 useEffect(()=>{let live=true;send('status').then(value=>{if(live)set(value)}).catch(()=>{if(live)warn(true)});return()=>{live=false}},[])
 return <div className="space-y-5">
 
 {notice&&<p role="status">{notice}</p>}
 {!data&&!error&&<p role="status">Carregando parcerias...</p>}
 <fieldset disabled={busy} aria-busy={busy} className="min-w-0 space-y-5">
 {busy&&<p role="status">Processando…</p>}
 {data?.admin&&<section className="rounded-xl border p-5 space-y-3">
 <h2 className="text-xl font-bold">Painel administrativo</h2>
 <p>Ações financeiras e aprovações exigem login recente (30 minutos). A chave Pix fica visível por 60 segundos após a conferência. A conferência anula a comissão se o Stripe confirmar estorno integral. Em caso de dúvida, não repita o Pix.</p>
 <p>{data.partners.length} parceiros cadastrados • {data.partners.filter(p=>!p.approved_at).length} aguardando aprovação</p>
 {!data.partners.length&&<p>Nenhuma solicitação recebida. Os novos cadastros aparecerão aqui para sua aprovação.</p>}
 <button className="rounded-lg bg-black text-white px-4 py-2" onClick={()=>run('status')}>Atualizar lista</button>
 </section>}
 {error&&<p role="alert">{typeof error==='string'?error:'Não foi possível carregar o painel. Entre novamente.'}</p>}
 {error&&<button onClick={()=>run('status')}>Recarregar painel</button>}
 {data&&!data.admin&&!data.partners.length&&<form className="grid gap-4" onSubmit={e=>{e.preventDefault();run('apply',Object.fromEntries(new FormData(e.target)))}}>
 <h2 className="font-bold text-xl">Seu link e código em um só lugar</h2>
 <p>Após a aprovação, você recebe automaticamente um código exclusivo, o acesso ao kit de mídia e o painel de comissões.</p>
 <details><summary className="font-bold underline cursor-pointer">Ler termos de parceria · versão {version}</summary><p className="whitespace-pre-line">{terms}</p></details>
 <label>Seu código exclusivo
 <input name="code" className="border p-3 w-full" required pattern="[a-zA-Z][a-zA-Z0-9]{3,19}" maxLength={20} value={alias} onChange={e=>choose(e.target.value)} autoComplete="off"/></label>
 <small>De 4 a 20 letras ou números, começando com uma letra. Exemplo: MHMetal. Verificamos a disponibilidade no envio. Após o cadastro, o código é fixo.</small>
 <input className="border p-3" aria-label="Nome completo" name="name" autoComplete="name" defaultValue={userName} placeholder="Nome completo" required/>
 <input className="border p-3" aria-label="Chave Pix aleatória" onChange={e=>{e.target.value=e.target.value.trim()}} name="pix" autoComplete="off" pattern="[a-fA-F0-9]{8}(-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}" title="Use uma chave aleatória do seu banco, sem espaços" placeholder="Chave Pix aleatória (UUID)" required/>
 <label><input required type="checkbox" name="accept" value={version}/> Tenho 18 anos ou mais, sou titular da chave e aceito os termos acima.</label>
 <button className="bg-black text-white p-3">Solicitar participação</button></form>}
 {data&&!data.admin&&data.partners[0]?.approved_at&&<PartnerHome partner={data.partners[0]} data={data} refresh={()=>run('status')}/>}
 {data?.partners.map(p=><section key={p.id} className="border rounded-xl p-4 space-y-3 break-words">
 <h2 className="font-bold">{p.legal_name}</h2>
 <p>Aceite v{p.terms_version} em {date(p.accepted_at)}</p>
 {data.admin?<p>{p.email}</p>:null}
 {p.approved_at?(data.admin?<p>https://app.canta.pro/?ref={p.code}</p>:null):data.admin?<button onClick={()=>run('approve',{id:p.id})}>Aprovar cadastro</button>:<p>Seu código reservado é {p.code.toUpperCase()}. Cadastro em análise. Aguarde a aprovação para começar a divulgar. <a href="mailto:app@canta.pro">app@canta.pro</a></p>}
 {p.approved_at&&!data.admin&&<div className="space-y-2">
 <p>Pro gratuito por 12 meses para parceiros aprovados sem assinatura ativa. Uma ativação por conta. Sem forma de pagamento vinculada, o benefício termina automaticamente. Com forma de pagamento válida, a assinatura renova por {offer.price}/mês no preço atual. Cancele antes da renovação para evitar cobrança.</p>
 <button className="rounded-lg bg-black text-white p-3" disabled={!offer.available||busy} onClick={()=>{setBusy(true);openBilling('checkout',{plan:'monthly',cents:offer.cents,partnerBenefit:true}).catch(e=>{setBusy(false);notify(e.message)})}}>Conferir 12 meses grátis no Stripe</button>
 </div>}
 {data.admin&&data.ledger.filter(r=>r.partner===p.id).map((r,i)=><div key={i} className="border-t py-2">
 R$ {(r.cents/100).toFixed(2)} • {r.voided_at?'Anulada':r.settled_at?'Pago em '+date(r.settled_at):'Liberação em '+date(r.due_at)}
 {data.admin&&<p>{r.invoice} {r.pix_reference}</p>}
 {data.admin&&!r.settled_at&&!r.voided_at&&<>
 <button className="ml-4 underline" onClick={()=>verify(r.invoice)}>Conferir no Stripe</button>
 {checked?.id===r.invoice&&<p>Confira a titularidade antes de pagar · {checked.recipient.legal_name} · Pix {checked.recipient.pix}</p>}
 {checked?.id===r.invoice&&Date.parse(r.due_at)<=Date.now()&&<button className="ml-4" onClick={()=>{const reference=prompt('Após conferir a fatura no Stripe e pagar via Pix, informe o EndToEndId');if(reference)run('settle',{id:r.invoice,reference})}}>Registrar Pix feito</button>}</>}
 </div>)}
 </section>)}
 </fieldset>
 </div>
}
