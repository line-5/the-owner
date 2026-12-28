const Owner=(()=>{
 const el=id=>document.getElementById(id),status=el('accountStatus'),btn=el('accountButton'),dialog=el('accountDialog'),form=el('accountForm'),note=el('authNote')
 const {url,publishableKey}=window.ownerConfig||{}
 const configured=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)&&/^sb_publishable_[\w-]+$/.test(publishableKey)
 let db,user,revision=0,pending=null,writing=false,blocked=false,last='',guestKey
 const show=m=>status.textContent=(user?'내 계정 · ':'')+m
 function guest(){try{return JSON.parse(localStorage.getItem(guestKey))}catch{return null}}
 async function flush(){
  if(writing||blocked||!pending)return
  writing=true
  try{
   while(pending){
    const snapshot=pending
    const row={career:JSON.parse(snapshot),revision:revision+1}
    const table=db.from('owner_saves')
    const q=revision?table.update(row).eq('user_id',user.id).eq('revision',revision):table.insert({...row,user_id:user.id})
    const {data,error}=await q.select('revision').maybeSingle()
    if(error && error.code!=='23505')throw error
    if(!data){blocked=true;show('저장 충돌 · 다른 창의 기록을 확인한 뒤 새로고침하세요');return}
    revision=data.revision
    if(pending===snapshot)pending=null
   }
   show('클라우드 저장 완료')
  }catch{show('저장 실패 · 연결 후 재시도');btn.textContent='저장 재시도'}
  finally{writing=false;if(!pending)btn.textContent='로그아웃'}
 }
 function save(state,key){
  const raw=JSON.stringify(state)
  if(!user){try{localStorage.setItem(key,raw);return '이 브라우저에 저장됨'}catch{return '저장 불가'}}
  if(raw!==last&&!blocked){last=pending=raw;show('저장 중…');flush()}
  return '계정 저장 · 상단 상태 확인'
 }
 async function logout(){
  if(pending&&!blocked){await flush();return}
  if(blocked&&!confirm('이 창의 미저장 변경을 버리고 로그아웃할까요?'))return
  const {error}=await db.auth.signOut({scope:'local'})
  if(error)return show('로그아웃 실패 · 연결 확인')
  pending=null;location.reload()
 }
 const google=el('googleLogin')
 if(google)google.onclick=async()=>{
  const controls=form.querySelectorAll('button')
  controls.forEach(b=>b.disabled=true)
  note.textContent='Google 로그인으로 이동 중…'
  try{
   const {data,error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname.replace(/index\.html$/,''),skipBrowserRedirect:true,queryParams:{prompt:'select_account'}}})
   if(error||new URL(data.url).origin!==url)throw Error()
   location.assign(data.url)
  }catch{note.textContent='Google 로그인에 연결하지 못했습니다. 다시 시도해 주세요.'}
  finally{controls.forEach(b=>b.disabled=false)}
 }
 form.onsubmit=async e=>{
  e.preventDefault()
  const signup=e.submitter?.value==='signup',email=el('mailInput').value.trim(),password=el('passInput').value
  if(signup&&password.length<8){note.textContent='비밀번호를 8자 이상으로 입력하세요.';return}
  note.textContent='처리 중…'
  const buttons=form.querySelectorAll('button')
  buttons.forEach(b=>b.disabled=true)
  try{
   const {data,error}=signup?await db.auth.signUp({email,password,options:{emailRedirectTo:location.origin+location.pathname}}):await db.auth.signInWithPassword({email,password})
   if(error)throw error
   el('passInput').value=''
   if(data.session)location.reload()
   else note.textContent='인증 메일을 확인한 뒤 로그인하세요. 스팸함도 확인해 주세요.'
  }catch{note.textContent=signup?'가입 실패 · 이메일, 비밀번호 조건과 발송 제한을 확인하세요.':'로그인 실패 · 이메일, 비밀번호와 메일 인증을 확인하세요.'}
  finally{buttons.forEach(b=>b.disabled=false)}
 }
 window.addEventListener('beforeunload',e=>{if(pending){e.preventDefault();e.returnValue=true}})
 async function start(key){
  guestKey=key
  btn.onclick=()=>dialog.showModal()
  if(!configured){
   btn.onclick=()=>alert('아직 계정 서버가 연결되지 않았습니다. 지금은 비회원으로 플레이할 수 있습니다.')
   btn.textContent='로그인 준비 중'
   return guest()
  }
  btn.disabled=true
  show('계정 확인 중…')
  try{
   const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm')
   db=createClient(url,publishableKey,{auth:{storageKey:'owner-'+location.pathname+'-'+new URL(url).hostname}})
   const {data,error}=await db.auth.getSession()
   if(error)throw error
   user=data.session?.user
   if(!user){
    const failed=[location.search,location.hash].some(v=>new URLSearchParams((v||'').slice(1)).has('error'))
    if(failed){history.replaceState(null,'',location.pathname);note.textContent='로그인이 취소되었거나 인증에 실패했습니다. 다시 시도해 주세요.';dialog.showModal()}
    show('비회원 · 이 브라우저에 저장');btn.disabled=false;return guest()}
   btn.textContent='로그아웃';btn.onclick=logout;btn.disabled=false
   const result=await db.from('owner_saves').select('career,revision').eq('user_id',user.id).maybeSingle()
   if(result.error)throw result.error
   if(result.data){
    revision=result.data.revision;last=JSON.stringify(result.data.career)
    show('클라우드 기록 불러옴');return result.data.career
   }
   show('새 구단을 만들어 주세요')
   const old=guest()
   if(old&&confirm('이 브라우저의 비회원 구단을 내 계정으로 복사할까요? 취소하면 새 구단으로 시작합니다.'))return old
   return null
  }catch{
   show('계정 연결 실패 · 기록 보호를 위해 실행을 중지했습니다.')
   btn.disabled=false;btn.textContent='다시 연결';btn.onclick=()=>location.reload()
   if(user){const out=document.createElement('button');out.textContent='로그아웃';out.onclick=logout;btn.after(out)}
   return new Promise(()=>{})
  }
 }
 // Announce upgrades without forcing users off a live match or discarding pending saves.
 const build=Number(document.querySelector('meta[name=owner-release]')?.content)
 let polling=false,lastPoll=0
 async function checkVersion(force=false){
  if(!build||location.protocol==='file:'||polling||document.hidden||(!force&&Date.now()-lastPoll<60000))return
  polling=true;lastPoll=Date.now()
  try{
   let url=new URL('./index.html',location.href)
   url.searchParams.set('check',String(Math.floor(Date.now()/60000)))
   const response=await fetch(url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'})
   if(!response.ok)return
   const remote=Number((await response.text()).match(/<meta name="owner-release" content="(\d+)"/)?.[1])
   if(remote>build&&!el('ownerUpdate')){
    const button=document.createElement('button');button.id='ownerUpdate';button.className='active';button.textContent='업데이트 적용'
    button.onclick=async()=>{
     if(pending&&!blocked)await flush()
     if(pending||writing||blocked){show('저장 상태를 확인한 뒤 업데이트하세요.');return}
     let next=new URL(location.pathname,location.origin);next.searchParams.set('v',remote)
     location.replace(next.href)
    }
    btn.after(button)
   }
  }catch{}finally{polling=false}
 }
 if(build&&location.protocol!=='file:'){
  addEventListener('pageshow',()=>checkVersion(true))
  document.addEventListener('visibilitychange',()=>checkVersion())
  setInterval(()=>checkVersion(),180000)
 }
 return {start,save}
})()
