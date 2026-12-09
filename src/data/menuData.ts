import { MealSession, MealSessionConfig, MenuItem } from '../types/menu';

export const MEAL_CONFIGS: Record<MealSession, MealSessionConfig> = {
  breakfast: {
    id: 'breakfast',
    title: 'Breakfast Menu',
    navLabel: 'Breakfast',
    subtitle: 'Served fresh daily from 7:00 AM – 11:00 AM · All items 100% Vegetarian.',
    hours: '7:00 AM – 11:00 AM',
    countSuffix: 'Breakfast Items',
    modalTitle: 'Add New Breakfast Dish',
    namePlaceholder: 'e.g. Ghee Masala Dosa',
    descPlaceholder: 'e.g. Crisp golden dosa roasted in pure ghee with potato masala',
    pricePlaceholder: '65',
    vegFallbackImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrC5nx9ipgNABRAIne7ry01TqE24wTnDviA1zYteFWRIEquy-wZ1OpnH7UB_OMF0MvS0QhpGtnxCopfIt-EaN8-FW-1RwhbXsiz0g7-W1eZJiY8IkNMgaddKeAZsIyJdkpOEiiw3jW0vnbKVdSavnPW2Urr5NyYStBuhi4byOYeUBTlmPugXCqxD0u_s87PtkDfoT8e3j834kqB01QIOsKnalN470gAKtFyCpBXi-W_bc8Odhg',
    nonVegFallbackImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCaHKTX8SGj-zD1kTnPPu796yzyp-dZThS37yQRHj__wm3vIYZ1tzOftn6qCLbVAy_u3JYHndslCJHhWuLChOhhFWWA7gTvnHKTLqj-DnE4aiXq-866sxQwZGO_0dFnNrhHgTP68B0N5YsbLTdUroLfq-BsAEIB77pMq2K10WU8H7Qdz-9SVj8adFVCwC-FPxQbt4FEyCsd-cTUglwGIpGU3PUzDN6CJQ8mqttzIXOsMNSDaAM',
  },
  lunch: {
    id: 'lunch',
    title: 'Lunch Menu',
    navLabel: 'Lunch',
    subtitle: 'Served daily from 12:00 PM – 3:30 PM · Banana-leaf meals & dum biriyani.',
    hours: '12:00 PM – 3:30 PM',
    countSuffix: 'Lunch Specials',
    modalTitle: 'Add New Lunch Dish',
    namePlaceholder: 'e.g. Mutton Dum Biriyani',
    descPlaceholder: 'e.g. Slow-cooked basmati rice with tender mutton & raita',
    pricePlaceholder: '240',
    vegFallbackImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCOs9jmmRuJQTL7QunrzIXW3dnSX7lCVuVfwfmOZNXABTMcKFgoPfydQSWedUMruwNWlOMCq9U3iE3c5mKDO8Hpo5I42DBPj788YXO5vaP5MVfLPoysd38zz7DVGAvhEXcw0-8Ljn3h_iBUCTlS5XbLLwZhYY4k7PPvp7-OdcPgbcI7xpDd2ifXg0PXVVXaqKHQUivZxvqUfoeDzPd80Xte4v9WDhDHnAUqKW2inNYtj0joTlk9CcWOBjIO',
    nonVegFallbackImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCEzhkkRSaFWPtI7TWhGBc5Ju3XdugBgdRt2O4lGGx90zIKxKE2IbTCAS_IAl82gboeE34BPVuRn1HxY5AU4sN5sB0ErHFb9eavrAks4MCsq93cpDTYAANf1Xu9t22RoiJ2tWiSHYbeY1riVJy__c7g9JnYJ3rdjSxzqmcdPJ23NTDdzzZ0erlxLP6xTGUS6ARKf6b-Ek7jfzZAVltun_u6xINDNfj1G45-PpZjZr40E5hZomtn11ILXhfVkkOO8LFp',
  },
  dinner: {
    id: 'dinner',
    title: 'Dinner Menu',
    navLabel: 'Dinner',
    subtitle: 'Served daily from 7:00 PM – 11:00 PM · Fresh flatbreads, gravies & tiffin.',
    hours: '7:00 PM – 11:00 PM',
    countSuffix: 'Dinner Items',
    modalTitle: 'Add New Dinner Dish',
    namePlaceholder: 'e.g. Kothu Barotta',
    descPlaceholder: 'e.g. Minced flaky parotta tossed with spiced gravy',
    pricePlaceholder: '90',
    vegFallbackImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBxWBSqXECf9Ag_Irx_leFBy7-XizjXLwAdmForwFBblhuUe2Qau8ItkBC2EZgYkw2iO4CLI7cXB_NAVedWmXDjz4pAbKvfBjCsBoJIkfieOmEpr00pJ2kAXw-pXKl73HlAjYkHaJu9PobXwAsk9bnklVXSo6sSVlq1bjw19xLY3iLm-NWixFTEELdLQl0MvFo0VNdayTRqPc0qFNN3IeG4P0IrpdmNz_mg08EvQKt4wbLJI72_yyhW4w',
    nonVegFallbackImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrCEzhkkRSaFWPtI7TWhGBc5Ju3XdugBgdRt2O4lGGx90zIKxKE2IbTCAS_IAl82gboeE34BPVuRn1HxY5AU4sN5sB0ErHFb9eavrAks4MCsq93cpDTYAANf1Xu9t22RoiJ2tWiSHYbeY1riVJy__c7g9JnYJ3rdjSxzqmcdPJ23NTDdzzZ0erlxLP6xTGUS6ARKf6b-Ek7jfzZAVltun_u6xINDNfj1G45-PpZjZr40E5hZomtn11ILXhfVkkOO8LFp',
  },
};

