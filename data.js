const RECIPES = [
    {
        id: 1,
        title: "Gelatina Funcional: Té Verde + Psyllium (sin azúcar)",
        time: "10 min",
        servings: "4 porc.",
        category: "Funcionales",
        catEmoji: "🧪",
        catColor: "var(--cat-1)",
        tags: ["#sin_azúcar", "#fibra", "#té_verde"],
        ingredients: [
            "1 sobre de gelatina sin sabor",
            "500ml de té verde (caliente y frío)",
            "1 cda de psyllium husk",
            "Stevia al gusto"
        ],
        steps: [
            "Prepara el té verde.",
            "Disuelve la gelatina en el té verde caliente.",
            "Agrega el té verde frío y mezcla.",
            "Incorpora el psyllium y bate rápido para evitar grumos.",
            "Refrigera hasta cuajar."
        ],
        benefit: "Postre ligero con fibra añadida. Ideal para quienes quieren un dulce más controlado."
    },
    {
        id: 2,
        title: "Gelatina Funcional: Hibisco + Limón (refrescante)",
        time: "10 min",
        servings: "4 porc.",
        category: "Funcionales",
        catEmoji: "🧪",
        catColor: "var(--cat-1)",
        tags: ["#refrescante", "#hibisco", "#limón"],
        ingredients: [
            "1 sobre de gelatina sin sabor",
            "500ml de té de hibisco",
            "Jugo de 1 limón",
            "Stevia al gusto"
        ],
        steps: [
            "Prepara el té de hibisco: 250 ml caliente y 250 ml frío.",
            "Disuelve la gelatina en el hibisco caliente.",
            "Agrega el hibisco frío y mezcla.",
            "Añade el jugo de limón al final.",
            "Refrigera hasta cuajar."
        ],
        benefit: "Sabor intenso y cítrico. Excelente como postre después de comidas."
    },
    {
        id: 3,
        title: "Gelatina Cremosa Light: Yogur + Vainilla (alta proteína)",
        time: "12 min",
        servings: "4 porc.",
        category: "Proteicas",
        catEmoji: "💪",
        catColor: "var(--cat-2)",
        tags: ["#cremosa", "#proteica", "#yogur"],
        ingredients: [
            "1 sobre de gelatina sin sabor",
            "200ml de agua caliente",
            "250g de yogur griego natural",
            "1 cdta extracto de vainilla",
            "Edulcorante al gusto (opcional)"
        ],
        steps: [
            "Disuelve la gelatina en el agua caliente.",
            "Deja entibiar 3–5 minutos (para que no corte el yogur).",
            "Mezcla con el yogur y vainilla hasta quedar cremoso.",
            "Vierte en recipientes y refrigera."
        ],
        benefit: "Textura tipo postre cremoso y más saciante."
    },
    {
        id: 4,
        title: "Gelatina con Frutas: Fresa + Chía (postre con fibra)",
        time: "12 min",
        servings: "4 porc.",
        category: "Con frutas",
        catEmoji: "🍓",
        catColor: "var(--cat-3)",
        tags: ["#frutas", "#chía", "#fresas"],
        ingredients: [
            "1 sobre de gelatina sabor fresa (ideal sin azúcar)",
            "500ml de agua (caliente y fría)",
            "1 taza de fresas picadas",
            "1 cucharada de chía"
        ],
        steps: [
            "Disuelve la gelatina en 250 ml de agua caliente.",
            "Agrega 250 ml de agua fría y mezcla.",
            "Añade chía y deja reposar 3 minutos.",
            "Incorpora las fresas y refrigera."
        ],
        benefit: "Fruta + semillas para una textura más interesante."
    },
    {
        id: 5,
        title: "Gelatina Cítrica: Naranja + Jengibre (post-comida)",
        time: "10 min",
        servings: "4 porc.",
        category: "Post-comida",
        catEmoji: "🍽️",
        catColor: "var(--cat-6)",
        tags: ["#sin_azúcar", "#digestivo", "#postre_rápido"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (naranja)",
            "250 ml de agua caliente",
            "250 ml de agua fría",
            "1/2 cucharadita de jengibre rallado (opcional)"
        ],
        steps: [
            "Disuelve la gelatina en agua caliente.",
            "Agrega el agua fría y mezcla.",
            "Añade el jengibre rallado si deseas un toque refrescante.",
            "Refrigera hasta que cuaje."
        ],
        benefit: "El jengibre ayuda a la digestión después de una comida pesada."
    },
    {
        id: 6,
        title: "Gelatina Calmante: Manzanilla + Limón (nocturna)",
        time: "10 min",
        servings: "4 porc.",
        category: "Calmantes",
        catEmoji: "🌙",
        catColor: "var(--cat-5)",
        tags: ["#noche", "#relajación", "#sin_azúcar"],
        ingredients: [
            "1 sobre de gelatina sin sabor",
            "500ml de té de manzanilla",
            "Rodajitas de limón (opcional)"
        ],
        steps: [
            "Prepara manzanilla (250 ml caliente + 250 ml fría).",
            "Disuelve la gelatina en la parte caliente.",
            "Agrega la parte fría y mezcla.",
            "Añade rodajitas de limón y refrigera."
        ],
        benefit: "Perfecta para un postre más suave por la noche."
    },
    {
        id: 7,
        title: "Gelatina Proteica: Café + Cacao (gourmet)",
        time: "12 min",
        servings: "4 porciones",
        category: "Gourmet saludable",
        catEmoji: "✨",
        catColor: "var(--cat-4)",
        tags: ["#sin_azucar", "#gourmet", "#sin_lactosa_opcional"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (sin sabor o chocolate)",
            "250 ml de café fuerte caliente (descafeinado si prefieres)",
            "250 ml de leche o bebida vegetal (fría)",
            "1 cucharada de cacao puro",
            "Edulcorante al gusto (opcional)"
        ],
        steps: [
            "Mezcla el cacao con el café caliente.",
            "Disuelve la gelatina en el café con cacao.",
            "Agrega la leche/bebida vegetal fría y mezcla.",
            "Refrigera hasta cuajar."
        ],
        benefit: "Sabor tipo mocha, ideal para reemplazar postres industrializados."
    },
    {
        id: 8,
        title: "Gelatina con Mango + Limón (tropical)",
        time: "15 min",
        servings: "4 porciones",
        category: "Con frutas",
        catEmoji: "🍓",
        catColor: "var(--cat-3)",
        tags: ["#sin_azucar", "#con_frutas"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (tropical o sin sabor)",
            "500 ml de agua (mitad caliente, mitad fría)",
            "1/2 taza de mango en cubitos",
            "Jugo de 1/2 limón"
        ],
        steps: [
            "Disuelve la gelatina en agua caliente.",
            "Agrega agua fría y mezcla.",
            "Incorpora mango y jugo de limón.",
            "Refrigera."
        ],
        benefit: "Dulzor natural de la fruta, refrescante."
    },
    {
        id: 9,
        title: "Gelatina de Coco Light (cremosa y suave)",
        time: "12 min",
        servings: "4 porciones",
        category: "Gourmet saludable",
        catEmoji: "✨",
        catColor: "var(--cat-4)",
        tags: ["#sin_azucar", "#gourmet", "#sin_lactosa_opcional"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (sin sabor)",
            "250 ml de agua caliente",
            "250 ml de leche de coco light (fría)",
            "Esencia de coco o vainilla (opcional)"
        ],
        steps: [
            "Disuelve la gelatina en el agua caliente.",
            "Deja entibiar 3–5 minutos.",
            "Agrega leche de coco fría y mezcla.",
            "Refrigera."
        ],
        benefit: "Textura cremosa con sabor delicado."
    },
    {
        id: 10,
        title: "Gelatina de Limón + Menta (ultra refrescante)",
        time: "10 min",
        servings: "4 porciones",
        category: "Post-comida",
        catEmoji: "🍽️",
        catColor: "var(--cat-6)",
        tags: ["#sin_azucar", "#digestivo", "#postre_rapido"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (limón)",
            "500 ml de agua (mitad caliente, mitad fría)",
            "Hojas de menta (opcional)",
            "Ralladura de limón (opcional)"
        ],
        steps: [
            "Disuelve la gelatina en agua caliente.",
            "Agrega agua fría y mezcla.",
            "Añade menta y ralladura.",
            "Refrigera."
        ],
        benefit: "Ideal después de comidas más pesadas."
    },
    {
        id: 11,
        title: "Gelatina de Uva + Arándanos (fruta + color)",
        time: "12 min",
        servings: "4 porciones",
        category: "Con frutas",
        catEmoji: "🍓",
        catColor: "var(--cat-3)",
        tags: ["#sin_azucar", "#con_frutas", "#postre_rapido"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (uva)",
            "500 ml de agua (mitad caliente, mitad fría)",
            "1/2 taza de arándanos"
        ],
        steps: [
            "Disuelve la gelatina en agua caliente.",
            "Agrega agua fría y mezcla.",
            "Incorpora arándanos y refrigera."
        ],
        benefit: "Postre simple con fruta."
    },
    {
        id: 12,
        title: "Gelatina Proteica: Fresa + Yogur (estilo mousse)",
        time: "15 min",
        servings: "4 porciones",
        category: "Proteicas",
        catEmoji: "💪",
        catColor: "var(--cat-2)",
        tags: ["#sin_azucar", "#alta_proteina", "#con_frutas"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (fresa)",
            "250 ml de agua caliente",
            "200–250 g de yogur alto en proteína",
            "Fresas picadas (opcional)"
        ],
        steps: [
            "Disuelve la gelatina en el agua caliente.",
            "Entibia 3–5 minutos.",
            "Mezcla con el yogur hasta quedar aireado.",
            "Agrega fresas (opcional) y refrigera."
        ],
        benefit: "Más saciante, textura tipo mousse."
    },
    {
        id: 13,
        title: "Gelatina de Canela + Manzana (sabor postre casero)",
        time: "15 min",
        servings: "4 porciones",
        category: "Gourmet saludable",
        catEmoji: "✨",
        catColor: "var(--cat-4)",
        tags: ["#sin_azucar", "#con_frutas", "#gourmet"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (sin sabor o manzana)",
            "500 ml de agua (mitad caliente, mitad fría)",
            "1/2 manzana en cubitos finos",
            "1/2 cucharadita de canela"
        ],
        steps: [
            "Disuelve la gelatina en agua caliente.",
            "Agrega canela y mezcla.",
            "Añade agua fría, incorpora manzana y refrigera."
        ],
        benefit: "Sabor a postre tradicional, sin exagerar el dulce."
    },
    {
        id: 14,
        title: "Gelatina de Maracuyá (ácida y potente)",
        time: "10 min",
        servings: "4 porciones",
        category: "Funcionales",
        catEmoji: "🧪",
        catColor: "var(--cat-1)",
        tags: ["#sin_azucar", "#postre_rapido"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (maracuyá o tropical)",
            "500 ml de agua (mitad caliente, mitad fría)",
            "Pulpa de maracuyá (opcional)"
        ],
        steps: [
            "Disuelve la gelatina en agua caliente.",
            "Agrega agua fría y mezcla.",
            "Añade pulpa (opcional) y refrigera."
        ],
        benefit: "Sabor ácido perfecto para cortar ganas de dulce."
    },
    {
        id: 15,
        title: "Gelatina Calmante: Tilo + Vainilla (noche)",
        time: "10 min",
        servings: "4 porciones",
        category: "Calmantes",
        catEmoji: "🌙",
        catColor: "var(--cat-5)",
        tags: ["#sin_azucar", "#calmante"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (sin sabor o vainilla)",
            "500 ml de infusión de tilo (mitad caliente, mitad fría)",
            "Esencia de vainilla (opcional)"
        ],
        steps: [
            "Prepara infusión de tilo: 250 ml caliente + 250 ml fría.",
            "Disuelve la gelatina en la parte caliente.",
            "Agrega la parte fría y vainilla.",
            "Refrigera."
        ],
        benefit: "Postre suave para cerrar el día."
    },
    {
        id: 16,
        title: "Gelatina SIN SOBRE: Fresas + Agar-Agar (natural)",
        time: "18 min",
        servings: "4 porciones",
        category: "Sin gelatina de sobre",
        catEmoji: "🌿",
        catColor: "var(--cat-6)",
        tags: ["#sin_sobre", "#con_frutas", "#sin_azucar"],
        ingredients: [
            "500 ml de agua",
            "1 cucharadita rasa de agar-agar en polvo",
            "1 taza de fresas (licuadas o trituradas)",
            "Edulcorante al gusto (opcional)",
            "Jugo de 1/2 limón (opcional)"
        ],
        steps: [
            "En una olla, mezcla agua + agar-agar y hierve 2 minutos (activación).",
            "Apaga el fuego y deja bajar un poco la temperatura (1–2 min).",
            "Incorpora la fresa triturada y el limón (opcional).",
            "Vierte en moldes y refrigera 1–2 horas."
        ],
        benefit: "Versión sin gelatina de mercado, con textura firme e 100% natural."
    },
    {
        id: 17,
        title: "Gelatina SIN SOBRE: Limón + Agar-Agar (cítrica)",
        time: "15 min",
        servings: "4 porciones",
        category: "Sin gelatina de sobre",
        catEmoji: "🌿",
        catColor: "var(--cat-6)",
        tags: ["#sin_sobre", "#sin_azucar", "#postre_rapido"],
        ingredients: [
            "500 ml de agua",
            "1 cucharadita rasa de agar-agar en polvo",
            "Jugo de 1 limón",
            "Ralladura de limón (opcional)",
            "Edulcorante al gusto (opcional)"
        ],
        steps: [
            "Hierve agua + agar-agar por 2 minutos.",
            "Apaga y añade jugo + ralladura.",
            "Endulza al gusto.",
            "Vierte y refrigera."
        ],
        benefit: "Fácil, barata y sin sobre."
    },
    {
        id: 18,
        title: "Gelatina SIN SOBRE: Infusión de Hibisco + Agar-Agar",
        time: "15 min",
        servings: "4 porciones",
        category: "Sin gelatina de sobre",
        catEmoji: "🌿",
        catColor: "var(--cat-6)",
        tags: ["#sin_sobre", "#sin_azucar"],
        ingredients: [
            "500 ml de té de hibisco",
            "1 cucharadita rasa de agar-agar en polvo",
            "Edulcorante al gusto (opcional)"
        ],
        steps: [
            "Calienta el té de hibisco en una olla.",
            "Añade agar-agar y hierve 2 minutos.",
            "Endulza si quieres.",
            "Vierte en moldes y refrigera."
        ],
        benefit: "Sabor fuerte y color intenso, versión natural."
    },
    {
        id: 19,
        title: "Gelatina de Piña + Hierbabuena (tropical fresca)",
        time: "12 min",
        servings: "4 porciones",
        category: "Con frutas",
        catEmoji: "🍓",
        catColor: "var(--cat-3)",
        tags: ["#sin_azucar", "#con_frutas"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (piña)",
            "500 ml de agua (mitad caliente, mitad fría)",
            "1/2 taza de piña en cubitos",
            "Hierbabuena (opcional)"
        ],
        steps: [
            "Disuelve la gelatina en agua caliente.",
            "Agrega agua fría y mezcla.",
            "Incorpora piña y hierbabuena.",
            "Refrigera."
        ],
        benefit: "Refrescante, ideal para días de calor."
    },
    {
        id: 20,
        title: "Gelatina Proteica: Chocolate + Yogur (tipo postre)",
        time: "15 min",
        servings: "3 porciones",
        category: "Proteicas",
        catEmoji: "💪",
        catColor: "var(--cat-2)",
        tags: ["#alto_en_proteina", "#chocolate"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (chocolate o sin sabor)",
            "250 ml de agua caliente",
            "250 g de yogur alto en proteína",
            "1 cucharada de cacao puro (opcional)"
        ],
        steps: [
            "Disuelve la gelatina en agua caliente.",
            "Entibia y mezcla con yogur.",
            "Añade cacao (opcional) y refrigera."
        ],
        benefit: "Sustituto perfecto del postre chocolatoso industrial."
    },
    {
        id: 21,
        title: "Gelatina de Sandía + Limón (súper ligera)",
        time: "10 min",
        servings: "4 porciones",
        category: "Con frutas",
        catEmoji: "🍓",
        catColor: "var(--cat-3)",
        tags: ["#bajo_en_calorias", "#hidratante"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (sandía)",
            "500 ml de agua",
            "1/2 taza de sandía en cubitos",
            "Jugo de 1/2 limón"
        ],
        steps: [
            "Disuelve la gelatina en agua caliente.",
            "Agrega agua fría y mezcla.",
            "Incorpora sandía y limón.",
            "Refrigera."
        ],
        benefit: "Muy refrescante, ideal como postre nocturno."
    },
    {
        id: 22,
        title: "Gelatina Digestiva: Menta + Jengibre (post-comida)",
        time: "10 min",
        servings: "4 porciones",
        category: "Post-comida",
        catEmoji: "🍽️",
        catColor: "var(--cat-6)",
        tags: ["#sin_azucar", "#digestivo", "#postre_rapido"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (limón o sin sabor)",
            "500 ml de agua (mitad caliente, mitad fría)",
            "Menta (opcional)",
            "1/4 cucharadita de jengibre (opcional)"
        ],
        steps: [
            "Disuelve gelatina en agua caliente.",
            "Agrega agua fría.",
            "Añade menta y jengibre (opcional).",
            "Refrigera."
        ],
        benefit: "Sabor limpio para después de comer."
    },
    {
        id: 23,
        title: "Gelatina Calmante: Lavanda (suave, noche)",
        time: "12 min",
        servings: "4 porciones",
        category: "Calmantes",
        catEmoji: "🌙",
        catColor: "var(--cat-5)",
        tags: ["#sin_azucar", "#relax", "#bienestar"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (sin sabor o limón)",
            "500 ml de infusión suave de lavanda (mitad caliente, mitad fría)"
        ],
        steps: [
            "Prepara infusión suave de lavanda (no concentrada).",
            "Disuelve gelatina en la parte caliente.",
            "Agrega la parte fría y refrigera."
        ],
        benefit: "Postre suave para rutina nocturna."
    },
    {
        id: 24,
        title: "Gelatina Gourmet: Frutos Rojos + Toque de Limón",
        time: "12 min",
        servings: "3 porciones",
        category: "Gourmet saludable",
        catEmoji: "✨",
        catColor: "var(--cat-4)",
        tags: ["#sin_azucar", "#gourmet", "#saludable"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (frutos rojos)",
            "500 ml de agua (mitad caliente, mitad fría)",
            "Ralladura de 1/2 limón",
            "Frambuesas o moras (opcional)"
        ],
        steps: [
            "Disuelve gelatina en agua caliente.",
            "Agrega agua fría y mezcla.",
            "Añade ralladura y fruta (opcional).",
            "Refrigera."
        ],
        benefit: "Sabor de postre de restaurante, simple y limpio."
    },
    {
        id: 25,
        title: "Gelatina Funcional: Té Negro + Limón (energizante suave)",
        time: "10 min",
        servings: "4 porciones",
        category: "Funcionales",
        catEmoji: "🧪",
        catColor: "var(--cat-1)",
        tags: ["#sin_azucar", "#energizante", "#gourmet"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (limón o sin sabor)",
            "500 ml de té negro (mitad caliente, mitad frío)",
            "Jugo de 1/2 limón"
        ],
        steps: [
            "Prepara té negro: 250 ml caliente y 250 ml frío.",
            "Disuelve la gelatina en la parte caliente.",
            "Agrega la parte fría y el limón.",
            "Refrigera."
        ],
        benefit: "Perfecta para la primera mitad del día."
    },
    {
        id: 26,
        title: "Gelatina SIN SOBRE: Cacao + Agar-Agar (choco natural)",
        time: "18 min",
        servings: "4 porciones",
        category: "Sin gelatina de sobre",
        catEmoji: "🌿",
        catColor: "var(--cat-6)",
        tags: ["#sin_sobre", "#sin_azucar", "#gourmet"],
        ingredients: [
            "500 ml de agua o bebida vegetal",
            "1 cucharadita rasa de agar-agar",
            "1–2 cucharadas de cacao puro",
            "Edulcorante al gusto (opcional)"
        ],
        steps: [
            "En olla: mezcla líquido + agar-agar + cacao.",
            "Hierve 2 minutos, removiendo.",
            "Endulza al gusto.",
            "Vierte y refrigera."
        ],
        benefit: "Alternativa natural para quien no quiere sobres."
    },
    {
        id: 27,
        title: "Gelatina Proteica: Vainilla + Canela (cremosa)",
        time: "12 min",
        servings: "4 porciones",
        category: "Proteicas",
        catEmoji: "💪",
        catColor: "var(--cat-2)",
        tags: ["#sin_azucar", "#alta_proteina", "#gourmet"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (sin sabor o vainilla)",
            "250 ml de agua caliente",
            "250 g de yogur alto en proteína",
            "1/2 cucharadita de canela"
        ],
        steps: [
            "Disuelve gelatina en agua caliente.",
            "Entibia, mezcla con yogur y canela.",
            "Refrigera."
        ],
        benefit: "Cremosa y con aroma a postre casero."
    },
    {
        id: 28,
        title: "Gelatina con Kiwi + Uva (fruta ácida)",
        time: "12 min",
        servings: "4 porciones",
        category: "Con frutas",
        catEmoji: "🍓",
        catColor: "var(--cat-3)",
        tags: ["#sin_azucar", "#con_frutas", "#gourmet"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (limón o uva)",
            "500 ml de agua (mitad caliente, mitad fría)",
            "1 kiwi en cubitos",
            "1/2 taza de uvas partidas"
        ],
        steps: [
            "Disuelve gelatina en agua caliente.",
            "Agrega agua fría.",
            "Incorpora kiwi y uva, refrigera."
        ],
        benefit: "Postre con fruta y toque ácido."
    },
    {
        id: 29,
        title: "Gelatina Post-comida: Limón + Jengibre + Ralladura",
        time: "10 min",
        servings: "4 porciones",
        category: "Post-comida",
        catEmoji: "🍽️",
        catColor: "var(--cat-6)",
        tags: ["#sin_azucar", "#digestivo", "#postre_rapido"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (limón)",
            "500 ml de agua (mitad caliente, mitad fría)",
            "1/4 cucharadita de jengibre (opcional)",
            "Ralladura de limón (opcional)"
        ],
        steps: [
            "Calienta 250 ml de agua y disuelve la gelatina.",
            "Agrega el agua fría restante.",
            "Añade el jengibre rallado y la ralladura de limón.",
            "Refrigera hasta que cuaje."
        ],
        benefit: "Súper simple y perfecta para después de comer."
    },
    {
        id: 30,
        title: "Gelatina Calmante: Pasiflora (noche)",
        time: "10 min",
        servings: "4 porciones",
        category: "Calmantes",
        catEmoji: "🌙",
        catColor: "var(--cat-5)",
        tags: ["#sin_azucar", "#calmante", "#gourmet"],
        ingredients: [
            "1 sobre de gelatina sin azúcar (sin sabor o limón)",
            "500 ml de infusión de pasiflora (mitad caliente, mitad fría)"
        ],
        steps: [
            "Prepara pasiflora: 250 ml caliente + 250 ml fría.",
            "Disuelve gelatina en la parte caliente.",
            "Agrega la parte fría y refrigera."
        ],
        benefit: "Rutina nocturna con postre ligero."
    }
];

