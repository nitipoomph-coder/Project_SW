let state={
  user:null,cart:[],selectedEmoji:'📱',editingProduct:null,selectedPayment:'credit',
  filterCat:'ทั้งหมด',shippingFilter:'all',assigningShipId:null,
  users:[
    {id:'U001',username:'user_demo',email:'user@shop.com',password:'password',address:'123 ถ.สุขุมวิท กรุงเทพ',role:'user'},
    {id:'ADM1',username:'admin',email:'admin@shop.com',password:'admin',address:'-',role:'admin'},
    {id:'CUR1',username:'สมชาย วิ่งเร็ว',email:'courier1@shop.com',password:'courier1',address:'กรุงเทพกลาง',role:'courier',courierId:'C001'},
    {id:'CUR2',username:'สมหญิง ส่งไว',email:'courier2@shop.com',password:'courier2',address:'กรุงเทพเหนือ',role:'courier',courierId:'C002'},
    {id:'CUR3',username:'บุญมี ส่งดี',email:'courier3@shop.com',password:'courier3',address:'กรุงเทพใต้',role:'courier',courierId:'C003'},
    {id:'CUR4',username:'มานะ รวดเร็ว',email:'courier4@shop.com',password:'courier4',address:'กรุงเทพตะวันออก',role:'courier',courierId:'C004'}
  ],
  products:[
    {id:'P001',name:'iPhone 15 Pro',category:'อิเล็กทรอนิกส์',price:42900,stock:25,emoji:'📱',badge:'ขายดี'},
    {id:'P002',name:'MacBook Air M3',category:'อิเล็กทรอนิกส์',price:41900,stock:12,emoji:'💻',badge:'ใหม่'},
    {id:'P003',name:'เสื้อยืด Premium',category:'แฟชั่น',price:590,stock:200,emoji:'👗',badge:null},
    {id:'P004',name:'Nike Air Max',category:'แฟชั่น',price:3990,stock:45,emoji:'👟',badge:'ลด 20%'},
    {id:'P005',name:'PlayStation 5',category:'อิเล็กทรอนิกส์',price:17900,stock:8,emoji:'🎮',badge:'ใหม่'},
    {id:'P006',name:'Sony WH-1000XM5',category:'อิเล็กทรอนิกส์',price:11900,stock:30,emoji:'🎧',badge:null},
    {id:'P007',name:'ฟิตเนสชุดเซ็ต',category:'กีฬา',price:2490,stock:60,emoji:'⚽',badge:null},
    {id:'P008',name:'กล้อง Mirrorless',category:'อิเล็กทรอนิกส์',price:28900,stock:15,emoji:'📸',badge:'ขายดี'}
  ],
  orders:[
    {id:'ORD-001',userId:'U001',items:[{productId:'P001',qty:1,price:42900}],total:42900,status:'shipped',date:'2025-01-15',payment:'credit',address:'123 ถ.สุขุมวิท'},
    {id:'ORD-002',userId:'U001',items:[{productId:'P006',qty:1,price:11900},{productId:'P003',qty:2,price:590}],total:13080,status:'delivered',date:'2025-01-10',payment:'transfer',address:'123 ถ.สุขุมวิท'}
  ],
  couriers:[
    {id:'C001',name:'สมชาย วิ่งเร็ว',phone:'081-111-2222',vehicle:'มอเตอร์ไซค์',zone:'กรุงเทพกลาง',activeOrders:3,status:'available'},
    {id:'C002',name:'สมหญิง ส่งไว',phone:'082-333-4444',vehicle:'รถยนต์',zone:'กรุงเทพเหนือ',activeOrders:1,status:'available'},
    {id:'C003',name:'บุญมี ส่งดี',phone:'083-555-6666',vehicle:'มอเตอร์ไซค์',zone:'กรุงเทพใต้',activeOrders:5,status:'busy'},
    {id:'C004',name:'มานะ รวดเร็ว',phone:'084-777-8888',vehicle:'รถยนต์',zone:'กรุงเทพตะวันออก',activeOrders:2,status:'available'}
  ],
  shipments:[
    {id:'SHP-001',orderId:'ORD-001',courierId:'C001',status:'dispatched',dispatchDate:'2025-01-16',deliveryDate:null,trackingCode:'TH123456789',address:'123 ถ.สุขุมวิท กรุงเทพ',steps:{received:true,assigned:true,packaged:true,dispatched:true,delivered:false}},
    {id:'SHP-002',orderId:'ORD-002',courierId:'C002',status:'delivered',dispatchDate:'2025-01-11',deliveryDate:'2025-01-12',trackingCode:'TH987654321',address:'123 ถ.สุขุมวิท กรุงเทพ',steps:{received:true,assigned:true,packaged:true,dispatched:true,delivered:true}}
  ],
  reviews:[
    {id:'R001',userId:'U001',username:'user_demo',productId:'P001',productName:'iPhone 15 Pro',rating:5,comment:'ดีมากๆ ส่งเร็ว แพ็คดี ของแท้แน่นอน',date:'2025-01-16'},
    {id:'R002',userId:'U001',username:'user_demo',productId:'P006',productName:'Sony WH-1000XM5',rating:4,comment:'เสียงดีมาก ตัดเสียงเยี่ยม คุ้มค่า',date:'2025-01-12'}
  ]
};

// AUTH
function switchAuth(tab){
  document.getElementById('login-form').style.display=tab==='login'?'block':'none';
  document.getElementById('reg-form').style.display=tab==='register'?'block':'none';
  document.getElementById('login-tab').classList.toggle('active',tab==='login');
  document.getElementById('reg-tab').classList.toggle('active',tab==='register');
}
function doLogin(){
  const email=document.getElementById('login-email').value.trim();
  const pass=document.getElementById('login-pass').value.trim();
  const user=state.users.find(u=>u.email===email&&u.password===pass);
  if(!user){showToast('อีเมลหรือรหัสผ่านไม่ถูกต้อง','error');return;}
  state.user=user;
  document.getElementById('user-label').textContent='สวัสดี, '+user.username;
  document.getElementById('page-auth').style.display='none';
  if(user.role==='admin') goPage('admin');
  else if(user.role==='courier') goPage('courier');
  else goPage('home');
  showToast('✅ เข้าสู่ระบบสำเร็จ!','success');
}
function doRegister(){
  const username=document.getElementById('reg-user').value.trim();
  const email=document.getElementById('reg-email').value.trim();
  const addr=document.getElementById('reg-addr').value.trim();
  const pass=document.getElementById('reg-pass').value.trim();
  if(!username||!email||!pass){showToast('กรุณากรอกข้อมูลให้ครบ','error');return;}
  if(state.users.find(u=>u.email===email)){showToast('อีเมลนี้ถูกใช้งานแล้ว','error');return;}
  const user={id:'U'+Date.now(),username,email,password:pass,address:addr,role:'user'};
  state.users.push(user);state.user=user;
  document.getElementById('user-label').textContent='สวัสดี, '+user.username;
  document.getElementById('page-auth').style.display='none';
  goPage('home');showToast('🎉 สมัครสมาชิกสำเร็จ!','success');
}
function doLogout(){
  state.user=null;state.cart=[];updateCartCount();
  document.getElementById('page-auth').style.display='flex';
  document.querySelectorAll('.page,#page-admin,#page-courier').forEach(p=>{p.style.display='none';p.classList.remove('active');});
  showToast('ออกจากระบบแล้ว');
}

// NAV
function goPage(page){
  document.querySelectorAll('.page').forEach(p=>{p.style.display='none';p.classList.remove('active');});
  document.getElementById('page-admin').style.display='none';
  document.getElementById('page-courier').style.display='none';
  if(page==='admin'){
    if(!state.user||state.user.role!=='admin'){showToast('คุณไม่มีสิทธิ์เข้าถึง Admin','error');return;}
    document.getElementById('page-admin').style.display='block';renderAdminDashboard();
  }else if(page==='courier'){
    if(!state.user||state.user.role!=='courier'){showToast('คุณไม่มีสิทธิ์เข้าถึงหน้านี้','error');return;}
    document.getElementById('page-courier').style.display='block';renderCourierDashboard();
  }else{
    const el=document.getElementById('page-'+page);if(!el)return;
    el.style.display='block';el.classList.add('active');
  }
  document.querySelectorAll('.nav-tab').forEach(t=>t.classList.remove('active'));
  const map={home:0,products:1,orders:2,shipping:3,reviews:4,profile:5,admin:6,courier:6};
  document.querySelectorAll('.nav-tab')[map[page]]?.classList.add('active');
  if(page==='home')renderHomeProducts();
  if(page==='products')renderAllProducts();
  if(page==='cart')renderCart();
  if(page==='orders')renderUserOrders();
  if(page==='shipping')renderShippingPage();
  if(page==='reviews')renderReviews();
  if(page==='profile')renderProfile();
  if(page==='checkout')renderCheckoutSummary();
}

