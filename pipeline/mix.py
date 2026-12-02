"""Mix voice + SFX + generated ambient music.
python3 mix.py <voice.wav> <cues.json> <duration_s> <out.wav>
cues.json: [[time_s, "sfx_key", optional_gain], ...]  keys: impact whoosh whoosh2 swoosh pop ding jail jail2 riser heart click"""
import subprocess, numpy as np, sys
import os, json
P=os.path.dirname(os.path.abspath(__file__))+"/"
SR=44100
def load(p, maxlen=None):
    args=["ffmpeg","-v","error","-i",p,"-ac","1","-ar",str(SR)]
    if maxlen: args+=["-t",str(maxlen)]
    raw=subprocess.run(args+["-f","f32le","-"],capture_output=True).stdout
    a=np.frombuffer(raw,dtype=np.float32).copy()
    nz=np.where(np.abs(a)>0.02)[0]
    if len(nz): a=a[max(0,nz[0]-50):]
    pk=np.abs(a).max() or 1
    return a/pk
F={'impact':'downloads-unknown-album-00-559387-rizzard-cinematic-impact.mp3','whoosh':'fast-whoosh.mp3','whoosh2':'camera-whoosh-02.mp3',
   'swoosh':'deep-swoosh.mp3','pop':'anime-pop-sfx.mp3','ding':'bell-ding.mp3','jail':'6-jail-door.mp3','jail2':'jail-door-closeing.mp3',
   'riser':'cinematic-suspense-riser.mp3','heart':'00009000-ugly-fears-heartbeat.mp3','click':'button-click.mp3'}
SFX={k:load(P+"sfx/"+v, 6 if k!='riser' else 10) for k,v in F.items()}
VOL={'impact':.45,'whoosh':.22,'whoosh2':.28,'swoosh':.3,'pop':.22,'ding':.2,'jail':.42,'jail2':.25,'riser':.3,'heart':.55,'click':.2}
def music(dur):
    t=np.arange(int(dur*SR))/SR
    lfo=0.6+0.4*np.sin(2*np.pi*0.12*t)
    m=(np.sin(2*np.pi*55*t)*.5+np.sin(2*np.pi*110*t)*.35+np.sin(2*np.pi*164.81*t)*.22*(0.5+0.5*np.sin(2*np.pi*.07*t))+np.sin(2*np.pi*130.81*t)*.18*(0.5+0.5*np.cos(2*np.pi*.05*t)))*lfo
    # soft pulse every 2 s
    pulse=np.zeros_like(t); 
    for k in np.arange(0,dur,2.0):
        i=int(k*SR); n=int(.5*SR); 
        if i+n<len(t): pulse[i:i+n]+=np.sin(2*np.pi*65*t[:n])*np.exp(-t[:n]*9)
    m=m+pulse*.8
    fade=np.minimum(1,np.minimum(t/1.5,(dur-t)/1.5)); m*=fade
    return m/np.abs(m).max()
def mix(vo_path, dur, cues, out):
    vo=load(vo_path)  # normalized peak 1
    vo=vo*0.89
    n=int(dur*SR); bus=np.zeros(n)
    bus[:min(n,len(vo))]+=vo[:n]
    bus+=music(dur)*0.075
    for tt,k,*v in cues:
        a=SFX[k]*VOL[k]*(v[0] if v else 1); i=int(tt*SR)
        if i>=n: continue
        m=min(len(a),n-i); bus[i:i+m]+=a[:m]
    pk=np.abs(bus).max()
    if pk>0.98: bus=np.tanh(bus/pk*1.2)/np.tanh(1.2)*0.97
    subprocess.run(["ffmpeg","-v","error","-y","-f","f64le","-ar",str(SR),"-ac","1","-i","-","-ac","2",out],input=bus.astype(np.float64).tobytes())
voice, cues, dur, out = sys.argv[1:5]
mix(voice, float(dur), json.load(open(cues)), out)