const COMPRAS = [
    {
        week: 1,
        items: [
            { name: "Gelatina sin sabor: 4-5 sobres", type: "Despensa" },
            { name: "Gelatina sin azúcar (fresa, naranja): 1 sobre c/u", type: "Despensa" },
            { name: "Té verde, hibisco y manzanilla: 1-2 bolsitas c/u", type: "Despensa" },
            { name: "Psyllium husk: 1 cucharada", type: "Despensa" },
            { name: "Semillas de chía: 1 cucharada", type: "Despensa" },
            { name: "Yogur griego natural (o alto en proteína): 250g", type: "Lácteos" },
            { name: "Fresas: 1 taza", type: "Frutas" },
            { name: "Limones: 2 unidades", type: "Frutas" },
            { name: "Jengibre fresco: 1 trozo pequeño", type: "Verduras" },
            { name: "Leche o bebida vegetal: 250ml", type: "Lácteos" },
            { name: "Café para preparar: 250ml", type: "Despensa" },
            { name: "Cacao puro en polvo: 1 cucharada", type: "Despensa" },
            { name: "Extracto de vainilla: 1 cucharadita", type: "Despensa" },
            { name: "Edulcorante al gusto (Stevia/Sucralosa)", type: "Despensa" }
        ]
    },
    {
        week: 2,
        items: [
            { name: "Gelatina sin sabor: 2-3 sobres", type: "Despensa" },
            { name: "Gelatina sin azúcar (tropical, limón, uva, fresa): 1 sobre c/u", type: "Despensa" },
            { name: "Mango: 1/2 taza en cubitos", type: "Frutas" },
            { name: "Limones: 2 unidades", type: "Frutas" },
            { name: "Arándanos: 1/2 taza", type: "Frutas" },
            { name: "Manzana: 1/2 unidad", type: "Frutas" },
            { name: "Pulpa de maracuyá: 1 unidad (opcional)", type: "Frutas" },
            { name: "Hojas de menta fresca: 1 manojo", type: "Verduras" },
            { name: "Leche de coco light: 250ml", type: "Despensa" },
            { name: "Yogur alto en proteína: 250g", type: "Lácteos" },
            { name: "Canela en polvo: 1/2 cucharadita", type: "Despensa" }
        ]
    },
    {
        week: 3,
        items: [
            { name: "Gelatina sin sabor: 2 sobres", type: "Despensa" },
            { name: "Gelatina sin azúcar (limón, piña, sandía): 1 sobre c/u", type: "Despensa" },
            { name: "Agar-agar en polvo: 3 cucharaditas", type: "Despensa" },
            { name: "Té de tilo e hibisco: 1-2 bolsitas c/u", type: "Despensa" },
            { name: "Fresas: 1 taza", type: "Frutas" },
            { name: "Limones: 2-3 unidades", type: "Frutas" },
            { name: "Piña: 1/2 taza en cubitos", type: "Frutas" },
            { name: "Sandía: 1/2 taza en cubitos", type: "Frutas" },
            { name: "Hojas de menta y hierbabuena: 1 manojo", type: "Verduras" },
            { name: "Jengibre fresco: 1 trozo pequeño", type: "Verduras" },
            { name: "Yogur alto en proteína: 250g", type: "Lácteos" },
            { name: "Cacao puro: 1 cucharada", type: "Despensa" }
        ]
    },
    {
        week: 4,
        items: [
            { name: "Gelatina sin sabor: 2 sobres", type: "Despensa" },
            { name: "Gelatina sin azúcar (limón, frutos rojos, uva): 1 sobre c/u", type: "Despensa" },
            { name: "Agar-agar en polvo: 1 cucharadita", type: "Despensa" },
            { name: "Infusión de lavanda y pasiflora: 1-2 bolsitas c/u", type: "Despensa" },
            { name: "Té negro: 1-2 bolsitas", type: "Despensa" },
            { name: "Cacao puro: 1-2 cucharadas", type: "Despensa" },
            { name: "Limones: 2 unidades", type: "Frutas" },
            { name: "Kiwi: 1 unidad", type: "Frutas" },
            { name: "Uvas: 1/2 taza", type: "Frutas" },
            { name: "Frambuesas ou moras: 1 envase pequeno", type: "Frutas" },
            { name: "Jengibre fresco: 1 trozo pequeno", type: "Verduras" },
            { name: "Yogur alto en proteína: 250g", type: "Lácteos" },
            { name: "Canela en polvo: 1/2 cucharadita", type: "Despensa" }
        ]
    }
];

const CATEGORIES = [
    { name: "Funcionales", emoji: "🧪", color: "var(--cat-1)" },
    { name: "Proteicas", emoji: "💪", color: "var(--cat-2)" },
    { name: "Con frutas", emoji: "🍓", color: "var(--cat-3)" },
    { name: "Gourmet saludable", emoji: "✨", color: "var(--cat-4)" },
    { name: "Calmantes", emoji: "🌙", color: "var(--cat-5)" },
    { name: "Post-comida", emoji: "🍽️", color: "var(--cat-6)" },
    { name: "Sin gelatina de sobre", emoji: "🌿", color: "var(--cat-6)" }
];