// PRODUCTS
function getProductBg(cat){return{'อิเล็กทรอนิกส์':'#e0f2fe','แฟชั่น':'#fce7f3','อาหาร':'#fef9c3','กีฬา':'#dcfce7','บ้านและสวน':'#f0fdf4'}[cat]||'#f3f4f6';}
function productCard(p){
  return`<div class="product-card"><div class="product-img" style="background:${getProductBg(p.category)}">${p.badge?`<div class="product-badge">${p.badge}</div>`:''}<span style="font-size:3rem">${p.emoji}</span></div><div class="product-info"><div class="stars">⭐⭐⭐⭐ <span style="color:var(--muted);font-size:0.7rem">(${Math.floor(Math.random()*80+20)})</span></div><div class="product-name">${p.name}</div><div class="product-cat">${p.category}</div><div class="product-row"><div><div class="product-price">฿${p.price.toLocaleString()}</div><div class="product-stock">สต็อก ${p.stock}</div></div><button class="add-cart-btn" onclick="event.stopPropagation();addToCart('${p.id}')">+</button></div></div></div>`;
}
function renderHomeProducts(){document.getElementById('home-products').innerHTML=state.products.slice(0,4).map(productCard).join('');}
function renderAllProducts(){
  const cats=['ทั้งหมด',...new Set(state.products.map(p=>p.category))];
  document.getElementById('filter-row').innerHTML=cats.map(c=>`<button class="filter-btn ${state.filterCat===c?'active':''}" onclick="setFilter('${c}')">${c}</button>`).join('');
  const filtered=state.filterCat==='ทั้งหมด'?state.products:state.products.filter(p=>p.category===state.filterCat);
  document.getElementById('all-products').innerHTML=filtered.map(productCard).join('');
}
function setFilter(cat){state.filterCat=cat;renderAllProducts();}

// CART
function addToCart(productId){
  const p=state.products.find(p=>p.id===productId);if(!p)return;
  const ex=state.cart.find(i=>i.productId===productId);
  ex?ex.qty++:state.cart.push({productId,qty:1,price:p.price,name:p.name,emoji:p.emoji});
  updateCartCount();showToast(`🛒 เพิ่ม ${p.name} แล้ว`,'success');
}
function updateCartCount(){document.getElementById('cart-count').textContent=state.cart.reduce((s,i)=>s+i.qty,0);}
function renderCart(){
  const el=document.getElementById('cart-content');
  if(state.cart.length===0){el.innerHTML='<div class="empty" style="grid-column:1/-1"><div class="empty-icon">🛒</div><p>ตะกร้าว่างเปล่า</p><button class="btn-sm" style="margin-top:9px" onclick="goPage(\'products\')">เลือกซื้อสินค้า</button></div>';return;}
  const total=state.cart.reduce((s,i)=>s+i.price*i.qty,0),ship=total>1000?0:50;
  el.innerHTML=`<div class="cart-items"><h3 style="font-family:'Syne',sans-serif;font-weight:700;margin-bottom:12px">รายการ (${state.cart.length})</h3>${state.cart.map((item,idx)=>`<div class="cart-item"><div class="cart-item-img">${item.emoji}</div><div class="cart-item-info"><div class="cart-item-name">${item.name}</div><div class="cart-item-price">฿${item.price.toLocaleString()}</div><div class="qty-ctrl"><button class="qty-btn" onclick="changeQty(${idx},-1)">−</button><span class="qty-num">${item.qty}</span><button class="qty-btn" onclick="changeQty(${idx},1)">+</button></div></div><button class="cart-remove" onclick="removeCartItem(${idx})">✕</button></div>`).join('')}</div><div class="cart-summary"><div class="summary-title">สรุปคำสั่งซื้อ</div><div class="summary-row"><span>ยอดรวม</span><span>฿${total.toLocaleString()}</span></div><div class="summary-row"><span>ค่าจัดส่ง</span><span>${ship===0?'<span style="color:var(--green)">ฟรี!</span>':'฿'+ship}</span></div><div class="summary-row total"><span>ยอดสุทธิ</span><span>฿${(total+ship).toLocaleString()}</span></div><button class="checkout-btn" onclick="goPage('checkout')">ชำระเงิน →</button></div>`;
}
function changeQty(idx,d){state.cart[idx].qty+=d;if(state.cart[idx].qty<=0)state.cart.splice(idx,1);updateCartCount();renderCart();}
function removeCartItem(idx){state.cart.splice(idx,1);updateCartCount();renderCart();}

// CHECKOUT
function selectPay(el,m){state.selectedPayment=m;document.querySelectorAll('.pay-opt').forEach(o=>o.classList.remove('selected'));el.classList.add('selected');}
function renderCheckoutSummary(){
  const total=state.cart.reduce((s,i)=>s+i.price*i.qty,0),ship=total>1000?0:50;
  if(state.user){document.getElementById('ship-name').value=state.user.username;document.getElementById('ship-addr').value=state.user.address;}
  document.getElementById('checkout-summary').innerHTML=`<div class="cart-summary" style="position:sticky;top:70px;"><div class="summary-title">สรุปรายการ</div>${state.cart.map(i=>`<div class="summary-row" style="font-size:0.78rem"><span>${i.emoji} ${i.name} ×${i.qty}</span><span>฿${(i.price*i.qty).toLocaleString()}</span></div>`).join('')}<hr style="border:none;border-top:1px solid var(--border);margin:8px 0"><div class="summary-row"><span>ค่าจัดส่ง</span><span>${ship===0?'<span style="color:var(--green)">ฟรี</span>':'฿'+ship}</span></div><div class="summary-row total"><span>ยอดรวม</span><span>฿${(total+ship).toLocaleString()}</span></div></div>`;
}
function placeOrder(){
  if(!state.user){showToast('กรุณาเข้าสู่ระบบก่อน','error');return;}
  if(state.cart.length===0){showToast('ตะกร้าว่างเปล่า','error');return;}
  const name=document.getElementById('ship-name').value,addr=document.getElementById('ship-addr').value;
  if(!name||!addr){showToast('กรุณากรอกที่อยู่จัดส่ง','error');return;}
  const total=state.cart.reduce((s,i)=>s+i.price*i.qty,0);
  const orderId='ORD-'+Date.now().toString().slice(-6);
  const order={id:orderId,userId:state.user.id,items:state.cart.map(i=>({productId:i.productId,qty:i.qty,price:i.price,name:i.name})),total,status:'pending',date:new Date().toISOString().split('T')[0],payment:state.selectedPayment,address:addr+', '+name};
  state.orders.unshift(order);
  const sId='SHP-'+Date.now().toString().slice(-6);
  const tracking='TH'+Math.floor(Math.random()*9e11+1e11);
  state.shipments.unshift({id:sId,orderId:orderId,courierId:null,status:'pending',dispatchDate:null,deliveryDate:null,trackingCode:tracking,address:addr+', '+name,steps:{received:true,assigned:false,packaged:false,dispatched:false,delivered:false}});
  state.cart=[];updateCartCount();
  document.getElementById('success-order-id').textContent='ออเดอร์: '+orderId+' | Tracking: '+tracking;
  goPage('success');showToast('🎉 สั่งซื้อสำเร็จ!','success');
}

