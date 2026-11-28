// The only file that talks to Firebase (free Spark plan)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, updateDoc, doc, query, orderBy, limit, onSnapshot, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

export const db = getFirestore(initializeApp(firebaseConfig));

export async function saveVisitor(name){
  const r = await addDoc(collection(db,"visitors"),{name,createdAt:serverTimestamp()});
  return r.id;
}
export function saveDrawing(visitorId,name,svg){
  return addDoc(collection(db,"drawings"),{visitorId,name,svg,shown:false,createdAt:serverTimestamp()});
}
export function markShown(id){return updateDoc(doc(db,"drawings",id),{shown:true});}
export function watchNewDrawings(cb){
  const q=query(collection(db,"drawings"),orderBy("createdAt","desc"),limit(30));
  return onSnapshot(q,snap=>cb(snap.docs.map(d=>({id:d.id,...d.data()})).filter(d=>d.shown===false&&d.createdAt).reverse()));
}