export const INITIAL_MENU_ITEMS: Record<MealSession, MenuItem[]> = {
  breakfast: [
    {
      id: 'b1',
      name: 'Idly (2 pcs)',
      description: 'Steamed rice cakes, soft and fluffy',
      price: 30,
      veg: true,
      session: 'breakfast',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrC5nx9ipgNABRAIne7ry01TqE24wTnDviA1zYteFWRIEquy-wZ1OpnH7UB_OMF0MvS0QhpGtnxCopfIt-EaN8-FW-1RwhbXsiz0g7-W1eZJiY8IkNMgaddKeAZsIyJdkpOEiiw3jW0vnbKVdSavnPW2Urr5NyYStBuhi4byOYeUBTlmPugXCqxD0u_s87PtkDfoT8e3j834kqB01QIOsKnalN470gAKtFyCpBXi-W_bc8Odhg',
    },
    {
      id: 'b2',
      name: 'Sambar',
      description: 'Lentil stew with drumstick & tamarind',
      price: 25,
      veg: true,
      session: 'breakfast',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrAnGjrAqywb9aRxw3mRT1Gtzmkai66SWj7Uc9n6WM_EMbXvSf5U9Uv2JVzpyYuxTwuZD3GiTfNXuzkIluKNdnl5J8NvhPeZtCGQx9--3EBSBstJPnpekD87W7W4Srgh4nEFX4OuHsMAxqToyoFm3_WR5H5PJC2rVWJO2foPnnHoj4tXTv7VY5euxqcMJXbH2SQKgTF7UkBKG1lVFCq3uHei7bMActT87CSDnvi8IgJg25dS6iViZg',
    },
    {
      id: 'b3',
      name: 'Chutney',
      description: 'Fresh coconut chutney with curry leaves',
      price: 15,
      veg: true,
      session: 'breakfast',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrAZVtoQ-zOTqvUZZrjQpjMRkDzJkcxJwDOEF2ybGUuyVcIv4Gg37I2daEe82widrjFfvNjp_zDbNmYg81tHUwP_l1QEQ2oWFgeRQuPe0QnhGiZDFkebrRefFyWFLFbijtwJP0QpxKOH-Y6--pL1I8ilLhwp0iHtxo0rje7cQ4kiucytoJuAGRI14HMM0f5aLJ1fjYaqxeE7uFvii0Qs8FE0w5W-Y5IxhOdJV_WN_HlL0ZH2aFqCftr7',
    },
    {
      id: 'b4',
      name: 'Medu Vada (2 pcs)',
      description: 'Crispy lentil doughnuts',
      price: 35,
      veg: true,
      session: 'breakfast',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrDael18jFR2IybgrCzympRJHg7n5xwUlCBa0Bc5lqigmgsXVFW3wLB_67wq__xjM9TaMcp9zkulF1gWnpAiLd_YL7HXs-DNLcIWuo_tYHyJCTIiOVy9aksbp34hd9WnbQY28Sm9S7nOuKs97AhpGF1OA2bz_D7ZswvW_ti2O27f--pRDddbSpwVV7H-f6uQYfAk3FN5qAol-ChE-nBPGPNjTkiMHuM0-x6qhpeWhxxlVkpy0ZU',
    },
    {
      id: 'b5',
      name: 'Plain Dosa',
      description: 'Thin crispy rice crepe',
      price: 40,
      veg: true,
      session: 'breakfast',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrCaHKTX8SGj-zD1kTnPPu796yzyp-dZThS37yQRHj__wm3vIYZ1tzOftn6qCLbVAy_u3JYHndslCJHhWuLChOhhFWWA7gTvnHKTLqj-DnE4aiXq-866sxQwZGO_0dFnNrhHgTP68B0N5YsbLTdUroLfq-BsAEIB77pMq2K10WU8H7Qdz-9SVj8adFVCwC-FPxQbt4FEyCsd-cTUglwGIpGU3PUzDN6CJQ8mqttzIXOsMNSDaAM',
    },
    {
      id: 'b6',
      name: 'Ven Pongal',
      description: 'Rice & moong dal with ghee, pepper, cashew',
      price: 50,
      veg: true,
      session: 'breakfast',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrBYdLzouYS6kY0xGZFWAonYHjaOdCuu8uXRpIxC4iRZI_IrIJLEG15k3vRCPKP3Jv62O4dq5d5mapPbQgk7pc55aJRQtfP7B9jQKUIYqhoc11-MUWwvALJ0qSS568jc7nopYEhk6WTk0AMxrBGxgnkocsLJu_LDKyt-9MuDZReKWlkYVsEmYVE95WkpB9lXE4tF3wgIVIqk-suH3gbD319-7_mUrW9JNWPUJWOADN_Niv34sXyj',
    },
    {
      id: 'b7',
      name: 'Poori (2 pcs)',
      description: 'Puffed deep-fried wheat bread',
      price: 40,
      veg: true,
      session: 'breakfast',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrB26iHwY6giy39ib-KyLFZpimaRUQLaJNGzdC5GCJAmxkSIV6-8fNL5I3zgOM-xa0WW0nyzcfQAc8Uc84Q4RVsLMaHozyZX4Vbb7m-3raSWIZPqe_CF58l6PhRXpm6e8usbT1rsipCRtJ4scTikAXeNlFxmQBho7w9CE2vqvOfIU8v0blVWsG684-1aqt5pNibFTOLm2gegGsz9Hn0jM9Ej8DNW9OPx2YewEOb-u8cRL_LOpsKf',
    },
    {
      id: 'b8',
      name: 'Kizangu (Gravy)',
      description: 'Spiced potato gravy with onions',
      price: 45,
      veg: true,
      session: 'breakfast',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrDIz87ENN_gaykm2vLeiMHgirXL-UEbDGWLL_oFlKnNwhHlv18bQ1_xtQGPhISsCEcPKR93oiEVh_HUGNE_NuFVPKDF4SwVhcXWKORRJckqQO7QueoGgTKP8c73cRdjx5jTXk2nRHSFNYTuq4OszOL17DayA47IJKuZJl8KpLdcCQ4N5DNxIBc1E39BsbvwrYg8RCZgfwO8fZXVFpA4jKFeBtMcF5yoSJjTZJNt1_3ndbsOmBrybx62',
    },
  ],
  lunch: [
    {
      id: 'l1',
      name: 'Full Meals',
      description: 'Rice, sambar, rasam, 2 curries, poriyal, curd, appalam, payasam',
      price: 120,
      veg: true,
      session: 'lunch',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrCOs9jmmRuJQTL7QunrzIXW3dnSX7lCVuVfwfmOZNXABTMcKFgoPfydQSWedUMruwNWlOMCq9U3iE3c5mKDO8Hpo5I42DBPj788YXO5vaP5MVfLPoysd38zz7DVGAvhEXcw0-8Ljn3h_iBUCTlS5XbLLwZhYY4k7PPvp7-OdcPgbcI7xpDd2ifXg0PXVVXaqKHQUivZxvqUfoeDzPd80Xte4v9WDhDHnAUqKW2inNYtj0joTlk9CcWOBjIO',
    },
    {
      id: 'l2',
      name: 'Half Meals',
      description: 'Rice, sambar, 1 curry, poriyal, curd, appalam',
      price: 80,
      veg: true,
      session: 'lunch',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrAIodRo5We679hVj4k_8lq0D2TEkFKjb4YvqLrRG6X0vlxZaY14qWjtb8v6xlZD8KR4n4IpEH5xWaFlNJe54HrsxXms3yCRmE6GViLhmG64MSdV7yhATlDXcKiuAwZydmwOKIWGWRSNilXuLufS64ukP3AcPTkpEpXmog7BN4XHMkBLYmIOr7wSbGVRLGOXxAcy-Br8-pa3Hl-bLIGIpNBXdU5qduBQsOtxfFjiVpWgh95QzmZE7yRo-yQ',
    },
    {
      id: 'l3',
      name: 'Mushroom Biriyani',
      description: 'Fragrant basmati rice with spiced button mushrooms & raita',
      price: 150,
      veg: true,
      session: 'lunch',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrAgWHx7MbbmlL5ZVNuvqlEw_lCgwVfyzr4mEN-_OFGeH2Klw-Z8IfFvT-wHSnDlkQnPX1zGQefgbVHc-toHuiBV2SKoNYlVSohDKvoIGQzh86ZOqYC64OJcgr59Vnqfzms0ppG6xN3OvV_JY-V5broc396SVPocnycjzETAPZaGk3-nTrCr7vb-o2DC1OxwhCqoQroL86WxbzIb6pcYtZwwnzcgovXD-GfLe__CjVTZ2h7eKqDKyBYoT2B5NhKaPlX-bQ',
    },
    {
      id: 'l4',
      name: 'Bread Biriyani',
      description: 'Toasted bread cubes tossed in rich South Indian biriyani masala',
      price: 110,
      veg: true,
      session: 'lunch',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrAGG6_TUvnJLz0Z6oRshw_Q1ypVe1-ftYTXT-h8HLS0yH2ninFOGBvnCRqBVDYIf1uov2MYSI0udXC-WqywTKQW1da1bTTSbHow1R-amYsOobX9Cle7wULsGBuLbucQyEaUszNJ20P8UOIOW24NI7Zaok6v0dZSqv_H_ojNkr927FjpHIKOAUpDGLwzLPBP_WRjn_nj_LEYw1u9ce5QhU-47VepYxqHPwsEvI4gOdHX_3JyvWdIouuWBTzZWeyG',
    },
    {
      id: 'l5',
      name: 'Veg Biriyani',
      description: 'Aromatic dum basmati with garden vegetables, cashews & raita',
      price: 130,
      veg: true,
      session: 'lunch',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrASwSPhdxAT5rL4L88qSMe52RlmPnb61eOd0dReM-TK8S6FrSfy-E9qtzDWiQwHpvwVfSEnyr_gaSvYSASTSNZezIqmd_LlAejRm4zXSMqU461JLG0p76fsRUNW9BPV80sYrP8QKVvz1lIh8bzpj3U4sS5DqEZgCpopSJmO9RXk-pX2iNLg5S7-MGgrA35Fmfu4tZ1F9LmFQ6mR0VbDIQGvrO1BGF_7Rv6Dl6Bki6Htf1ktMFHJTwsPd3TJKBs',
    },
  ],
  dinner: [
    {
      id: 'd1',
      name: 'Chappathi (2 pcs)',
      description: 'Soft whole-wheat flatbread',
      price: 30,
      veg: true,
      session: 'dinner',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrBNONZeGJsZojgAFmzBpeu6_HqFa72PW1KgZB-z_xpYbI_6KF0w0KtV7EhAzY-BqbM2o5cPIQ0MCSTssdoTb0pK-gDm1tV_KXvEY01nfRhEq7u47aP4ugOEmq6bIAM8WX1xoQ8wqQR-Ki05GViH7NlRpH7Qd-pcad8k9XHnEH1c_IwOkFMlhJZeVA1TO2JZNOE2YhuTNXkZnJ3VxJ8NWvVdcFgdJ_ae30t4gIJvQsrxvnHajmKjzy2nrnE',
    },
    {
      id: 'd2',
      name: 'Chenna Masala',
      description: 'Chickpea curry in onion-tomato masala',
      price: 70,
      veg: true,
      session: 'dinner',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrCKFvlDoUreiahMb3k9GItWQFLdCG6_jNaBUu8SvlhjFanOmtU_fcxo4SuRVwqhWhb197oIMdahrw4Y8V-jVU6K5g-f0hfdZ78toviOvIwNpxVEFBPAEgrxAtO6T9ElZO2gCBEFrzbFglASHtvL5eGzc45GySO-lKxnVjLaSkfoDVVdn0bY17cOuDiPwJSfALfUVjksUMZiSfYYte7_QOqyzbnRIL9R6MXhIPSzXr2nYBAfopjLlM8UsgSLypec',
    },
    {
      id: 'd3',
      name: 'Idly (2 pcs)',
      description: 'Steamed rice cakes',
      price: 30,
      veg: true,
      session: 'dinner',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrC5nx9ipgNABRAIne7ry01TqE24wTnDviA1zYteFWRIEquy-wZ1OpnH7UB_OMF0MvS0QhpGtnxCopfIt-EaN8-FW-1RwhbXsiz0g7-W1eZJiY8IkNMgaddKeAZsIyJdkpOEiiw3jW0vnbKVdSavnPW2Urr5NyYStBuhi4byOYeUBTlmPugXCqxD0u_s87PtkDfoT8e3j834kqB01QIOsKnalN470gAKtFyCpBXi-W_bc8Odhg',
    },
    {
      id: 'd4',
      name: 'Dosa',
      description: 'Crispy rice crepe',
      price: 40,
      veg: true,
      session: 'dinner',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrCaHKTX8SGj-zD1kTnPPu796yzyp-dZThS37yQRHj__wm3vIYZ1tzOftn6qCLbVAy_u3JYHndslCJHhWuLChOhhFWWA7gTvnHKTLqj-DnE4aiXq-866sxQwZGO_0dFnNrhHgTP68B0N5YsbLTdUroLfq-BsAEIB77pMq2K10WU8H7Qdz-9SVj8adFVCwC-FPxQbt4FEyCsd-cTUglwGIpGU3PUzDN6CJQ8mqttzIXOsMNSDaAM',
    },
    {
      id: 'd5',
      name: 'Chutney',
      description: 'Coconut chutney',
      price: 15,
      veg: true,
      session: 'dinner',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrAZVtoQ-zOTqvUZZrjQpjMRkDzJkcxJwDOEF2ybGUuyVcIv4Gg37I2daEe82widrjFfvNjp_zDbNmYg81tHUwP_l1QEQ2oWFgeRQuPe0QnhGiZDFkebrRefFyWFLFbijtwJP0QpxKOH-Y6--pL1I8ilLhwp0iHtxo0rje7cQ4kiucytoJuAGRI14HMM0f5aLJ1fjYaqxeE7uFvii0Qs8FE0w5W-Y5IxhOdJV_WN_HlL0ZH2aFqCftr7',
    },
    {
      id: 'd6',
      name: 'Sambar',
      description: 'Lentil stew',
      price: 25,
      veg: true,
      session: 'dinner',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrAnGjrAqywb9aRxw3mRT1Gtzmkai66SWj7Uc9n6WM_EMbXvSf5U9Uv2JVzpyYuxTwuZD3GiTfNXuzkIluKNdnl5J8NvhPeZtCGQx9--3EBSBstJPnpekD87W7W4Srgh4nEFX4OuHsMAxqToyoFm3_WR5H5PJC2rVWJO2foPnnHoj4tXTv7VY5euxqcMJXbH2SQKgTF7UkBKG1lVFCq3uHei7bMActT87CSDnvi8IgJg25dS6iViZg',
    },
    {
      id: 'd7',
      name: 'Barotta (2 pcs)',
      description: 'Layered flaky flatbread',
      price: 40,
      veg: true,
      session: 'dinner',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrCF2F8zMpr7VqwlQVAb8AR09B1p7yyQKRoll_70An2L7XHe7aDvebQ5eBgWcZJp3hixVjTJnnM1qoBXWwuMFDqmHUijH2aZWdSoREI39y53lCp8v5KD_CuUL2XSCxfE0gubFSnqstlf3iVRCT0nC5zqxbFsFzg9hHVVrr-2bAFcpmjyqGR6DtENH1-ueIvr5H9Nhx3jL7_zGdvZpZSDP1pSlkLHZDib8h8CAYi2syTARx3aikEJywSn',
    },
    {
      id: 'd8',
      name: 'Veg Gravy',
      description: 'Mixed vegetable curry',
      price: 60,
      veg: true,
      session: 'dinner',
      image:
        'https://lh3.googleusercontent.com/aida/ALJJyrBxWBSqXECf9Ag_Irx_leFBy7-XizjXLwAdmForwFBblhuUe2Qau8ItkBC2EZgYkw2iO4CLI7cXB_NAVedWmXDjz4pAbKvfBjCsBoJIkfieOmEpr00pJ2kAXw-pXKl73HlAjYkHaJu9PobXwAsk9bnklVXSo6sSVlq1bjw19xLY3iLm-NWixFTEELdLQl0MvFo0VNdayTRqPc0qFNN3IeG4P0IrpdmNz_mg08EvQKt4wbLJI72_yyhW4w',
    },
  ],
};
