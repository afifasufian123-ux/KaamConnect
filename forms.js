function showNotice(el,message,isError=false){if(!el)return;el.textContent=message;el.className="notice show"+(isError?" error":"");}
function handleProviderForm(){
 const form=document.getElementById("providerForm");if(!form)return;
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;
 const d=Object.fromEntries(new FormData(form).entries());
 DB.addProvider({...d,experience:Number(d.experience),image:d.image||"https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80"});
 form.reset();showNotice(document.getElementById("formNotice"),"Registration saved! Your demo profile is now visible in the provider directory.");});
}
function handleBookingForm(){
 const form=document.getElementById("bookingForm");if(!form)return;
 const params=new URLSearchParams(location.search);const provider=DB.getProvider(params.get("provider"));
 if(provider&&form.elements.providerId){form.elements.providerId.value=provider.id;form.elements.service.value=provider.category;}
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=Object.fromEntries(new FormData(form).entries());DB.addBooking(d);form.reset();showNotice(document.getElementById("formNotice"),"Booking request saved successfully in this browser.");});
}
function handleContactForm(){
 const form=document.getElementById("contactForm");if(!form)return;
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;DB.addContact(Object.fromEntries(new FormData(form).entries()));form.reset();showNotice(document.getElementById("formNotice"),"Thank you! Your demo inquiry has been saved.");});
}
function handleReviewForm(){
 const form=document.getElementById("reviewForm");if(!form)return;
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=Object.fromEntries(new FormData(form).entries());DB.addReview(d);form.reset();showNotice(document.getElementById("reviewNotice"),"Your review has been saved in this browser.");});
}
