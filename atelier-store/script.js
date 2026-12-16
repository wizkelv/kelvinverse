const products=[...document.querySelectorAll(".product-card")].map(card=>({id:card.dataset.id,name:card.dataset.name,category:card.dataset.category,price:Number(card.dataset.price),element:card}));
const cart={};
const drawer=document.getElementById("cart-drawer"),overlay=document.getElementById("overlay"),cartItems=document.getElementById("cart-items"),toast=document.getElementById("toast");
const money=n=>"₦"+n.toLocaleString("en-NG");
function count(){return Object.values(cart).reduce((s,q)=>s+q,0)}
function total(){return products.reduce((s,p)=>s+p.price*(cart[p.id]||0),0)}
function updateBadges(){document.querySelectorAll(".cart-count").forEach(el=>el.textContent=count())}
function notify(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),1900)}
function add(id){cart[id]=(cart[id]||0)+1;renderCart();notify("Added to your bag")}
function renderCart(){
 updateBadges();
 const entries=products.filter(p=>cart[p.id]);
 if(!entries.length){cartItems.innerHTML='<div class="empty-cart"><span>✳</span><h3>Your bag is taking a breather.</h3><p>Find something you love and it will appear here.</p><button class="button button-dark continue-shopping">Explore the collection</button></div>';}
 else{cartItems.innerHTML=entries.map(p=>`<div class="cart-line"><div class="cart-thumb ${imageClass(p.id)}"></div><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="qty-controls"><button data-action="minus" data-id="${p.id}" aria-label="Decrease quantity">−</button><span>${cart[p.id]}</span><button data-action="plus" data-id="${p.id}" aria-label="Increase quantity">+</button></div></div><b>${money(p.price*cart[p.id])}</b><button class="remove-item" data-action="remove" data-id="${p.id}" aria-label="Remove item">×</button></div>`).join("");}
 document.getElementById("subtotal").textContent=money(total());
}
function imageClass(id){return ({p1:"img-vase",p2:"img-tote",p3:"img-headphones",p4:"img-glass",p5:"img-bag",p6:"img-speaker",p7:"img-candle",p8:"img-watch"})[id]}
function openCart(){drawer.classList.add("open");overlay.classList.add("visible");drawer.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("visible");drawer.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.querySelectorAll(".quick-add").forEach(btn=>btn.addEventListener("click",()=>add(btn.closest(".product-card").dataset.id)));
document.querySelectorAll(".cart-toggle").forEach(btn=>btn.addEventListener("click",openCart));
document.querySelector(".close-drawer").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
cartItems.addEventListener("click",e=>{const b=e.target.closest("button[data-action]");if(!b)return;const id=b.dataset.id,action=b.dataset.action;if(action==="plus")cart[id]++;if(action==="minus"){cart[id]--;if(cart[id]<=0)delete cart[id]}if(action==="remove")delete cart[id];renderCart()});
cartItems.addEventListener("click",e=>{if(e.target.closest(".continue-shopping"))closeCart()});
document.querySelector(".checkout-button").addEventListener("click",()=>{if(!count()){notify("Your bag is empty");return}document.getElementById("checkout-items").textContent=count()+" item"+(count()===1?"":"s");document.getElementById("checkout-total").textContent=money(total());document.getElementById("checkout-modal").classList.add("visible")});
document.querySelector(".modal-close").addEventListener("click",()=>document.getElementById("checkout-modal").classList.remove("visible"));
document.getElementById("checkout-modal").addEventListener("click",e=>{if(e.target.id==="checkout-modal")e.currentTarget.classList.remove("visible")});
document.getElementById("checkout-form").addEventListener("submit",e=>{e.preventDefault();document.getElementById("checkout-modal").classList.remove("visible");notify("Demo complete — no order or payment was made.");});
document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter-btn").forEach(x=>x.classList.remove("active"));btn.classList.add("active");const filter=btn.dataset.filter;products.forEach(p=>p.element.classList.toggle("hidden",filter!=="all"&&p.category!==filter))}));
document.getElementById("sort-select").addEventListener("change",e=>{const grid=document.getElementById("all-products"),mode=e.target.value;const sorted=[...products].sort((a,b)=>mode==="low"?a.price-b.price:mode==="high"?b.price-a.price:products.indexOf(a)-products.indexOf(b));sorted.forEach(p=>grid.appendChild(p.element))});
document.getElementById("newsletter-form").addEventListener("submit",e=>{e.preventDefault();e.currentTarget.reset();notify("Thanks — this is a newsletter demo.")});
document.querySelector(".search-toggle").addEventListener("click",()=>{const term=prompt("Search the collection");if(term===null)return;const q=term.toLowerCase();document.querySelectorAll(".filter-btn").forEach(x=>x.classList.remove("active"));document.querySelector('[data-filter="all"]').classList.add("active");products.forEach(p=>p.element.classList.toggle("hidden",!p.name.toLowerCase().includes(q)));document.getElementById("shop").scrollIntoView({behavior:"smooth"})});
document.querySelector(".menu-toggle").addEventListener("click",()=>{const nav=document.querySelector(".desktop-nav");const open=nav.style.display==="flex";nav.style.display=open?"none":"flex";nav.style.position="absolute";nav.style.top="68px";nav.style.left="0";nav.style.right="0";nav.style.padding="20px 6%";nav.style.background="#f4f1eb";nav.style.borderBottom="1px solid #ddd";nav.style.flexDirection="column";nav.style.gap="18px"});
renderCart();
