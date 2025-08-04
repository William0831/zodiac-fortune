// Zodiac Data
const zodiacData = {
    aries: {
        name: "Aries",
        symbol: "♈",
        dateRange: "March 21 - April 19",
        element: "Fire",
        quality: "Cardinal",
        ruler: "Mars",
        luckyColors: ["Red", "Orange", "Yellow", "Purple"],
        unluckyColors: ["Green", "Brown"],
        personality: "Brave, passionate, impulsive, strong leadership",
        strengths: ["Brave", "Passionate", "Leadership", "Innovative"],
        weaknesses: ["Impulsive", "Impatient", "Self-centered"],
        dailyFortune: [
            "Today you are full of energy, suitable for starting new projects. Mars energy makes you more brave and decisive.",
            "In love, single Aries may meet interesting people, and those in relationships will strengthen their bonds.",
            "In career, your leadership skills are recognized, suitable for taking initiative and responsibility.",
            "Good fortune, but be careful about impulsive spending.",
            "Health-wise, suggest more exercise to release energy, pay attention to head and face care."
        ],
        suggestedActivities: [
            "Engage in intense sports or fitness",
            "Start new creative projects",
            "Take leadership responsibilities",
            "Outdoor activities with friends",
            "Try new adventurous experiences"
        ],
        avoidedActivities: [
            "Avoid conflicts with colleagues",
            "Don't make impulsive decisions",
            "Avoid overspending",
            "Don't ignore others' feelings",
            "Avoid staying up late affecting health"
        ]
    },
    taurus: {
        name: "Taurus",
        symbol: "♉",
        dateRange: "April 20 - May 20",
        element: "Earth",
        quality: "Fixed",
        ruler: "Venus",
        luckyColors: ["Green", "Brown", "Pink", "White"],
        unluckyColors: ["Red", "Orange"],
        personality: "Steady, practical, stubborn, enjoys life",
        strengths: ["Reliable", "Patient", "Practical", "Loyal"],
        weaknesses: ["Stubborn", "Possessive", "Lazy"],
        dailyFortune: [
            "Today you are more steady and practical, suitable for handling financial and practical matters.",
            "In love, Taurus will pay more attention to stability and security.",
            "In career, your persistence and patience will be rewarded.",
            "Stable fortune, suitable for investment and financial planning.",
            "Health-wise, pay attention to neck and throat care."
        ],
        suggestedActivities: [
            "Organize finances and investment plans",
            "Enjoy good food and art",
            "Gardening or handicraft activities",
            "Spend time with family",
            "Relaxing massage or SPA"
        ],
        avoidedActivities: [
            "Avoid overspending",
            "Don't be stubborn",
            "Avoid laziness and procrastination",
            "Don't ignore healthy eating",
            "Avoid arguments with partners"
        ]
    },
    gemini: {
        name: "Gemini",
        symbol: "♊",
        dateRange: "May 21 - June 20",
        element: "Air",
        quality: "Mutable",
        ruler: "Mercury",
        luckyColors: ["Yellow", "Orange", "Blue", "Green"],
        unluckyColors: ["Red", "Purple"],
        personality: "Smart, curious, changeable, strong communication skills",
        strengths: ["Smart", "Adaptable", "Communication", "Versatile"],
        weaknesses: ["Changeable", "Distracted", "Impatient"],
        dailyFortune: [
            "Today you are mentally agile, suitable for learning and communication. Mercury energy enhances your communication skills.",
            "In love, Gemini will be more active and interesting, attracting others' attention.",
            "In career, your creativity and communication skills will be utilized.",
            "Fluctuating fortune, need careful financial management.",
            "Health-wise, pay attention to respiratory and nervous system care."
        ],
        suggestedActivities: [
            "Learn new knowledge or skills",
            "Deep communication with friends",
            "Try new communication methods",
            "Creative writing or expression",
            "Attend social activities or parties"
        ],
        avoidedActivities: [
            "Avoid multitasking",
            "Don't spread rumors or gossip",
            "Avoid excessive tension and anxiety",
            "Don't ignore commitments and responsibilities",
            "Avoid conflicts with family"
        ]
    },
    cancer: {
        name: "Cancer",
        symbol: "♋",
        dateRange: "June 21 - July 22",
        element: "Water",
        quality: "Cardinal",
        ruler: "Moon",
        luckyColors: ["Silver", "White", "Blue", "Pink"],
        unluckyColors: ["Orange", "Red"],
        personality: "Sensitive, protective, family-oriented, intuitive",
        strengths: ["Sensitive", "Protective", "Intuitive", "Loyal"],
        weaknesses: ["Emotional", "Overprotective", "Nostalgic"],
        dailyFortune: [
            "Today you are more sensitive and intuitive, suitable for handling emotional and family matters.",
            "In love, Cancer will pay more attention to emotional connection and security.",
            "In career, your intuition and attention to detail will be recognized.",
            "Stable fortune, suitable for family investments.",
            "Health-wise, pay attention to digestive system and emotional management."
        ],
        suggestedActivities: [
            "Spend time with family",
            "Organize home environment",
            "Emotional communication",
            "Cooking delicious food",
            "Meditation or relaxation activities"
        ],
        avoidedActivities: [
            "Avoid being overly emotional",
            "Don't overprotect others",
            "Avoid nostalgia and dwelling on the past",
            "Don't ignore your own needs",
            "Avoid conflicts with family"
        ]
    },
    leo: {
        name: "Leo",
        symbol: "♌",
        dateRange: "July 23 - August 22",
        element: "Fire",
        quality: "Fixed",
        ruler: "Sun",
        luckyColors: ["Gold", "Orange", "Red", "Purple"],
        unluckyColors: ["Green", "Blue"],
        personality: "Confident, generous, strong leadership, loves attention",
        strengths: ["Confident", "Generous", "Leadership", "Creative"],
        weaknesses: ["Arrogant", "Self-centered", "Stubborn"],
        dailyFortune: [
            "Today you are full of confidence and charm, suitable for showcasing your talents. Sun energy makes you more dazzling.",
            "In love, Leo will attract more attention and admiration from others.",
            "In career, your leadership skills and creativity will be utilized.",
            "Good fortune, but be careful about vanity spending.",
            "Health-wise, pay attention to heart and back care."
        ],
        suggestedActivities: [
            "Showcase your talents",
            "Attend social activities",
            "Creative projects",
            "Share joy with friends",
            "Performances or speeches"
        ],
        avoidedActivities: [
            "Avoid being overly self-centered",
            "Don't ignore others' feelings",
            "Avoid vanity and showing off",
            "Don't be stubborn",
            "Avoid overspending"
        ]
    },
    virgo: {
        name: "Virgo",
        symbol: "♍",
        dateRange: "August 23 - September 22",
        element: "Earth",
        quality: "Mutable",
        ruler: "Mercury",
        luckyColors: ["Green", "Brown", "Gray", "White"],
        unluckyColors: ["Red", "Orange"],
        personality: "Perfectionist, detail-oriented, practical, serves others",
        strengths: ["Detail-oriented", "Practical", "Service-oriented", "Analytical"],
        weaknesses: ["Perfectionist", "Overly critical", "Anxious"],
        dailyFortune: [
            "Today you are more detail-oriented and practical, suitable for handling details and planning matters.",
            "In love, Virgo will pay more attention to details and practicality.",
            "In career, your analytical skills and service spirit will be recognized.",
            "Stable fortune, suitable for careful financial management.",
            "Health-wise, pay attention to digestive and nervous systems."
        ],
        suggestedActivities: [
            "Organize and plan affairs",
            "Detailed analytical work",
            "Help others solve problems",
            "Health check-ups",
            "Learn new skills"
        ],
        avoidedActivities: [
            "Avoid excessive perfectionism",
            "Don't overly criticize others",
            "Avoid anxiety and tension",
            "Don't ignore rest",
            "Avoid overworking"
        ]
    },
    libra: {
        name: "Libra",
        symbol: "♎",
        dateRange: "September 23 - October 22",
        element: "Air",
        quality: "Cardinal",
        ruler: "Venus",
        luckyColors: ["Pink", "Blue", "Green", "White"],
        unluckyColors: ["Red", "Orange"],
        personality: "Balanced, fair, elegant, seeks harmony",
        strengths: ["Fair", "Elegant", "Diplomatic", "Balanced"],
        weaknesses: ["Indecisive", "Dependent", "Conflict-avoidant"],
        dailyFortune: [
            "Today you pay more attention to balance and harmony, suitable for handling interpersonal relationships and cooperation.",
            "In love, Libra will pay more attention to fair and harmonious relationships.",
            "In career, your diplomatic skills and coordination abilities will be utilized.",
            "Stable fortune, suitable for cooperative investments.",
            "Health-wise, pay attention to kidney and waist care."
        ],
        suggestedActivities: [
            "Social activities",
            "Handle interpersonal relationships",
            "Artistic creation",
            "Collaborative projects with friends",
            "Balance and coordination work"
        ],
        avoidedActivities: [
            "Avoid indecisiveness",
            "Don't overly depend on others",
            "Avoid avoiding conflicts",
            "Don't ignore your own needs",
            "Avoid excessive compromise"
        ]
    },
    scorpio: {
        name: "Scorpio",
        symbol: "♏",
        dateRange: "October 23 - November 21",
        element: "Water",
        quality: "Fixed",
        ruler: "Pluto",
        luckyColors: ["Deep Red", "Black", "Purple", "Navy Blue"],
        unluckyColors: ["Yellow", "Orange"],
        personality: "Mysterious, profound, insightful, possessive",
        strengths: ["Insightful", "Profound", "Loyal", "Strong-willed"],
        weaknesses: ["Possessive", "Vengeful", "Suspicious"],
        dailyFortune: [
            "Today your insight is stronger, suitable for deep analysis and research.",
            "In love, Scorpio will be more profound and mysterious, attracting others.",
            "In career, your insight and willpower will be utilized.",
            "Good fortune, suitable for investment and financial management.",
            "Health-wise, pay attention to reproductive system and mental state."
        ],
        suggestedActivities: [
            "Deep research",
            "Explore mysterious things",
            "Psychological analysis",
            "Communicate with close friends",
            "Meditation or reflection"
        ],
        avoidedActivities: [
            "Avoid excessive possessiveness",
            "Don't seek revenge on others",
            "Avoid excessive suspicion",
            "Don't ignore trust",
            "Avoid excessive control"
        ]
    },
    sagittarius: {
        name: "Sagittarius",
        symbol: "♐",
        dateRange: "November 22 - December 21",
        element: "Fire",
        quality: "Mutable",
        ruler: "Jupiter",
        luckyColors: ["Purple", "Blue", "Green", "Orange"],
        unluckyColors: ["Red", "Black"],
        personality: "Optimistic, free, adventurous, philosophical thinking",
        strengths: ["Optimistic", "Free", "Adventurous", "Philosophical"],
        weaknesses: ["Impulsive", "Unrealistic", "Impatient"],
        dailyFortune: [
            "Today you are more optimistic and free, suitable for adventure and exploring new things.",
            "In love, Sagittarius will be more open and interesting, attracting others.",
            "In career, your adventurous spirit and philosophical thinking will be utilized.",
            "Good fortune, but be careful about impulsive spending.",
            "Health-wise, pay attention to liver and thigh care."
        ],
        suggestedActivities: [
            "Outdoor adventures",
            "Learn new knowledge",
            "Travel or explore",
            "Share joy with friends",
            "Philosophical thinking"
        ],
        avoidedActivities: [
            "Avoid excessive impulsiveness",
            "Don't be unrealistic",
            "Avoid impatience",
            "Don't ignore responsibilities",
            "Avoid excessive adventure"
        ]
    },
    capricorn: {
        name: "Capricorn",
        symbol: "♑",
        dateRange: "December 22 - January 19",
        element: "Earth",
        quality: "Cardinal",
        ruler: "Saturn",
        luckyColors: ["Black", "Brown", "Gray", "Navy Blue"],
        unluckyColors: ["Yellow", "Orange"],
        personality: "Practical, ambitious, responsible, traditional",
        strengths: ["Practical", "Ambitious", "Responsible", "Traditional"],
        weaknesses: ["Pessimistic", "Stubborn", "Workaholic"],
        dailyFortune: [
            "Today you are more practical and responsible, suitable for handling important matters and planning.",
            "In love, Capricorn will pay more attention to stability and long-term relationships.",
            "In career, your ambition and sense of responsibility will be recognized.",
            "Stable fortune, suitable for long-term investments.",
            "Health-wise, pay attention to bone and joint care."
        ],
        suggestedActivities: [
            "Make long-term plans",
            "Handle important matters",
            "Career planning",
            "Spend time with family",
            "Traditional activities"
        ],
        avoidedActivities: [
            "Avoid excessive pessimism",
            "Don't be overly stubborn",
            "Avoid workaholic tendencies",
            "Don't ignore rest",
            "Avoid being overly conservative"
        ]
    },
    aquarius: {
        name: "Aquarius",
        symbol: "♒",
        dateRange: "January 20 - February 18",
        element: "Air",
        quality: "Fixed",
        ruler: "Uranus",
        luckyColors: ["Blue", "Silver", "Purple", "Green"],
        unluckyColors: ["Red", "Orange"],
        personality: "Independent, innovative, humanitarian, unique",
        strengths: ["Independent", "Innovative", "Humanitarian", "Unique"],
        weaknesses: ["Rebellious", "Cold", "Unrealistic"],
        dailyFortune: [
            "Today you are more independent and innovative, suitable for trying new things and reforms.",
            "In love, Aquarius will be more unique and interesting, attracting others.",
            "In career, your innovative abilities and independent spirit will be utilized.",
            "Fluctuating fortune, need careful financial management.",
            "Health-wise, pay attention to circulatory and nervous systems."
        ],
        suggestedActivities: [
            "Try innovative projects",
            "Participate in social activities",
            "Learn new technologies",
            "Exchange ideas with friends",
            "Independent research"
        ],
        avoidedActivities: [
            "Avoid excessive rebellion",
            "Don't be cold to others",
            "Avoid being unrealistic",
            "Don't ignore traditions",
            "Avoid excessive independence"
        ]
    },
    pisces: {
        name: "Pisces",
        symbol: "♓",
        dateRange: "February 19 - March 20",
        element: "Water",
        quality: "Mutable",
        ruler: "Neptune",
        luckyColors: ["Sea Blue", "Purple", "Green", "Silver"],
        unluckyColors: ["Red", "Orange"],
        personality: "Sensitive, compassionate, artistic talent, idealistic",
        strengths: ["Sensitive", "Compassionate", "Artistic", "Idealistic"],
        weaknesses: ["Escapist", "Overly sensitive", "Lack boundaries"],
        dailyFortune: [
            "Today you are more sensitive and compassionate, suitable for artistic creation and helping others.",
            "In love, Pisces will be more romantic and idealistic.",
            "In career, your artistic talent and compassion will be utilized.",
            "Unstable fortune, need careful financial management.",
            "Health-wise, pay attention to feet and immune system."
        ],
        suggestedActivities: [
            "Artistic creation",
            "Help others",
            "Meditation or yoga",
            "Deep communication with friends",
            "Charity activities"
        ],
        avoidedActivities: [
            "Avoid escaping reality",
            "Don't be overly sensitive",
            "Avoid lack of boundaries",
            "Don't ignore practical issues",
            "Avoid excessive idealism"
        ]
    }
};

