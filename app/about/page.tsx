"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimateOnScroll from "../components/AnimateOnScroll";
import { ArrowRight, Building2, HardHat, Target, Eye, Gem } from "lucide-react";

const S = {
  gold:"#C9A84C",bg:"#0A0A0C",bgSurface:"#07070A",bgCard:"rgba(16,16,22,0.8)",
  textPrimary:"#F5F0E8",textSecondary:"#9A9490",textMuted:"#5A5652",
  border:"1px solid rgba(255,255,255,0.06)",
  display:{fontFamily:'"Cormorant Garamond", serif'} as React.CSSProperties,
  condensed:{fontFamily:'"Barlow Condensed", sans-serif'} as React.CSSProperties,
  body:{fontFamily:'"Barlow", sans-serif'} as React.CSSProperties,
  goldGrad:{background:"linear-gradient(135deg,#E8C97A 0%,#C9A84C 50%,#8B6914 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"} as React.CSSProperties,
};
const SL = ({text}:{text:string}) => (
  <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
    <span style={{width:32,height:1,background:S.gold,display:"block"}} />
    <span style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase" as const,color:S.gold}}>{text}</span>
  </div>
);

export default function AboutPage() {
  return (
    <main style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:S.bg}}>
      <Navbar />
      {/* HERO */}
      <section style={{position:"relative",height:"70vh",display:"flex",alignItems:"flex-end",paddingBottom:80,overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0}}>
          <Image src="/images/auff.jpeg" alt="About Aufbau" fill style={{objectFit:"cover"}} priority />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom, rgba(10,10,12,0.45) 0%, rgba(10,10,12,0.65) 60%, #0A0A0C 100%)"}} />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to right, rgba(10,10,12,0.85) 0%, rgba(10,10,12,0.3) 60%, transparent 100%)"}} />
        </div>
        <div style={{position:"relative",zIndex:10,maxWidth:1280,margin:"0 auto",padding:"0 2rem",width:"100%"}}>
          <SL text="Our Story" />
          <h1 style={{...S.display,fontWeight:300,lineHeight:1.1,fontSize:"clamp(2.5rem,6vw,5rem)"}}>
            <span style={{color:S.textPrimary}}>About<br /></span>
            <span style={{fontStyle:"italic",...S.goldGrad}}>Aufbau Collaborative</span>
          </h1>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section style={{padding:"96px 0"}}>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"0 2rem"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"5rem",alignItems:"center",marginBottom:80}} className="two-col">
            <AnimateOnScroll direction="left">
              <div>
                <SL text="Who We Are" />
                <h2 style={{...S.display,fontWeight:300,fontSize:"clamp(1.8rem,3.5vw,2.8rem)",color:S.textPrimary,lineHeight:1.2,marginBottom:24}}>Architecture &amp; Construction, Under One Roof</h2>
                <p style={{...S.body,color:S.textSecondary,fontSize:14,lineHeight:1.8,marginBottom:16}}>Aufbau Collaborative is a Port Harcourt-based firm specializing in architecture and construction services. We are dedicated to delivering projects that marry bold design with lasting quality.</p>
                <p style={{...S.body,color:S.textSecondary,fontSize:14,lineHeight:1.8,marginBottom:16}}>Our team of seasoned architects, engineers, and construction professionals work in close collaboration — ensuring every project benefits from integrated expertise at every stage.</p>
                <p style={{...S.body,color:S.textSecondary,fontSize:14,lineHeight:1.8}}>From residential homes to commercial structures, we bring the same level of care, precision, and passion to every engagement.</p>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll direction="right">
              <div style={{display:"flex",flexDirection:"column",gap:16}}>
                {[
                  {icon:Target,title:"Our Mission",desc:"To deliver exceptional architecture and construction solutions that elevate communities, exceed client expectations, and stand the test of time."},
                  {icon:Eye,title:"Our Vision",desc:"To be the most trusted construction and design partner in South-South Nigeria, known for innovation, integrity, and impeccable quality."},
                  {icon:Gem,title:"Our Values",desc:"Excellence, transparency, safety, and collaboration are at the heart of everything we do — from first sketch to final handover."},
                ].map(item => (
                  <div key={item.title} style={{padding:"20px 24px",borderRadius:12,display:"flex",gap:16,background:S.bgCard,border:S.border}}>
                    <div style={{width:40,height:40,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,background:"rgba(201,168,76,0.1)",border:"1px solid rgba(201,168,76,0.2)"}}>
                      <item.icon size={18} color={S.gold} />
                    </div>
                    <div>
                      <h3 style={{...S.condensed,fontWeight:600,letterSpacing:"0.15em",fontSize:12,textTransform:"uppercase",color:S.textPrimary,marginBottom:8}}>{item.title}</h3>
                      <p style={{...S.body,fontSize:13,color:S.textMuted,lineHeight:1.75}}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>

          {/* SERVICES DETAIL */}
          <AnimateOnScroll>
            <div style={{textAlign:"center",marginBottom:60}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,marginBottom:16}}>
                <span style={{width:32,height:1,background:S.gold,display:"block"}} />
                <span style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase",color:S.gold}}>Services</span>
                <span style={{width:32,height:1,background:S.gold,display:"block"}} />
              </div>
              <h2 style={{...S.display,fontWeight:300,fontSize:"clamp(2rem,4vw,3rem)",color:S.textPrimary}}>What We Offer</h2>
            </div>
          </AnimateOnScroll>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2rem"}} className="two-col">
            {[
              {icon:Building2,title:"Architecture",img:"/images/mathias-reding-BhctH6b8hdA-unsplash.jpg",desc:"Our architecture practice is built on a foundation of creative vision and technical precision. We design spaces that function beautifully and tell a story — from intimate residential projects to large-scale commercial developments.",features:["Architectural Concept & Design","Schematic & Design Development","Construction Documentation","Site Planning & Masterplanning","Interior Architecture","3D Rendering & Visualization"],href:"/projects/design"},
              {icon:HardHat,title:"Construction",img:"/images/pexels-bidvine-1249611.jpg",desc:"Our construction division brings drawings to life with expert craftsmanship, rigorous quality control, and a commitment to delivering on time and within budget — every time.",features:["Residential Construction","Commercial & Industrial Builds","Civil & Structural Works","Renovation & Retrofitting","Project Management","Quality Assurance & Control"],href:"/projects/construction"},
            ].map((svc,i) => (
              <AnimateOnScroll key={svc.title} delay={i*200}>
                <div style={{overflow:"hidden",borderRadius:16,background:S.bgCard,border:S.border}}>
                  <div style={{position:"relative",height:260,overflow:"hidden"}}>
                    <Image src={svc.img} alt={svc.title} fill style={{objectFit:"cover",transition:"transform 0.7s"}} className="svc-img" />
                    <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,transparent,rgba(10,10,12,0.8))"}} />
                    <div style={{position:"absolute",bottom:20,left:20,width:40,height:40,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(201,168,76,0.2)",backdropFilter:"blur(10px)",border:"1px solid rgba(201,168,76,0.3)"}}>
                      <svc.icon size={18} color={S.gold} />
                    </div>
                  </div>
                  <div style={{padding:32}}>
                    <h3 style={{...S.display,fontWeight:300,fontSize:26,color:S.textPrimary,marginBottom:16}}>{svc.title}</h3>
                    <p style={{...S.body,fontSize:13,color:S.textSecondary,lineHeight:1.8,marginBottom:20}}>{svc.desc}</p>
                    <ul style={{listStyle:"none",padding:0,display:"flex",flexDirection:"column",gap:8,marginBottom:28}}>
                      {svc.features.map(f=>(
                        <li key={f} style={{display:"flex",alignItems:"center",gap:10}}>
                          <span style={{width:6,height:6,borderRadius:"50%",background:S.gold,flexShrink:0}} />
                          <span style={{...S.condensed,fontSize:11,letterSpacing:"0.15em",textTransform:"uppercase",color:S.textMuted}}>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Link href={svc.href} className="btn-ghost" style={{gap:8,padding:"10px 22px",fontSize:11,borderRadius:4}}>
                      View {svc.title} Projects <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section style={{padding:"60px 0",background:S.bgSurface,borderTop:"1px solid rgba(255,255,255,0.05)",borderBottom:"1px solid rgba(255,255,255,0.05)"}}>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"0 2rem"}}>
          <AnimateOnScroll>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:24}}>
              <div>
                <p style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase",color:S.gold,marginBottom:8}}>Our Office</p>
                <p style={{...S.display,fontWeight:300,fontSize:"clamp(1.2rem,2.5vw,2rem)",color:S.textPrimary}}>3rd Floor, Indigo Mall, 125 Stadium Road, Port Harcourt</p>
              </div>
              <Link href="/contact" className="btn-gold" style={{gap:8,padding:"14px 32px",fontSize:12,borderRadius:4,flexShrink:0}}>
                Get In Touch <ArrowRight size={15} />
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
      <Footer />
      <style>{`
        @media(max-width:900px){.two-col{grid-template-columns:1fr !important;}}
        .svc-img:hover{transform:scale(1.05);}
      `}</style>
    </main>
  );
}
