"use client";
import { useState } from "react";
import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimateOnScroll from "../components/AnimateOnScroll";
import { MapPin, Phone, Mail, Globe, Send, CheckCircle } from "lucide-react";
const S = {
  gold:"#C9A84C",bg:"#0A0A0C",bgCard:"rgba(16,16,22,0.85)",
  textPrimary:"#F5F0E8",textSecondary:"#9A9490",textMuted:"#5A5652",
  border:"1px solid rgba(255,255,255,0.06)",
  display:{fontFamily:'"Cormorant Garamond", serif'} as React.CSSProperties,
  condensed:{fontFamily:'"Barlow Condensed", sans-serif'} as React.CSSProperties,
  body:{fontFamily:'"Barlow", sans-serif'} as React.CSSProperties,
  goldGrad:{background:"linear-gradient(135deg,#E8C97A,#C9A84C)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"} as React.CSSProperties,
};
const inputStyle: React.CSSProperties = {
  width:"100%", padding:"12px 16px", borderRadius:8, fontSize:14,
  color:S.textPrimary, background:"rgba(255,255,255,0.03)",
  border:"1px solid rgba(255,255,255,0.08)", outline:"none",
  fontFamily:'"Barlow", sans-serif', transition:"border-color 0.2s",
};
export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({name:"",email:"",phone:"",service:"",message:""});
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };
  return (
    <main style={{display:"flex",flexDirection:"column",minHeight:"100vh",background:S.bg}}>
      <Navbar />
      <section style={{position:"relative",height:"60vh",display:"flex",alignItems:"flex-end",paddingBottom:80,overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0}}>
          <Image src="/images/pexels-bidvine-1249611.jpg" alt="Contact" fill style={{objectFit:"cover"}} priority />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,rgba(10,10,12,0.45),rgba(10,10,12,0.65),#0A0A0C)"}} />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to right,rgba(10,10,12,0.92),rgba(10,10,12,0.3),transparent)"}} />
        </div>
        <div style={{position:"relative",zIndex:10,maxWidth:1280,margin:"0 auto",padding:"0 2rem",width:"100%"}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
            <span style={{width:32,height:1,background:S.gold,display:"block"}} />
            <span style={{...S.condensed,fontSize:11,letterSpacing:"0.38em",textTransform:"uppercase",color:S.gold}}>Reach Out</span>
          </div>
          <h1 style={{...S.display,fontWeight:300,lineHeight:1.1,fontSize:"clamp(2.5rem,6vw,5rem)"}}>
            <span style={{color:S.textPrimary}}>{"Let's Build "}</span>
            <span style={{fontStyle:"italic",...S.goldGrad}}>Together</span>
          </h1>
        </div>
      </section>

      <section style={{padding:"88px 0"}}>
        <div style={{maxWidth:1280,margin:"0 auto",padding:"0 2rem"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:"5rem",alignItems:"start"}} className="two-col">
            <AnimateOnScroll direction="left">
              <div>
                <p style={{...S.body,fontSize:14,color:S.textSecondary,lineHeight:1.85,marginBottom:48}}>Whether you have a new build in mind, need architectural design, or want to discuss an ongoing project, we are ready to listen.</p>
                <div style={{display:"flex",flexDirection:"column",gap:20,marginBottom:48}}>
                  {[
                    {Icon:MapPin,label:"Office Address",text:"3rd Floor, Indigo Mall, 125 Stadium Road, Port Harcourt, Nigeria",href:null},
                    {Icon:Phone,label:"Phone",text:"+234 814 013 8491",href:"tel:+2348140138491"},
                    {Icon:Phone,label:"Phone",text:"+234 703 492 6494",href:"tel:+2347034926494"},
                    {Icon:Mail,label:"Email",text:"kelechiokwulehie@aufbaucollaborative.com",href:"mailto:kelechiokwulehie@aufbaucollaborative.com"},
                    {Icon:Globe,label:"Website",text:"aufbaucollaborative.com",href:"https://aufbaucollaborative.com"},
                  ].map((item,i)=>(
                    <div key={i} style={{display:"flex",gap:16}}>
                      <div style={{width:40,height:40,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,background:"rgba(201,168,76,0.1)",border:"1px solid rgba(201,168,76,0.2)"}}>
                        <item.Icon size={16} color={S.gold} />
                      </div>
                      <div>
                        <p style={{...S.condensed,fontSize:10,letterSpacing:"0.28em",textTransform:"uppercase",color:S.textMuted,marginBottom:4}}>{item.label}</p>
                        {item.href ? (
                          <a href={item.href} style={{...S.body,fontSize:13,color:S.textSecondary,textDecoration:"none",lineHeight:1.6,wordBreak:"break-all",transition:"color 0.2s"}}
                            onMouseEnter={e=>(e.currentTarget.style.color=S.gold)} onMouseLeave={e=>(e.currentTarget.style.color=S.textSecondary)}>
                            {item.text}
                          </a>
                        ) : <p style={{...S.body,fontSize:13,color:S.textSecondary,lineHeight:1.6}}>{item.text}</p>}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Email sig */}
                <div style={{borderRadius:14,padding:"24px 28px",background:"rgba(201,168,76,0.03)",border:"1px solid rgba(201,168,76,0.12)"}}>
                  <p style={{...S.condensed,fontSize:10,letterSpacing:"0.25em",textTransform:"uppercase",color:S.gold,marginBottom:16}}>Official Email Signature</p>
                  <div style={{borderLeft:"2px solid rgba(201,168,76,0.35)",paddingLeft:18,...S.body,fontSize:13,color:S.textMuted,lineHeight:1.85}}>
                    <p style={{color:S.textSecondary}}>Kind Regards,</p>
                    <div style={{marginTop:10}}>
                      <p style={{color:S.textPrimary,fontWeight:600}}>Kelechi Okwulehie</p>
                      <p style={{...S.condensed,fontSize:11,letterSpacing:"0.16em",textTransform:"uppercase",color:S.gold}}>Principal / Managing Director</p>
                      <p style={{...S.condensed,fontSize:11,letterSpacing:"0.16em",textTransform:"uppercase",color:S.gold}}>Aufbau Collaborative</p>
                    </div>
                    <div style={{marginTop:10}}>
                      <p><span style={{color:S.textSecondary}}>M:</span> +234 814 013 8491 | +234 703 492 6494</p>
                      <p style={{wordBreak:"break-all"}}><span style={{color:S.textSecondary}}>E:</span> kelechiokwulehie@aufbaucollaborative.com</p>
                      <p><span style={{color:S.textSecondary}}>W:</span> aufbaucollaborative.com</p>
                      <p style={{marginTop:4,fontSize:12}}>3rd Floor, Indigo Mall, 125 Stadium Road, Port Harcourt</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="right">
              <div style={{borderRadius:20,padding:"40px",background:S.bgCard,border:S.border,backdropFilter:"blur(20px)"}}>
                {submitted ? (
                  <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"60px 0",textAlign:"center"}}>
                    <div style={{width:64,height:64,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:24,background:"rgba(201,168,76,0.1)",border:"1px solid rgba(201,168,76,0.3)"}}>
                      <CheckCircle size={28} color={S.gold} />
                    </div>
                    <h3 style={{...S.display,fontWeight:300,fontSize:26,color:S.textPrimary,marginBottom:12}}>Message Received!</h3>
                    <p style={{...S.body,fontSize:14,color:S.textSecondary,lineHeight:1.75}}>Thank you for reaching out. Our team will be in touch with you shortly.</p>
                  </div>
                ) : (
                  <>
                    <div style={{marginBottom:32}}>
                      <h2 style={{...S.display,fontWeight:300,fontSize:26,color:S.textPrimary,marginBottom:8}}>Send Us a Message</h2>
                      <p style={{...S.condensed,fontSize:10,letterSpacing:"0.25em",textTransform:"uppercase",color:S.textMuted}}>We typically respond within 24 hours</p>
                    </div>
                    <form onSubmit={handleSubmit} style={{display:"flex",flexDirection:"column",gap:20}}>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}} className="form-grid">
                        <div>
                          <label style={{...S.condensed,fontSize:10,letterSpacing:"0.28em",textTransform:"uppercase",color:S.textMuted,display:"block",marginBottom:8}}>Full Name *</label>
                          <input type="text" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" style={inputStyle}
                            onFocus={e=>(e.currentTarget.style.borderColor="rgba(201,168,76,0.5)")} onBlur={e=>(e.currentTarget.style.borderColor="rgba(255,255,255,0.08)")} />
                        </div>
                        <div>
                          <label style={{...S.condensed,fontSize:10,letterSpacing:"0.28em",textTransform:"uppercase",color:S.textMuted,display:"block",marginBottom:8}}>Email *</label>
                          <input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="your@email.com" style={inputStyle}
                            onFocus={e=>(e.currentTarget.style.borderColor="rgba(201,168,76,0.5)")} onBlur={e=>(e.currentTarget.style.borderColor="rgba(255,255,255,0.08)")} />
                        </div>
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}} className="form-grid">
                        <div>
                          <label style={{...S.condensed,fontSize:10,letterSpacing:"0.28em",textTransform:"uppercase",color:S.textMuted,display:"block",marginBottom:8}}>Phone</label>
                          <input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+234..." style={inputStyle}
                            onFocus={e=>(e.currentTarget.style.borderColor="rgba(201,168,76,0.5)")} onBlur={e=>(e.currentTarget.style.borderColor="rgba(255,255,255,0.08)")} />
                        </div>
                        <div>
                          <label style={{...S.condensed,fontSize:10,letterSpacing:"0.28em",textTransform:"uppercase",color:S.textMuted,display:"block",marginBottom:8}}>Service</label>
                          <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})} style={{...inputStyle,background:"rgba(16,16,22,0.95)"}}
                            onFocus={e=>(e.currentTarget.style.borderColor="rgba(201,168,76,0.5)")} onBlur={e=>(e.currentTarget.style.borderColor="rgba(255,255,255,0.08)")}>
                            <option value="">Select service</option>
                            <option value="architecture">Architecture</option>
                            <option value="construction">Construction</option>
                            <option value="both">Both Services</option>
                            <option value="consultation">Consultation</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label style={{...S.condensed,fontSize:10,letterSpacing:"0.28em",textTransform:"uppercase",color:S.textMuted,display:"block",marginBottom:8}}>Message *</label>
                        <textarea required rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us about your project..." style={{...inputStyle,resize:"none"}}
                          onFocus={e=>(e.currentTarget.style.borderColor="rgba(201,168,76,0.5)")} onBlur={e=>(e.currentTarget.style.borderColor="rgba(255,255,255,0.08)")} />
                      </div>
                      <button type="submit" className="btn-gold" style={{width:"100%",justifyContent:"center",gap:8,padding:"16px",fontSize:12,borderRadius:8,cursor:"pointer",border:"none"}}>
                        Send Message <Send size={14} />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
      <Footer />
      <style>{`
        @media(max-width:900px){.two-col{grid-template-columns:1fr !important;}.form-grid{grid-template-columns:1fr !important;}}
      `}</style>
    </main>
  );
}
