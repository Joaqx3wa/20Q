// The DOM remains the accessible interactive face. WebGL adds the molded shell.
export async function initDevice(){
  const device=document.querySelector('.device'),wrap=document.querySelector('.device-wrap'),canvas=document.querySelector('#device-canvas');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let targetX=0,targetY=0;
  wrap.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType==='touch')return;const r=wrap.getBoundingClientRect();targetY=((e.clientX-r.left)/r.width-.5)*5;targetX=-((e.clientY-r.top)/r.height-.5)*4;device.style.setProperty('--rx',targetX+'deg');device.style.setProperty('--ry',targetY+'deg');});
  wrap.addEventListener('pointerleave',()=>{targetX=targetY=0;device.style.setProperty('--rx','0deg');device.style.setProperty('--ry','0deg');});
  // Pinned module. If unavailable, the detailed CSS shell is fully playable.
  let THREE;try{THREE=await import('../assets/three.module.js');}catch{return;}
  let renderer;try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});}catch{return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.4;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(31,1,.1,100);camera.position.set(0,0,8.2);
  const toy=new THREE.Group();scene.add(toy);
  const material=new THREE.MeshPhysicalMaterial({color:0x6544b5,roughness:.18,metalness:.12,clearcoat:1,clearcoatRoughness:.13,transparent:true,opacity:.98});
  // A cut sphere creates a gently flattened face and a thick rounded edge.
  const geometry=new THREE.SphereGeometry(1.95,96,64);const positions=geometry.attributes.position;
  for(let i=0;i<positions.count;i++){const z=positions.getZ(i);positions.setZ(i,Math.min(z*.42,.55));positions.setY(i,positions.getY(i)*1.02);}
  geometry.computeVertexNormals();const body=new THREE.Mesh(geometry,material);toy.add(body);
  for(const radius of [1.67,1.76,1.85]){const ring=new THREE.Mesh(new THREE.TorusGeometry(radius,.012,8,180),new THREE.MeshStandardMaterial({color:0x9370cf,metalness:.45,roughness:.28}));ring.position.z=.55;toy.add(ring);}
  const light=new THREE.DirectionalLight(0xffeaff,4.2);light.position.set(-3,5,6);scene.add(light);scene.add(new THREE.HemisphereLight(0xa3bfff,0x291044,2.1));const rim=new THREE.PointLight(0xb849ff,42,20);rim.position.set(3,-.5,3);scene.add(rim);const fill=new THREE.PointLight(0x5177ff,15,20);fill.position.set(-4,-2,3);scene.add(fill);
  // Procedural glossy reflections require no external environment map.
  const envScene=new THREE.Scene();envScene.background=new THREE.Color(0x333047);
  for(const [x,y,sx,sy]of[[-3,3,2,6],[4,1,1,5],[0,5,5,1]]){const panel=new THREE.Mesh(new THREE.PlaneGeometry(sx,sy),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));panel.position.set(x,y,5);panel.lookAt(0,0,0);envScene.add(panel);}
  const pmrem=new THREE.PMREMGenerator(renderer),env=pmrem.fromScene(envScene);scene.environment=env.texture;pmrem.dispose();
  const clock=new THREE.Clock();let visible=true;
  const render=()=>{if(!visible)return;toy.rotation.y=targetY*.004;toy.rotation.x=targetX*.004;toy.position.y=reduced.matches?-.025:Math.sin(clock.getElapsedTime()*.9)*.012-.025;renderer.render(scene,camera);};
  const resize=()=>{const size=wrap.clientWidth;renderer.setSize(size,size,false);render();};new ResizeObserver(resize).observe(wrap);resize();
  renderer.setAnimationLoop(render);document.addEventListener('visibilitychange',()=>{visible=!document.hidden;renderer.setAnimationLoop(visible?render:null);});
  canvas.dataset.ready='true';
}
