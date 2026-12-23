window.TK=window.TK||{};
TK.CATS=["To'y","Nikoh","Tug'ilgan kun","Sunnat to'yi","Unashtiruv","Yubiley"];
// Shablonlar: nomi, kategoriya, narx (so'm), fon, matn, sarlavha rangi, shrift
TK.TEMPLATES=[
["Classic Gold","To'y",0,"#fffaf0","#3a2f10","#b8921e","Playfair Display"],
["Emerald Luxury","To'y",39000,"#0f3d2e","#f2efe0","#D4AF37","Playfair Display"],
["Royal Black","Nikoh",49000,"#111111","#f5f5f5","#D4AF37","Playfair Display"],
["Romantic Pink","Nikoh",0,"#ffe9f0","#5a2a3c","#d6487a","Playfair Display"],
["Minimal White","Unashtiruv",0,"#ffffff","#222222","#7565E8","Manrope"],
["Ocean Blue","Yubiley",29000,"#0b3a66","#eaf4ff","#7fd0ff","Inter"],
["Floral Wedding","To'y",39000,"#fdf0ea","#4a3328","#c76f5a","Playfair Display"],
["Premium Beige","Nikoh",29000,"#efe6d6","#3d3225","#9a7b4f","Playfair Display"],
["Birthday Party","Tug'ilgan kun",0,"#2b1055","#ffffff","#ffd23f","Manrope"],
["Kids Birthday","Tug'ilgan kun",19000,"#e8f7ff","#24435a","#ff7a59","Manrope"],
["Sunnat Royal","Sunnat to'yi",29000,"#13294b","#f4f1e6","#D4AF37","Playfair Display"],
["Modern Celebration","Yubiley",0,"#10111B","#EDECF5","#A78BFA","Inter"]
].map((a,i)=>({id:i+1,name:a[0],cat:a[1],price:a[2],premium:a[2]>0,bg:a[3],text:a[4],title:a[5],font:a[6]}));
