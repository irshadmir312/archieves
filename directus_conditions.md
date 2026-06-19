# Directus CMS — Client ke liye kya kya mumkin hai

Yeh file Roman Urdu mein likhi gayi hai taake client asaani se samajh sake ke woh Directus CMS ke zariye website par kya kya kar sakta hai — bina kisi developer ki madad ke.

---

## 1. KITAABEIN (Books)

Client apni marzi se kitaabein add, edit aur delete kar sakta hai.

**Har kitaab ke liye yeh cheezein fill karni hongi:**
- **Title** — kitaab ka naam
- **Author** — likhne wala
- **Category** — History / Politics / Human Rights / Culture / Memoir
- **Language** — English / Urdu / Kashmiri
- **Year** — kab publish hui
- **PDF file** — kitaab ki PDF upload karni hogi (IONOS disk par save hogi)

**Client kar sakta hai:**
- Nai kitaab add karo → website par foran dikh jayegi
- Kisi bhi kitaab ki details edit karo
- Galat kitaab delete karo
- PDF replace karo purani ke badle mein

---

## 2. ACADEMIC PAPERS (Academia)

Books jaisi hi cheez, sirf research papers ke liye.

**Har paper ke liye:**
- **Title** — paper ka naam
- **Author** — researcher / professor
- **Discipline** — History / Political Science / Human Rights / Sociology / Anthropology / Law
- **Language** — English / Urdu / Kashmiri
- **Year** — kab publish hua
- **PDF file** — paper ki PDF upload karni hogi

---

## 3. MAGAZINES

Client nayi magazine issues add kar sakta hai.

**Har issue ke liye:**
- **Publication** — Al Jazeera / BBC / The Economist / Time Magazine / National Geographic / The Guardian / Frontline / Outlook India / India Today / Foreign Policy / Himal Southasian / The Wire (in mein se choose karo)
- **Issue number** — jaise 45, 102, etc.
- **Year** — konse saal ki hai
- **Cover image** — agar cover photo ho toh upload karo (optional)
- **PDF** — magazine PDF upload karo

**Client kar sakta hai:**
- Naya issue add karo → woh automatically sahi saal ke tab mein dikh jayega
- Koi issue edit ya delete karo
- Cover image upload karo jo issue card par dikh

---

## 4. AKHBAAR (Newspapers)

Client rozana ya weekly akhbaar ke editions add kar sakta hai.

**Har edition ke liye:**
- **Newspaper** — Kashmir Times / Greater Kashmir / Rising Kashmir / The Hindu / The Tribune / Kashmir Observer (in mein se choose karo)
- **Edition number**
- **Date** — kab ka akhbaar hai (din, mahina, saal)
- **PDF** — us din ke akhbaar ki PDF

**Client kar sakta hai:**
- Nai edition add karo → woh automatically sahi saal ki category mein sort ho jayegi
- Koi bhi purani edition delete ya edit karo

---

## 5. VIDEOS

Client YouTube videos add kar sakta hai — koi technical kaam nahi.

**Har video ke liye sirf yeh chahiye:**
- **YouTube URL** — bas YouTube ka link paste karo, thumbnail automatically aa jayegi
- **Title** — video ka naam
- **Category** — Documentary / Film / News
- **Year** — kab ki video hai

**Note:** Video download ya host nahi hogi — sirf YouTube link website par show hoga. Client sirf YouTube links de sakta hai.

---

## 6. HOMEPAGE HERO SLIDES

Homepage par 5 badi slideshow images hain. Client inhe edit kar sakta hai.

**Har slide ke liye:**
- **Headline** — badi heading jo slide par likhi hogi (jaise "Documenting a History Under Siege")
- **Tagline** — chhoti line heading ke neeche
- **Background image** — slide ki background photo change karo (client apni photo upload kare)

**Client kar sakta hai:**
- Paanchon slides ki headings aur taglines badlo
- Background images replace karo nayi photos se

---

## 7. CULTURE & ARTS

Posters, photographs aur cultural material ke liye section.

**Har item ke liye:**
- **Image** — poster ya photograph upload karo
- **Title** — item ka naam
- **Year / Date** — kab ka hai
- **Description** — chhota description (optional)

---

## 8. NEWSLETTER SUBSCRIBERS

Agar website par koi apna email de ke subscribe kare, toh client Directus mein us list ko dekh sakta hai. Client:
- Subscribers ki list dekh sakta hai
- Export kar sakta hai (Excel/CSV)

---

## CLIENT KYA NAHI KAR SAKTA (Important)

Yeh cheezein sirf developer kar sakta hai — client ke haath mein nahi hongi:

| Kaam | Kyun nahi? |
|---|---|
| Website ka color ya font badalna | Yeh code (CSS) mein hai, CMS mein nahi |
| Navigation menu mein naya link add karna | Nav component code mein hai |
| Naya page banana (jaise /gallery/) | Developer ko code likhna padega |
| Kisi page ka layout badalna | Design code mein fix hai |
| Domain ya hosting change karna | IONOS / Vercel account se hoga |
| Stripe / PayPal donations activate karna | Payment gateway setup developer karega |

---

## SUMMARY — Ek nazar mein

```
Client APNE AAP kar sakta hai (bina developer ke):
✅ Kitaabein add / edit / delete
✅ Academic papers add / edit / delete
✅ Magazine issues add karna (cover image + PDF)
✅ Akhbaar editions add karna (PDF)
✅ YouTube videos add karna
✅ Homepage hero slides ki heading + image badalna
✅ Culture & Arts mein posters / photos add karna
✅ Subscriber list dekhna

Developer ki zaroorat hogi:
❌ Naya section ya page banana
❌ Website design mein koi bhi tabdeeli
❌ Navigation mein changes
❌ Payment gateway (Stripe/PayPal) activate karna
❌ Naya newspaper ya magazine brand add karna (list mein)
```

---

## DIRECTUS KAISE USE KARNA HAI — Short Steps

1. Browser mein `cms.kashmirarchive.com` open karo
2. Apna email aur password daal ke login karo
3. Left sidebar mein jo bhi section chahiye click karo (Books, Videos, etc.)
4. **"+ New Item"** button dabao
5. Form bharo, PDF / image upload karo
6. **"Save"** dabao → changes foran website par live ho jayenge

Bas itna hi. Koi coding nahi. Koi developer ki zaroorat nahi.
