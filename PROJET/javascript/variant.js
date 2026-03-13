const buttons=document.querySelectorAll(".color-btn");
const params = new URLSearchParams(window.location.search);
var image;
var newSrc;
var color = params.get("color");
const basename = params.get("basename");
const categorie=params.get("categorie");



const ProductImages={
    //images hommes
    menShoes:{
        black:["../../../images/homme/chaussures/adidas galaxy 6-black-2.jpg","../../../images/homme/chaussures/adidas galaxy 6-black.jpg","../../../images/homme/chaussures/adidas galaxy 6-black-3.jpg","../../../images/homme/chaussures/adidas ozmillen-black-2.jpg","../../../images/homme/chaussures/adidas ozmillen-black.jpg","../../../images/homme/chaussures/adidas ozmillen-black-3.jpg","../../../images/homme/chaussures/adidas stan smith-black-2.jpg","../../../images/homme/chaussures/adidas stan smith-black.jpg","../../../images/homme/chaussures/adidas stan smith-black-3.jpg","../../../images/homme/chaussures/nike react vision-black-3.avif","../../../images/homme/chaussures/nike react vision-black-2.png","../../../images/homme/chaussures/nike react vision-black.jpg"],
        grey:["../../../images/homme/chaussures/adidas galaxy 6-grey-2.jpg","../../../images/homme/chaussures/adidas galaxy 6-grey.jpg","../../../images/homme/chaussures/adidas galaxy 6-grey-3.jpg"],
        white:["../../../images/homme/chaussures/adidas stan smith-white-2.avif","../../../images/homme/chaussures/adidas stan smith-white.jpg","../../../images/homme/chaussures/adidas stan smith-white-3.jpg","../../../images/homme/chaussures/air jordan 1 mid-white-2.avif","../../../images/homme/chaussures/air jordan 1 mid-white-3.avif","../../../images/homme/chaussures/air jordan 1 mid-white.jpg","../../../images/homme/chaussures/nike air-force-blanc-3.avif","../../../images/homme/chaussures/nike air-force-blanc-2.avif","../../../images/homme/chaussures/nike air-force-blanc.jpg","../../../images/homme/chaussures/nike react vision-white-3.jpg","../../../images/homme/chaussures/nike react vision-white-2.avif","../../../images/homme/chaussures/nike react vision-white.jpg"],
        blackAndWhite:["../../../images/homme/chaussures/air jordan 1 mid-black and white-2.avif","../../../images/homme/chaussures/air jordan 1 mid-black and white-3.png","../../../images/homme/chaussures/air jordan 1 mid-black and white.jpg","../../../images/homme/chaussures/nike air-force-noir et blanc-3.avif","../../../images/homme/chaussures/nike air-force-noir et blanc-2.avif","../../../images/homme/chaussures/nike air-force-noir et blanc.jpg","../../../images/homme/chaussures/nike motiva-noir et blanc-3.avif","../../../images/homme/chaussures/nike motiva-noir et blanc-2.avif","../../../images/homme/chaussures/nike motiva-noir et blanc.jpg","../../../images/homme/chaussures/puma NITRO-black and white-3.jpg","../../../images/homme/chaussures/puma NITRO-black and white-2.avif","../../../images/homme/chaussures/puma NITRO-black and white.avif"],
        silverMetalic:["../../../images/homme/chaussures/new balance shoes _1906R_-silver metalic-3.jpg","../../../images/homme/chaussures/new balance shoes _1906R_-silver metalic-2.jpg","../../../images/homme/chaussures/new balance shoes _1906R_-silver metalic.jpg"],
        greenAndWhite:["../../../images/homme/chaussures/new balance shoes _fresh foam X_-greenAndWhite-3.jpg","../../../images/homme/chaussures/new balance shoes _fresh foam X_-greenAndWhite-2.jpg","../../../images/homme/chaussures/new balance shoes _fresh foam X_-greenAndWhite.webp","../../../images/homme/chaussures/puma NITRO-green and white-3.webp","../../../images/homme/chaussures/puma NITRO-green and white-2.avif","../../../images/homme/chaussures/puma NITRO-green and white.avif"],
    },
    menT_shirts:{
        black:["../../../images/homme/t-shirt/polo manches courtes noir-2.webp","../../../images/homme/t-shirt/polo manches courtes noir.webp","../../../images/homme/t-shirt/polo manches courtes noir-3.webp","../../../images/homme/t-shirt/T-shirt col rond noir-2.webp","../../../images/homme/t-shirt/T-shirt col rond noir.webp","../../../images/homme/t-shirt/T-shirt col rond noir-3.webp","../../../images/homme/t-shirt/t-shirt en jersey manches longues noir-2.webp","../../../images/homme/t-shirt/t-shirt en jersey manches longues noir.webp","../../../images/homme/t-shirt/t-shirt en jersey manches longues noir-3.webp","../../../images/homme/t-shirt/t-shirt pais en maille ottoman uni noir-2.webp","../../../images/homme/t-shirt/t-shirt pais en maille ottoman uni noir.webp","../../../images/homme/t-shirt/t-shirt pais en maille ottoman uni noir-3.webp","../../../images/homme/t-shirt/t-shirt uni manches courtes noir-2.webp","../../../images/homme/t-shirt/t-shirt uni manches courtes noir.webp","../../../images/homme/t-shirt/t-shirt uni manches courtes noir-3.webp"],
        beige:["../../../images/homme/t-shirt/polo manches courtes beige-2.webp","../../../images/homme/t-shirt/polo manches courtes beige.webp","../../../images/homme/t-shirt/polo manches courtes beige-3.webp","../../../images/homme/t-shirt/t-shirt col rond avec imprim beige-2.webp","../../../images/homme/t-shirt/t-shirt col rond avec imprim beige.webp","../../../images/homme/t-shirt/t-shirt col rond avec imprim beige-3.webp"],
        blue:["../../../images/homme/t-shirt/polo manches courtes bleu-2.webp","../../../images/homme/t-shirt/polo manches courtes bleu.webp","../../../images/homme/t-shirt/polo manches courtes bleu-3.webp","../../../images/homme/t-shirt/T-shirt coton col rond-muscle fit-bleu-2.webp","../../../images/homme/t-shirt/T-shirt coton col rond-muscle fit-bleu.webp","../../../images/homme/t-shirt/T-shirt coton col rond-muscle fit-bleu-3.webp","../../../images/homme/t-shirt/t-shirt en jersey avec col tunisien bleu.webp","../../../images/homme/t-shirt/t-shirt en jersey avec col tunisien bleu-3.webp","../../../images/homme/t-shirt/t-shirt en jersey avec col tunisien bleu-2.webp","../../../images/homme/t-shirt/t-shirt uni manches courtes bleu-2.webp","../../../images/homme/t-shirt/t-shirt uni manches courtes bleu.webp","../../../images/homme/t-shirt/t-shirt uni manches courtes bleu-3.webp"],
        white:["../../../images/homme/t-shirt/T-shirt col rond blanc-2.webp","../../../images/homme/t-shirt/T-shirt col rond blanc.webp","../../../images/homme/t-shirt/T-shirt col rond blanc-3.webp"],
        green:["../../../images/homme/t-shirt/T-shirt coton col rond-muscle fit-vert-2.webp","../../../images/homme/t-shirt/T-shirt coton col rond-muscle fit-vert.webp","../../../images/homme/t-shirt/T-shirt coton col rond-muscle fit-vert-3.webp","../../../images/homme/t-shirt/t-shirt uni manches courtes vert-2.webp","../../../images/homme/t-shirt/t-shirt uni manches courtes vert.webp","../../../images/homme/t-shirt/t-shirt uni manches courtes vert-3.webp"],
        brown:["../../../images/homme/t-shirt/t-shirt en jersey avec col tunisien marron-2.webp","../../../images/homme/t-shirt/t-shirt en jersey avec col tunisien marron.webp","../../../images/homme/t-shirt/t-shirt en jersey avec col tunisien marron-3.webp"],
        grey:["../../../images/homme/t-shirt/t-shirt pais en maille ottoman uni gris.webp","../../../images/homme/t-shirt/t-shirt pais en maille ottoman uni gris-2.webp","../../../images/homme/t-shirt/t-shirt pais en maille ottoman uni gris-3.webp"]
    },
    
    menShirtsAndOvershirts:{
         beige:["../../../images/homme/chemises&surchemises/chemise col mao avec lin-beige.webp","../../../images/homme/chemises&surchemises/chemise col mao avec lin-beige-2.jpg","../../../images/homme/chemises&surchemises/chemise col mao avec lin-beige-3.jpg","../../../images/homme/chemises&surchemises/chemise en lin mélangé rayée-beige-2.webp","../../../images/homme/chemises&surchemises/chemise en lin mélangé rayée-beige.jpg","../../../images/homme/chemises&surchemises/chemise en lin mélangé rayée-beige-3.jpg","../../../images/homme/chemises&surchemises/chemise manches courtes-beige-2.webp","../../../images/homme/chemises&surchemises/chemise manches courtes-beige.jpg","../../../images/homme/chemises&surchemises/chemise manches courtes-beige-3.jpg"],
         blue:["../../../images/homme/chemises&surchemises/chemise col mao avec lin-bleu.webp","../../../images/homme/chemises&surchemises/chemise col mao avec lin-bleu-3.jpg","../../../images/homme/chemises&surchemises/chemise col mao avec lin-bleu-2.jpg","../../../images/homme/chemises&surchemises/chemise manches courtes-bleu-2.webp","../../../images/homme/chemises&surchemises/chemise manches courtes-bleu.jpg","../../../images/homme/chemises&surchemises/chemise manches courtes-bleu-3.jpg","../../../images/homme/chemises&surchemises/surchemise en flanelle-bleu-2.webp","../../../images/homme/chemises&surchemises/surchemise en flanelle-bleu.jpg","../../../images/homme/chemises&surchemises/surchemise en flanelle-bleu-3.jpg"],
         lightBlue:["../../../images/homme/chemises&surchemises/surchemise en jean-bleu clair-2.webp","../../../images/homme/chemises&surchemises/surchemise en jean-bleu clair.jpg","../../../images/homme/chemises&surchemises/surchemise en jean-bleu clair-3.jpg"],
         darkBlue:["../../../images/homme/chemises&surchemises/chemise dobby avec col mao-bleu foncé-3.webp","../../../images/homme/chemises&surchemises/chemise dobby avec col mao-bleu foncé.jpg","../../../images/homme/chemises&surchemises/chemise dobby avec col mao-bleu foncé-2.jpg","../../../images/homme/chemises&surchemises/chemise oxford regular fit-bleu foncé-2.webp","../../../images/homme/chemises&surchemises/chemise oxford regular fit-bleu foncé.jpg","../../../images/homme/chemises&surchemises/chemise oxford regular fit-bleu foncé-3.jpg","../../../images/homme/chemises&surchemises/surchemise en jean-bleu foncé-2.webp","../../../images/homme/chemises&surchemises/surchemise en jean-bleu foncé.jpg","../../../images/homme/chemises&surchemises/surchemise en jean-bleu foncé-3.jpg"],
         green:["../../../images/homme/chemises&surchemises/chemise dobby avec col mao-vert-3.webp","../../../images/homme/chemises&surchemises/chemise dobby avec col mao-vert.jpg","../../../images/homme/chemises&surchemises/chemise dobby avec col mao-vert-2.jpg","../../../images/homme/chemises&surchemises/chemise manches courtes-vert-2.webp","../../../images/homme/chemises&surchemises/chemise manches courtes-vert.jpg","../../../images/homme/chemises&surchemises/chemise manches courtes-vert-3.jpg","../../../images/homme/chemises&surchemises/surchemise avec poches poitrine-vert-2.webp","../../../images/homme/chemises&surchemises/surchemise avec poches poitrine-vert.jpg","../../../images/homme/chemises&surchemises/surchemise avec poches poitrine-vert-3.jpg"],
         brown:["../../../images/homme/chemises&surchemises/surchemise avec poches poitrine-marron-2.webp","../../../images/homme/chemises&surchemises/surchemise avec poches poitrine-marron.jpg","../../../images/homme/chemises&surchemises/surchemise avec poches poitrine-marron-3.jpg"],
         black:["../../../images/homme/chemises&surchemises/surchemise regular en velours-noir-2.webp","../../../images/homme/chemises&surchemises/surchemise regular en velours-noir.jpg","../../../images/homme/chemises&surchemises/surchemise regular en velours-noir-3.jpg"],
         white:["../../../images/homme/chemises&surchemises/surchemise regular en velours-blanc-2.webp","../../../images/homme/chemises&surchemises/surchemise regular en velours-blanc.jpg","../../../images/homme/chemises&surchemises/surchemise regular en velours-blanc-3.jpg"],
    },
    
    menJeans:{
        blue:["../../../images/homme/jeans/jean cargo bleu.webp","../../../images/homme/jeans/jean cargo bleu-2.jpg","../../../images/homme/jeans/jean cargo bleu-3.jpg","../../../images/homme/jeans/jean coupe baggy bleu.webp","../../../images/homme/jeans/jean coupe baggy bleu-2.jpg","../../../images/homme/jeans/jean coupe baggy bleu-3.jpg","../../../images/homme/jeans/jean kebello bleu.webp","../../../images/homme/jeans/jean kebello bleu-2.jpg","../../../images/homme/jeans/jean kebello bleu-3.jpg","../../../images/homme/jeans/jean regular bleu.webp","../../../images/homme/jeans/jean regular bleu-2.jpg","../../../images/homme/jeans/jean regular bleu-3.jpg","../../../images/homme/jeans/jean relaxed fit destroy bleu.webp","../../../images/homme/jeans/jean relaxed fit destroy bleu-2.jpg","../../../images/homme/jeans/jean relaxed fit destroy bleu-3.jpg","../../../images/homme/jeans/jean slim bleu.jpg","../../../images/homme/jeans/jean slim bleu-2.webp","../../../images/homme/jeans/jean slim bleu-3.jpg","../../../images/homme/jeans/jean straight fit bleu.webp","../../../images/homme/jeans/jean straight fit bleu-2.jpg","../../../images/homme/jeans/jean straight fit bleu-3.jpg"],
        lightBlue:["../../../images/homme/jeans/jean cargo bleu clair.jpg","../../../images/homme/jeans/jean cargo bleu clair-2.jpg","../../../images/homme/jeans/jean cargo bleu clair-3.jpg","../../../images/homme/jeans/jean droit a 5 poches bleu clair.webp","../../../images/homme/jeans/jean droit a 5 poches bleu clair-2.jpg","../../../images/homme/jeans/jean droit a 5 poches bleu clair-3.jpg"],
        darkBlue:["../../../images/homme/jeans/jean coupe baggy bleu foncé.webp","../../../images/homme/jeans/jean coupe baggy bleu foncé-2.jpg","../../../images/homme/jeans/jean coupe baggy bleu foncé-3.jpg","../../../images/homme/jeans/jean slim bleu foncé.webp","../../../images/homme/jeans/jean slim bleu foncé-2.jpg","../../../images/homme/jeans/jean slim bleu foncé-3.jpg","../../../images/homme/jeans/jean straight fit bleu foncé.webp","../../../images/homme/jeans/jean straight fit bleu foncé-2.jpg","../../../images/homme/jeans/jean straight fit bleu foncé-3.jpg"], 
        black:["../../../images/homme/jeans/jean cargo noir.webp","../../../images/homme/jeans/jean cargo noir-2.jpg","../../../images/homme/jeans/jean cargo noir-3.jpg","../../../images/homme/jeans/jean droit noir.webp","../../../images/homme/jeans/jean droit noir-2.jpg","../../../images/homme/jeans/jean droit noir-3.jpg"],
        grey:["../../../images/homme/jeans/jean cargo gris.webp","../../../images/homme/jeans/jean cargo gris-2.jpg","../../../images/homme/jeans/jean cargo gris-3.jpg","../../../images/homme/jeans/jean coupe baggy gris.webp","../../../images/homme/jeans/jean coupe baggy gris-2.jpg","../../../images/homme/jeans/jean coupe baggy gris-3.jpg","../../../images/homme/jeans/jean droit a 5 poches gris.webp","../../../images/homme/jeans/jean droit a 5 poches gris-2.jpg","../../../images/homme/jeans/jean droit a 5 poches gris-3.jpg","../../../images/homme/jeans/jean droit gris.webp","../../../images/homme/jeans/jean droit gris-2.jpg","../../../images/homme/jeans/jean droit gris-3.jpg","../../../images/homme/jeans/jean regular gris.webp","../../../images/homme/jeans/jean regular gris-2.jpg","../../../images/homme/jeans/jean regular gris-3.jpg"],   
    },  
    
    menJoggingsAndSports:{
        black:["../../../images/homme/joggings&sport/black crinkle track pants.webp","../../../images/homme/joggings&sport/black crinkle track pants-2.jpg","../../../images/homme/joggings&sport/black crinkle track pants-3.jpg","../../../images/homme/joggings&sport/black ease woven jogger-3.webp","../../../images/homme/joggings&sport/black ease woven jogger-2.jpg","../../../images/homme/joggings&sport/black ease woven jogger.jpg","../../../images/homme/joggings&sport/black running short-2.webp","../../../images/homme/joggings&sport/black running short.jpg","../../../images/homme/joggings&sport/black running short-3.webp","../../../images/homme/joggings&sport/t-shirt de sport coupe slim-noir-2.webp","../../../images/homme/joggings&sport/t-shirt de sport coupe slim-noir.webp","../../../images/homme/joggings&sport/t-shirt de sport coupe slim-noir-3.jpg","../../../images/homme/joggings&sport/veste kawi-noir-2.webp","../../../images/homme/joggings&sport/veste kawi-noir.jpg","../../../images/homme/joggings&sport/veste kawi-noir-3.jpg"],
        grey:["../../../images/homme/joggings&sport/pantalon de jogging multipoches-gris-2.webp","../../../images/homme/joggings&sport/pantalon de jogging multipoches-gris.jpg","../../../images/homme/joggings&sport/pantalon de jogging multipoches-gris-3.jpg","../../../images/homme/joggings&sport/veste kawi-gris-2.webp","../../../images/homme/joggings&sport/veste kawi-gris.jpg","../../../images/homme/joggings&sport/veste kawi-gris-3.jpg"],
        blue:["../../../images/homme/joggings&sport/blue ease woven jogger-3.webp","../../../images/homme/joggings&sport/blue ease woven jogger.jpg","../../../images/homme/joggings&sport/blue ease woven jogger-2.jpg","../../../images/homme/joggings&sport/pantalon de jogging multipoches-bleu-2.webp","../../../images/homme/joggings&sport/pantalon de jogging multipoches-bleu.jpg","../../../images/homme/joggings&sport/pantalon de jogging multipoches-bleu-3.jpg"],  
        green:["../../../images/homme/joggings&sport/green running short-2.webp","../../../images/homme/joggings&sport/green running short.jpg","../../../images/homme/joggings&sport/green running short-3.jpg","../../../images/homme/joggings&sport/t-shirt de sport coupe slim-vert-2.webp","../../../images/homme/joggings&sport/t-shirt de sport coupe slim-vert.jpg","../../../images/homme/joggings&sport/t-shirt de sport coupe slim-vert-3.jpg"],
        orange:["../../../images/homme/joggings&sport/t-shirt de sport-orange-2.webp","../../../images/homme/joggings&sport/t-shirt de sport-orange.jpg","../../../images/homme/joggings&sport/t-shirt de sport-orange-3.jpg"],
    },

    menSweatShirts:{
      black:["../../../images/homme/sweat/sweat a capuche_JJ rebel_-noir-2.webp","../../../images/homme/sweat/sweat a capuche_JJ rebel_-noir.jpg","../../../images/homme/sweat/sweat a capuche_JJ rebel_-noir-3.webp","../../../images/homme/sweat/sweat en molleton a capuche-noir-2.webp","../../../images/homme/sweat/sweat en molleton a capuche-noir-3.webp","../../../images/homme/sweat/sweat en molleton a capuche-noir.webp","../../../images/homme/sweat/sweat imprimé a capuche-noir-2.webp","../../../images/homme/sweat/sweat imprimé a capuche-noir.webp","../../../images/homme/sweat/sweat imprimé a capuche-noir-3.webp","../../../images/homme/sweat/sweat imprimé recto-verso-noir-2.webp","../../../images/homme/sweat/sweat imprimé recto-verso-noir.webp","../../../images/homme/sweat/sweat imprimé recto-verso-noir-3.webp"],
      grey:["../../../images/homme/sweat/kappa-sweat a capuche joder-gris.webp","../../../images/homme/sweat/kappa-sweat a capuche joder-gris-2.webp","../../../images/homme/sweat/kappa-sweat a capuche joder-gris-3.webp","../../../images/homme/sweat/sweat a capuche uni-gris-2.webp","../../../images/homme/sweat/sweat a capuche uni-gris.webp","../../../images/homme/sweat/sweat a capuche uni-gris-3.webp","../../../images/homme/sweat/sweat a capuche_JJ rebel_-gris-2.webp","../../../images/homme/sweat/sweat a capuche_JJ rebel_-gris.jpg","../../../images/homme/sweat/sweat a capuche_JJ rebel_-gris-3.webp"],
      beige:["../../../images/homme/sweat/sweat a capuche uni -beige-2.webp","../../../images/homme/sweat/sweat a capuche uni -beige.webp","../../../images/homme/sweat/sweat a capuche uni -beige-3.webp","../../../images/homme/sweat/sweat imprimé recto-verso-beige.webp","../../../images/homme/sweat/sweat imprimé recto-verso-beige-2.webp","../../../images/homme/sweat/sweat imprimé recto-verso-beige-3.webp"],
      white:["../../../images/homme/sweat/sweat en molleton a capuche-blanc.webp","../../../images/homme/sweat/sweat en molleton a capuche-blanc-2.webp","../../../images/homme/sweat/sweat en molleton a capuche-blanc-3.webp","../../../images/homme/sweat/sweat en molleton effet color block-blanc-2.webp","../../../images/homme/sweat/sweat en molleton effet color block-blanc.jpg","../../../images/homme/sweat/sweat en molleton effet color block-blanc-3.webp","../../../images/homme/sweat/sweat uni col rond-blanc.webp","../../../images/homme/sweat/sweat uni col rond-blanc-2.webp","../../../images/homme/sweat/sweat uni col rond-blanc-3.webp"],
      red:["../../../images/homme/sweat/sweat en molleton effet color block-rouge-2.webp","../../../images/homme/sweat/sweat en molleton effet color block-rouge.jpg","../../../images/homme/sweat/sweat en molleton effet color block-rouge-3.webp"],
      green:["../../../images/homme/sweat/sweat imprimé a capuche-vert-2.webp","../../../images/homme/sweat/sweat imprimé a capuche-vert.webp","../../../images/homme/sweat/sweat imprimé a capuche-vert-3.webp","../../../images/homme/sweat/sweat uni col rond-vert-2.webp","../../../images/homme/sweat/sweat uni col rond-vert.webp","../../../images/homme/sweat/sweat uni col rond-vert-3.webp"],
      blue:["../../../images/homme/sweat/sweat uni col rond-bleu-2.webp","../../../images/homme/sweat/sweat uni col rond-bleu.webp","../../../images/homme/sweat/sweat uni col rond-bleu-3.webp"],
    },

    //images femmes

    womenShoes:{
       white:["../../../images/femme/chaussures/adidas dropset shoes-white.avif","../../../images/femme/chaussures/adidas dropset shoes-white-2.avif","../../../images/femme/chaussures/adidas dropset shoes-white-3.avif","../../../images/femme/chaussures/adidas stan smith-white.avif","../../../images/femme/chaussures/adidas stan smith-white-3.avif","../../../images/femme/chaussures/adidas stan smith-white-2.avif","../../../images/femme/chaussures/chain sandals-white.webp","../../../images/femme/chaussures/chain sandals-white-2.webp","../../../images/femme/chaussures/chain sandals-white-3.webp","../../../images/femme/chaussures/new balance _574_ shoes-white.webp","../../../images/femme/chaussures/new balance _574_ shoes-white-2.webp","../../../images/femme/chaussures/new balance _574_ shoes-white-3.webp","../../../images/femme/chaussures/nike air force 1 sage low-white.avif","../../../images/femme/chaussures/nike air force 1 sage low-white-2.avif","../../../images/femme/chaussures/nike air force 1 sage low-white-3.avif"],
       black:["../../../images/femme/chaussures/chain sandals-black.webp","../../../images/femme/chaussures/chain sandals-black-2.webp","../../../images/femme/chaussures/chain sandals-black-3.webp"],
       pink:["../../../images/femme/chaussures/new balance _1906R_ shoes-pink.webp","../../../images/femme/chaussures/new balance _1906R_ shoes-pink-2.webp","../../../images/femme/chaussures/new balance _1906R_ shoes-pink-3.webp"],
       blue:["../../../images/femme/chaussures/nike air force 1 sage low-blue.avif","../../../images/femme/chaussures/nike air force 1 sage low-blue-2.avif","../../../images/femme/chaussures/nike air force 1 sage low-blue-3.avif"],
       beige:["../../../images/femme/chaussures/western style boots-beige.webp","../../../images/femme/chaussures/western style boots-beige-2.webp","../../../images/femme/chaussures/western style boots-beige-3.webp"],
    },
    
    womenBlouse:{
        black:["../../../images/femme/chemises/cropped blouse-black.webp","../../../images/femme/chemises/cropped blouse-black-2.webp","../../../images/femme/chemises/cropped blouse-black-3.webp"],
        white:["../../../images/femme/chemises/Cotton gauze blouse-white.webp","../../../images/femme/chemises/Cotton gauze blouse-white-2.webp","../../../images/femme/chemises/Cotton gauze blouse-white-3.webp"],
        whiteAndGrey:["../../../images/femme/chemises/Oversized linen blouse-whiteandgrey.webp","../../../images/femme/chemises/Oversized linen blouse-whiteandgrey-2.webp","../../../images/femme/chemises/Oversized linen blouse-whiteandgrey-3.webp"],
        green:["../../../images/femme/chemises/Cotton gauze blouse-green.webp","../../../images/femme/chemises/Cotton gauze blouse-green-2.webp","../../../images/femme/chemises/Cotton gauze blouse-green-3.webp","../../../images/femme/chemises/cropped blouse-green.webp","../../../images/femme/chemises/cropped blouse-green-2.webp","../../../images/femme/chemises/cropped blouse-green-3.webp","../../../images/femme/chemises/Striped vest blouse with ties-green.webp","../../../images/femme/chemises/Striped vest blouse with ties-green-2.webp","../../../images/femme/chemises/Striped vest blouse with ties-green-3.webp"],
        yellow:["../../../images/femme/chemises/Striped vest blouse with ties-yellow.webp","../../../images/femme/chemises/Striped vest blouse with ties-yellow-2.webp","../../../images/femme/chemises/Striped vest blouse with ties-yellow-3.webp"],
        blue:["../../../images/femme/chemises/Oversized linen blouse-blue.webp","../../../images/femme/chemises/Oversized linen blouse-blue-2.webp","../../../images/femme/chemises/Oversized linen blouse-blue-3.webp"],
        pink:["../../../images/femme/chemises/Oversized linen blouse-pink.webp","../../../images/femme/chemises/Oversized linen blouse-pink-2.webp","../../../images/femme/chemises/Oversized linen blouse-pink-3.webp","../../../images/femme/chemises/Striped vest blouse with ties-pink.webp","../../../images/femme/chemises/Striped vest blouse with ties-pink-2.webp","../../../images/femme/chemises/Striped vest blouse with ties-pink-3.webp"],
    },
   
    womenJeans:{
        blue:["../../../images/femme/jeans/large jeans-blue-2.webp","../../../images/femme/jeans/large jeans-blue.webp","../../../images/femme/jeans/large jeans-blue-3.webp","../../../images/femme/jeans/multiPocket wide leg jeans-blue-2.webp","../../../images/femme/jeans/multiPocket wide leg jeans-blue.webp","../../../images/femme/jeans/multiPocket wide leg jeans-blue-3.webp","../../../images/femme/jeans/wide leg jeans-blue-2.webp","../../../images/femme/jeans/wide leg jeans-blue.webp","../../../images/femme/jeans/wide leg jeans-blue-3.webp"],
        grey:["../../../images/femme/jeans/large jeans-grey-2.webp","../../../images/femme/jeans/large jeans-grey.webp","../../../images/femme/jeans/large jeans-grey-3.webp","../../../images/femme/jeans/wide leg jeans-grey-2.webp","../../../images/femme/jeans/wide leg jeans-grey.webp","../../../images/femme/jeans/wide leg jeans-grey-3.webp"],
        beige:["../../../images/femme/jeans/multiPocket wide leg jeans-beige-2.webp","../../../images/femme/jeans/multiPocket wide leg jeans-beige.webp","../../../images/femme/jeans/multiPocket wide leg jeans-beige-3.webp","../../../images/femme/jeans/wide leg jeans opening with fancy buttons-beige-2.webp","../../../images/femme/jeans/wide leg jeans opening with fancy buttons-beige.webp","../../../images/femme/jeans/wide leg jeans opening with fancy buttons-beige-3.webp"],
        khaki:["../../../images/femme/jeans/multiPocket wide leg jeans-khaki-2.webp","../../../images/femme/jeans/multiPocket wide leg jeans-khaki.webp","../../../images/femme/jeans/multiPocket wide leg jeans-khaki-3.webp"],
        green:["../../../images/femme/jeans/wide leg jeans opening with fancy buttons-green-2.webp","../../../images/femme/jeans/wide leg jeans opening with fancy buttons-green.webp","../../../images/femme/jeans/wide leg jeans opening with fancy buttons-green-3.jpg"],

    },

    womenDress:{
        black:["../../../images/femme/robes/Long dress with crossed and tied collar-black.webp","../../../images/femme/robes/Long dress with crossed and tied collar-black-2.webp","../../../images/femme/robes/Long dress with crossed and tied collar-black-3.webp"],
        blue:["../../../images/femme/robes/Long dress with crossed and tied collar-blue.webp","../../../images/femme/robes/Long dress with crossed and tied collar-blue-2.webp","../../../images/femme/robes/Long dress with crossed and tied collar-blue-3.webp","../../../images/femme/robes/long patterned dress-blue.webp","../../../images/femme/robes/long patterned dress-blue-2.webp","../../../images/femme/robes/long patterned dress-blue-3.webp","../../../images/femme/robes/Long sleeveless denim dress with multiple pockets-blue.webp","../../../images/femme/robes/Long sleeveless denim dress with multiple pockets-blue-2.webp","../../../images/femme/robes/Long sleeveless denim dress with multiple pockets-blue-3.webp"],
        orange:["../../../images/femme/robes/Long dress with crossed and tied collar-orange.webp","../../../images/femme/robes/Long dress with crossed and tied collar-orange-2.webp","../../../images/femme/robes/Long dress with crossed and tied collar-orange-3.webp"],
        beige:["../../../images/femme/robes/long patterned dress-beige.webp","../../../images/femme/robes/long patterned dress-beige-2.webp","../../../images/femme/robes/long patterned dress-beige-3.webp","../../../images/femme/robes/midi sweater dress-beige.webp","../../../images/femme/robes/midi sweater dress-beige-2.webp","../../../images/femme/robes/midi sweater dress-beige-3.webp"],
        grey:["../../../images/femme/robes/midi sweater dress-grey.webp","../../../images/femme/robes/midi sweater dress-grey-2.webp","../../../images/femme/robes/midi sweater dress-grey-3.webp"],       
        brown:["../../../images/femme/robes/long patterned dress-brown.webp","../../../images/femme/robes/long patterned dress-brown-2.webp","../../../images/femme/robes/long patterned dress-brown-3.webp"],
    },

    womenT_shirts:{
        black:["../../../images/femme/t-shirts/printed t-shirt-black.webp","../../../images/femme/t-shirts/printed t-shirt-black-2.webp","../../../images/femme/t-shirts/printed t-shirt-black-3.webp","../../../images/femme/t-shirts/Short-sleeved ruffled T-shirt-black.webp","../../../images/femme/t-shirts/Short-sleeved ruffled T-shirt-black-2.webp","../../../images/femme/t-shirts/Short-sleeved ruffled T-shirt-black-3.webp"],
        beige:["../../../images/femme/t-shirts/Basic linen blend V-neck t-shirt-beige.webp","../../../images/femme/t-shirts/Basic linen blend V-neck t-shirt-beige-2.webp","../../../images/femme/t-shirts/Basic linen blend V-neck t-shirt-beige-3.webp","../../../images/femme/t-shirts/Short-sleeved jersey T-shirt-beige.webp","../../../images/femme/t-shirts/Short-sleeved jersey T-shirt-beige-2.webp","../../../images/femme/t-shirts/Short-sleeved jersey T-shirt-beige-3.webp"],
        white:["../../../images/femme/t-shirts/Basic linen blend V-neck t-shirt-white.webp","../../../images/femme/t-shirts/Basic linen blend V-neck t-shirt-white-2.webp","../../../images/femme/t-shirts/Basic linen blend V-neck t-shirt-white-3.webp","../../../images/femme/t-shirts/Short-sleeved ruffled T-shirt-white.webp","../../../images/femme/t-shirts/Short-sleeved ruffled T-shirt-white-2.webp","../../../images/femme/t-shirts/Short-sleeved ruffled T-shirt-white-3.webp"],
        grey:["../../../images/femme/t-shirts/printed t-shirt-grey.webp","../../../images/femme/t-shirts/printed t-shirt-grey-2.webp","../../../images/femme/t-shirts/printed t-shirt-grey-3.webp"],
        green:["../../../images/femme/t-shirts/Short-sleeved jersey T-shirt-green.webp","../../../images/femme/t-shirts/Short-sleeved jersey T-shirt-green-2.webp","../../../images/femme/t-shirts/Short-sleeved jersey T-shirt-green-3.webp"],
        purple:["../../../images/femme/t-shirts/Short-sleeved jersey T-shirt-purple.webp","../../../images/femme/t-shirts/Short-sleeved jersey T-shirt-purple-2.webp","../../../images/femme/t-shirts/Short-sleeved jersey T-shirt-purple-3.webp"],

    },

}

