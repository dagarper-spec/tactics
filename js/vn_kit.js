// Utilidades de la herrería de la escena de diálogo (código original del usuario): ruido, materiales, texturas radiales y mallas instanciadas. Solo vista.
window.TT = window.TT || {};
TT.VNKit = {
  // make(): crea las utilidades con THREE ya cargado. dispose() libera las dos texturas.
  make: function () {
    const T = THREE;
const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s);};
const MS=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,flatShading:true,roughness:.95},o));
const MB=(c,o={})=>new T.MeshBasicMaterial(Object.assign({color:c},o));
const radialTex=(rgb,a0,a1)=>{const cn=document.createElement('canvas');cn.width=cn.height=64;const g=cn.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
 r.addColorStop(0,`rgba(${rgb},${a0})`);r.addColorStop(.55,`rgba(${rgb},${a0*.8})`);r.addColorStop(1,`rgba(${rgb},${a1})`);g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(cn);};
const dotTex=radialTex('255,255,255',1,0),blobTex=radialTex('0,0,0',.55,0);
const BX=(w,h,d)=>new T.BoxGeometry(w,h,d),CY=(a,b,h,s=8,o=false)=>new T.CylinderGeometry(a,b,h,s,1,o),IC=r=>new T.IcosahedronGeometry(r,0);
// InstancedMesh con color por instancia (una sola llamada de dibujo por conjunto)
function instanciar(lista,geo,mat,parent){
 const im=new T.InstancedMesh(geo,mat,lista.length),o=new T.Object3D(),col=new T.Color();
 lista.forEach((it,i)=>{o.position.set(...it.p);o.scale.set(...it.s);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,col.setRGB(...it.c));});
 im.castShadow=false;im.receiveShadow=true;parent.add(im);return im;
}
    return { hash, MS, MB, BX, CY, IC, instanciar, dotTex, blobTex, dispose: function () { dotTex.dispose(); blobTex.dispose(); } };
  }
};
// FIN DE ARCHIVO
