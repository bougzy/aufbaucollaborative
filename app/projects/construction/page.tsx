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
  {id:1,title:"Scaffold & Steel",cat:"High-Rise Construction",year:"2024",desc:"A multi-storey residential tower currently under construction in Port Harcourt. Complex scaffolding systems, reinforced concrete structures, and meticulous safety protocols throughout.",img:"/images/nupo-deyon-daniel-86Q0tcIMLXY-unsplash.jpg",tags:["Residential","High-Rise","Ongoing"],featured:true},
  {id:2,title:"Ground Works",cat:"Civil Engineering",year:"2023",desc:"Large-scale earthworks and site preparation for a commercial development. Heavy machinery including excavators and loaders deployed to prepare the site and lay foundational groundworks.",img:"/images/pexels-anamul-rezwan-1078884.jpg",tags:["Civil Works","Earthworks","Commercial"],featured:true},
  {id:3,title:"Concrete Framework",cat:"Structural Construction",year:"2023",desc:"Reinforced concrete framing for a mid-rise office building. Precise scheduling of concrete pours, quality control testing, and coordination between structural and MEP trades.",img:"/images/mathias-reding-BhctH6b8hdA-unsplash.jpg",tags:["Office","Structural","Concrete"],featured:false},
  {id:4,title:"Site Operations",cat:"Construction Management",year:"2022",desc:"Full construction management of a mixed-use development, overseeing multiple subcontractors, material deliveries, and quality inspections across a fast-tracked programme.",img:"/images/ricardo-gomez-angel-7bzbyafVTYg-unsplash.jpg",tags:["Mixed-Use","Management","Port Harcourt"],featured:false},
  {id:5,title:"Precision Fit-Out",cat:"Interior Construction",year:"2024",desc:"Interior fit-out works for a commercial space in Port Harcourt. Scope included flooring, joinery, M&E installations, and finishing works to a high specification.",img:"/images/pexels-bidvine-1249611.jpg",tags:["Interior","Fit-Out","Commercial"],featured:false},
  {id:6,title:"Slab & Column Works",cat:"Structural Engineering",year:"2023",desc:"Precision concrete slab and column construction for a multi-storey structure. Yellow shoring props and timber soffit boards specified to support fresh concrete during curing.",img:"/images/pexels-pixabay-7931.jpg",tags:["Structural","Concrete","Residential"],featured:false},
  {id:7,title:"Reinforcement Works",cat:"Structural Construction",year:"2022",desc:"Steel reinforcement bar tying and placement for a reinforced concrete building. Managed rebar schedule, cut and bend operations, and final placement inspections.",img:"/images/ivan-henao-04rZ7R1fKhY-unsplash.jpg",tags:["Structural","Rebar","Building"],featured:false},
  {id:8,title:"Haulage & Logistics",cat:"Construction Logistics",year:"2022",desc:"Managing on-site logistics and material haulage for a large residential development. Heavy plant including Volvo wheel loaders deployed to maintain materials flow and site cleanliness.",img:"/images/zac-edmonds-N1LBcqLP9ec-unsplash.jpg",tags:["Logistics","Plant","Residential"],featured:false},
];
export default function ConstructionPage() {
  return (
    <main style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:S.bg}}>
      <Navbar />
      <section style={{position:"relative",height:"65vh",display:"flex",alignItems:"flex-end",paddingBottom:80,overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0}}>
          <Image src="/images/nupo-deyon-daniel-86Q0tcIMLXY-unsplash.jpg" alt="Construction Projects" fill style={{objectFit:"cover"}} priority />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(10,10,12,0.4),rgba(10,10,12,0.65),#0A0A0C)"}} />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to right,rgba(10,10,12,0.88),rgba(10,10,12,0.3),transparent)"}} />
        </div>
        <div style={{position:"relative",zIndex:10,maxWidth:1280,margin:"0 auto",padding:"0 2rem",width:"100%"}}>
          <Link href="/projects" style={{...S.condensed,display:"inline-flex",alignItems:"center",gap:6,fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase",color:S.textMuted,textDecoration:"none",marginBottom:24}}
            onMouseEnter={e=>(e.currentTarget.style.color=S.gold)} onMouseLeave={e=>(e.currentTarget.style.color=S.textMuted)}>
            <ArrowLeft size={12} /> Back to Projects
          </Link>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
            <span style={{width:32,height:1,background:S.gold,display:"block"}} />
            <span style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase",color:S.gold}}>Building & Civil Works</span>
          </div>
          <h1 style={{...S.display,fontWeight:300,lineHeight:1.1,fontSize:"clamp(2.5rem,6vw,5rem)"}}>
            <span style={{color:S.textPrimary}}>Construction </span>
            <span style={{fontStyle:"italic",...S.goldGrad}}>Projects</span>
          </h1>
          <p style={{...S.body,color:S.textSecondary,marginTop:16,maxWidth:520,fontSize:14,lineHeight:1.8}}>Our construction portfolio spans residential, commercial, civil, and industrial projects — each delivered with precision and pride.</p>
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
                    <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(10,10,12,0.45),transparent)"}} />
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
              <span style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase",color:S.gold}}>All Construction Projects</span>
            </div>
          </AnimateOnScroll>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"1.5rem"}} className="three-col">
            {projects.filter(p=>!p.featured).map((p,i)=>(
              <AnimateOnScroll key={p.id} delay={i*80}>
                <div style={{overflow:"hidden",borderRadius:14,background:S.bgCard,border:S.border,height:"100%"}} className="grid-card">
                  <div style={{position:"relative",height:220,overflow:"hidden"}}>
                    <Image src={p.img} alt={p.title} fill style={{objectFit:"cover",opacity:0.62,transition:"opacity 0.4s,transform 0.6s"}} className="grid-img" />
                    <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,transparent,rgba(10,10,12,0.8))"}} />
                    <span style={{position:"absolute",top:12,right:12,...S.condensed,fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase",padding:"4px 10px",borderRadius:5,background:"rgba(10,10,12,0.85)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,0.08)",color:S.textMuted}}>{p.year}</span>
                  </div>
                  <div style={{padding:22}}>
                    <p style={{...S.condensed,fontSize:10,letterSpacing:"0.25em",textTransform:"uppercase",color:S.gold,marginBottom:8}}>{p.cat}</p>
                    <h3 style={{...S.display,fontWeight:300,fontSize:20,color:S.textPrimary,marginBottom:10}}>{p.title}</h3>
                    <p style={{...S.body,fontSize:12,color:S.textMuted,lineHeight:1.75,marginBottom:14,display:"-webkit-box",WebkitLineClamp:3,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{p.desc}</p>
                    <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                      {p.tags.map(t=>(
                        <span key={t} style={{...S.condensed,fontSize:9,letterSpacing:"0.15em",textTransform:"uppercase",padding:"3px 8px",borderRadius:4,background:"rgba(201,168,76,0.06)",border:"1px solid rgba(201,168,76,0.1)",color:S.textMuted}}>{t}</span>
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
            <h2 style={{...S.display,fontWeight:300,fontSize:"clamp(1.8rem,3vw,2.6rem)",color:S.textPrimary,marginBottom:16}}>Ready to Start Your Construction Project?</h2>
            <p style={{...S.body,fontSize:14,color:S.textSecondary,marginBottom:36,lineHeight:1.8}}>Our construction team is ready to bring your project to life.</p>
            <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:16}}>
              <Link href="/contact" className="btn-gold" style={{gap:8,padding:"14px 32px",fontSize:12,borderRadius:4}}>Get a Quote <ArrowRight size={15} /></Link>
              <Link href="/projects/design" className="btn-ghost" style={{gap:8,padding:"14px 32px",fontSize:12,borderRadius:4}}>View Design Projects <ArrowRight size={13} /></Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
      <Footer />
      <style>{`
        @media(max-width:900px){.two-col{grid-template-columns:1fr !important;}.three-col{grid-template-columns:1fr 1fr !important;}.feat-row{direction:ltr !important;}}
        @media(max-width:540px){.three-col{grid-template-columns:1fr !important;}}
        .feat-img:hover{transform:scale(1.05);}
        .grid-card:hover .grid-img{opacity:0.88 !important;transform:scale(1.05);}
      `}</style>
    </main>
  );
}
