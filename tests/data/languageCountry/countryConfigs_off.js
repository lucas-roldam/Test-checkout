const countryConfigs = [
    {
        "country": "Aruba",
        "languageAlias": "nl",
        "translateCountry": "Aruba",
        "selector": "#country-AW"
    },
    {
        "country": "Egito",
        "languageAlias": "ar",
        "translateCountry": "Egypt",
        "selector": "#country-EG"
    },
    {
        "country": "Estônia",
        "languageAlias": "et",
        "translateCountry": "Estonia",
        "selector": "#country-EE"
    },
    {
        "country": "Etiópia",
        "languageAlias": "am",
        "translateCountry": "Ethiopia",
        "selector": "#country-ET"
    },
    {
        "country": "Ísland",
        "languageAlias": "is",
        "translateCountry": "Iceland",
        "selector": "#country-IS"
    },
    {
        "country": "Irã",
        "languageAlias": "fa",
        "translateCountry": "Iran",
        "selector": "#country-IR"
    },
    {
        "country": "Iraque",
        "languageAlias": "ar",
        "translateCountry": "Iraq",
        "selector": "#country-IQ"
    },
    {
        "country": "Irlanda",
        "languageAlias": "ga",
        "translateCountry": "Ireland",
        "selector": "#country-IE"
    },
    {
        "country": "Israel",
        "languageAlias": "he",
        "translateCountry": "Israel",
        "selector": "#country-IL"
    },
    {
        "country": "Jordânia",
        "languageAlias": "ar",
        "translateCountry": "Jordan",
        "selector": "#country-JO"
    },
    {
        "country": "Cazaquistão",
        "languageAlias": "kk",
        "translateCountry": "Kazakhstan",
        "selector": "#country-KZ"
    },
    {
        "country": "Kuwait",
        "languageAlias": "ar",
        "translateCountry": "Kuwait",
        "selector": "#country-KW"
    },
    {
        "country": "Quirguistão",
        "languageAlias": "ky",
        "translateCountry": "Kyrgyzstan",
        "selector": "#country-KG"
    },
    {
        "country": "Laos",
        "languageAlias": "lo",
        "translateCountry": "Laos",
        "selector": "#country-LA"
    },
    {
        "country": "Letônia",
        "languageAlias": "lv",
        "translateCountry": "Latvia",
        "selector": "#country-LV"
    },
    {
        "country": "Líbano",
        "languageAlias": "ar",
        "translateCountry": "Lebanon",
        "selector": "#country-LB"
    },
    {
        "country": "Lesoto",
        "languageAlias": "st",
        "translateCountry": "Lesotho",
        "selector": "#country-LS"
    },
    {
        "country": "Líbia",
        "languageAlias": "ar",
        "translateCountry": "Libya",
        "selector": "#country-LY"
    },
    {
        "country": "Lituânia",
        "languageAlias": "lt",
        "translateCountry": "Lithuania",
        "selector": "#country-LT"
    },
    {
        "country": "Luxemburgo",
        "languageAlias": "lb",
        "translateCountry": "Luxembourg",
        "selector": "#country-LU"
    },
    {
        "country": "Madagascar",
        "languageAlias": "mg",
        "translateCountry": "Madagascar",
        "selector": "#country-MG"
    },
    {
        "country": "Maldivas",
        "languageAlias": "dv",
        "translateCountry": "Maldives",
        "selector": "#country-MV"
    },
    {
        "country": "Malta",
        "languageAlias": "mt",
        "translateCountry": "Malta",
        "selector": "#country-MT"
    },
    {
        "country": "Mauritânia",
        "languageAlias": "ar",
        "translateCountry": "Mauritania",
        "selector": "#country-MR"
    },
    {
        "country": "Moldávia",
        "languageAlias": "ro",
        "translateCountry": "Moldova",
        "selector": "#country-MD"
    },
    {
        "country": "Mongólia",
        "languageAlias": "mn",
        "translateCountry": "Mongolia",
        "selector": "#country-MN"
    },
    {
        "country": "Montenegro",
        "languageAlias": "sr",
        "translateCountry": "Montenegro",
        "selector": "#country-ME"
    },
    {
        "country": "Marrocos",
        "languageAlias": "ar",
        "translateCountry": "Morocco",
        "selector": "#country-MA"
    },
    {
        "country": "Mianmar",
        "languageAlias": "my",
        "translateCountry": "Myanmar",
        "selector": "#country-MM"
    },
    {
        "country": "Nepal",
        "languageAlias": "ne",
        "translateCountry": "Nepal",
        "selector": "#country-NP"
    },
    {
        "country": "Países Baixos",
        "languageAlias": "nl",
        "translateCountry": "Netherlands",
        "selector": "#country-NL"
    },
    {
        "country": "Macedônia do Norte",
        "languageAlias": "mk",
        "translateCountry": "North Macedonia",
        "selector": "#country-MK"
    },
    {
        "country": "Noruega",
        "languageAlias": "no",
        "translateCountry": "Norway",
        "selector": "#country-NO"
    },
    {
        "country": "Omã",
        "languageAlias": "ar",
        "translateCountry": "Oman",
        "selector": "#country-OM"
    },
    {
        "country": "Paquistão",
        "languageAlias": "ur",
        "translateCountry": "Pakistan",
        "selector": "#country-PK"
    },
    {
        "country": "Polônia",
        "languageAlias": "pl",
        "translateCountry": "Poland",
        "selector": "#country-PL"
    },
    {
        "country": "Catar",
        "languageAlias": "ar",
        "translateCountry": "Qatar",
        "selector": "#country-QA"
    },
    {
        "country": "Romênia",
        "languageAlias": "ro",
        "translateCountry": "Romania",
        "selector": "#country-RO"
    },
    {
        "country": "Ruanda",
        "languageAlias": "rw",
        "translateCountry": "Rwanda",
        "selector": "#country-RW"
    },
    {
        "country": "Senegal",
        "languageAlias": "ar",
        "translateCountry": "Senegal",
        "selector": "#country-SN"
    },
    {
        "country": "Sérvia",
        "languageAlias": "sr",
        "translateCountry": "Serbia",
        "selector": "#country-RS"
    },
    {
        "country": "Eslováquia",
        "languageAlias": "sk",
        "translateCountry": "Slovakia",
        "selector": "#country-SK"
    },
    {
        "country": "Eslovênia",
        "languageAlias": "sl",
        "translateCountry": "Slovenia",
        "selector": "#country-SI"
    },
    {
        "country": "Somália",
        "languageAlias": "so",
        "translateCountry": "Somalia",
        "selector": "#country-SO"
    },
    {
        "country": "Coreia do Sul",
        "languageAlias": "ko",
        "translateCountry": "South Korea",
        "selector": "#country-KR"
    },
    {
        "country": "Sri Lanka",
        "languageAlias": "si",
        "translateCountry": "Sri Lanka",
        "selector": "#country-LK"
    },
    {
        "country": "Sudão",
        "languageAlias": "ar",
        "translateCountry": "Sudan",
        "selector": "#country-SD"
    },
    {
        "country": "Suriname",
        "languageAlias": "nl",
        "translateCountry": "Suriname",
        "selector": "#country-SR"
    },
    {
        "country": "Suécia",
        "languageAlias": "sv",
        "translateCountry": "Sweden",
        "selector": "#country-SE"
    },
    {
        "country": "Síria",
        "languageAlias": "ar",
        "translateCountry": "Syria",
        "selector": "#country-SY"
    },
    {
        "country": "Tajiquistão",
        "languageAlias": "tg",
        "translateCountry": "Tajikistan",
        "selector": "#country-TJ"
    },
    {
        "country": "Tailândia",
        "languageAlias": "th",
        "translateCountry": "Thailand",
        "selector": "#country-TH"
    },
    {
        "country": "Tunísia",
        "languageAlias": "ar",
        "translateCountry": "Tunisia",
        "selector": "#country-TN"
    },
    {
        "country": "Turquia",
        "languageAlias": "tr",
        "translateCountry": "Turkey",
        "selector": "#country-TR"
    },
    {
        "country": "Turcomenistão",
        "languageAlias": "tk",
        "translateCountry": "Turkmenistan",
        "selector": "#country-TM"
    },
    {
        "country": "Turcomenistão",
        "languageAlias": "tk",
        "translateCountry": "Turkmenistan",
        "selector": "#country-TM"
    },
    {
        "country": "Uganda",
        "languageAlias": "sw",
        "translateCountry": "Uganda",
        "selector": "#country-UG"
    },
    {
        "country": "Ucrânia",
        "languageAlias": "uk",
        "translateCountry": "Ukraine",
        "selector": "#country-UA"
    },
    {
        "country": "Emirados Árabes Unidos",
        "languageAlias": "ar",
        "translateCountry": "United Arab Emirates",
        "selector": "#country-AE"
    },
    {
        "country": "Uzbequistão",
        "languageAlias": "uz",
        "translateCountry": "Uzbekistan",
        "selector": "#country-UZ"
    },
    {
        "country": "Vanuatu",
        "languageAlias": "bi",
        "translateCountry": "Vanuatu",
        "selector": "#country-VU"
    },
    {
        "country": "Vietnã",
        "languageAlias": "vi",
        "translateCountry": "Vietnam",
        "selector": "#country-VN"
    },
    {
        "country": "Iêmen",
        "languageAlias": "ar",
        "translateCountry": "Yemen",
        "selector": "#country-YE"
    }
    ];

    export default countryConfigs;