var product={
    name:"",
    image:"",
    color :"",
    size:"",
    price:"",
}


 function showSelectedProductVar(color,prodVariantName){
       //enlever la bordure a tout les boutons et l'ajouter au bouton cliqué
       buttons.forEach(btn =>{
        if(btn.getAttribute("color")===color){
            btn.style.border="1px solid black";
        }
        else{btn.style.border="none";
        }
       }); 
     
         //recuperer les images qui ont un meme nom de la variante  
         var variantImages=ProductImages[categorie][color].filter(path =>{
            return path.includes(prodVariantName);
        })
        //effectuer les changements necessaires
          const divImages =document.querySelectorAll(".items");
          let i=0;
          divImages.forEach(div=>{
            div.querySelector("img").setAttribute("src",variantImages[i]);
            i++;
          })
 }

  
//appele a la fonction pour afficher les details du produit cliqué depuis les pages home,store et les pages par catégorie{chaussures,jeans...}
showSelectedProductVar(color,basename);

buttons.forEach(button =>{
    button.addEventListener("click",()=>{
         color=button.getAttribute("color");
         
         image=button.querySelector("img").getAttribute("src"); 
         newSrc= image.replace(/^(\.\.\/){3}/, '../');
         product.image=newSrc; 
        const prodVariantName=button.querySelector("img").getAttribute("basename");
        showSelectedProductVar(color,prodVariantName);
    })
})



