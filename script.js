const d = invoiceData;

uuid.textContent = d.uuid;
internal.textContent = d.internal;
issueDate.textContent = d.issueDate;
submitDate.textContent = d.submitDate;

sellerName.textContent = d.seller.name;
sellerReg.textContent = d.seller.reg;
sellerType.textContent = d.seller.type;
sellerAddress.textContent = d.seller.address;

buyerName.textContent = d.buyer.name;
buyerId.textContent = d.buyer.id;
buyerType.textContent = d.buyer.type;
buyerAddress.textContent = d.buyer.address;

let subtotal = 0;
d.items.forEach(i=>{
  subtotal += i.price;
  items.innerHTML += `
    <tr>
      <td>${i.code}</td>
      <td>${i.desc}</td>
      <td>${i.price.toFixed(2)}</td>
    </tr>`;
});

subTotal.textContent = subtotal.toFixed(2);
vat.textContent = d.vat.toFixed(2);
total.textContent = (subtotal + d.vat).toFixed(2);

function toggleMenu(){
  const m = document.getElementById("menu");
  m.style.display = m.style.display === "block" ? "none" : "block";
}
document.addEventListener("click",e=>{
  if(!e.target.classList.contains("menu-btn")){
    const m = document.getElementById("menu");
    if(m) m.style.display="none";
  }
});

function printInvoice(){ window.print(); }
function downloadPDF(){
  html2pdf().from(document.getElementById("invoice"))
  .set({filename:"invoice.pdf",scale:2}).save();
}