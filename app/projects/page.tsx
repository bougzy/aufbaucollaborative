"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimateOnScroll from "../components/AnimateOnScroll";
import { ArrowRight } from "lucide-react";
const S = {
  gold:"#C9A84C",bg:"#0A0A0C",bgCard:"rgba(16,16,22,0.8)",
  textPrimary:"#F5F0E8",textSecondary:"#9A9490",textMuted:"#5A5652",
  display:{fontFamily:'"Cormorant Garamond", serif'} as React.CSSProperties,
  condensed:{fontFamily:'"Barlow Condensed", sans-serif'} as React.CSSProperties,
  body:{fontFamily:'"Barlow", sans-serif'} as React.CSSProperties,
  goldGrad:{background:"linear-gradient(135deg,#E8C97A,#C9A84C)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"} as React.CSSProperties,
};
export default function ProjectsPage() {
  return (
    <main style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:S.bg}}>
      <Navbar />
      <section style={{position:"relative",height:"70vh",display:"flex",alignItems:"flex-end",paddingBottom:80,overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0}}>
          <Image src="/images/nupo-deyon-daniel-86Q0tcIMLXY-unsplash.jpg" alt="Projects" fill style={{objectFit:"cover"}} priority />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(10,10,12,0.4),rgba(10,10,12,0.65),#0A0A0C)"}} />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to right,rgba(10,10,12,0.85),rgba(10,10,12,0.3),transparent)"}} />
        </div>
        <div style={{position:"relative",zIndex:10,maxWidth:1280,margin:"0 auto",padding:"0 2rem",width:"100%"}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
            <span style={{width:32,height:1,background:S.gold,display:"block"}} />
            <span style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase",color:S.gold}}>Our Portfolio</span>
          </div>
          <h1 style={{...S.display,fontWeight:300,lineHeight:1.1,fontSize:"clamp(2.5rem,6vw,5rem)"}}>
            <span style={{color:S.textPrimary}}>Our </span>
            <span style={{fontStyle:"italic",...S.goldGrad}}>Projects</span>
          </h1>
          <p style={{...S.body,color:S.textSecondary,marginTop:16,maxWidth:520,fontSize:14,lineHeight:1.8}}>Browse our portfolio of architecture design projects and construction works — each one a testament to our commitment to excellence.</p>
        </div>
      </section>

      <section style={{padding:"96px 0"}}>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"0 2rem"}}>
          <AnimateOnScroll>
            <div style={{textAlign:"center",marginBottom:72}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12,marginBottom:16}}>
                <span style={{width:32,height:1,background:S.gold,display:"block"}} />
                <span style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase",color:S.gold}}>Browse By Category</span>
                <span style={{width:32,height:1,background:S.gold,display:"block"}} />
              </div>
              <h2 style={{...S.display,fontWeight:300,fontSize:"clamp(2rem,4vw,3rem)",color:S.textPrimary}}>Select a Category</h2>
            </div>
          </AnimateOnScroll>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2rem"}} className="two-col">
            {[
              {title:"Design Projects",sub:"Architecture & Design",desc:"Explore our architectural concepts, design portfolios, and completed design projects. From residential to commercial, our design work pushes boundaries.",img:"/images/mathias-reding-BhctH6b8hdA-unsplash.jpg",href:"/projects/design",count:"4+ Projects"},
              {title:"Construction Projects",sub:"Building & Civil Works",desc:"See our completed construction projects — residential builds, commercial structures, civil works, and everything in between.",img:"/images/ricardo-gomez-angel-7bzbyafVTYg-unsplash.jpg",href:"/projects/construction",count:"6+ Projects"},
            ].map((cat,i) => (
              <AnimateOnScroll key={cat.title} delay={i*200}>
                <Link href={cat.href} style={{display:"block",position:"relative",overflow:"hidden",borderRadius:20,height:500,border:"1px solid rgba(255,255,255,0.06)",textDecoration:"none"}} className="proj-cat">
                  <div style={{position:"absolute",inset:0,overflow:"hidden"}}>
                    <Image src={cat.img} alt={cat.title} fill style={{objectFit:"cover",opacity:0.5,transition:"opacity 0.5s,transform 0.7s"}} className="cat-img" />
                  </div>
                  <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,#0A0A0C 20%,rgba(10,10,12,0.5) 60%,transparent 100%)"}} />
                  <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(10,10,12,0.3),transparent 40%)"}} />
                  <div style={{position:"relative",zIndex:10,height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:36}}>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                      <span style={{...S.condensed,fontSize:10,letterSpacing:"0.3em",textTransform:"uppercase",padding:"6px 14px",borderRadius:6,background:"rgba(201,168,76,0.1)",border:"1px solid rgba(201,168,76,0.25)",color:S.gold}}>{cat.count}</span>
                      <div style={{width:38,height:38,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(255,255,255,0.06)",border:"1px solid rgba(255,255,255,0.1)"}}>
                        <ArrowRight size={15} color={S.gold} />
                      </div>
                    </div>
                    <div>
                      <p style={{...S.condensed,fontSize:11,letterSpacing:"0.35em",textTransform:"uppercase",color:S.gold,marginBottom:12}}>{cat.sub}</p>
                      <h3 style={{...S.display,fontWeight:300,fontSize:36,color:S.textPrimary,marginBottom:16}}>{cat.title}</h3>
                      <p style={{...S.body,fontSize:13,color:S.textSecondary,lineHeight:1.75}}>{cat.desc}</p>
                    </div>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section style={{paddingBottom:80}}>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"0 2rem"}}>
          <AnimateOnScroll>
            <p style={{...S.condensed,fontSize:10,letterSpacing:"0.38em",textTransform:"uppercase",color:S.textMuted,textAlign:"center",marginBottom:28}}>Project Highlights</p>
          </AnimateOnScroll>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"12px"}} className="four-col">
            {["/images/pexels-anamul-rezwan-1078884.jpg","/images/ivan-henao-04rZ7R1fKhY-unsplash.jpg","/images/zac-edmonds-N1LBcqLP9ec-unsplash.jpg","/images/pexels-pixabay-7931.jpg"].map((src,i)=>(
              <AnimateOnScroll key={src} delay={i*80}>
                <div style={{position:"relative",height:200,borderRadius:10,overflow:"hidden"}}>
                  <Image src={src} alt={`Highlight ${i+1}`} fill style={{objectFit:"cover",opacity:0.6,transition:"opacity 0.4s,transform 0.5s"}} className="hl-img" />
                  <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(10,10,12,0.55),transparent)"}} />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
      <Footer />
      <style>{`
        @media(max-width:900px){.two-col{grid-template-columns:1fr !important;}.four-col{grid-template-columns:1fr 1fr !important;}}
        @media(max-width:540px){.four-col{grid-template-columns:1fr 1fr !important;}}
        .proj-cat:hover .cat-img{opacity:0.72 !important;transform:scale(1.05);}
        .hl-img:hover{opacity:0.9 !important;transform:scale(1.06);}
      `}</style>
    </main>
  );
}
