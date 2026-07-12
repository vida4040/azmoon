const QUESTION_BANK = {
  russian: {
    russian: [
      {
        id: "ru-mcq-01",
        type: "mcq",
        difficulty: "B1",
        points: 1,
        prompt: "Выберите грамматически правильное продолжение: Несмотря на сильный дождь, студенты ___ на практическое занятие вовремя.",
        options: ["пришли", "придут", "приходят", "приходили"],
        answerIndex: 0,
        explanation: "Событие завершилось в прошлом, поэтому нужна форма прошедшего времени совершенного вида: пришли."
      },
      {
        id: "ru-mcq-02",
        type: "mcq",
        difficulty: "B1",
        points: 1,
        prompt: "Какой падеж нужен в предложении: Преподаватель объяснил правило ___ новым студентам.",
        options: ["родительный", "дательный", "винительный", "творительный"],
        answerIndex: 1,
        explanation: "Кому объяснил? новым студентам. Это дательный падеж."
      },
      {
        id: "ru-fill-01",
        type: "fill",
        difficulty: "B1+",
        points: 1,
        prompt: "Заполните пропуск правильной формой слова: У меня нет ___ времени на подготовку. (свободный)",
        acceptedAnswers: ["свободного"],
        explanation: "После 'нет' употребляется родительный падеж: свободного времени."
      },
      {
        id: "ru-fill-02",
        type: "fill",
        difficulty: "B1+",
        points: 1,
        prompt: "Заполните пропуск: После лекции мы пошли ___ библиотеку, чтобы взять учебник.",
        acceptedAnswers: ["в"],
        explanation: "Направление движения внутрь места выражается предлогом 'в'."
      },
      {
        id: "ru-essay-01",
        type: "essay",
        difficulty: "B2",
        points: 4,
        prompt: "Напишите 5-7 предложений на тему: почему иностранному студенту важно уметь задавать вопросы преподавателю?",
        rubric: [
          "Есть четкая основная мысль.",
          "Использованы связки: потому что, поэтому, кроме того.",
          "Ошибки не мешают пониманию текста."
        ],
        explanation: "Ответ проверяется по смыслу, связности и грамматической точности."
      },
      {
        id: "ru-multipart-01",
        type: "multipart",
        difficulty: "B2",
        points: 4,
        prompt: "Прочитайте мини-текст и выполните задания: Студент опоздал на консультацию, потому что перепутал расписание. Преподаватель попросил его заранее проверять объявления в личном кабинете.",
        parts: [
          {
            label: "A",
            type: "mcq",
            prompt: "Почему студент опоздал?",
            options: ["Он заболел", "Он перепутал расписание", "Он не нашел аудиторию", "Он не подготовился"],
            answerIndex: 1
          },
          {
            label: "B",
            type: "fill",
            prompt: "Заполните пропуск: Преподаватель попросил студента проверять ___.",
            acceptedAnswers: ["объявления", "объявления в личном кабинете"]
          },
          {
            label: "C",
            type: "essay",
            prompt: "Коротко объясните, что должен сделать студент, чтобы такая ситуация не повторилась."
          }
        ],
        explanation: "Задание проверяет понимание текста, лексику и умение формулировать вывод."
      },
      {
        id: "ru-mcq-03",
        type: "mcq",
        difficulty: "B2",
        points: 1,
        prompt: "Выберите вариант с правильным управлением глагола.",
        options: ["интересоваться о медицине", "готовиться к экзамену", "пользоваться учебника", "зависеть от преподавателю"],
        answerIndex: 1,
        explanation: "Правильно: готовиться к экзамену."
      },
      {
        id: "ru-fill-03",
        type: "fill",
        difficulty: "B2",
        points: 1,
        prompt: "Преобразуйте: 'Я прочитал статью.' -> 'Статья ___ мной.'",
        acceptedAnswers: ["прочитана"],
        explanation: "Нужна краткая форма страдательного причастия: статья прочитана мной."
      }
    ]
  },
  chemistry: {
    english: [
      {
        id: "ch-en-mcq-01",
        type: "mcq",
        difficulty: "Advanced",
        points: 1,
        prompt: "A buffer solution contains CH3COOH and CH3COONa. What happens when a small amount of HCl is added?",
        options: ["pH sharply increases", "pH sharply decreases", "CH3COO- consumes added H+", "Water is completely ionized"],
        answerIndex: 2,
        explanation: "The conjugate base acetate reacts with added H+, reducing the pH change."
      },
      {
        id: "ch-en-fill-01",
        type: "fill",
        difficulty: "Advanced",
        points: 1,
        prompt: "Complete the equilibrium expression for N2 + 3H2 ⇌ 2NH3: Kc = [NH3]^2 / (____).",
        acceptedAnswers: ["[N2][H2]^3", "[N2] [H2]^3", "N2 H2^3"],
        explanation: "Reactant concentrations appear in the denominator with stoichiometric powers."
      },
      {
        id: "ch-en-mcq-02",
        type: "mcq",
        difficulty: "Advanced",
        points: 1,
        prompt: "Which statement best explains why the first ionization energy of oxygen is lower than nitrogen?",
        options: ["Oxygen has fewer protons", "Oxygen has paired electrons causing repulsion", "Nitrogen has a larger radius", "Oxygen has no p orbitals"],
        answerIndex: 1,
        explanation: "Paired electrons in one 2p orbital of oxygen repel each other, making removal easier than in nitrogen."
      },
      {
        id: "ch-en-multipart-01",
        type: "multipart",
        difficulty: "Advanced",
        points: 5,
        prompt: "A 25.0 mL sample of HCl is titrated with 0.100 M NaOH. The equivalence point is reached after 18.5 mL of NaOH.",
        parts: [
          {
            label: "A",
            type: "fill",
            prompt: "Calculate moles of NaOH used.",
            acceptedAnswers: ["0.00185", "1.85e-3", "1.85×10^-3"]
          },
          {
            label: "B",
            type: "mcq",
            prompt: "At equivalence, moles of HCl are:",
            options: ["less than NaOH", "equal to NaOH", "twice NaOH", "zero before reaction"],
            answerIndex: 1
          },
          {
            label: "C",
            type: "essay",
            prompt: "Show how you would calculate the molarity of HCl from these data."
          }
        ],
        explanation: "Strong acid and strong base react in a 1:1 mole ratio."
      },
      {
        id: "ch-en-essay-01",
        type: "essay",
        difficulty: "Advanced",
        points: 4,
        prompt: "Explain, using collision theory, why increasing temperature usually increases reaction rate.",
        rubric: [
          "Mentions higher kinetic energy.",
          "Mentions more successful collisions.",
          "Connects energy to activation energy."
        ],
        explanation: "A complete answer links temperature, kinetic energy, collision frequency and activation energy."
      },
      {
        id: "ch-en-mcq-03",
        type: "mcq",
        difficulty: "Advanced",
        points: 1,
        prompt: "For the reaction 2SO2 + O2 ⇌ 2SO3, increasing pressure favors:",
        options: ["reactants", "products", "no side", "only oxygen"],
        answerIndex: 1,
        explanation: "The product side has fewer gas moles, so higher pressure favors SO3."
      },
      {
        id: "ch-en-fill-02",
        type: "fill",
        difficulty: "Advanced",
        points: 1,
        prompt: "Name the hybridization of carbon in CO2.",
        acceptedAnswers: ["sp"],
        explanation: "CO2 is linear around carbon, so carbon is sp hybridized."
      },
      {
        id: "ch-en-essay-02",
        type: "essay",
        difficulty: "Advanced",
        points: 4,
        prompt: "Compare ionic and covalent bonding in terms of electron transfer/sharing and typical physical properties.",
        explanation: "The expected answer distinguishes electron transfer from sharing and mentions melting point/conductivity patterns."
      }
    ],
    russian: [
      {
        id: "ch-ru-mcq-01",
        type: "mcq",
        difficulty: "Сложный",
        points: 1,
        prompt: "Буферный раствор содержит CH3COOH и CH3COONa. Что происходит при добавлении небольшого количества HCl?",
        options: ["pH резко растет", "pH резко падает", "CH3COO- связывает H+", "Полностью ионизируется вода"],
        answerIndex: 2,
        explanation: "Ацетат-ион связывает добавленные ионы H+, поэтому pH меняется незначительно."
      },
      {
        id: "ch-ru-fill-01",
        type: "fill",
        difficulty: "Сложный",
        points: 1,
        prompt: "Заполните выражение равновесия для N2 + 3H2 ⇌ 2NH3: Kc = [NH3]^2 / (____).",
        acceptedAnswers: ["[N2][H2]^3", "[N2] [H2]^3", "N2 H2^3"],
        explanation: "Концентрации реагентов стоят в знаменателе со степенями по коэффициентам."
      },
      {
        id: "ch-ru-multipart-01",
        type: "multipart",
        difficulty: "Сложный",
        points: 5,
        prompt: "25,0 мл HCl титруют раствором NaOH 0,100 М. Точка эквивалентности достигнута после 18,5 мл NaOH.",
        parts: [
          {
            label: "A",
            type: "fill",
            prompt: "Рассчитайте количество вещества NaOH.",
            acceptedAnswers: ["0.00185", "1.85e-3", "1,85e-3"]
          },
          {
            label: "B",
            type: "mcq",
            prompt: "В точке эквивалентности количество HCl:",
            options: ["меньше NaOH", "равно NaOH", "в два раза больше NaOH", "равно нулю до реакции"],
            answerIndex: 1
          },
          {
            label: "C",
            type: "essay",
            prompt: "Покажите ход расчета молярности HCl."
          }
        ],
        explanation: "Сильная кислота и сильное основание реагируют в соотношении 1:1."
      },
      {
        id: "ch-ru-essay-01",
        type: "essay",
        difficulty: "Сложный",
        points: 4,
        prompt: "Объясните с точки зрения теории столкновений, почему повышение температуры обычно увеличивает скорость реакции.",
        explanation: "Нужно связать температуру, кинетическую энергию, число эффективных столкновений и энергию активации."
      }
    ]
  },
  biology: {
    english: [
      {
        id: "bio-en-mcq-01",
        type: "mcq",
        difficulty: "Advanced",
        points: 1,
        prompt: "A cell with high protein secretion activity would be expected to have especially abundant:",
        options: ["Smooth ER only", "Rough ER and Golgi apparatus", "Centrioles only", "Cell wall and chloroplasts"],
        answerIndex: 1,
        explanation: "Secreted proteins are synthesized on rough ER and processed through the Golgi apparatus."
      },
      {
        id: "bio-en-fill-01",
        type: "fill",
        difficulty: "Advanced",
        points: 1,
        prompt: "Fill in the blank: The enzyme that synthesizes RNA from a DNA template is RNA ____.",
        acceptedAnswers: ["polymerase"],
        explanation: "RNA polymerase catalyzes transcription."
      },
      {
        id: "bio-en-multipart-01",
        type: "multipart",
        difficulty: "Advanced",
        points: 5,
        prompt: "In a monohybrid cross, a heterozygous tall pea plant (Tt) is crossed with another heterozygous tall plant (Tt).",
        parts: [
          {
            label: "A",
            type: "mcq",
            prompt: "What is the expected genotype ratio?",
            options: ["1 TT : 2 Tt : 1 tt", "3 tall : 1 short", "1 Tt : 1 tt", "all TT"],
            answerIndex: 0
          },
          {
            label: "B",
            type: "fill",
            prompt: "What percentage of offspring are expected to be short if t is recessive?",
            acceptedAnswers: ["25", "25%", "twenty five percent"]
          },
          {
            label: "C",
            type: "essay",
            prompt: "Briefly explain why a recessive phenotype appears only in tt offspring."
          }
        ],
        explanation: "A Tt x Tt cross gives 1:2:1 genotype ratio and 3:1 phenotype ratio."
      },
      {
        id: "bio-en-essay-01",
        type: "essay",
        difficulty: "Advanced",
        points: 4,
        prompt: "Explain how natural selection can change allele frequencies in a population over several generations.",
        rubric: [
          "Mentions heritable variation.",
          "Connects fitness to survival/reproduction.",
          "Explains change across generations."
        ],
        explanation: "The key idea is differential reproductive success of heritable traits."
      },
      {
        id: "bio-en-mcq-02",
        type: "mcq",
        difficulty: "Advanced",
        points: 1,
        prompt: "During which phase of meiosis do homologous chromosomes separate?",
        options: ["Prophase I", "Anaphase I", "Anaphase II", "Telophase II"],
        answerIndex: 1,
        explanation: "Homologous chromosomes separate during anaphase I; sister chromatids separate in anaphase II."
      },
      {
        id: "bio-en-fill-02",
        type: "fill",
        difficulty: "Advanced",
        points: 1,
        prompt: "Fill in the blank: The movement of water through a selectively permeable membrane is called ____.",
        acceptedAnswers: ["osmosis"],
        explanation: "Osmosis is diffusion of water across a selectively permeable membrane."
      },
      {
        id: "bio-en-essay-02",
        type: "essay",
        difficulty: "Advanced",
        points: 4,
        prompt: "Describe the relationship between DNA, mRNA, codons and amino acid sequence during protein synthesis.",
        explanation: "A strong answer follows transcription and translation from DNA information to protein sequence."
      }
    ],
    russian: [
      {
        id: "bio-ru-mcq-01",
        type: "mcq",
        difficulty: "Сложный",
        points: 1,
        prompt: "В клетке с высокой секрецией белков особенно развиты:",
        options: ["Только гладкая ЭПС", "Шероховатая ЭПС и аппарат Гольджи", "Только центриоли", "Клеточная стенка и хлоропласты"],
        answerIndex: 1,
        explanation: "Секреторные белки синтезируются на шероховатой ЭПС и модифицируются в аппарате Гольджи."
      },
      {
        id: "bio-ru-fill-01",
        type: "fill",
        difficulty: "Сложный",
        points: 1,
        prompt: "Заполните пропуск: фермент, синтезирующий РНК на матрице ДНК, называется РНК-____.",
        acceptedAnswers: ["полимераза", "полимеразой"],
        explanation: "Транскрипцию катализирует РНК-полимераза."
      },
      {
        id: "bio-ru-multipart-01",
        type: "multipart",
        difficulty: "Сложный",
        points: 5,
        prompt: "Скрещивают два гетерозиготных высоких растения гороха: Tt x Tt.",
        parts: [
          {
            label: "A",
            type: "mcq",
            prompt: "Каково ожидаемое соотношение генотипов?",
            options: ["1 TT : 2 Tt : 1 tt", "3 высоких : 1 низкое", "1 Tt : 1 tt", "все TT"],
            answerIndex: 0
          },
          {
            label: "B",
            type: "fill",
            prompt: "Какой процент потомства будет низким, если t рецессивен?",
            acceptedAnswers: ["25", "25%"]
          },
          {
            label: "C",
            type: "essay",
            prompt: "Кратко объясните, почему рецессивный признак проявляется только у tt."
          }
        ],
        explanation: "Скрещивание Tt x Tt дает 1:2:1 по генотипу и 3:1 по фенотипу."
      },
      {
        id: "bio-ru-essay-01",
        type: "essay",
        difficulty: "Сложный",
        points: 4,
        prompt: "Объясните, как естественный отбор может изменять частоты аллелей в популяции за несколько поколений.",
        explanation: "Нужно указать наследственную изменчивость, приспособленность и различие в размножении."
      }
    ]
  }
};
