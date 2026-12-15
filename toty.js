(function(){
const _tc=packAnim;
packAnim=function(f){
 const r=_tc(f);
 try{const p=st.pc,pk=$("#pk");if(p&&p.ev==="toty"&&pk){pk.classList.add("toty");pk.style.setProperty("--yr",'"'+new Date().getFullYear()+'"')}}catch(e){}
 return r;
};
})();