// ORDERS
const statusTH={pending:'รอดำเนินการ',processing:'กำลังเตรียม',shipped:'กำลังจัดส่ง',delivered:'ส่งสำเร็จ'};
function renderUserOrders(){
  const my=state.orders.filter(o=>!state.user||o.userId===state.user.id);
  const el=document.getElementById('user-orders-list');
  if(my.length===0){el.innerHTML='<div class="empty"><div class="empty-icon">📦</div><p>ยังไม่มีคำสั่งซื้อ</p></div>';return;}
  el.innerHTML=my.map(o=>{
    const shp=state.shipments.find(s=>s.orderId===o.id);
    const names=o.items.map(i=>{const p=state.products.find(p=>p.id===i.productId);return p?`${p.emoji} ${p.name} ×${i.qty}`:i.name||'สินค้า';});
    return`<div class="order-card"><div class="order-top"><div class="order-id">${o.id}</div><span class="status-badge ${o.status}">${statusTH[o.status]}</span></div><div class="order-items-preview">${names.map(n=>`<span class="order-item-tag">${n}</span>`).join('')}</div><div class="order-bottom"><span>📅 ${o.date}${shp?' | 🔍 '+shp.trackingCode:''}</span><div style="display:flex;align-items:center;gap:7px;">${shp?`<button onclick="goPage('shipping')" style="background:var(--accent2);color:white;border:none;padding:3px 9px;border-radius:5px;cursor:pointer;font-size:0.73rem;font-weight:600;">🚚 ติดตาม</button>`:''}<span class="order-total">฿${o.total.toLocaleString()}</span></div></div></div>`;
  }).join('');
}

// SHIPPING
const shipStatusLabel={pending:'รอรับออเดอร์',assigned:'มอบหมาย Courier',packaging:'แพ็คสินค้า',dispatched:'กำลังจัดส่ง',delivered:'ส่งสำเร็จ'};
const shipStatusCls={pending:'pending',assigned:'assigned',packaging:'packaging',dispatched:'dispatched',delivered:'delivered'};

function renderShippingPage(){renderFlowTrack();renderShipmentList();}

function renderFlowTrack(){
  const myOrderIds=state.orders.filter(o=>state.user?.role!=='admin'&&o.userId===state.user?.id).map(o=>o.id);
  const ships=state.user?.role==='admin'?state.shipments:state.shipments.filter(s=>myOrderIds.includes(s.orderId));
  const latest=ships[0];
  const steps=[{key:'received',label:'รับออเดอร์',icon:'📋'},{key:'assigned',label:'มอบหมาย Courier',icon:'🏍️'},{key:'packaged',label:'แพ็คสินค้า',icon:'📦'},{key:'dispatched',label:'จัดส่ง',icon:'🚚'},{key:'delivered',label:'ส่งสำเร็จ',icon:'✅'}];
  if(!latest){document.getElementById('shipping-flow-track').innerHTML='';return;}
  const html=steps.map((s,i)=>{
    const done=latest.steps[s.key];
    const active=!done&&(i===0||latest.steps[steps[i-1]?.key]);
    const cls=done?'done':active?'active':'pending-step';
    const lCls=done?'done-label':active?'active-label':'';
    const arrow=i<steps.length-1?'<div class="flow-arrow">→</div>':'';
    return`<div class="flow-step"><div class="flow-dot ${cls}">${s.icon}</div><div class="flow-label ${lCls}">${s.label}</div></div>${arrow}`;
  }).join('');
  document.getElementById('shipping-flow-track').innerHTML=`<div style="margin-bottom:8px;font-size:0.78rem;color:var(--muted)">📦 ล่าสุด: <strong style="color:var(--ink)">${latest.orderId}</strong> | 🔍 <strong style="color:var(--accent2)">${latest.trackingCode}</strong></div><div class="flow-track">${html}</div>`;
}

function showShippingTab(filter,btn){
  state.shippingFilter=filter;
  document.querySelectorAll('#shipping-tabs .filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');renderShipmentList();
}

function renderShipmentList(){
  const myOrderIds=state.user?.role!=='admin'?state.orders.filter(o=>o.userId===state.user?.id).map(o=>o.id):null;
  let ships=myOrderIds?state.shipments.filter(s=>myOrderIds.includes(s.orderId)):state.shipments;
  if(state.shippingFilter!=='all')ships=ships.filter(s=>s.status===state.shippingFilter);
  if(ships.length===0){document.getElementById('shipment-list-wrap').innerHTML='<div class="empty"><div class="empty-icon">🚚</div><p>ไม่มีพัสดุในหมวดนี้</p></div>';return;}
  document.getElementById('shipment-list-wrap').innerHTML=`<div class="shipment-grid">${ships.map(shipmentCard).join('')}</div>`;
}

function shipmentCard(s){
  const courier=state.couriers.find(c=>c.id===s.courierId);
  const prog={pending:10,assigned:30,packaging:55,dispatched:75,delivered:100}[s.status]||0;
  const isUser=state.user?.role!=='admin';
  return`<div class="shipment-card">
    <div class="shipment-header">
      <div><div class="shipment-id">${s.id}</div><div style="font-size:0.73rem;color:var(--muted);margin-top:1px">ออเดอร์: ${s.orderId}</div></div>
      <span class="status-badge ${shipStatusCls[s.status]}">${shipStatusLabel[s.status]}</span>
    </div>
    <div class="shipment-info-row"><span class="icon">🔍</span><span>Tracking:</span> <strong>${s.trackingCode}</strong></div>
    <div class="shipment-info-row"><span class="icon">📍</span><span>ที่อยู่:</span> <strong style="font-size:0.78rem">${s.address}</strong></div>
    ${courier?`<div class="shipment-info-row"><span class="icon">🏍️</span><span>Courier:</span> <span class="courier-tag">🧑 ${courier.name} | ☎️ ${courier.phone}</span></div>`:'<div class="shipment-info-row"><span class="icon">🏍️</span><span style="color:var(--muted)">ยังไม่มี Courier</span></div>'}
    ${s.dispatchDate?`<div class="shipment-info-row"><span class="icon">📅</span><span>จัดส่งวันที่:</span> <strong>${s.dispatchDate}</strong></div>`:''}
    ${s.deliveryDate?`<div class="shipment-info-row"><span class="icon">✅</span><span>ส่งถึงวันที่:</span> <strong>${s.deliveryDate}</strong></div>`:''}
    <div style="margin-top:12px;">
      <div style="display:flex;justify-content:space-between;font-size:0.74rem;margin-bottom:4px"><span style="font-weight:600;color:var(--muted)">ความคืบหน้า</span><span style="color:var(--accent2);font-weight:700">${prog}%</span></div>
      <div class="progress-bar-wrap"><div class="progress-bar" style="width:${prog}%"></div></div>
      <div class="progress-label"><span>รับออเดอร์</span><span>ส่งสำเร็จ</span></div>
    </div>
    ${s.status==='dispatched'&&isUser?`<div class="delivery-confirm-card"><div class="delivery-confirm-icon">📬</div><div class="delivery-confirm-text"><h4>รับพัสดุแล้ว?</h4><p>กดยืนยันเมื่อได้รับสินค้า</p></div><button class="confirm-del-btn" onclick="confirmDelivery('${s.id}')">ยืนยันรับ ✓</button></div>`:''}
  </div>`;
}

function confirmDelivery(shipId){
  const s=state.shipments.find(s=>s.id===shipId);if(!s)return;
  s.status='delivered';s.deliveryDate=new Date().toISOString().split('T')[0];s.steps.delivered=true;
  const o=state.orders.find(o=>o.id===s.orderId);if(o)o.status='delivered';
  renderShippingPage();showToast('✅ ยืนยันรับสินค้าแล้ว! ขอบคุณที่ใช้บริการ 🎉','success');
}