const sizes = document.querySelectorAll(".size-btn");
 const addToCartBtn = document.querySelector('.add-to-cart');
document.addEventListener('DOMContentLoaded', () => {
  const sizeButtons = document.querySelectorAll('.size-btn');
  const addToCartBtn = document.querySelector('.add-to-cart');

  sizes.forEach(size => {
    size.addEventListener('click', () => {
      //recuperer la taille choisie
      product.size = size.textContent;

      // Retirer 'selected' de tous les boutons
      sizes.forEach(btn => btn.removeAttribute('selected'));

      // Ajouter 'selected' au bouton cliqué
      size.setAttribute('selected', '');

      // Activer le bouton add to cart
      addToCartBtn.disabled = false;
      addToCartBtn.style.cursor = 'pointer';
    });
  });

  // Au départ, bouton désactivé
  addToCartBtn.disabled = true;
});

product.name= document.querySelector(".nameproduct").textContent;
product.color= color;

product.price= document.querySelector(".productDetails-text span").textContent;

document.addEventListener('DOMContentLoaded', ()=> {
  const images = document.querySelectorAll('.productDetails-images img');
  const img=images[1];
  const src=img.getAttribute("src");
 newSrc= src.replace(/^(\.\.\/){3}/, '../');
 product.image=newSrc;   
});



