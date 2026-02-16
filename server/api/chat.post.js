export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const userMessage = body.message.toLowerCase()

  // Store data
  const storesData = {
    beograd: ['Београд - Рајкова 22 (011/7129-188)', 'Београд - Пека Дапчевића 28', 'Звездара - Смедеревски пут 25м'],
    'novi sad': ['Нови Сад - Футог, Вука Караџића 3', 'Нови Сад - Мега Рода, Темерински пут 50 (021/3104139)'],
    nis: ['Ниш - Топличог Партизанског Одреда 185'],
    kragujevac: ['Крагујевац - Слободе 3г (034/2100113)', 'Крагујевац - Косовска 8А (034/2100060)']
  }

  // Job openings by city
  const jobsByCity = {
    beograd: ['Менаџер развоја (2 позиције)', 'Рачуновођа', 'Менаџер категорије'],
    'novi sad': ['Касир (3 позиције)', 'Менаџер категорије'],
    nis: ['Магационер (2 позиције)', 'Касир'],
    kragujevac: ['Магационер', 'Касир (2 позиције)'],
    subotica: ['Касир', 'Магационер'],
    cacak: ['Касир'],
    leskovac: ['Магационер']
  }

  let response = ''

  // Store queries
  if (userMessage.includes('продавни') || userMessage.includes('локациј') || userMessage.includes('где')) {
    if (userMessage.includes('београд')) {
      response = `📍 Светофор продавнице у Београду:\n\n${storesData.beograd.join('\n')}\n\nРадно време: 08:00 - 22:00`
    } else if (userMessage.includes('нов') && userMessage.includes('сад')) {
      response = `📍 Нови Сад:\n\n${storesData['novi sad'].join('\n')}\n\nРадно време: 08:00 - 22:00`
    } else if (userMessage.includes('ниш')) {
      response = `📍 Ниш:\n\n${storesData.nis[0]}\n\nРадно време: 08:00 - 22:00`
    } else if (userMessage.includes('крагујевац')) {
      response = `📍 Крагујевац:\n\n${storesData.kragujevac.join('\n')}\n\nРадно време: 08:00 - 22:00`
    } else {
      response = `📍 Имамо 60+ продавница!\n\n🏙️ Београд - 5 локација\n🏙️ Нови Сад - 2 локације\n🏙️ Ниш, Крагујевац, Суботица...\n\nУ ком граду?`
    }
  }
  
  // Working hours
  else if (userMessage.includes('радно') || userMessage.includes('време')) {
    response = `🕐 Радно време:\n\nПонедељак - Недеља\n08:00 - 22:00\n\nРадимо и викендом!`
  }
  
  // Suppliers
  else if (userMessage.includes('добављач')) {
    response = `🤝 Добављачи:\n\n✅ Цена 20-30% нижа\n✅ Без накнада\n✅ Брза продаја\n\nКонтакт: dobavljaci.svetofor@gmail.com`
  }
  
  // Jobs - IMPROVED with cities
  else if (userMessage.includes('посао') || userMessage.includes('запослењ') || userMessage.includes('позициј') || userMessage.includes('каријер')) {
    
    // Specific position queries
    if (userMessage.includes('касир')) {
      response = `💰 КАСИР - Отворене позиције:\n\n📍 Нови Сад - 3 позиције\n📍 Крагујевац - 2 позиције\n📍 Ниш - 1 позиција\n📍 Суботица - 1 позиција\n📍 Чачак - 1 позиција\n\n📧 Пошаљи CV: posao.svetofor@gmail.com\n\n💡 Искуство није потребно!`
    }
    else if (userMessage.includes('магацион')) {
      response = `📦 МАГАЦИОНЕР - Отворене позиције:\n\n📍 Ниш - 2 позиције\n📍 Крагујевац - 1 позиција\n📍 Суботица - 1 позиција\n📍 Лесковац - 1 позиција\n\n📧 Пошаљи CV: posao.svetofor@gmail.com\n\n✅ Потребна возачка дозвола`
    }
    else if (userMessage.includes('менаџер')) {
      if (userMessage.includes('развој')) {
        response = `👔 МЕНАЏЕР РАЗВОЈА:\n\n📍 Београд - 2 позиције\n\n✅ Тражење простора\n✅ Преговарање\n✅ Отварање продавница\n✅ Бонус за сваку отворену радњу\n\n📧 CV: posao.svetofor@gmail.com`
      } else if (userMessage.includes('категорија')) {
        response = `📊 МЕНАЏЕР КАТЕГОРИЈЕ:\n\n📍 Београд - 1 позиција\n📍 Нови Сад - 1 позиција\n\n✅ Набавка и преговори\n✅ Знање руског језика (предност)\n\n📧 CV: posao.svetofor@gmail.com`
      } else {
        response = `👔 МЕНАЏЕРСКЕ ПОЗИЦИЈЕ:\n\n• Менаџер развоја (Београд)\n• Менаџер категорије (Београд, Нови Сад)\n\nКоја позиција вас интересује?`
      }
    }
    else if (userMessage.includes('рачуновођ')) {
      response = `🧮 РАЧУНОВОЂА:\n\n📍 Београд - 1 позиција\n\n✅ ВСС економског смера\n✅ Минимум 3 год искуства\n✅ Рад у 1C програму\n\n📧 CV: posao.svetofor@gmail.com`
    }
    // City-specific job queries
    else if (userMessage.includes('београд')) {
      response = `💼 Позиције у Београду:\n\n${jobsByCity.beograd.map(j => '• ' + j).join('\n')}\n\nКоја позиција вас интересује?`
    }
    else if (userMessage.includes('нов') && userMessage.includes('сад')) {
      response = `💼 Позиције у Новом Саду:\n\n${jobsByCity['novi sad'].map(j => '• ' + j).join('\n')}\n\nКоја позиција вас интересује?`
    }
    else if (userMessage.includes('ниш')) {
      response = `💼 Позиције у Нишу:\n\n${jobsByCity.nis.map(j => '• ' + j).join('\n')}\n\nКоја позиција вас интересује?`
    }
    else if (userMessage.includes('крагујевац')) {
      response = `💼 Позиције у Крагујевцу:\n\n${jobsByCity.kragujevac.map(j => '• ' + j).join('\n')}\n\nКоја позиција вас интересује?`
    }
    // General job query
    else {
      response = `💼 Отворене позиције по градовима:\n\n🏙️ БЕОГРАД:\n${jobsByCity.beograd.map(j => '  • ' + j).join('\n')}\n\n🏙️ НОВИ САД:\n${jobsByCity['novi sad'].map(j => '  • ' + j).join('\n')}\n\n🏙️ НИШ:\n${jobsByCity.nis.map(j => '  • ' + j).join('\n')}\n\n🏙️ КРАГУЈЕВАЦ:\n${jobsByCity.kragujevac.map(j => '  • ' + j).join('\n')}\n\n📧 CV: posao.svetofor@gmail.com\n\nКоја позиција вас занима?`
    }
  }
  
  // Prices
  else if (userMessage.includes('цен')) {
    response = `💰 Најниже цене!\n\n✅ 20-30% јефтиније\n✅ Свакодневни попусти\n✅ Палетна изложеност\n\nПосетите нас!`
  }
  
  // Contact
  else if (userMessage.includes('контакт') || userMessage.includes('телефон') || userMessage.includes('email')) {
    response = `📞 Контакт:\n\n☎️ 011 69 02 296\n📧 office.beltorg@gmail.com\n📍 Булевар маршала Толбухина 42/I`
  }
  
  // Greetings
  else if (userMessage.includes('здраво') || userMessage.includes('добар дан') || userMessage.includes('hello') || userMessage.includes('hi')) {
    response = `Здраво! 👋\n\nКако могу помоћи?\n\n📍 Локације продавница\n💼 Слободне позиције\n🤝 Добављачи\n🕐 Радно време`
  }
  
  // Thanks
  else if (userMessage.includes('хвала')) {
    response = `Молим! 😊 Слободно питајте још нешто!`
  }
  
  // Default
  else {
    response = `Нисам сигуран... 🤔\n\nМогу помоћи са:\n\n📍 Локације продавница\n💼 Отворене позиције (по градовима)\n🤝 Услови за добављаче\n🕐 Радно време\n💰 Цене\n\nШта вас занима?`
  }

  return { response, timestamp: new Date().toISOString() }
})