// REVIEWS
let selectedStar=0;
function setStar(n){selectedStar=n;document.querySelectorAll('#star-picker .star-pick').forEach((s,i)=>{s.textContent=i<n?'⭐':'☆';});}
function renderReviews(){
  document.getElementById('review-product').innerHTML=state.products.map(p=>`<option value="${p.id}">${p.emoji} ${p.name}</option>`).join('');
  document.getElementById('review-list').innerHTML=state.reviews.map(r=>`<div class="review-card"><div class="review-header"><div><div class="reviewer">${r.username}</div><div>${'⭐'.repeat(r.rating)}</div></div><div style="font-size:0.74rem;color:var(--muted)">${r.productName} • ${r.date}</div></div><p class="review-text">${r.comment}</p></div>`).join('');
}
function submitReview(){
  if(selectedStar===0){showToast('กรุณาเลือกคะแนน','error');return;}
  const comment=document.getElementById('review-comment').value.trim();
  if(!comment){showToast('กรุณาเขียนความคิดเห็น','error');return;}
  const pId=document.getElementById('review-product').value;
  const p=state.products.find(p=>p.id===pId);
  state.reviews.unshift({id:'R'+Date.now(),userId:state.user?.id||'guest',username:state.user?.username||'Guest',productId:pId,productName:p?.name||'',rating:selectedStar,comment,date:new Date().toISOString().split('T')[0]});
  document.getElementById('review-comment').value='';setStar(0);renderReviews();
  showToast('✅ ส่งรีวิวแล้ว!','success');
}

// PROFILE
function renderProfile(){
  if(!state.user)return;
  document.getElementById('profile-avatar').textContent=state.user.username[0].toUpperCase();
  document.getElementById('profile-info').innerHTML=`<p style="color:var(--muted);font-size:0.8rem">สมาชิกตั้งแต่ 2025 • ${state.user.role==='admin'?'🔧 Admin':'👤 สมาชิก'}</p>`;
  document.getElementById('edit-username').value=state.user.username;
  document.getElementById('edit-email').value=state.user.email;
  document.getElementById('edit-address').value=state.user.address||'';
}
function saveProfile(){
  state.user.username=document.getElementById('edit-username').value;
  state.user.email=document.getElementById('edit-email').value;
  state.user.address=document.getElementById('edit-address').value;
  document.getElementById('user-label').textContent='สวัสดี, '+state.user.username;
  showToast('✅ บันทึกข้อมูลแล้ว','success');
}

// ADMIN
let currentAdminSection='dashboard';
function adminNav(section,el){
  currentAdminSection=section;
  document.querySelectorAll('.admin-menu-item').forEach(m=>m.classList.remove('active'));
  el.classList.add('active');renderAdminSection(section);
}
function renderAdminDashboard(){renderAdminSection('dashboard');}
function renderAdminSection(s){
  const el=document.getElementById('admin-content');
  if(s==='dashboard')el.innerHTML=dashboardHTML();
  else if(s==='products-admin')el.innerHTML=adminProductsHTML();
  else if(s==='orders-admin')el.innerHTML=adminOrdersHTML();
  else if(s==='users-admin')el.innerHTML=adminUsersHTML();
  else if(s==='shipping-admin')el.innerHTML=adminShippingHTML();
  else if(s==='couriers-admin')el.innerHTML=adminCouriersHTML();
  else if(s==='analytics')el.innerHTML=analyticsHTML();
  else if(s==='reports')el.innerHTML=reportsHTML();
}