// Lucky Colors Data
const luckyColors = {
    red: { name: "Red", hex: "#ff0000", meaning: "Passion and energy, enhances courage and leadership" },
    orange: { name: "Orange", hex: "#ff6600", meaning: "Creativity and optimism, brings good luck and success" },
    yellow: { name: "Yellow", hex: "#ffff00", meaning: "Wisdom and happiness, enhances thinking and communication" },
    green: { name: "Green", hex: "#00ff00", meaning: "Growth and harmony, brings balance and health" },
    blue: { name: "Blue", hex: "#0000ff", meaning: "Wisdom and trust, enhances communication and intuition" },
    purple: { name: "Purple", hex: "#800080", meaning: "Mystery and wisdom, enhances spirituality and creativity" },
    pink: { name: "Pink", hex: "#ffc0cb", meaning: "Love and gentleness, enhances relationships and emotions" },
    white: { name: "White", hex: "#ffffff", meaning: "Purity and peace, brings clarity and new beginnings" },
    silver: { name: "Silver", hex: "#c0c0c0", meaning: "Elegance and mystery, enhances intuition and insight" },
    gold: { name: "Gold", hex: "#ffd700", meaning: "Wealth and success, brings good luck and prosperity" },
    black: { name: "Black", hex: "#000000", meaning: "Power and mystery, enhances willpower and protection" },
    brown: { name: "Brown", hex: "#8b4513", meaning: "Stability and practicality, brings security and reliability" },
    gray: { name: "Gray", hex: "#808080", meaning: "Balance and wisdom, enhances analysis and judgment" },
    navy: { name: "Navy Blue", hex: "#000080", meaning: "Depth and trust, enhances loyalty and stability" },
    teal: { name: "Teal", hex: "#008080", meaning: "Innovation and uniqueness, enhances independence and creativity" }
};

