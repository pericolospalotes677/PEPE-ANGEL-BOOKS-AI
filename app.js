const input=document.getElementById('bookFile');
const reader=document.getElementById('reader');
const statusEl=document.getElementById('status');
const titleEl=document.getElementById('bookTitle');
let currentText='';
let fontSize=18;

function showText(text,title){
  currentText=text;
  reader.textContent='';
  const p=document.createElement('p');
  p.textContent=text;
  reader.appendChild(p);
  titleEl.textContent=title;
  statusEl.textContent='Libro cargado correctamente.';
}
input.addEventListener('change',async()=>{
  const file=input.files&&input.files[0]; if(!file)return;
  statusEl.textContent='Abriendo '+file.name+'…';
  try{
    const ext=file.name.split('.').pop().toLowerCase();
    if(ext==='txt'){
      showText(await file.text(),file.name);
    }else if(ext==='pdf'){
      statusEl.textContent='Para leer PDF en esta versión, abre el archivo con un lector PDF del dispositivo. La importación directa de PDF está pendiente.';
      titleEl.textContent=file.name;
    }else if(ext==='epub'){
      if(!window.ePub) throw new Error('No se pudo cargar el lector EPUB. Comprueba la conexión e inténtalo de nuevo.');
      const book=ePub(await file.arrayBuffer());
      const metadata=await book.loaded.metadata;
      titleEl.textContent=metadata.title||file.name;
      const rendition=book.renderTo(reader,{width:'100%',height:'55vh',flow:'scrolled'});
      await rendition.display();
      currentText='Libro EPUB abierto. Utiliza el lector en pantalla para avanzar por sus capítulos.';
      statusEl.textContent='EPUB abierto. La lectura en voz alta del contenido EPUB se incorporará en una próxima mejora.';
    }else{
      throw new Error('Formato no compatible. Selecciona EPUB, PDF o TXT.');
    }
  }catch(e){statusEl.textContent='No se pudo abrir el archivo: '+e.message;}
});
document.getElementById('larger').addEventListener('click',()=>{fontSize=Math.min(32,fontSize+2);reader.style.fontSize=fontSize+'px';});
document.getElementById('smaller').addEventListener('click',()=>{fontSize=Math.max(12,fontSize-2);reader.style.fontSize=fontSize+'px';});
document.getElementById('speak').addEventListener('click',()=>{
  if(!currentText){statusEl.textContent='Primero abre un archivo TXT para escuchar su texto.';return;}
  if(!('speechSynthesis' in window)){statusEl.textContent='La síntesis de voz no está disponible en este dispositivo.';return;}
  speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(currentText);
  utterance.lang='es-ES';
  speechSynthesis.speak(utterance);
});
document.getElementById('stop').addEventListener('click',()=>{if('speechSynthesis' in window)speechSynthesis.cancel();});