function dashboardHTML(){
  const revenue=state.orders.reduce((s,o)=>s+o.total,0);
  const pendingShip=state.shipments.filter(s=>s.status!=='delivered').length;
  const h=[60,75,45,85,70,90,65],days=['จ','อ','พ','พฤ','ศ','ส','อา'];
  return`<div class="admin-header"><h2>📊 แดชบอร์ด</h2><p>ภาพรวมระบบทั้งหมด</p></div>
  <div class="stats-grid">
    <div class="stat-card revenue"><div class="stat-val">฿${revenue.toLocaleString()}</div><div class="stat-label">รายได้รวม</div><div class="stat-change up">↑ 12.5%</div></div>
    <div class="stat-card orders"><div class="stat-val">${state.orders.length}</div><div class="stat-label">คำสั่งซื้อ</div><div class="stat-change up">↑ 8 รายการวันนี้</div></div>
    <div class="stat-card users"><div class="stat-val">${state.users.filter(u=>u.role!=='admin').length}</div><div class="stat-label">ผู้ใช้</div></div>
    <div class="stat-card shipping"><div class="stat-val" style="color:var(--orange)">${pendingShip}</div><div class="stat-label">พัสดุรอจัดส่ง</div><div class="stat-change down">ต้องดำเนินการ</div></div>
  </div>
  <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px">
    <div class="admin-card"><div class="admin-card-header"><div class="admin-card-title">ยอดขายรายสัปดาห์</div></div>
      <div class="chart-bar-wrap">${h.map(v=>`<div class="chart-bar" style="height:${v}%"></div>`).join('')}</div>
      <div class="chart-labels">${days.map(d=>`<div class="chart-label">${d}</div>`).join('')}</div>
    </div>
    <div class="admin-card"><div class="admin-card-header"><div class="admin-card-title">พัสดุล่าสุด</div></div>
      ${state.shipments.slice(0,4).map(s=>`<div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:0.8rem"><span style="color:var(--accent2)">${s.id}</span><span class="status-badge ${shipStatusCls[s.status]}">${shipStatusLabel[s.status]}</span></div>`).join('')}
    </div>
  </div>`;
}

function adminProductsHTML(){
  return`<div class="admin-header"><h2>📦 จัดการสินค้า</h2><p>${state.products.length} รายการ</p></div>
  <div class="admin-card"><div class="admin-card-header"><div class="admin-card-title">รายการสินค้า</div><button class="btn-sm green" onclick="openProductModal(null)">+ เพิ่มสินค้า</button></div>
  <table><thead><tr><th>สินค้า</th><th>หมวดหมู่</th><th>ราคา</th><th>สต็อก</th><th>จัดการ</th></tr></thead>
  <tbody>${state.products.map(p=>`<tr><td><span>${p.emoji}</span> ${p.name}</td><td><span class="badge" style="background:#e0e7ff;color:var(--purple)">${p.category}</span></td><td>฿${p.price.toLocaleString()}</td><td><span style="color:${p.stock<15?'var(--accent)':'var(--green)'};font-weight:600">${p.stock}</span></td><td><button class="btn-sm" onclick="openProductModal('${p.id}')">แก้ไข</button> <button class="btn-sm red" onclick="deleteProduct('${p.id}')">ลบ</button></td></tr>`).join('')}
  </tbody></table></div>`;
}

function adminOrdersHTML(){
  return`<div class="admin-header"><h2>🛒 จัดการออเดอร์</h2></div>
  <div class="admin-card"><table><thead><tr><th>รหัส</th><th>ผู้สั่ง</th><th>ยอด</th><th>ออเดอร์</th><th>พัสดุ</th><th>วันที่</th><th>อัพเดต</th></tr></thead>
  <tbody>${state.orders.map(o=>{
    const user=state.users.find(u=>u.id===o.userId);
    const shp=state.shipments.find(s=>s.orderId===o.id);
    return`<tr><td style="color:var(--accent2);font-weight:600">${o.id}</td><td>${user?.username||'N/A'}</td><td>฿${o.total.toLocaleString()}</td><td><span class="status-badge ${o.status}">${statusTH[o.status]}</span></td><td>${shp?`<span class="status-badge ${shipStatusCls[shp.status]}">${shipStatusLabel[shp.status]}</span>`:'—'}</td><td>${o.date}</td><td><select onchange="updateOrderStatus('${o.id}',this.value)" style="padding:3px 7px;border:1px solid var(--border);border-radius:5px;font-size:0.76rem;outline:none;">${['pending','processing','shipped','delivered'].map(s=>`<option value="${s}" ${o.status===s?'selected':''}>${statusTH[s]}</option>`).join('')}</select></td></tr>`;
  }).join('')}</tbody></table></div>`;
}

function adminUsersHTML(){
  return`<div class="admin-header"><h2>👥 จัดการผู้ใช้</h2></div>
  <div class="admin-card"><table><thead><tr><th>ID</th><th>ชื่อ</th><th>อีเมล</th><th>สิทธิ์</th><th>ออเดอร์</th></tr></thead>
  <tbody>${state.users.map(u=>`<tr><td style="font-size:0.75rem;color:var(--muted)">${u.id}</td><td><strong>${u.username}</strong></td><td>${u.email}</td><td><span class="badge" style="background:${u.role==='admin'?'#fef3c7':'#d1fae5'};color:${u.role==='admin'?'#d97706':'var(--green)'}">${u.role}</span></td><td>${state.orders.filter(o=>o.userId===u.id).length}</td></tr>`).join('')}
  </tbody></table></div>`;
}

// ADMIN SHIPPING
function adminShippingHTML(){
  const stats=[
    {s:'pending',label:'รับออเดอร์',icon:'📋',bg:'#fef3c7',tc:'#d97706'},
    {s:'assigned',label:'มอบหมาย',icon:'🏍️',bg:'#ffedd5',tc:'var(--orange)'},
    {s:'packaging',label:'แพ็คสินค้า',icon:'📦',bg:'#fef9c3',tc:'#ca8a04'},
    {s:'dispatched',label:'กำลังส่ง',icon:'🚚',bg:'#cffafe',tc:'#0891b2'},
    {s:'delivered',label:'ส่งสำเร็จ',icon:'✅',bg:'#d1fae5',tc:'var(--green)'}
  ];
  return`<div class="admin-header"><h2>🚚 จัดการจัดส่ง</h2><p>Flow: รับออเดอร์ → มอบหมาย Courier → แพ็คสินค้า → จัดส่ง → ส่งสำเร็จ</p></div>
  <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:20px;">
    ${stats.map(item=>`<div style="background:${item.bg};border-radius:12px;padding:14px;text-align:center;border:1.5px solid ${item.tc}30;">
      <div style="font-size:1.6rem;margin-bottom:5px">${item.icon}</div>
      <div style="font-weight:700;font-size:1.25rem;color:${item.tc}">${state.shipments.filter(s=>s.status===item.s).length}</div>
      <div style="font-size:0.72rem;color:var(--muted);font-weight:600">${item.label}</div>
    </div>`).join('')}
  </div>
  <div class="admin-card"><div class="admin-card-header"><div class="admin-card-title">รายการพัสดุทั้งหมด</div></div>
  <table><thead><tr><th>พัสดุ</th><th>ออเดอร์</th><th>Tracking</th><th>Courier</th><th>สถานะ</th><th>วันจัดส่ง</th><th>Action</th></tr></thead>
  <tbody>${state.shipments.map(s=>{
    const courier=state.couriers.find(c=>c.id===s.courierId);
    return`<tr><td style="color:var(--accent2);font-weight:600">${s.id}</td><td>${s.orderId}</td><td style="font-size:0.78rem;font-family:monospace">${s.trackingCode}</td><td>${courier?courier.name:'<span style="color:var(--muted)">ยังไม่ได้รับ</span>'}</td><td><span class="status-badge ${shipStatusCls[s.status]}">${shipStatusLabel[s.status]}</span></td><td>${s.dispatchDate||'—'}</td><td style="display:flex;gap:4px;flex-wrap:wrap">
      ${s.status==='pending'?`<button class="btn-sm orange" onclick="openAssignModal('${s.id}')">มอบหมาย</button>`:''}
      ${s.status==='assigned'?`<button class="btn-sm" onclick="advanceShipment('${s.id}','packaging')">แพ็คสินค้า</button>`:''}
      ${s.status==='packaging'?`<button class="btn-sm green" onclick="advanceShipment('${s.id}','dispatched')">จัดส่ง</button>`:''}
      ${s.status==='dispatched'?`<button class="btn-sm green" onclick="advanceShipment('${s.id}','delivered')">ยืนยันส่ง</button>`:''}
      ${s.status==='delivered'?`<span style="color:var(--green);font-size:0.78rem;font-weight:600">✓ เสร็จสิ้น</span>`:''}
    </td></tr>`;
  }).join('')}</tbody></table></div>`;
}

function adminCouriersHTML(){
  return`<div class="admin-header"><h2>🏍️ Courier</h2><p>${state.couriers.length} คน</p></div>
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:12px;margin-bottom:18px;">
    ${state.couriers.map(c=>`<div class="courier-card">
      <div class="courier-avatar">${c.name[0]}</div>
      <div class="courier-info">
        <div class="courier-name">${c.name}</div>
        <div class="courier-details">☎️ ${c.phone} | ${c.vehicle}</div>
        <div class="courier-details">📍 ${c.zone}</div>
        <div class="courier-orders">📦 งานปัจจุบัน: ${c.activeOrders}</div>
      </div>
      <span class="status-badge ${c.status==='available'?'shipped':'processing'}">${c.status==='available'?'พร้อม':'ยุ่ง'}</span>
    </div>`).join('')}
  </div>
  <div class="admin-card"><div class="admin-card-header"><div class="admin-card-title">ตารางงาน Courier</div></div>
  <table><thead><tr><th>ชื่อ</th><th>ยานพาหนะ</th><th>โซน</th><th>งานที่รับ</th><th>สถานะ</th></tr></thead>
  <tbody>${state.couriers.map(c=>`<tr><td><strong>${c.name}</strong><br><span style="font-size:0.74rem;color:var(--muted)">${c.phone}</span></td><td>${c.vehicle}</td><td>${c.zone}</td><td>${state.shipments.filter(s=>s.courierId===c.id&&s.status!=='delivered').length} งาน</td><td><span class="status-badge ${c.status==='available'?'shipped':'processing'}">${c.status==='available'?'พร้อม':'ยุ่ง'}</span></td></tr>`).join('')}
  </tbody></table></div>`;
}

function openAssignModal(shipId){
  state.assigningShipId=shipId;
  const shp=state.shipments.find(s=>s.id===shipId);
  document.getElementById('assign-order-label').textContent=shp?.orderId||shipId;
  const avail=state.couriers.filter(c=>c.status==='available');
  document.getElementById('courier-select-list').innerHTML=avail.map(c=>`<div class="courier-card"><div class="courier-avatar" style="width:40px;height:40px;font-size:0.92rem">${c.name[0]}</div><div class="courier-info"><div class="courier-name">${c.name}</div><div class="courier-details">${c.vehicle} | ${c.zone}</div></div><button class="assign-btn" onclick="assignCourier('${c.id}')">มอบหมาย</button></div>`).join('')||'<p style="color:var(--muted);text-align:center;padding:16px">ไม่มี Courier ว่าง</p>';
  document.getElementById('assign-modal').classList.add('open');
}
function assignCourier(courierId){
  const s=state.shipments.find(s=>s.id===state.assigningShipId);if(!s)return;
  s.courierId=courierId;s.status='assigned';s.steps.assigned=true;
  const c=state.couriers.find(c=>c.id===courierId);if(c)c.activeOrders++;
  closeAssignModal();renderAdminSection('shipping-admin');
  showToast(`✅ มอบหมาย ${c?.name} แล้ว`,'success');
}
function closeAssignModal(){document.getElementById('assign-modal').classList.remove('open');}
function advanceShipment(shipId,newStatus){
  const s=state.shipments.find(s=>s.id===shipId);if(!s)return;
  s.status=newStatus;
  if(newStatus==='packaging')s.steps.packaged=true;
  if(newStatus==='dispatched'){s.steps.dispatched=true;s.dispatchDate=new Date().toISOString().split('T')[0];const o=state.orders.find(o=>o.id===s.orderId);if(o)o.status='shipped';}
  if(newStatus==='delivered'){s.steps.delivered=true;s.deliveryDate=new Date().toISOString().split('T')[0];const o=state.orders.find(o=>o.id===s.orderId);if(o)o.status='delivered';const c=state.couriers.find(c=>c.id===s.courierId);if(c&&c.activeOrders>0)c.activeOrders--;}
  renderAdminSection('shipping-admin');showToast(`📦 ${shipId} → ${shipStatusLabel[newStatus]}`,'success');
}

function analyticsHTML(){
  const cats=[...new Set(state.products.map(p=>p.category))];
  const catRev=cats.map(c=>{const ids=state.products.filter(p=>p.category===c).map(p=>p.id);let r=0;state.orders.forEach(o=>o.items.forEach(i=>{if(ids.includes(i.productId))r+=i.price*i.qty;}));return{cat:c,rev:r};});
  const maxRev=Math.max(...catRev.map(c=>c.rev),1);
  const shpStats=['pending','assigned','packaging','dispatched','delivered'].map(s=>({s,count:state.shipments.filter(sh=>sh.status===s).length}));
  return`<div class="admin-header"><h2>📈 Data Analytics</h2></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
    <div class="admin-card"><div class="admin-card-header"><div class="admin-card-title">รายได้ตามหมวดหมู่</div></div>
      ${catRev.map(c=>`<div style="margin-bottom:9px"><div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:3px"><span>${c.cat}</span><span style="font-weight:700">฿${c.rev.toLocaleString()}</span></div><div class="progress-bar-wrap"><div class="progress-bar" style="width:${(c.rev/maxRev*100)}%"></div></div></div>`).join('')}
    </div>
    <div class="admin-card"><div class="admin-card-header"><div class="admin-card-title">สถานะการจัดส่ง</div></div>
      ${shpStats.map(item=>`<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:9px;font-size:0.8rem"><span class="status-badge ${shipStatusCls[item.s]}">${shipStatusLabel[item.s]}</span><span style="font-weight:600">${item.count} พัสดุ</span></div>`).join('')}
      <hr style="border:none;border-top:1px solid var(--border);margin:9px 0">
      <div style="font-size:0.8rem;color:var(--muted)">Courier พร้อม: <strong style="color:var(--green)">${state.couriers.filter(c=>c.status==='available').length}/${state.couriers.length}</strong></div>
      <div style="font-size:0.8rem;color:var(--muted);margin-top:3px">รีวิวทั้งหมด: <strong style="color:var(--gold)">⭐ ${state.reviews.length}</strong></div>
    </div>
  </div>`;
}

function reportsHTML(){
  const revenue=state.orders.reduce((s,o)=>s+o.total,0);
  const delivered=state.shipments.filter(s=>s.status==='delivered').length;
  return`<div class="admin-header"><h2>📄 รายงาน</h2></div>
  <div class="admin-card"><div class="admin-card-header"><div class="admin-card-title">สรุปการดำเนินงาน</div><button class="btn-sm" onclick="showToast('📄 กำลังดาวน์โหลด...','success')">📥 Export PDF</button></div>
  <table><tbody>
    <tr><td><strong>รายได้รวม</strong></td><td style="font-weight:700;color:var(--green)">฿${revenue.toLocaleString()}</td></tr>
    <tr><td><strong>ออเดอร์ทั้งหมด</strong></td><td>${state.orders.length} รายการ</td></tr>
    <tr><td><strong>พัสดุส่งสำเร็จ</strong></td><td style="color:var(--green)">${delivered} พัสดุ</td></tr>
    <tr><td><strong>พัสดุรอดำเนินการ</strong></td><td style="color:var(--orange)">${state.shipments.filter(s=>s.status!=='delivered').length} พัสดุ</td></tr>
    <tr><td><strong>Courier ทั้งหมด</strong></td><td>${state.couriers.length} คน</td></tr>
    <tr><td><strong>ผู้ใช้ทั้งหมด</strong></td><td>${state.users.filter(u=>u.role!=='admin').length} คน</td></tr>
    <tr><td><strong>สินค้าใกล้หมด</strong></td><td style="color:var(--accent)">${state.products.filter(p=>p.stock<15).map(p=>p.name).join(', ')||'ไม่มี'}</td></tr>
  </tbody></table></div>`;
}

function updateOrderStatus(orderId,status){
  const o=state.orders.find(o=>o.id===orderId);if(o){o.status=status;showToast(`อัพเดต ${orderId}`,'success');}
}

// PRODUCT MODAL
function openProductModal(productId){
  state.editingProduct=productId;
  document.getElementById('modal-title').textContent=productId?'แก้ไขสินค้า':'เพิ่มสินค้าใหม่';
  if(productId){
    const p=state.products.find(p=>p.id===productId);
    document.getElementById('m-name').value=p.name;document.getElementById('m-price').value=p.price;
    document.getElementById('m-stock').value=p.stock;document.getElementById('m-cat').value=p.category;
    state.selectedEmoji=p.emoji;
    document.querySelectorAll('.emoji-opt').forEach(e=>e.classList.toggle('selected',e.textContent===p.emoji));
  }else{
    document.getElementById('m-name').value='';document.getElementById('m-price').value='';
    document.getElementById('m-stock').value='';state.selectedEmoji='📱';
  }
  document.getElementById('product-modal').classList.add('open');
}
function closeModal(){document.getElementById('product-modal').classList.remove('open');}
function selectEmoji(el,emoji){
  state.selectedEmoji=emoji;
  document.querySelectorAll('.emoji-opt').forEach(e=>e.classList.remove('selected'));el.classList.add('selected');
}
function saveProduct(){
  const name=document.getElementById('m-name').value.trim();
  const price=parseFloat(document.getElementById('m-price').value);
  const stock=parseInt(document.getElementById('m-stock').value);
  const category=document.getElementById('m-cat').value;
  if(!name||!price||!stock){showToast('กรุณากรอกข้อมูลให้ครบ','error');return;}
  if(state.editingProduct){
    const p=state.products.find(p=>p.id===state.editingProduct);
    Object.assign(p,{name,price,stock,category,emoji:state.selectedEmoji});
  }else{
    state.products.push({id:'P'+Date.now(),name,price,stock,category,emoji:state.selectedEmoji,badge:null});
  }
  closeModal();renderAdminSection('products-admin');showToast('✅ บันทึกสินค้าแล้ว','success');
}
function deleteProduct(id){
  if(!confirm('ต้องการลบสินค้านี้?'))return;
  state.products=state.products.filter(p=>p.id!==id);
  renderAdminSection('products-admin');showToast('🗑️ ลบสินค้าแล้ว');
}

// ========== COURIER DASHBOARD ==========
let courierSection = 'jobs';

function renderCourierDashboard() {
  const courier = getMyCourier();
  if (!courier) return;
  // Update sidebar info
  document.getElementById('c-avatar').textContent = state.user.username[0];
  document.getElementById('c-name').textContent = state.user.username;
  document.getElementById('c-info').textContent = `🏍️ ${courier.vehicle} | 📍 ${courier.zone}`;
  updateCourierStatusUI(courier);
  updatePendingBadge();
  courierNav('jobs', document.getElementById('c-nav-jobs'));
}

function getMyCourier() {
  if (!state.user || state.user.role !== 'courier') return null;
  return state.couriers.find(c => c.id === state.user.courierId);
}

function getMyShipments() {
  const courier = getMyCourier();
  if (!courier) return [];
  return state.shipments.filter(s => s.courierId === courier.id);
}

function updatePendingBadge() {
  const active = getMyShipments().filter(s => s.status !== 'delivered').length;
  const badge = document.getElementById('c-pending-badge');
  if (badge) { badge.textContent = active; badge.style.display = active > 0 ? 'flex' : 'none'; }
}

function updateCourierStatusUI(courier) {
  const dot = document.getElementById('c-status-dot');
  const txt = document.getElementById('c-status-text');
  if (!dot || !txt) return;
  const isAvail = courier.status === 'available';
  dot.className = 'status-dot ' + (isAvail ? 'online' : 'offline');
  txt.textContent = isAvail ? 'พร้อมรับงาน' : 'ไม่ว่าง (Busy)';
}

function toggleCourierStatus() {
  const courier = getMyCourier(); if (!courier) return;
  courier.status = courier.status === 'available' ? 'busy' : 'available';
  updateCourierStatusUI(courier);
  showToast(courier.status === 'available' ? '✅ เปลี่ยนเป็น พร้อมรับงาน' : '⏸️ เปลี่ยนเป็น ไม่ว่าง', 'success');
}

function courierNav(section, el) {
  courierSection = section;
  document.querySelectorAll('.courier-nav-item').forEach(m => m.classList.remove('active'));
  if (el) el.classList.add('active');
  renderCourierSection(section);
}

function renderCourierSection(section) {
  const el = document.getElementById('courier-content');
  if (section === 'jobs') el.innerHTML = courierJobsHTML();
  else if (section === 'map') el.innerHTML = courierMapHTML();
  else if (section === 'history') el.innerHTML = courierHistoryHTML();
  else if (section === 'earnings') el.innerHTML = courierEarningsHTML();
  else if (section === 'profile') el.innerHTML = courierProfileHTML();
}

function courierJobsHTML() {
  const courier = getMyCourier();
  const myShips = getMyShipments();
  const active = myShips.filter(s => !['delivered'].includes(s.status));
  const done = myShips.filter(s => s.status === 'delivered');

  const pendingCount = active.filter(s => s.status === 'assigned').length;
  const inProgCount = active.filter(s => s.status === 'packaging' || s.status === 'dispatched').length;

  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <div><h2 style="font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;">📦 งานของฉัน</h2><p style="color:var(--muted);font-size:0.83rem;">วันนี้ ${new Date().toLocaleDateString('th-TH',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</p></div>
      <span class="status-badge ${courier?.status==='available'?'shipped':'processing'}" style="font-size:0.82rem;padding:6px 14px;">${courier?.status==='available'?'🟢 พร้อมรับงาน':'🔴 ไม่ว่าง'}</span>
    </div>
    <div class="courier-stats">
      <div class="c-stat pending-c"><div class="c-stat-num" style="color:var(--gold)">${pendingCount}</div><div class="c-stat-label">⏳ รอดำเนินการ</div></div>
      <div class="c-stat active-c"><div class="c-stat-num" style="color:var(--accent2)">${inProgCount}</div><div class="c-stat-label">🚚 กำลังดำเนินการ</div></div>
      <div class="c-stat done-c"><div class="c-stat-num" style="color:var(--green)">${done.length}</div><div class="c-stat-label">✅ ส่งสำเร็จ (รวม)</div></div>
    </div>

    ${active.length === 0 ? `<div class="empty"><div class="empty-icon">🎉</div><p>ไม่มีงานที่รอดำเนินการ</p><p style="font-size:0.8rem;margin-top:4px">รอรับงานใหม่จากระบบ...</p></div>` : ''}

    ${active.map(s => {
      const order = state.orders.find(o => o.id === s.orderId);
      const isAssigned = s.status === 'assigned';
      const isPacking = s.status === 'packaging';
      const isDispatched = s.status === 'dispatched';
      const cardClass = isAssigned ? 'urgent' : isDispatched ? 'inprogress' : '';

      return `<div class="job-card ${cardClass}">
        <div class="job-header">
          <div>
            <div class="job-id">📦 ${s.id}</div>
            <div style="font-size:0.74rem;color:var(--muted);margin-top:2px">ออเดอร์: ${s.orderId} | 🔍 ${s.trackingCode}</div>
          </div>
          <span class="status-badge ${shipStatusCls[s.status]}">${shipStatusLabel[s.status]}</span>
        </div>
        <div class="job-info-row"><span class="icon">📍</span><div><strong>ที่อยู่จัดส่ง:</strong><br>${s.address}</div></div>
        <div class="job-info-row"><span class="icon">💰</span><strong>มูลค่า:</strong> ฿${order?.total?.toLocaleString() || '—'}</div>
        <div class="job-info-row"><span class="icon">📅</span><strong>วันจัดส่ง:</strong> ${s.dispatchDate || 'รอกำหนด'}</div>
        ${isAssigned ? `<div style="background:#fef3c7;border-radius:8px;padding:9px 12px;font-size:0.8rem;color:#92400e;margin-top:8px;">⚠️ กรุณาไปรับสินค้าที่คลังสินค้าและแพ็คพัสดุ</div>` : ''}
        ${isDispatched ? `<div class="map-placeholder">🗺️<span style="position:absolute;top:12px;left:12px;font-size:0.78rem;background:white;padding:3px 8px;border-radius:6px;font-weight:600;">กำลังนำทาง...</span></div>` : ''}
        <div class="job-actions">
          ${isAssigned ? `<button class="job-btn pickup" onclick="courierUpdateShipment('${s.id}','packaging')">📦 รับสินค้า & เริ่มแพ็ค</button>` : ''}
          ${isPacking ? `<button class="job-btn pickup" onclick="courierUpdateShipment('${s.id}','dispatched')">🚚 ออกจัดส่งแล้ว</button>` : ''}
          ${isDispatched ? `<button class="job-btn delivered-btn" onclick="courierUpdateShipment('${s.id}','delivered')">✅ ส่งสำเร็จ</button>` : ''}
          <button class="job-btn problem" onclick="showToast('📞 กำลังติดต่อผู้ประสานงาน...','success')">📞 แจ้งปัญหา</button>
        </div>
      </div>`;
    }).join('')}

    ${done.length > 0 ? `
      <div style="margin-top:24px;font-size:0.85rem;color:var(--muted);font-weight:600;margin-bottom:10px;">✅ งานที่ส่งสำเร็จวันนี้</div>
      ${done.slice(0,3).map(s=>`<div class="job-card done-card">
        <div class="job-header">
          <div><div class="job-id" style="color:var(--green)">✓ ${s.id}</div><div style="font-size:0.74rem;color:var(--muted)">${s.orderId} | ส่งถึง ${s.deliveryDate}</div></div>
          <span class="status-badge delivered">ส่งสำเร็จ</span>
        </div>
        <div class="job-info-row"><span class="icon">📍</span>${s.address}</div>
      </div>`).join('')}
    ` : ''}`;
}

