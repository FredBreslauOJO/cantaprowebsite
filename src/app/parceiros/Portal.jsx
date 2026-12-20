'use client'
import {useEffect,useState} from 'react'
import {createClient} from '@supabase/supabase-js'
import {ShieldCheck,ArrowUpRight} from 'lucide-react'
import Panel from './Panel'
import Help from './Atendimento'
import {terms} from './terms'
const url='https://www.canta.pro/parceiros'
let connection
function connect(){
 return connection??=fetch('https://app.canta.pro/api/partners',{cache:'no-store',signal:AbortSignal.timeout(12000)}).then(async r=>{
  if(!r.ok)throw Error()
  const config=await r.json()
  return createClient(config.url,config.key,{auth:{storage:sessionStorage,storageKey:'cp-portal-v1',flowType:'implicit'}})
 })
}
const checked=({data,error})=>{if(error)throw error;return data}
function suggestion(){
 const words=['Riff','Palco','Voz','Solo','Rock','Som','Banda']
 const nums=crypto.getRandomValues(new Uint32Array(2))
 return words[nums[0]%words.length]+(10000+nums[1]%90000)
}
export default function Portal(){
 const [step,go]=useState('start'),[busy,wait]=useState(false),[error,warn]=useState('')
 const [client,setClient]=useState(null),[user,setUser]=useState(null),[factor,setFactor]=useState(null)
 const [alias,choose]=useState(''),[email,setEmail]=useState('')
 const move=next=>{warn('');go(next)}
 async function identify(c){
  const session=checked(await c.auth.getSession()).session
  if(!session){setUser(null);move('login');return}
  const account=checked(await c.auth.getUser()).user
  setUser(account)
  const totp=account.factors?.find(f=>f.factor_type==='totp'&&f.status==='verified')
  if(!totp){setFactor(null);move('enroll');return}
  if(checked(await c.auth.mfa.getAuthenticatorAssuranceLevel()).currentLevel==='aal2'){
   setFactor(null);move(sessionStorage.cpReset?'reset':'panel');return
  }
  setFactor(totp);move('verify')
 }
 useEffect(()=>{
  let live=true,sub
  if(location.hash.includes('type=recovery'))sessionStorage.cpReset='yes'
  const code=localStorage.cpChoice||suggestion()
  choose(code)
  connect().then(async c=>{
   if(!live)return
   setClient(c)
   sub=c.auth.onAuthStateChange(event=>{
    if(event==='SIGNED_OUT'){setUser(null);setFactor(null);go('login')}
    if(event==='PASSWORD_RECOVERY')sessionStorage.cpReset='yes'
   }).data.subscription
   await identify(c)
  }).catch(()=>{if(live)go('offline')})
  return()=>{live=false;sub?.unsubscribe()}
 },[])
 async function run(fn){
  if(busy)return
  wait(true);warn('')
  try{await fn()}catch(e){
   const msg=String(e?.message)
   warn(/rate limit|too many/i.test(msg)?'Muitas tentativas. Aguarde alguns minutos.':
    /invalid login/i.test(msg)?'E-mail ou senha incorretos. Confira os dados ou recupere sua senha.':
    /email not confirmed/i.test(msg)?'Confirme seu e-mail antes de entrar.':
    /registered/i.test(msg)?'Já tem conta? Entre com a senha do app.':
    step==='verify'?'Confira o código atual do autenticador e tente novamente.':
    'Não foi possível concluir. Confira os dados e sua conexão. Se persistir, fale com o suporte.')
  }finally{wait(false)}
 }
 async function logout(){
  sessionStorage.removeItem('cpReset');localStorage.removeItem('cpChoice')
  checked(await client.auth.signOut({scope:'local'}));setFactor(null);setUser(null);choose(suggestion());move('login')
 }
 async function enroll(){
  const list=checked(await client.auth.mfa.listFactors())
  if(list.totp.length)return identify(client)
  for(const f of list.all.filter(f=>f.status==='unverified'&&f.friendly_name==='CantaPro Parceiros')){
   checked(await client.auth.mfa.unenroll({factorId:f.id}))
  }
  const f=checked(await client.auth.mfa.enroll({factorType:'totp',issuer:'CantaPro',friendlyName:'CantaPro Parceiros'}))
  setFactor(f);move('verify')
 }
 async function submit(e){
  e.preventDefault()
  const form=new FormData(e.currentTarget),password=form.get('password')
  await run(async()=>{
   if(step==='register'){
    localStorage.cpChoice=alias
    const result=checked(await client.auth.signUp({email:email.trim(),password,options:{emailRedirectTo:url}}))
    if(!result.session){move('sent');return}
   }else if(step==='login'){
    checked(await client.auth.signInWithPassword({email:email.trim(),password}))
   }else if(step==='forgot'){
    checked(await client.auth.resetPasswordForEmail(email.trim(),{redirectTo:url}))
    move('sent');return
   }else if(step==='reset'){
    checked(await client.auth.updateUser({password}))
    sessionStorage.removeItem('cpReset')
   }else if(step==='verify'){
    checked(await client.auth.mfa.challengeAndVerify({factorId:factor.id,code:String(form.get('otp')).trim()}))
    setFactor(null)
   }else if(step==='enroll'){await enroll();return}
   await identify(client)
  })
 }
 const auth=['login','register','forgot'].includes(step)
 const label={login:'Entrar',register:'Criar conta',forgot:'Enviar link de recuperação',reset:'Salvar nova senha',verify:'Confirmar código',enroll:'Configurar autenticador'}[step]
 return <div className={'portal '+(step==='panel'?'wide':'')}>
 <div className="cp-top"><a href="/parceiros">CANTA.PRO / PARCEIROS</a>
 {user&&<button disabled={busy} onClick={()=>run(logout)}>Sair</button>}</div>
 {error&&<p role="alert">{error}</p>}
 {step==='panel'?<Panel key={user.id} client={client} user={user} initialCode={alias}/>:<div className="cp-duo">
 <div className="cp-hero"><div><strong>PROGRAMA DE PARCEIROS</strong>
 <h1>Seu som.<br/>Seu código.</h1>
 <p>Indique o CantaPro e receba o valor integral das duas primeiras mensalidades pagas em reais por cada pessoa indicada.</p></div>
 <aside><b>R$ 11,98</b><p>por indicação com duas mensalidades de R$ 5,99. Se houver só um pagamento, você recebe R$ 5,99.</p></aside>
 </div>
 <section className="cp-card">
 {step==='start'&&<p role="status">Abrindo portal…</p>}
 {step==='offline'&&<><p>Conexão indisponível ou link expirado.</p><button className="cp-action" onClick={()=>location.assign('/parceiros')}>Voltar ao login</button></>}
 {step==='sent'&&<><h2>Confira o e-mail</h2><p>Se o endereço estiver elegível, você receberá um link. Confira também o spam. Já usa o app? Entre com a mesma senha.</p><button className="cp-action" onClick={()=>move('login')}>Voltar ao login</button></>}
 {label&&<form key={step} onSubmit={submit}><fieldset disabled={busy}>
 {auth&&<div className="cp-tabs">{['login','register'].map(k=><button type="button" key={k} aria-pressed={step===k} onClick={()=>move(k)}>{k==='login'?'Entrar':'Criar conta'}</button>)}</div>}
 <h2>{{login:'Acesse seu painel',register:'Comece por aqui',forgot:'Recuperar senha',reset:'Defina uma nova senha',enroll:'Proteja sua conta',verify:'Confirme sua identidade'}[step]}</h2>
 {auth&&step!=='forgot'&&<p>Se já usa o CantaPro, entre com o mesmo e-mail e senha do app.</p>}
 {step==='register'&&<label>Seu código sugerido<input name="alias" value={alias} required pattern="[a-zA-Z][a-zA-Z0-9]{3,19}" maxLength={20} onChange={e=>choose(e.target.value)} /><small>Use de 4 a 20 letras ou números, começando com uma letra. Exemplo: MHMetal. A reserva ocorre ao enviar os dados da parceria.</small></label>}
 {auth&&<label>E-mail<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>}
 {['login','register','reset'].includes(step)&&<label>Senha<input name="password" type="password" autoComplete={step==='login'?'current-password':'new-password'} required minLength={step==='login'?1:10}/>{step!=='login'&&<small>Use pelo menos 10 caracteres.</small>}</label>}
 {step==='login'&&<button type="button" onClick={()=>move('forgot')}>Esqueci minha senha</button>}
 {step==='enroll'&&<p>Para acessar comissões e dados Pix, vincule um app autenticador, como Google Authenticator ou 1Password. A confirmação em duas etapas é obrigatória no portal.</p>}
 {step==='verify'&&<>{factor?.totp?<><p>Escaneie o QR no autenticador e digite o código de seis dígitos. Guarde uma cópia segura no seu gerenciador de senhas.</p>
 <img className="mx-auto" width="196" height="196" alt="QR para configurar o autenticador" src={factor.totp.qr_code}/>
 <details><summary>Estou no celular</summary><p>Adicione uma chave manual no autenticador. Não compartilhe este segredo.</p><code className="break-all">{factor.totp.secret}</code></details></>:<p>Digite o código do seu aplicativo autenticador.</p>}
 <label>Código de segurança<input name="otp" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required/></label></>}
 <button className="cp-action" type="submit">{busy?'Aguarde…':label}<ArrowUpRight size={18}/></button>
 <small className="flex gap-2"><ShieldCheck size={18}/> Acesso com autenticação em duas etapas</small>
 </fieldset></form>}
 <Help/></section></div>}
 <details className="cp-rules"><summary>Termos da parceria e pagamentos</summary><p className="whitespace-pre-line">{terms}</p></details>
 </div>
}
