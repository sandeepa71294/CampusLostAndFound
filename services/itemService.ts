import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc, Timestamp, Unsubscribe } from 'firebase/firestore';
import { db } from '../config/firebaseConfig';
export type ItemStatus = 'Lost' | 'Found';
export interface ItemInput { title: string; location: string; contact: string; status: ItemStatus }
export interface LostFoundItem extends ItemInput { id: string; createdAt?: Timestamp | null }
const items = collection(db, 'lost_items');
const clean = (item: ItemInput) => ({title:item.title.trim(),location:item.location.trim(),contact:item.contact.trim(),status:item.status});
export async function addItem(item: ItemInput): Promise<string> { return (await addDoc(items,{...clean(item),createdAt:serverTimestamp()})).id; }
export function subscribeToItems(onData:(items:LostFoundItem[])=>void,onError?:(error:Error)=>void):Unsubscribe { return onSnapshot(query(items,orderBy('createdAt','desc')),s=>onData(s.docs.map(d=>({...d.data(),id:d.id} as LostFoundItem))),e=>onError?.(e)); }
export async function updateItem(id:string,item:ItemInput) { await updateDoc(doc(items,id),clean(item)); }
export async function toggleItemStatus(id:string,status:ItemStatus) { await updateDoc(doc(items,id),{status:status==='Lost'?'Found':'Lost'}); }
export async function deleteItem(id:string) { await deleteDoc(doc(items,id)); }