function courierUpdateShipment(shipId, newStatus) {
  const s = state.shipments.find(s => s.id === shipId); if (!s) return;
  s.status = newStatus;
  if (newStatus === 'packaging') s.steps.packaged = true;
  if (newStatus === 'dispatched') {
    s.steps.dispatched = true; s.dispatchDate = new Date().toISOString().split('T')[0];
    const o = state.orders.find(o => o.id === s.orderId); if (o) o.status = 'shipped';
  }
  if (newStatus === 'delivered') {
    s.steps.delivered = true; s.deliveryDate = new Date().toISOString().split('T')[0];
    const o = state.orders.find(o => o.id === s.orderId); if (o) o.status = 'delivered';
    const c = getMyCourier(); if (c && c.activeOrders > 0) c.activeOrders--;
  }
  updatePendingBadge();
  renderCourierSection('jobs');
  const labels = { packaging: '📦 รับสินค้าแล้ว กำลังแพ็ค', dispatched: '🚚 ออกจัดส่งแล้ว!', delivered: '✅ ส่งสำเร็จ! ขอบคุณ 🎉' };
  showToast(labels[newStatus] || 'อัพเดตแล้ว', 'success');
}

function courierMapHTML() {
  const myShips = getMyShipments().filter(s => s.status === 'dispatched');
  return `
    <div><h2 style="font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;margin-bottom:6px;">🗺️ แผนที่นำทาง</h2>
    <p style="color:var(--muted);font-size:0.83rem;margin-bottom:20px;">แสดงเส้นทางสำหรับงานที่กำลังจัดส่ง</p></div>
    ${myShips.length === 0 ? `<div class="empty"><div class="empty-icon">🗺️</div><p>ไม่มีงานที่กำลังจัดส่ง</p></div>` : myShips.map(s=>`
      <div class="job-card inprogress" style="margin-bottom:14px;">
        <div class="job-header"><div class="job-id">🚚 ${s.id}</div><span class="status-badge dispatched">กำลังจัดส่ง</span></div>
        <div class="job-info-row"><span class="icon">📍</span><strong>ปลายทาง:</strong> ${s.address}</div>
        <div style="background:linear-gradient(135deg,#dbeafe,#bfdbfe);border-radius:14px;height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;margin-top:12px;position:relative;overflow:hidden;font-size:0.85rem;color:var(--accent2);">
          <div style="font-size:3rem;margin-bottom:8px;">🗺️</div>
          <div style="font-weight:700;">กำลังนำทางไปยัง</div>
          <div style="font-size:0.78rem;margin-top:4px;max-width:260px;text-align:center;">${s.address}</div>
          <div style="position:absolute;bottom:14px;right:20px;font-size:1.8rem;animation:bounce 1.5s infinite;">📍</div>
        </div>
        <div class="job-actions" style="margin-top:12px;">
          <button class="job-btn delivered-btn" onclick="courierUpdateShipment('${s.id}','delivered')">✅ ถึงปลายทาง ส่งสำเร็จ</button>
          <button class="job-btn problem" onclick="showToast('📞 กำลังโทรหาลูกค้า...','success')">📞 โทรหาลูกค้า</button>
        </div>
      </div>`).join('')}`;
}

