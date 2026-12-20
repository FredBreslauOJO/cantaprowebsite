'use client'
import {useEffect,useState} from 'react'
import {createClient} from '@supabase/supabase-js'
import {ShieldCheck,ArrowUpRight} from 'lucide-react'
import Panel from './Panel'
import {useCopy} from '@/components/Locale'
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
 const {t}=useCopy()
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
   warn(/rate limit|too many/i.test(msg)?t("Muitas tentativas. Aguarde alguns minutos.","Too many attempts. Wait a few minutes.","Demasiados intentos. Espera unos minutos."):
    /invalid login/i.test(msg)?t("E-mail ou senha incorretos. Confira os dados ou recupere sua senha.","Incorrect email or password. Try again or reset your password.","Correo o contraseña incorrectos. Inténtalo de nuevo o recupera tu contraseña."):
    /email not confirmed/i.test(msg)?t("Confirme seu e-mail antes de entrar.","Confirm your email first.","Primero confirma tu correo."):
    /registered/i.test(msg)?t("Já tem conta? Entre com a senha do app.","Already registered? Use your app password.","¿Ya tienes cuenta? Usa la contraseña de la app."):
    step==='verify'?t("Confira o código atual do autenticador e tente novamente.","Check the current code and try again.","Comprueba el código actual e inténtalo de nuevo."):
    t("Não foi possível concluir. Confira os dados e sua conexão. Se persistir, fale com o suporte.","Check your details and connection. If the issue persists, contact support.","Revisa tus datos y la conexión. Si el problema continúa, contacta con soporte."))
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
 const label={login:t("Entrar","Sign in","Entrar"),register:t("Criar conta","Create account","Crear cuenta"),forgot:t("Enviar link de recuperação","Send reset link","Enviar enlace de recuperación"),reset:t("Salvar nova senha","Save new password","Guardar nueva contraseña"),verify:t("Confirmar código","Verify code","Confirmar código"),enroll:t("Configurar autenticador","Set up authenticator","Configurar autenticador")}[step]
 return <div className={'portal '+(step==='panel'?'wide':'')}>
 <div className="cp-top"><a href="/parceiros">{t("CANTA.PRO / PARCEIROS","CANTA.PRO / PARTNERS","CANTA.PRO / SOCIOS")}</a>
 {user&&<button disabled={busy} onClick={()=>run(logout)}>{t("Sair","Sign out","Salir")}</button>}</div>
 {error&&<p role="alert">{error}</p>}
 {step==='panel'?<Panel key={user.id} client={client} user={user} initialCode={alias}/>:<div className="cp-duo">
 <div className="cp-hero"><div><strong>{t("PROGRAMA DE PARCEIROS","PARTNER PROGRAM","PROGRAMA DE SOCIOS")}</strong>
 <h1>{t("Seu som.","Your sound.","Tu sonido.")}<br/>{t("Seu código.","Your code.","Tu código.")}</h1>
 <p>{t('Indique o CantaPro e receba as duas primeiras mensalidades pagas por cada pessoa indicada.','Refer a friend and earn their first two paid monthly subscription fees.','Recomienda CantaPro y recibe las dos primeras mensualidades pagadas por cada persona referida.')}</p><p className="mt-5">{t('Programa para parceiros no Brasil. Pagamento via Pix em reais.','For partners in Brazil. Payouts in Brazilian reais (BRL) via Pix.','Para socios en Brasil. Pagos en reales brasileños (BRL) por Pix.')}</p></div>

 </div>
 <section className="cp-card">
 {step==='start'&&<p role="status">{t("Abrindo portal…","Loading…","Cargando…")}</p>}
 {step==='offline'&&<><p>{t("Conexão indisponível ou link expirado.","Connection unavailable or link expired.","Conexión no disponible o enlace caducado.")}</p><button className="cp-action" onClick={()=>location.assign('/parceiros')}>{t("Voltar ao login","Back to sign in","Volver al inicio de sesión")}</button></>}
 {step==='sent'&&<><h2>{t("Confira o e-mail","Check your email","Revisa tu correo")}</h2><p>{t("Se o endereço estiver elegível, você receberá um link. Confira também o spam. Já usa o app? Entre com a mesma senha.","If eligible, you will receive a link. Check your spam folder. Already using the app? Sign in with the same password.","Si corresponde, recibirás un enlace. Revisa el correo no deseado. Si ya usas la app, entra con la misma contraseña.")}</p><button className="cp-action" onClick={()=>move('login')}>{t("Voltar ao login","Back to sign in","Volver al inicio de sesión")}</button></>}
 {label&&<form key={step} onSubmit={submit}><fieldset disabled={busy}>
 {auth&&<div className="cp-tabs">{['login','register'].map(k=><button type="button" key={k} aria-pressed={step===k} onClick={()=>move(k)}>{k==='login'?t("Entrar","Sign in","Entrar"):t("Criar conta","Create account","Crear cuenta")}</button>)}</div>}
 <h2>{{login:t("Acesse seu painel","Access your dashboard","Accede a tu panel"),register:t("Comece por aqui","Get started","Empieza aquí"),forgot:t("Recuperar senha","Reset password","Recuperar contraseña"),reset:t("Defina uma nova senha","Choose a new password","Elige una contraseña nueva"),enroll:t("Proteja sua conta","Protect your account","Protege tu cuenta"),verify:t("Confirme sua identidade","Verify your identity","Confirma tu identidad")}[step]}</h2>
 {auth&&step!=='forgot'&&<p>{t("Se já usa o CantaPro, entre com o mesmo e-mail e senha do app.","Already use CantaPro? Sign in with your app email and password.","Si ya usas CantaPro, entra con el correo y la contraseña de la app.")}</p>}
 {step==='register'&&<label>{t("Seu código sugerido","Suggested code","Código sugerido")}<input name="alias" value={alias} required pattern="[a-zA-Z][a-zA-Z0-9]{3,19}" maxLength={20} onChange={e=>choose(e.target.value)} /><small>{t("Use de 4 a 20 letras ou números, começando com uma letra. Exemplo: MHMetal. A reserva ocorre ao enviar os dados da parceria.","Use 4 to 20 letters or numbers, starting with a letter. Example: MHMetal. Reserved when you submit your partner application.","Usa de 4 a 20 letras o números y empieza con una letra. Ejemplo: MHMetal. Se reserva al enviar la solicitud.")}</small></label>}
 {auth&&<label>{t("E-mail","Email","Correo electrónico")}<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>}
 {['login','register','reset'].includes(step)&&<label>{t("Senha","Password","Contraseña")}<input name="password" type="password" autoComplete={step==='login'?'current-password':'new-password'} required minLength={step==='login'?1:10}/>{step!=='login'&&<small>{t("Use pelo menos 10 caracteres.","Use at least 10 characters.","Usa al menos 10 caracteres.")}</small>}</label>}
 {step==='login'&&<button type="button" onClick={()=>move('forgot')}>{t("Esqueci minha senha","Forgot password?","Olvidé mi contraseña")}</button>}
 {step==='enroll'&&<p>{t("Para acessar comissões e dados Pix, vincule um app autenticador, como Google Authenticator ou 1Password. A confirmação em duas etapas é obrigatória no portal.","Link an authenticator app to access commissions and Pix details. Two-step verification is required.","Vincula una app de autenticación para acceder a las comisiones y los datos Pix. La verificación en dos pasos es obligatoria.")}</p>}
 {step==='verify'&&<>{factor?.totp?<><p>{t("Escaneie o QR no autenticador e digite o código de seis dígitos. Guarde uma cópia segura no seu gerenciador de senhas.","Scan the QR code in your authenticator and enter the six digits. Keep a secure backup in your password manager.","Escanea el QR con tu autenticador e introduce los seis dígitos. Guarda una copia segura en tu gestor de contraseñas.")}</p>
 <img className="mx-auto" width="196" height="196" alt="QR para configurar o autenticador" src={factor.totp.qr_code}/>
 <details><summary>{t("Estou no celular","Using a phone?","Estoy en el móvil")}</summary><p>{t("Adicione uma chave manual no autenticador. Não compartilhe este segredo.","Enter this key manually in your authenticator. Never share it.","Introduce esta clave en el autenticador. No la compartas.")}</p><code className="break-all">{factor.totp.secret}</code></details></>:<p>{t("Digite o código do seu aplicativo autenticador.","Enter the code from your authenticator.","Introduce el código de tu autenticador.")}</p>}
 <label>{t("Código de segurança","Security code","Código de seguridad")}<input name="otp" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required/></label></>}
 <button className="cp-action" type="submit">{busy?t("Aguarde…","Please wait…","Espera…"):label}<ArrowUpRight size={18}/></button>
 <small className="flex gap-2"><ShieldCheck size={18}/> {t("Acesso com autenticação em duas etapas","Two-step verification","Verificación en dos pasos")}</small>
 </fieldset></form>}
 <a href="mailto:app@canta.pro">{t("Precisa de ajuda?","Need help?","¿Necesitas ayuda?")} app@canta.pro</a></section></div>}
 <details className="cp-rules"><summary>{t("Termos da parceria e pagamentos","Partnership terms and payments (Portuguese)","Condiciones y pagos (en portugués)")}</summary><p className="whitespace-pre-line">{terms}</p></details>
 </div>
}