// Fortune Templates
const fortuneTemplates = {
    love: [
        "Today's love fortune is very good, single people may meet interesting people.",
        "Those in relationships will be more intimate today, suitable for expressing love.",
        "Today's love needs more patience and understanding.",
        "Love requires more communication and tolerance.",
        "Today's love fortune is stable, suitable for steady development."
    ],
    career: [
        "Career opportunities today, suitable for taking initiative.",
        "Your efforts will be recognized, suitable for showcasing talents.",
        "Today needs more teamwork and communication.",
        "Career requires more patience and persistence.",
        "Today is suitable for learning and improving skills."
    ],
    wealth: [
        "Good fortune, may have unexpected gains.",
        "Today is suitable for investment and financial planning.",
        "Fortune needs caution, avoid impulsive spending.",
        "Today is suitable for saving and controlling expenses.",
        "Stable fortune, suitable for steady financial management."
    ],
    health: [
        "Good health condition, suitable for exercise and fitness.",
        "Today needs more rest and relaxation.",
        "Health requires more attention and care.",
        "Today is suitable for health check-ups and conditioning.",
        "Stable health condition, maintain good habits."
    ]
};

// Activity Templates
const activityTemplates = {
    positive: [
        "Engage in outdoor sports and exercise",
        "Deep communication with friends",
        "Learn new knowledge or skills",
        "Creative projects",
        "Attend social activities",
        "Meditation or relaxation",
        "Organize home environment",
        "Try new cuisines",
        "Artistic creation",
        "Help others"
    ],
    negative: [
        "Avoid heated arguments",
        "Don't make impulsive decisions",
        "Avoid overspending",
        "Don't ignore health",
        "Avoid conflicts with family",
        "Don't overwork",
        "Avoid spreading rumors",
        "Don't ignore commitments",
        "Avoid excessive tension",
        "Don't avoid responsibilities"
    ]
}; 