function courierHistoryHTML() {
  const done = getMyShipments().filter(s => s.status === 'delivered');
  return `
    <div><h2 style="font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;margin-bottom:6px;">📋 ประวัติการส่ง</h2>
    <p style="color:var(--muted);font-size:0.83rem;margin-bottom:20px;">รายการที่ส่งสำเร็จทั้งหมด</p></div>
    <div style="background:white;border-radius:16px;padding:20px;">
      ${done.length === 0 ? '<div class="empty" style="padding:30px"><div class="empty-icon">📋</div><p>ยังไม่มีประวัติการส่ง</p></div>' : `
      <div class="history-row header"><span>พัสดุ</span><span>ที่อยู่</span><span>วันส่ง</span><span>สถานะ</span></div>
      ${done.map(s=>`<div class="history-row">
        <div><div style="font-weight:700;font-size:0.83rem;color:var(--accent2)">${s.id}</div><div style="font-size:0.74rem;color:var(--muted)">${s.orderId}</div></div>
        <div style="font-size:0.8rem">${s.address.substring(0,30)}${s.address.length>30?'...':''}</div>
        <div style="font-size:0.8rem">${s.deliveryDate||'—'}</div>
        <span class="status-badge delivered">✅ สำเร็จ</span>
      </div>`).join('')}`}
    </div>`;
}

