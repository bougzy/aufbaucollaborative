"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import AnimateOnScroll from "../../components/AnimateOnScroll";
import { ArrowRight, ArrowLeft } from "lucide-react";
const S = {
  gold:"#C9A84C",bg:"#0A0A0C",bgSurface:"#07070A",bgCard:"rgba(16,16,22,0.8)",
  textPrimary:"#F5F0E8",textSecondary:"#9A9490",textMuted:"#5A5652",
  border:"1px solid rgba(255,255,255,0.06)",
  display:{fontFamily:'"Cormorant Garamond", serif'} as React.CSSProperties,
  condensed:{fontFamily:'"Barlow Condensed", sans-serif'} as React.CSSProperties,
  body:{fontFamily:'"Barlow", sans-serif'} as React.CSSProperties,
  goldGrad:{background:"linear-gradient(135deg,#E8C97A,#C9A84C)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"} as React.CSSProperties,
};
const projects = [
  {id:1,title:"Skeletal Rise",cat:"Commercial Architecture",year:"2023",desc:"A striking multi-floor commercial structure featuring exposed concrete framework and bold geometric language. This project demonstrates our ability to transform structural necessity into architectural beauty.",img:"/images/mathias-reding-BhctH6b8hdA-unsplash.jpg",tags:["Commercial","Concrete","Port Harcourt"],featured:true},
  {id:2,title:"Towers in the Mist",cat:"High-Rise Design",year:"2022",desc:"Concept design for a mixed-use high-rise development. The design uses a dramatic vertical emphasis with setbacks that create usable outdoor terraces at every level, blurring the boundary between interior and sky.",img:"/images/pexels-aleksandar-pasaric-1437493.jpg",tags:["High-Rise","Mixed-Use","Concept"],featured:true},
  {id:3,title:"Urban Framework",cat:"Residential Complex",year:"2023",desc:"A modern residential building concept that prioritizes natural ventilation, communal outdoor spaces, and a strong visual identity through articulated facades and warm material choices.",img:"/images/auff.jpeg",tags:["Residential","Urban","Sustainable"],featured:false},
  {id:4,title:"Grid & Light",cat:"Office Architecture",year:"2024",desc:"An office building design exploring the tension between the rigid structural grid and dynamic light patterns. The exposed concrete columns frame views of the sky and city.",img:"/images/pexels-pixabay-7931.jpg",tags:["Office","Industrial","Light Study"],featured:false},
];
export default function DesignPage() {
  return (
    <main style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:S.bg}}>
      <Navbar />
      <section style={{position:"relative",height:"65vh",display:"flex",alignItems:"flex-end",paddingBottom:80,overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0}}>
          <Image src="/images/pexels-aleksandar-pasaric-1437493.jpg" alt="Design Projects" fill style={{objectFit:"cover"}} priority />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(10,10,12,0.45),rgba(10,10,12,0.65),#0A0A0C)"}} />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to right,rgba(10,10,12,0.88),rgba(10,10,12,0.3),transparent)"}} />
        </div>
        <div style={{position:"relative",zIndex:10,maxWidth:1280,margin:"0 auto",padding:"0 2rem",width:"100%"}}>
          <Link href="/projects" style={{...S.condensed,display:"inline-flex",alignItems:"center",gap:6,fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",color:S.textMuted,textDecoration:"none",marginBottom:24,transition:"color 0.2s"}}
            onMouseEnter={e=>(e.currentTarget.style.color=S.gold)} onMouseLeave={e=>(e.currentTarget.style.color=S.textMuted)}>
            <ArrowLeft size={12} /> Back to Projects
          </Link>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
            <span style={{width:32,height:1,background:S.gold,display:"block"}} />
            <span style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase",color:S.gold}}>Architecture & Design</span>
          </div>
          <h1 style={{...S.display,fontWeight:300,lineHeight:1.1,fontSize:"clamp(2.5rem,6vw,5rem)"}}>
            <span style={{color:S.textPrimary}}>Design </span>
            <span style={{fontStyle:"italic",...S.goldGrad}}>Projects</span>
          </h1>
          <p style={{...S.body,color:S.textSecondary,marginTop:16,maxWidth:520,fontSize:14,lineHeight:1.8}}>Our architectural design portfolio — concepts, completed designs, and work in progress across residential and commercial sectors.</p>
        </div>
      </section>

      {/* FEATURED */}
      <section style={{padding:"88px 0"}}>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"0 2rem"}}>
          <AnimateOnScroll>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:60}}>
              <span style={{width:32,height:1,background:S.gold,display:"block"}} />
              <span style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase",color:S.gold}}>Featured</span>
            </div>
          </AnimateOnScroll>
          <div style={{display:"flex",flexDirection:"column",gap:80}}>
            {projects.filter(p=>p.featured).map((p,i)=>(
              <AnimateOnScroll key={p.id} delay={i*100}>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3rem",alignItems:"center",direction:i%2===1?"rtl":"ltr"}} className="two-col feat-row">
                  <div style={{position:"relative",height:460,borderRadius:14,overflow:"hidden",border:S.border,direction:"ltr"}}>
                    <Image src={p.img} alt={p.title} fill style={{objectFit:"cover",transition:"transform 0.7s"}} className="feat-img" />
                    <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(10,10,12,0.5),transparent)"}} />
                    <span style={{position:"absolute",top:16,left:16,...S.condensed,fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",padding:"6px 14px",borderRadius:6,background:"rgba(10,10,12,0.85)",backdropFilter:"blur(10px)",border:"1px solid rgba(201,168,76,0.25)",color:S.gold}}>{p.year}</span>
                  </div>
                  <div style={{padding:"0 8px",direction:"ltr"}}>
                    <p style={{...S.condensed,fontSize:11,letterSpacing:"0.3em",textTransform:"uppercase",color:S.gold,marginBottom:16}}>{p.cat}</p>
                    <h2 style={{...S.display,fontWeight:300,fontSize:"clamp(2rem,3.5vw,3rem)",color:S.textPrimary,marginBottom:20}}>{p.title}</h2>
                    <p style={{...S.body,fontSize:14,color:S.textSecondary,lineHeight:1.8,marginBottom:24}}>{p.desc}</p>
                    <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                      {p.tags.map(t=>(
                        <span key={t} style={{...S.condensed,fontSize:10,letterSpacing:"0.18em",textTransform:"uppercase",padding:"5px 12px",borderRadius:6,background:"rgba(201,168,76,0.07)",border:"1px solid rgba(201,168,76,0.15)",color:S.textMuted}}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* GRID */}
      <section style={{background:S.bgSurface,padding:"80px 0"}}>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"0 2rem"}}>
          <AnimateOnScroll>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:48}}>
              <span style={{width:32,height:1,background:S.gold,display:"block"}} />
              <span style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase",color:S.gold}}>More Projects</span>
            </div>
          </AnimateOnScroll>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"}} className="two-col">
            {projects.filter(p=>!p.featured).map((p,i)=>(
              <AnimateOnScroll key={p.id} delay={i*150}>
                <div style={{overflow:"hidden",borderRadius:14,background:S.bgCard,border:S.border}} className="grid-card">
                  <div style={{position:"relative",height:240,overflow:"hidden"}}>
                    <Image src={p.img} alt={p.title} fill style={{objectFit:"cover",opacity:0.65,transition:"opacity 0.4s,transform 0.6s"}} className="grid-img" />
                    <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,transparent,rgba(10,10,12,0.75))"}} />
                  </div>
                  <div style={{padding:28}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                      <p style={{...S.condensed,fontSize:10,letterSpacing:"0.28em",textTransform:"uppercase",color:S.gold}}>{p.cat}</p>
                      <span style={{...S.condensed,fontSize:11,color:S.textMuted}}>{p.year}</span>
                    </div>
                    <h3 style={{...S.display,fontWeight:300,fontSize:24,color:S.textPrimary,marginBottom:12}}>{p.title}</h3>
                    <p style={{...S.body,fontSize:13,color:S.textMuted,lineHeight:1.75,marginBottom:16}}>{p.desc.substring(0,130)}...</p>
                    <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                      {p.tags.map(t=>(
                        <span key={t} style={{...S.condensed,fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase",padding:"4px 10px",borderRadius:5,background:"rgba(201,168,76,0.06)",border:"1px solid rgba(201,168,76,0.12)",color:S.textMuted}}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section style={{padding:"72px 0",textAlign:"center"}}>
        <div style={{maxWidth:900,margin:"0 auto",padding:"0 2rem"}}>
          <AnimateOnScroll>
            <h2 style={{...S.display,fontWeight:300,fontSize:"clamp(1.8rem,3vw,2.6rem)",color:S.textPrimary,marginBottom:16}}>Have a Design Project in Mind?</h2>
            <p style={{...S.body,fontSize:14,color:S.textSecondary,marginBottom:36,lineHeight:1.8}}>Our architecture team is ready to translate your vision into stunning design.</p>
            <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:16}}>
              <Link href="/contact" className="btn-gold" style={{gap:8,padding:"14px 32px",fontSize:12,borderRadius:4}}>Start a Design Project <ArrowRight size={15} /></Link>
              <Link href="/projects/construction" className="btn-ghost" style={{gap:8,padding:"14px 32px",fontSize:12,borderRadius:4}}>View Construction <ArrowRight size={13} /></Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
      <Footer />
      <style>{`
        @media(max-width:900px){.two-col{grid-template-columns:1fr !important;}.feat-row{direction:ltr !important;}}
        .feat-img:hover{transform:scale(1.05);}
        .grid-card:hover .grid-img{opacity:0.88 !important;transform:scale(1.05);}
      `}</style>
    </main>
  );
}
