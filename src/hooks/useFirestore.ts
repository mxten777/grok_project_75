import { useState, useEffect } from 'react';
import { collection, addDoc, updateDoc, deleteDoc, doc, getDocs, query, where, orderBy } from 'firebase/firestore';
import { db } from '../firebase/config';

export const useFirestore = <T>(collectionName: string) => {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async (userId?: string) => {
    setLoading(true);
    const q = userId ? query(collection(db, collectionName), where('userId', '==', userId), orderBy('createdAt', 'desc')) : collection(db, collectionName);
    const querySnapshot = await getDocs(q);
    const items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
    setData(items);
    setLoading(false);
  };

  const addItem = async (item: Omit<T, 'id'>) => {
    await addDoc(collection(db, collectionName), item);
    fetchData();
  };

  const updateItem = async (id: string, updates: Partial<T>) => {
    await updateDoc(doc(db, collectionName, id), updates);
    fetchData();
  };

  const deleteItem = async (id: string) => {
    await deleteDoc(doc(db, collectionName, id));
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, [collectionName]);

  return { data, loading, addItem, updateItem, deleteItem, fetchData };
};