function courierEarningsHTML() {
  const courier = getMyCourier();
  const done = getMyShipments().filter(s => s.status === 'delivered');
  const totalEarnings = done.length * 35; // 35 บาท/งาน
  const todayDone = done.filter(s => s.deliveryDate === new Date().toISOString().split('T')[0]).length;
  const weekEarnings = done.length * 35;
  const heights = [40, 65, 30, 80, 55, 90, 70];
  const days = ['จ','อ','พ','พฤ','ศ','ส','อา'];
  return `
    <div><h2 style="font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;margin-bottom:6px;">💰 รายได้ของฉัน</h2>
    <p style="color:var(--muted);font-size:0.83rem;margin-bottom:20px;">สรุปรายได้และผลการทำงาน</p></div>
    <div class="earnings-card">
      <div class="earnings-title">รายได้รวมทั้งหมด</div>
      <div class="earnings-amount">฿${totalEarnings.toLocaleString()}</div>
      <div class="earnings-sub">จาก ${done.length} งานที่ส่งสำเร็จ</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:20px;">
      <div class="c-stat done-c"><div class="c-stat-num" style="color:var(--green)">฿${(todayDone*35).toLocaleString()}</div><div class="c-stat-label">วันนี้</div></div>
      <div class="c-stat active-c"><div class="c-stat-num" style="color:var(--accent2)">฿${weekEarnings.toLocaleString()}</div><div class="c-stat-label">สัปดาห์นี้</div></div>
    </div>
    <div style="background:white;border-radius:16px;padding:20px;">
      <div class="courier-section-title">กราฟรายได้รายสัปดาห์</div>
      <div class="chart-bar-wrap">${heights.map(h=>`<div class="chart-bar" style="height:${h}%;background:var(--green)"></div>`).join('')}</div>
      <div class="chart-labels">${days.map(d=>`<div class="chart-label">${d}</div>`).join('')}</div>
    </div>
    <div style="background:white;border-radius:16px;padding:20px;margin-top:14px;">
      <div class="courier-section-title">สรุปผลงาน</div>
      <div class="history-row" style="padding:8px 0;border-bottom:1px solid var(--border)"><span>ค่าจัดส่งต่องาน</span><strong>฿35</strong></div>
      <div class="history-row" style="padding:8px 0;border-bottom:1px solid var(--border)"><span>งานส่งสำเร็จ</span><strong style="color:var(--green)">${done.length} งาน</strong></div>
      <div class="history-row" style="padding:8px 0;border-bottom:1px solid var(--border)"><span>งานที่รับอยู่</span><strong style="color:var(--accent2)">${getMyShipments().filter(s=>s.status!=='delivered').length} งาน</strong></div>
      <div class="history-row" style="padding:8px 0"><span>โซนที่รับผิดชอบ</span><strong>${courier?.zone||'—'}</strong></div>
    </div>`;
}

function courierProfileHTML() {
  const courier = getMyCourier();
  return `
    <div><h2 style="font-family:'Syne',sans-serif;font-weight:800;font-size:1.4rem;margin-bottom:6px;">👤 โปรไฟล์ Courier</h2>
    <p style="color:var(--muted);font-size:0.83rem;margin-bottom:20px;">ข้อมูลส่วนตัวและการตั้งค่า</p></div>
    <div style="background:white;border-radius:16px;padding:26px;max-width:520px;">
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px;padding-bottom:18px;border-bottom:1px solid var(--border);">
        <div style="width:72px;height:72px;border-radius:50%;background:var(--accent2);color:white;display:flex;align-items:center;justify-content:center;font-size:1.8rem;font-family:'Syne',sans-serif;font-weight:800;">${state.user?.username[0]}</div>
        <div>
          <div style="font-family:'Syne',sans-serif;font-weight:800;font-size:1.1rem;">${state.user?.username}</div>
          <div style="font-size:0.8rem;color:var(--muted)">🏍️ Courier | ID: ${courier?.id}</div>
          <span class="status-badge ${courier?.status==='available'?'shipped':'processing'}" style="margin-top:5px;display:inline-flex">${courier?.status==='available'?'พร้อมรับงาน':'ไม่ว่าง'}</span>
        </div>
      </div>
      <div class="form-group"><label>ชื่อ</label><input type="text" value="${state.user?.username}" id="c-edit-name"></div>
      <div class="form-group"><label>อีเมล</label><input type="email" value="${state.user?.email}" id="c-edit-email"></div>
      <div class="form-group"><label>เบอร์โทร</label><input type="text" value="${courier?.phone}" id="c-edit-phone"></div>
      <div class="form-group"><label>ยานพาหนะ</label>
        <select id="c-edit-vehicle">
          <option ${courier?.vehicle==='มอเตอร์ไซค์'?'selected':''}>มอเตอร์ไซค์</option>
          <option ${courier?.vehicle==='รถยนต์'?'selected':''}>รถยนต์</option>
          <option ${courier?.vehicle==='จักรยาน'?'selected':''}>จักรยาน</option>
        </select>
      </div>
      <div class="form-group"><label>โซนที่รับผิดชอบ</label><input type="text" value="${courier?.zone}" readonly style="background:var(--paper);color:var(--muted)"></div>
      <button class="btn-primary" style="max-width:150px" onclick="saveCourierProfile()">💾 บันทึก</button>
      <button class="toggle-status-btn" style="margin-left:10px;padding:11px 18px;" onclick="toggleCourierStatus()">🔄 เปลี่ยนสถานะ</button>
    </div>`;
}

function saveCourierProfile() {
  const courier = getMyCourier(); if (!courier) return;
  courier.phone = document.getElementById('c-edit-phone')?.value || courier.phone;
  courier.vehicle = document.getElementById('c-edit-vehicle')?.value || courier.vehicle;
  if (state.user) {
    state.user.username = document.getElementById('c-edit-name')?.value || state.user.username;
    state.user.email = document.getElementById('c-edit-email')?.value || state.user.email;
    document.getElementById('user-label').textContent = 'สวัสดี, ' + state.user.username;
    document.getElementById('c-name').textContent = state.user.username;
  }
  showToast('✅ บันทึกข้อมูลแล้ว', 'success');
}

// TOAST
func
function showToast(msg, type='') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast' + (type ? ' ' + type : '');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

const shipStatusLabel = {
  pending:'รอรับออเดอร์', assigned:'มอบหมายแล้ว', packaging:'กำลังแพ็ค',
  dispatched:'กำลังจัดส่ง', delivered:'ส่งสำเร็จ'
};
const shipStatusCls = {
  pending:'pending', assigned:'assigned', packaging:'packaging',
  dispatched:'dispatched', delivered:'delivered'
};

// INIT
document.querySelectorAll('.page,#page-admin,#page-courier').forEach(p => {
  p.style.display = 'none';
  p.classList.remove('active');
});
