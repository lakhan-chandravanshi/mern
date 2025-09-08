import React, {useEffect, useState} from 'react';
import api from '../api/axios';

const Shops = () => {
  const [shops, setShops] = useState([]);
  useEffect(()=>{ fetchShops(); },[]);
  const fetchShops = async ()=>{
    try{
      const res = await api.get('/api/shops');
      setShops(res.data);
    }catch(err){ alert(err.message); }
  }
  return (
    <div>
      <h2>Shops</h2>
      {shops.map(s=>(
        <div key={s._id} style={{border:'1px solid #ccc', padding:10, margin:10}}>
          <h3>{s.name}</h3>
          <p>{s.description}</p>
          <h4>Products:</h4>
          {s.products && s.products.length ? s.products.map(p=>(
            <div key={p._id} style={{paddingLeft:10}}>
              <b>{p.name}</b> - ₹{p.price}
              <p>{p.description}</p>
            </div>
          )) : <p>No products</p>}
        </div>
      ))}
    </div>
  )
}
export default Shops;
