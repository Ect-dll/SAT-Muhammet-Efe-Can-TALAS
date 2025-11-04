// Rezervasyon formu için basit doğrulama
function validateForm() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const checkin = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;

  if (!name || !email || !checkin || !checkout) {
    alert("Lütfen tüm alanları doldur!");
    return false;
  }

  // Verileri kaydet
  const rezervasyon = { name, email, checkin, checkout };
  localStorage.setItem('rezervasyon', JSON.stringify(rezervasyon));

  alert("Rezervasyon başarıyla kaydedildi!");
  return true;
}