const AddToCartButton = document.querySelectorAll(".add-to-cart");


AddToCartButton.forEach((btn) => {
  btn.addEventListener("click", () => {
    
    const currentProduct = {
      name: document.querySelector(".nameproduct").textContent.trim(),
      color: color,
      size: product.size,
      image: newSrc,
      price: document.querySelector(".productDetails-text span").textContent.trim(),
      quantity: 1
    };
    

    if (!currentProduct.size) {
      alert("Please select a size before adding to cart.");
      return;
    }

    let productTable = JSON.parse(localStorage.getItem('productTable')) || [];

    const existingIndex = productTable.findIndex(p =>
      p.name === currentProduct.name &&
      p.color === currentProduct.color &&
      p.size === currentProduct.size
    );

    if (existingIndex === -1) {
      productTable.push(currentProduct);
    } else {
      productTable[existingIndex].quantity += 1;
    }

    localStorage.setItem('productTable', JSON.stringify(productTable));
    alert("Product added to cart!");

    //a chaque clique sur le bouton add to cart on appel notification pour incrementer le compteur de produits du panier//
    notification();
  });
 
});






/*****//// notification-cart // ***////

function notification(){
  const productTable = JSON.parse(localStorage.getItem('productTable')) || [];
  const productTable_size =  productTable.length;

  const notifi_cation = document.querySelector(".cart-notification");
  
    notifi_cation.textContent = productTable_size;



}

document.addEventListener("DOMContentLoaded",notification());




  











