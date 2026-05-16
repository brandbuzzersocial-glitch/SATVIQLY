import { useProgress } from '@react-three/drei';

export default function LoadingScreen() {
  const { progress } = useProgress();

  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100vh', background:'#F9F9F9', position: 'fixed', top: 0, left: 0, width: '100vw', zIndex: 9999 }}>
      <div style={{ fontFamily:'IBM Plex Mono', fontSize:'11px', letterSpacing:'0.2em', color:'#87A96B' }}>
        SATVIQLY
      </div>
      <div style={{ marginTop:'24px', width:'200px', height:'1px', background:'#eee', position:'relative' }}>
        <div style={{ position:'absolute', left:0, top:0, height:'1px', background:'#FFD700', width:`${progress}%`, transition:'width 0.3s ease' }} />
      </div>
      <div style={{ marginTop:'12px', fontFamily:'IBM Plex Mono', fontSize:'10px', color:'#aaa' }}>
        {Math.round(progress)}%
      </div>
    </div>
  );
}
