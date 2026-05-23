import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../common/Header";
import Footer from "../common/Footer";
import { getCategories, getServices, getFeedbacks, getWeather, getMarketPrices } from "../services/api";

const BACKEND = "http://localhost:8000";

export default function Home({ isAuthenticated, setIsAuthenticated }) {
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [weather, setWeather] = useState(null);
  const [marketPrices, setMarketPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const slides = [
    { tag: "🌾 Smart Farming Solutions", title: "Your Complete Agriculture Partner", para: "Live weather, mandi rates, buy seeds & fertilizers, sell your crops — all in one place.", bg: "linear-gradient(135deg,rgba(27,94,32,0.88),rgba(46,125,50,0.78))" },
    { tag: "💰 Best Mandi Rates", title: "Sell Your Crops at Best Price", para: "Live market prices from all major mandis. Know when to sell for maximum profit.", bg: "linear-gradient(135deg,rgba(230,81,0,0.85),rgba(239,108,0,0.75))" },
    { tag: "🤖 AI Powered", title: "AI Crop Disease Detection", para: "Upload a photo of your crop. Get instant diagnosis and treatment advice.", bg: "linear-gradient(135deg,rgba(13,71,161,0.85),rgba(21,101,192,0.75))" },
  ];

  useEffect(() => {
    Promise.all([getCategories(), getServices(), getFeedbacks()])
      .then(([c, s, f]) => { setCategories(c.data.data||[]); setServices((s.data.data||[]).slice(0,8)); setFeedbacks((f.data.data||[]).slice(0,3)); })
      .catch(console.error).finally(() => setLoading(false));
    getWeather({ lat: 23.0225, lon: 72.5714, city: "Ahmedabad" }).then(r => setWeather(r.data.data)).catch(console.error);
    getMarketPrices().then(r => setMarketPrices(r.data.data||[])).catch(console.error);
    const t = setInterval(() => setCurrentSlide(p => (p+1) % slides.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <Header isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      
      {/* Hero */}
      <section style={{position:"relative",overflow:"hidden",minHeight:500}}>
        {slides.map((slide, i) => (
          <div key={i} style={{display:currentSlide===i?"flex":"none",alignItems:"center",justifyContent:"center",minHeight:500,background:`${slide.bg},url('/images/banner.jpg') center/cover no-repeat`,padding:"60px 20px",textAlign:"center",color:"#fff",flexDirection:"column"}}>
            <span style={{background:"rgba(255,255,255,0.18)",padding:"6px 18px",borderRadius:20,fontSize:14,marginBottom:16}}>{slide.tag}</span>
            <h1 style={{fontSize:"clamp(26px,5vw,50px)",fontWeight:800,marginBottom:14,lineHeight:1.2,textShadow:"0 2px 8px rgba(0,0,0,0.4)"}}>{slide.title}</h1>
            <p style={{fontSize:17,maxWidth:580,opacity:0.93,marginBottom:28}}>{slide.para}</p>
            <div style={{display:"flex",gap:14,flexWrap:"wrap",justifyContent:"center"}}>
              <Link to="/services" style={{background:"#fff",color:"#2e7d32",padding:"12px 30px",borderRadius:8,fontWeight:700,textDecoration:"none"}}>🛒 Shop Now</Link>
              <Link to="/market-prices" style={{background:"transparent",border:"2px solid #fff",color:"#fff",padding:"12px 30px",borderRadius:8,fontWeight:700,textDecoration:"none"}}>📊 Mandi Rates</Link>
            </div>
          </div>
        ))}
        <div style={{position:"absolute",bottom:14,left:"50%",transform:"translateX(-50%)",display:"flex",gap:8}}>
          {slides.map((_,i) => <span key={i} onClick={() => setCurrentSlide(i)} style={{width:i===currentSlide?22:10,height:10,borderRadius:5,background:i===currentSlide?"#fff":"rgba(255,255,255,0.5)",cursor:"pointer",transition:"all 0.3s"}} />)}
        </div>
      </section>

      {/* Weather + Ticker */}
      <section style={{background:"#1b5e20",padding:"16px 0"}}>
        <div style={{maxWidth:1200,margin:"0 auto",padding:"0 20px",display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"}}>
          {weather && (
            <div style={{display:"flex",alignItems:"center",gap:10,color:"#fff",background:"rgba(255,255,255,0.12)",padding:"10px 18px",borderRadius:10,flexShrink:0}}>
              <span style={{fontSize:28}}>{weather.current.icon}</span>
              <div><div style={{fontWeight:700,fontSize:17}}>{weather.current.temperature}°C</div><div style={{fontSize:12,opacity:0.8}}>{weather.city} · {weather.current.description}</div></div>
              <span style={{fontSize:12,opacity:0.8,marginLeft:8}}>💧{weather.current.humidity}% &nbsp;💨{weather.current.windSpeed}km/h</span>
              <Link to="/weather" style={{marginLeft:8,color:"#a5d6a7",fontSize:12,textDecoration:"none"}}>Forecast →</Link>
            </div>
          )}
          {marketPrices.length > 0 && (
            <div style={{flex:1,overflow:"hidden",position:"relative"}}>
              <div style={{display:"flex",gap:20,whiteSpace:"nowrap",animation:"ticker 35s linear infinite"}}>
                {[...marketPrices,...marketPrices].map((p,i) => (
                  <span key={i} style={{fontSize:13,color:"#fff"}}>
                    {p.icon} <strong>{p.crop}</strong> ₹{p.price?.toLocaleString()}/q
                    <span style={{color:p.trend==="up"?"#69f0ae":p.trend==="down"?"#ff5252":"#fff3e0",marginLeft:4}}>{p.trend==="up"?"▲":p.trend==="down"?"▼":"–"}{p.change}</span>
                    <span style={{margin:"0 10px",opacity:0.3}}>|</span>
                  </span>
                ))}
              </div>
            </div>
          )}
          <Link to="/market-prices" style={{background:"#4caf50",color:"#fff",padding:"8px 14px",borderRadius:6,textDecoration:"none",fontSize:12,fontWeight:600,flexShrink:0}}>Full Rates →</Link>
        </div>
      </section>

      {/* Quick Actions */}
      <section style={{padding:"36px 20px",background:"#f1f8e9"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <h2 style={{textAlign:"center",color:"#1b5e20",fontSize:26,fontWeight:700,marginBottom:24}}>What do you want to do today?</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:14}}>
            {[
              {icon:"🌱",label:"Buy Seeds",path:"/services?category=seeds",c:"#e8f5e9",b:"#4caf50"},
              {icon:"🌾",label:"Sell Crops",path:"/my-bookings",c:"#fff3e0",b:"#ff9800"},
              {icon:"🌦️",label:"Weather",path:"/weather",c:"#e3f2fd",b:"#2196f3"},
              {icon:"📊",label:"Mandi Rates",path:"/market-prices",c:"#fce4ec",b:"#e91e63"},
              {icon:"🤖",label:"AI Detection",path:"/disease-detection",c:"#f3e5f5",b:"#9c27b0"},
              {icon:"📚",label:"Crop Guide",path:"/knowledge",c:"#e0f7fa",b:"#00bcd4"},
              {icon:"🏛️",label:"Gov Schemes",path:"/gov-schemes",c:"#fff8e1",b:"#ffc107"},
              {icon:"💬",label:"Community",path:"/community",c:"#fbe9e7",b:"#ff5722"},
            ].map((item,i) => (
              <Link key={i} to={item.path} style={{background:item.c,border:`2px solid ${item.b}`,borderRadius:12,padding:"18px 10px",textAlign:"center",textDecoration:"none",color:"#333",fontWeight:600,fontSize:13,display:"block",transition:"all 0.2s"}}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 8px 20px rgba(0,0,0,0.12)"}}
                onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}>
                <div style={{fontSize:32,marginBottom:8}}>{item.icon}</div>{item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section style={{padding:"46px 20px",background:"#fff"}}>
        <div style={{maxWidth:1200,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:32}}>
            <span style={{color:"#4caf50",fontSize:13,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Our Products</span>
            <h2 style={{fontSize:32,fontWeight:800,color:"#1b5e20",marginTop:6}}>Seeds, Fertilizers & More</h2>
          </div>
          {loading ? <p style={{textAlign:"center",color:"#888"}}>Loading...</p> : (
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:22}}>
              {services.map(svc => (
                <div key={svc._id} onClick={() => navigate(`/service/${svc._id}`)} style={{borderRadius:12,overflow:"hidden",boxShadow:"0 2px 10px rgba(0,0,0,0.08)",cursor:"pointer",border:"1px solid #e8f5e9",background:"#fff",transition:"all 0.2s"}}
                  onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-5px)";e.currentTarget.style.boxShadow="0 12px 28px rgba(76,175,80,0.2)"}}
                  onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="0 2px 10px rgba(0,0,0,0.08)"}}>
                  <img src={svc.image?`${BACKEND}${svc.image}`:"/images/cleaning.jpg"} alt={svc.name} style={{width:"100%",height:165,objectFit:"cover"}} onError={e=>{e.target.src="/images/cleaning.jpg"}} />
                  <div style={{padding:"14px 16px"}}>
                    <h4 style={{fontSize:14,fontWeight:700,color:"#1b5e20",marginBottom:5}}>{svc.name}</h4>
                    <p style={{fontSize:12,color:"#777",marginBottom:8,lineHeight:1.4}}>{svc.description?.slice(0,60)}...</p>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <strong style={{color:"#2e7d32",fontSize:17}}>₹{svc.price}</strong>
                      <span style={{background:"#e8f5e9",color:"#2e7d32",padding:"3px 8px",borderRadius:20,fontSize:11,fontWeight:600}}>In Stock</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div style={{textAlign:"center",marginTop:32}}>
            <Link to="/services" style={{background:"#2e7d32",color:"#fff",padding:"12px 36px",borderRadius:8,fontWeight:700,textDecoration:"none",fontSize:15}}>View All Products →</Link>
          </div>
        </div>
      </section>

      {/* Market Prices */}
      {marketPrices.length > 0 && (
        <section style={{padding:"46px 20px",background:"#f9fbe7"}}>
          <div style={{maxWidth:1200,margin:"0 auto"}}>
            <div style={{textAlign:"center",marginBottom:32}}>
              <span style={{color:"#f57f17",fontSize:13,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Live Prices</span>
              <h2 style={{fontSize:32,fontWeight:800,color:"#1b5e20",marginTop:6}}>Today's Mandi Rates</h2>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:14}}>
              {marketPrices.slice(0,8).map((p,i) => (
                <div key={i} style={{background:"#fff",borderRadius:12,padding:"16px",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",borderLeft:`4px solid ${p.trend==="up"?"#4caf50":p.trend==="down"?"#f44336":"#ff9800"}`}}>
                  <div style={{fontSize:26,marginBottom:6}}>{p.icon}</div>
                  <div style={{fontWeight:700,color:"#333",fontSize:14}}>{p.crop}</div>
                  <div style={{fontSize:22,fontWeight:800,color:"#1b5e20"}}>₹{p.price?.toLocaleString()}</div>
                  <div style={{fontSize:11,color:"#888"}}>{p.unit}</div>
                  <div style={{marginTop:8,display:"flex",justifyContent:"space-between"}}>
                    <span style={{fontSize:11,color:"#888"}}>📍{p.mandi}</span>
                    <span style={{color:p.trend==="up"?"#4caf50":p.trend==="down"?"#f44336":"#888",fontWeight:700,fontSize:12}}>{p.trend==="up"?"▲":p.trend==="down"?"▼":"–"}{p.change}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{textAlign:"center",marginTop:24}}>
              <Link to="/market-prices" style={{background:"#f57f17",color:"#fff",padding:"12px 30px",borderRadius:8,textDecoration:"none",fontWeight:700}}>View All Prices →</Link>
            </div>
          </div>
        </section>
      )}

      {/* Weather 7-day */}
      {weather && (
        <section style={{padding:"46px 20px",background:"linear-gradient(135deg,#1565c0,#0d47a1)"}}>
          <div style={{maxWidth:1200,margin:"0 auto"}}>
            <h2 style={{textAlign:"center",fontSize:30,fontWeight:800,color:"#fff",marginBottom:28}}>🌦️ 7-Day Weather Forecast</h2>
            <div style={{background:"rgba(255,255,255,0.12)",borderRadius:16,padding:"20px 24px",marginBottom:16,color:"#fff",display:"flex",gap:24,alignItems:"center",flexWrap:"wrap"}}>
              <div style={{flex:"0 0 auto"}}>
                <div style={{fontSize:60}}>{weather.current.icon}</div>
                <div style={{fontSize:42,fontWeight:800}}>{weather.current.temperature}°C</div>
                <div style={{opacity:0.85}}>{weather.current.description} · {weather.city}</div>
              </div>
              <div style={{flex:1,background:"rgba(255,255,255,0.1)",borderRadius:12,padding:"14px 18px"}}>
                <div style={{fontWeight:700,marginBottom:8,fontSize:15}}>🌱 Farming Tip</div>
                <div style={{opacity:0.9,lineHeight:1.6}}>{weather.farmingTip}</div>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(110px,1fr))",gap:10}}>
              {(weather.forecast||[]).map((day,i) => (
                <div key={i} style={{background:"rgba(255,255,255,0.12)",borderRadius:12,padding:"12px",textAlign:"center",color:"#fff"}}>
                  <div style={{fontSize:11,opacity:0.7,marginBottom:5}}>{new Date(day.date).toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}</div>
                  <div style={{fontSize:26}}>{day.icon}</div>
                  <div style={{fontSize:11,opacity:0.8,margin:"4px 0"}}>{day.desc}</div>
                  <div style={{fontWeight:700,fontSize:13}}>{day.maxTemp}°/<span style={{opacity:0.6}}>{day.minTemp}°</span></div>
                  {day.precipitation > 0 && <div style={{fontSize:11,color:"#90caf9"}}>🌧️{day.precipitation?.toFixed(1)}mm</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* AI CTA */}
      <section style={{padding:"46px 20px",background:"#fff"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"grid",gridTemplateColumns:"1fr 1fr",gap:40,alignItems:"center"}}>
          <div>
            <span style={{color:"#9c27b0",fontWeight:600,textTransform:"uppercase",fontSize:13,letterSpacing:1}}>🤖 AI Powered</span>
            <h2 style={{fontSize:34,fontWeight:800,color:"#1b5e20",margin:"10px 0 14px"}}>Crop Disease Detection</h2>
            <p style={{color:"#555",fontSize:15,lineHeight:1.7,marginBottom:18}}>Take a photo of your crop. Our AI instantly detects diseases, identifies pests, and gives treatment advice — free, in Gujarati/Hindi/English.</p>
            {["📸 Upload crop photo","🔍 AI identifies the disease","💊 Get treatment advice","🌿 Organic alternatives included"].map((t,i) => (
              <div key={i} style={{padding:"5px 0",color:"#444",fontSize:14}}>✅ {t}</div>
            ))}
            <Link to="/disease-detection" style={{display:"inline-block",marginTop:20,background:"#9c27b0",color:"#fff",padding:"13px 30px",borderRadius:8,textDecoration:"none",fontWeight:700}}>Try Free →</Link>
          </div>
          <div style={{background:"linear-gradient(135deg,#f3e5f5,#e8f5e9)",borderRadius:20,padding:32,textAlign:"center"}}>
            <div style={{fontSize:80,marginBottom:16}}>🌿</div>
            <div style={{background:"#fff",borderRadius:12,padding:18,boxShadow:"0 4px 20px rgba(0,0,0,0.1)"}}>
              <div style={{color:"#4caf50",fontWeight:700,marginBottom:6}}>✅ Detection Result</div>
              <div style={{fontWeight:600}}>Leaf Blight Detected</div>
              <div style={{color:"#888",fontSize:12,margin:"4px 0"}}>Confidence: 87% | Severity: Moderate</div>
              <div style={{background:"#fff3e0",padding:"8px",borderRadius:8,fontSize:12,color:"#e65100",marginTop:8}}>💊 Apply Copper Oxychloride @ 3g/L water</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{padding:"46px 20px",background:"linear-gradient(135deg,#1b5e20,#2e7d32)"}}>
        <div style={{maxWidth:900,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:24,textAlign:"center"}}>
          {[{num:"50,000+",label:"Farmers Served",icon:"👨‍🌾"},{num:"500+",label:"Agro Products",icon:"🌱"},{num:"25+",label:"Districts Covered",icon:"📍"},{num:"4.8/5",label:"Farmer Rating",icon:"⭐"}].map((s,i) => (
            <div key={i} style={{color:"#fff"}}>
              <div style={{fontSize:40}}>{s.icon}</div>
              <div style={{fontSize:34,fontWeight:800,margin:"8px 0 4px"}}>{s.num}</div>
              <div style={{opacity:0.85,fontSize:14}}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      {feedbacks.length > 0 && (
        <section style={{padding:"46px 20px",background:"#f1f8e9"}}>
          <div style={{maxWidth:1100,margin:"0 auto"}}>
            <h2 style={{textAlign:"center",fontSize:30,fontWeight:800,color:"#1b5e20",marginBottom:32}}>What Farmers Say</h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:22}}>
              {feedbacks.map((fb,i) => (
                <div key={fb._id||i} style={{background:"#fff",borderRadius:12,padding:22,boxShadow:"0 2px 8px rgba(0,0,0,0.06)",borderTop:"4px solid #4caf50"}}>
                  <div style={{marginBottom:10}}>{[...Array(5)].map((_,s) => <span key={s} style={{color:s<Math.round(fb.rating)?"#f5a623":"#ddd",fontSize:15}}>★</span>)}</div>
                  <p style={{color:"#555",lineHeight:1.6,fontStyle:"italic",marginBottom:14}}>"{fb.feedback?.slice(0,110)}{fb.feedback?.length>110?"...":""}"</p>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:40,height:40,borderRadius:"50%",background:"#e8f5e9",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>👨‍🌾</div>
                    <div><div style={{fontWeight:700,color:"#1b5e20",fontSize:14}}>{fb.user?.name||"Farmer"}</div>{fb.service?.name && <div style={{fontSize:11,color:"#888"}}>{fb.service.name}</div>}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <style>{`@keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
      <Footer />
    </>
  );
}
