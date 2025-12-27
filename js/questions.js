const exams = {
  exam1: [
    {
      question: "The ........ carries blood from the heart to the brain.",
      options: ["arteries", "vessels", "blood", "bones"],
      correct: 0
    },
    {
      question: "The tallest building where I live has 75 ........",
      options: ["storages", "stogeys", "stores", "storeys"],
      correct: 3
    },
    {
      question: "We were unable to reach an agreement because of the ........ between the two groups.",
      options: ["contact", "concern", "connection", "conflict"],
      correct: 3
    },
    {
      question: "She passed the exam she didn't study much.",
      options: ["but", "although", "however", "despite"],
      correct: 1
    },
    {
      question: "The people ........ moved in next door seem very friendly.",
      options: ["who", "whom", "which", "where"],
      correct: 0
    },
    {
      question: "The whole system has been ........ 50 times.",
      options: ["computerize", "automatic", "automated", "digital"],
      correct: 2
    },
    {
      question: "You can't always play it safe. Sometimes you need to ........ a risk.",
      options: ["make", "have", "take", "do"],
      correct: 2
    },
    {
      question: "The students revised for their math exams ........ they wrote their history essay yesterday.",
      options: ["However", "Besides", "Although", "Yet"],
      correct: 1
    },
    {
      question: "You should complain to the people ........ supplied it.",
      options: ["who", "which", "where", "when"],
      correct: 0
    },
    {
      question: "I found a very useful article ........ the Internet.",
      options: ["from", "in", "on", "at"],
      correct: 2
    },
    {
    question: "He apologized __________ being late.",
    options: ["for", "about", "from", "to"],
    correct: 0
  },
  {
    question: "She is not used to __________ up early.",
    options: ["get", "getting", "got", "gets"],
    correct: 1
  },
  {
    question: "If I __________ enough money, I would buy a new car.",
    options: ["have", "had", "will have", "am having"],
    correct: 1
  },
  {
    question: "The phone __________ by the time I arrived.",
    options: ["was repairing", "had been repaired", "has repaired", "is repaired"],
    correct: 1
  },
  {
    question: "This is the best film I __________ seen.",
    options: ["have ever", "had ever", "has ever", "will ever"],
    correct: 0
  },
  {
    question: "He spoke so __________ that nobody understood him.",
    options: ["quick", "quickly", "quicker", "quickness"],
    correct: 1
  },
  {
    question: "The manager asked me __________ the report.",
    options: ["finish", "to finish", "finishing", "finished"],
    correct: 1
  },
  {
    question: "She was tired, __________ she continued working.",
    options: ["so", "because", "but", "although"],
    correct: 2
  },
  {
    question: "The boy __________ father is a doctor won the prize.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn't have __________ time to finish the exam.",
    options: ["enough", "too", "very", "much"],
    correct: 0
  },
  {
    question: "He suggested __________ to the cinema.",
    options: ["go", "to go", "going", "went"],
    correct: 2
  },
  {
    question: "She looks __________ than her sister.",
    options: ["more confident", "most confident", "very confident", "confidence"],
    correct: 0
  },
  {
    question: "The train arrives __________ 7 a.m.",
    options: ["in", "on", "at", "by"],
    correct: 2
  },
  {
    question: "I wish I __________ speak French fluently.",
    options: ["can", "could", "will", "should"],
    correct: 1
  },
  {
    question: "He was accused __________ cheating in the exam.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made us __________ the exercise again.",
    options: ["do", "to do", "doing", "done"],
    correct: 0
  },
  {
    question: "She has worked here __________ 2015.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn't come __________ he was ill.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The homework must be __________ by tomorrow.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This book is __________ interesting than that one.",
    options: ["much", "more", "most", "very"],
    correct: 1
  },
  {
    question: "He refused __________ the invitation.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "She was too tired __________ continue working.",
    options: ["that", "to", "for", "so"],
    correct: 1
  },
  {
    question: "The doctor advised him __________ smoking.",
    options: ["stop", "to stop", "stopping", "stopped"],
    correct: 2
  },
  {
    question: "I didn't know __________ he was angry.",
    options: ["what", "which", "why", "that"],
    correct: 2
  },
  {
    question: "The meeting was cancelled __________ the bad weather.",
    options: ["because", "because of", "although", "so"],
    correct: 1
  },
  {
    question: "She speaks English __________ than her brother.",
    options: ["better", "best", "good", "well"],
    correct: 0
  },
  {
    question: "The letter __________ yesterday.",
    options: ["is sent", "was sent", "has sent", "sending"],
    correct: 1
  },
  {
    question: "He asked me where I __________ from.",
    options: ["am", "was", "were", "been"],
    correct: 1
  },
  {
    question: "You __________ hurry or you will miss the bus.",
    options: ["should", "must", "can", "may"],
    correct: 1
  },
  {
    question: "She didn't __________ the joke.",
    options: ["understand", "understood", "understanding", "understands"],
    correct: 0
  },
  {
    question: "The film was __________ boring that we left early.",
    options: ["too", "very", "so", "such"],
    correct: 2
  },
  {
    question: "He is interested __________ learning new languages.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a beautiful place.",
    options: ["see", "saw", "seen", "seeing"],
    correct: 2
  },
  {
    question: "She asked him __________ help her.",
    options: ["if he can", "if he could", "that he can", "that he will"],
    correct: 1
  },
  {
    question: "The children were __________ tired to continue.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He went to bed early __________ he was tired.",
    options: ["so", "because", "although", "however"],
    correct: 1
  },
  {
    question: "The car needs __________.",
    options: ["repair", "to repair", "repairing", "repaired"],
    correct: 2
  },
  {
    question: "She has been working here __________ five years.",
    options: ["since", "for", "during", "from"],
    correct: 1
  },
  {
    question: "He looks __________ after his illness.",
    options: ["well", "good", "better", "best"],
    correct: 2
  },
  {
    question: "The teacher asked us __________ quietly.",
    options: ["work", "to work", "working", "worked"],
    correct: 1
  },
  {
    question: "He is __________ to finish the work on time.",
    options: ["enough fast", "fast enough", "too fast", "very fast"],
    correct: 1
  },
  {
    question: "She apologized __________ the mistake.",
    options: ["of", "for", "about", "from"],
    correct: 1
  },
  {
    question: "If he __________ harder, he would succeed.",
    options: ["work", "worked", "works", "had worked"],
    correct: 1
  },
  {
    question: "The room was __________ cleaned before we arrived.",
    options: ["already", "yet", "still", "just"],
    correct: 0
  },
  {
    question: "I prefer tea __________ coffee.",
    options: ["than", "to", "from", "over"],
    correct: 1
  },
  {
    question: "She was afraid __________ making mistakes.",
    options: ["from", "of", "about", "for"],
    correct: 1
  },
  {
    question: "The book __________ by many students.",
    options: ["is reading", "was read", "has read", "reads"],
    correct: 1
  },
  {
    question: "He asked me __________ I had finished.",
    options: ["that", "if", "what", "which"],
    correct: 1
  },
  {
    question: "You __________ smoke here.",
    options: ["mustn't", "don't have to", "couldn't", "needn't"],
    correct: 0
  },
  {
    question: "She looks __________ today than yesterday.",
    options: ["happy", "happier", "happiest", "happiness"],
    correct: 1
  },
  {
    question: "The test was __________ difficult for most students.",
    options: ["too", "very", "so", "such"],
    correct: 2
  },
  {
    question: "He succeeded __________ his hard work.",
    options: ["because", "because of", "although", "so"],
    correct: 1
  },
  {
    question: "She asked him where he __________ from.",
    options: ["comes", "came", "is coming", "come"],
    correct: 1
  },
  {
    question: "The teacher __________ us to be quiet.",
    options: ["said", "told", "asked", "spoke"],
    correct: 1
  },
  {
    question: "I didn't have __________ money to buy the book.",
    options: ["too", "enough", "very", "much"],
    correct: 1
  },
  {
    question: "The train arrived __________ time.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "She is used to __________ alone.",
    options: ["live", "lived", "living", "lives"],
    correct: 2
  },
  {
    question: "He is the __________ student in the class.",
    options: ["tall", "taller", "tallest", "very tall"],
    correct: 2
  },
  {
    question: "The homework __________ by tomorrow.",
    options: ["must finish", "must be finished", "must finishing", "must finished"],
    correct: 1
  },
  {
    question: "She didn't come __________ she was ill.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He speaks English __________.",
    options: ["fluent", "fluently", "fluency", "more fluent"],
    correct: 1
  },
  {
    question: "The child was __________ tired to walk.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "I enjoy __________ music in my free time.",
    options: ["listen", "listening", "to listen", "listened"],
    correct: 1
  },
  {
    question: "The match was cancelled __________ the rain.",
    options: ["because", "because of", "although", "so"],
    correct: 1
  },
  {
    question: "She has lived here __________ ten years.",
    options: ["since", "for", "during", "from"],
    correct: 1
  },
  {
    question: "He was __________ tired that he fell asleep immediately.",
    options: ["too", "so", "such", "very"],
    correct: 1
  },
  {
    question: "She promised __________ me as soon as she arrived.",
    options: ["call", "to call", "calling", "called"],
    correct: 1
  },
  {
    question: "The lesson was __________ difficult for the students.",
    options: ["too", "very", "so", "such"],
    correct: 2
  },
  {
    question: "I didn't know __________ to say.",
    options: ["what", "which", "that", "who"],
    correct: 0
  },
  {
    question: "She is looking forward to __________ you again.",
    options: ["see", "seeing", "saw", "seen"],
    correct: 1
  },
  {
    question: "The teacher explained the lesson __________.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "He ran __________ than all the others.",
    options: ["fast", "faster", "fastest", "very fast"],
    correct: 1
  },
  {
    question: "The book __________ by the teacher yesterday.",
    options: ["is explained", "was explained", "has explained", "explains"],
    correct: 1
  },
  {
    question: "She didn’t have __________ time to finish her work.",
    options: ["enough", "too", "very", "much"],
    correct: 0
  },
  {
    question: "He suggested that we __________ earlier.",
    options: ["leave", "leaving", "left", "to leave"],
    correct: 0
  },
  {
    question: "The weather was __________ cold to go out.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "She asked me __________ I liked the film.",
    options: ["that", "if", "what", "which"],
    correct: 1
  },
  {
    question: "He has worked here __________ he graduated.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "The children were playing __________ in the garden.",
    options: ["happy", "happily", "happiness", "happier"],
    correct: 1
  },
  {
    question: "She speaks __________ than her sister.",
    options: ["more politely", "most politely", "very politely", "polite"],
    correct: 0
  },
  {
    question: "The exam was __________ easy for him.",
    options: ["too", "so", "very", "such"],
    correct: 2
  },
  {
    question: "He refused __________ the money.",
    options: ["take", "to take", "taking", "took"],
    correct: 1
  },
  {
    question: "The homework must __________ today.",
    options: ["finish", "be finished", "finished", "finishing"],
    correct: 1
  },
  {
    question: "She is interested __________ art and music.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "He didn’t come __________ he was busy.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The teacher asked the students __________ quietly.",
    options: ["work", "to work", "working", "worked"],
    correct: 1
  },
  {
    question: "She felt __________ after hearing the good news.",
    options: ["happily", "happy", "happiness", "happier"],
    correct: 1
  },
  {
    question: "He was late __________ the traffic jam.",
    options: ["because", "because of", "although", "so"],
    correct: 1
  },
  {
    question: "The boy __________ father is a pilot wants to travel.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "She has never __________ such a mistake before.",
    options: ["make", "made", "making", "makes"],
    correct: 1
  }
],
  exam2: [
  {
    question: "He decided __________ abroad next year.",
    options: ["travel", "to travel", "travelling", "travelled"],
    correct: 1
  },
  {
    question: "She was surprised __________ the result.",
    options: ["of", "about", "for", "from"],
    correct: 1
  },
  {
    question: "If you __________ harder, you will succeed.",
    options: ["study", "studied", "will study", "had studied"],
    correct: 0
  },
  {
    question: "The letter __________ before I arrived.",
    options: ["was sent", "had been sent", "has sent", "is sent"],
    correct: 1
  },
  {
    question: "This is the first time I __________ this place.",
    options: ["visit", "visited", "have visited", "had visited"],
    correct: 2
  },
  {
    question: "He speaks __________ than his brother.",
    options: ["more confidently", "most confidently", "very confident", "confidence"],
    correct: 0
  },
  {
    question: "The teacher asked the students __________ silent.",
    options: ["be", "to be", "being", "been"],
    correct: 1
  },
  {
    question: "She was __________ tired that she couldn't walk.",
    options: ["too", "very", "so", "such"],
    correct: 2
  },
  {
    question: "The man __________ car was stolen reported to the police.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn't have __________ information about the event.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the meeting.",
    options: ["postpone", "to postpone", "postponing", "postponed"],
    correct: 2
  },
  {
    question: "She looks __________ after the holiday.",
    options: ["relax", "relaxed", "relaxing", "relaxes"],
    correct: 1
  },
  {
    question: "The plane arrived __________ schedule.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more time yesterday.",
    options: ["have", "had", "will have", "am having"],
    correct: 1
  },
  {
    question: "He was accused __________ stealing the money.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ the lesson.",
    options: ["repeat", "to repeat", "repeating", "repeated"],
    correct: 0
  },
  {
    question: "She has lived here __________ 2010.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn't attend the meeting __________ he was ill.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The homework must be __________ before Monday.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This exercise is __________ difficult than the last one.",
    options: ["much", "more", "most", "very"],
    correct: 1
  },
  {
    question: "He refused __________ the offer.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "She is interested __________ learning French.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a movie.",
    options: ["see", "saw", "seen", "seeing"],
    correct: 2
  },
  {
    question: "The children were __________ excited to sleep.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He went home early __________ he felt tired.",
    options: ["so", "because", "although", "however"],
    correct: 1
  },
  {
    question: "He is __________ responsible for the project.",
    options: ["completely", "complete", "completion", "completeness"],
    correct: 0
  },
  {
    question: "She couldn't answer the question __________ it was too difficult.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The company plans __________ a new branch next year.",
    options: ["open", "to open", "opening", "opened"],
    correct: 1
  },
  {
    question: "I was tired, __________ I decided to rest.",
    options: ["because", "although", "so", "however"],
    correct: 2
  },
  {
    question: "The house __________ last year.",
    options: ["builds", "is built", "was built", "has built"],
    correct: 2
  },
  {
    question: "She speaks English __________ than before.",
    options: ["more fluently", "most fluently", "very fluent", "fluency"],
    correct: 0
  },
  {
    question: "He asked me __________ I wanted to join them.",
    options: ["that", "if", "what", "which"],
    correct: 1
  },
  {
    question: "You __________ wear a seat belt while driving.",
    options: ["can", "should", "might", "could"],
    correct: 1
  },
  {
    question: "The teacher was pleased __________ the students' work.",
    options: ["with", "of", "about", "for"],
    correct: 0
  },
  {
    question: "She didn't have __________ courage to speak.",
    options: ["enough", "too", "very", "much"],
    correct: 0
  },
  {
    question: "He is the __________ player on the team.",
    options: ["strong", "stronger", "strongest", "very strong"],
    correct: 2
  },
  {
    question: "The report must be __________ by the manager.",
    options: ["approve", "approving", "approved", "approves"],
    correct: 2
  },
  {
    question: "I enjoy __________ books in my free time.",
    options: ["read", "reading", "to read", "reads"],
    correct: 1
  },
  {
    question: "She has been studying here __________ three years.",
    options: ["since", "for", "during", "from"],
    correct: 1
  },
  {
    question: "He didn't call me __________ he arrived.",
    options: ["because", "although", "when", "so"],
    correct: 2
  },
  {
    question: "The movie was __________ interesting that we watched it twice.",
    options: ["too", "so", "very", "such"],
    correct: 1
  },
  {
    question: "She asked him __________ help her with the task.",
    options: ["if he could", "if he can", "that he can", "that he will"],
    correct: 0
  },
  {
    question: "The children were playing __________ in the park.",
    options: ["happy", "happily", "happiness", "happier"],
    correct: 1
  },
  {
    question: "He arrived late __________ the heavy traffic.",
    options: ["because", "because of", "although", "so"],
    correct: 1
  },
  {
    question: "This is the __________ solution to the problem.",
    options: ["good", "better", "best", "very good"],
    correct: 2
  },
  {
    question: "She is not used to __________ such long hours.",
    options: ["work", "working", "worked", "works"],
    correct: 1
  },
  {
    question: "The email __________ by the secretary yesterday.",
    options: ["is sent", "was sent", "has sent", "sending"],
    correct: 1
  },
  {
    question: "He asked me where I __________ the book.",
    options: ["buy", "bought", "have bought", "will buy"],
    correct: 1
  },
  {
    question: "You look __________ today than yesterday.",
    options: ["tired", "more tired", "most tired", "very tired"],
    correct: 1
  },
  {
    question: "She decided __________ the job offer.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "He has been working here __________ five years.",
    options: ["since", "for", "during", "from"],
    correct: 1
  },
  {
    question: "She was __________ tired to finish the task.",
    options: ["too", "very", "so", "such"],
    correct: 0
  },
  {
    question: "The meeting __________ postponed due to bad weather.",
    options: ["is", "was", "has", "will"],
    correct: 1
  },
  {
    question: "I prefer reading __________ watching TV.",
    options: ["than", "to", "from", "over"],
    correct: 1
  },
  {
    question: "He asked me __________ I could help him.",
    options: ["that", "if", "what", "which"],
    correct: 1
  },
  {
    question: "The exam was __________ difficult for most students.",
    options: ["too", "so", "very", "such"],
    correct: 2
  },
  {
    question: "She has never __________ abroad before.",
    options: ["travel", "traveled", "travelling", "travels"],
    correct: 1
  },
  {
    question: "The teacher told us __________ quiet.",
    options: ["be", "to be", "being", "been"],
    correct: 1
  },
  {
    question: "He arrived early __________ he wouldn't be late.",
    options: ["so", "because", "although", "however"],
    correct: 0
  },
  {
    question: "The book __________ by the author last year.",
    options: ["is written", "was written", "has written", "writes"],
    correct: 1
  },
  {
    question: "She is __________ student in the class.",
    options: ["good", "better", "best", "very good"],
    correct: 2
  },
  {
    question: "I didn't know __________ he was upset.",
    options: ["what", "which", "why", "that"],
    correct: 2
  },
  {
    question: "The children were __________ excited to sleep.",
    options: ["too", "very", "so", "such"],
    correct: 0
  },
  {
    question: "He suggested __________ earlier.",
    options: ["leave", "to leave", "leaving", "left"],
    correct: 2
  },
  {
    question: "She has been studying __________ morning.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "The car needs __________.",
    options: ["repair", "to repair", "repairing", "repaired"],
    correct: 2
  },
  {
    question: "He is interested __________ learning programming.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "She didn't come __________ she was sick.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The homework must be __________ today.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This is the __________ movie I have ever seen.",
    options: ["good", "better", "best", "very good"],
    correct: 2
  },
  {
    question: "He ran __________ than anyone else.",
    options: ["fast", "faster", "fastest", "very fast"],
    correct: 1
  },
  {
    question: "She asked him __________ he liked the idea.",
    options: ["that", "if", "what", "which"],
    correct: 1
  },
  {
    question: "The weather was __________ cold to go out.",
    options: ["too", "so", "very", "such"],
    correct: 0
  },
  {
    question: "He refused __________ the invitation.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "She speaks English __________ than before.",
    options: ["more confidently", "most confidently", "very confident", "confidence"],
    correct: 0
  },
  {
    question: "He has decided __________ a new course next month.",
    options: ["join", "to join", "joining", "joined"],
    correct: 1
  },
  {
    question: "She was angry __________ the delay.",
    options: ["for", "about", "from", "with"],
    correct: 3
  },
  {
    question: "If you __________ earlier, you would have caught the bus.",
    options: ["leave", "left", "had left", "have left"],
    correct: 2
  },
  {
    question: "The documents __________ by the manager already.",
    options: ["approve", "approved", "have approved", "have been approved"],
    correct: 3
  },
  {
    question: "This is the most __________ book I have ever read.",
    options: ["interest", "interested", "interesting", "interestingly"],
    correct: 2
  },
  {
    question: "He speaks __________ that everyone understands him.",
    options: ["so clearly", "too clearly", "very clearly", "such clearly"],
    correct: 0
  },
  {
    question: "The teacher asked the students __________ attention.",
    options: ["pay", "to pay", "paying", "paid"],
    correct: 1
  },
  {
    question: "She was __________ nervous to answer the question.",
    options: ["too", "very", "so", "such"],
    correct: 0
  },
  {
    question: "The girl __________ bag was lost is crying.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ patience to wait longer.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the plan again.",
    options: ["review", "to review", "reviewing", "reviewed"],
    correct: 2
  },
  {
    question: "She looks __________ after the long journey.",
    options: ["exhaust", "exhausted", "exhausting", "exhaustion"],
    correct: 1
  },
  {
    question: "The train arrived __________ time despite the storm.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more careful yesterday.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ breaking the rules.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made us __________ the test again.",
    options: ["do", "to do", "doing", "done"],
    correct: 0
  },
  {
    question: "She has lived here __________ she was a child.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t answer the phone __________ he was busy.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The work must be __________ before Friday.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This problem is __________ easier than the last one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ responsibility for the mistake.",
    options: ["take", "to take", "taking", "took"],
    correct: 1
  },
  {
    question: "She is interested __________ science and technology.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a difficult exam.",
    options: ["take", "took", "taken", "taking"],
    correct: 2
  },
  {
    question: "The children were __________ tired to continue.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He went to the doctor __________ he felt ill.",
    options: ["because", "although", "however", "so"],
    correct: 0
  }
  ],
  exams3: [
  {
    question: "He managed __________ the problem on his own.",
    options: ["solve", "to solve", "solving", "solved"],
    correct: 1
  },
  {
    question: "She was __________ impressed by the presentation.",
    options: ["deep", "deeply", "depth", "deepen"],
    correct: 1
  },
  {
    question: "If she __________ earlier, she would be here now.",
    options: ["left", "had left", "leaves", "will leave"],
    correct: 1
  },
  {
    question: "The report __________ before the meeting started.",
    options: ["was finished", "had been finished", "has finished", "is finishing"],
    correct: 1
  },
  {
    question: "This is the second time he __________ late.",
    options: ["is", "was", "has been", "had been"],
    correct: 2
  },
  {
    question: "He speaks __________ enough to be understood.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The manager asked the staff __________ overtime.",
    options: ["work", "to work", "working", "worked"],
    correct: 1
  },
  {
    question: "She was __________ tired that she fell asleep.",
    options: ["too", "so", "very", "such"],
    correct: 1
  },
  {
    question: "The student __________ essay won the prize.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ details about the plan.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ earlier to avoid traffic.",
    options: ["leave", "to leave", "leaving", "left"],
    correct: 2
  },
  {
    question: "She looks __________ after the good news.",
    options: ["happily", "happy", "happiness", "happier"],
    correct: 1
  },
  {
    question: "The train arrived __________ schedule.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more careful last night.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ lying to the manager.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made us __________ the instructions carefully.",
    options: ["read", "to read", "reading", "readed"],
    correct: 0
  },
  {
    question: "She has worked here __________ she graduated.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t attend the class __________ he was sick.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The assignment must be __________ by tonight.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This task is __________ easier than the previous one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ the proposal.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "She is interested __________ environmental issues.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a useful tool.",
    options: ["use", "used", "using", "uses"],
    correct: 1
  },
  {
    question: "The children were __________ excited to wait.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He went inside __________ it started raining.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He apologized __________ the misunderstanding.",
    options: ["for", "about", "from", "to"],
    correct: 0
  },
  {
    question: "She is capable __________ handling the task alone.",
    options: ["to", "of", "for", "with"],
    correct: 1
  },
  {
    question: "If they __________ earlier, they would have arrived on time.",
    options: ["leave", "left", "had left", "have left"],
    correct: 2
  },
  {
    question: "The project __________ before the deadline.",
    options: ["was completed", "had been completed", "has completed", "is completing"],
    correct: 1
  },
  {
    question: "This is the third time he __________ the same mistake.",
    options: ["makes", "made", "has made", "had made"],
    correct: 2
  },
  {
    question: "He explained the rules __________ to everyone.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The supervisor asked the workers __________ safety helmets.",
    options: ["wear", "to wear", "wearing", "wore"],
    correct: 1
  },
  {
    question: "She was __________ exhausted to continue working.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The woman __________ son won the award is my neighbor.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ patience to explain again.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ a short break.",
    options: ["take", "to take", "taking", "took"],
    correct: 2
  },
  {
    question: "She felt __________ after receiving the message.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The bus arrived __________ time despite the delay.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more careful with my words.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ cheating during the test.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ the exercise again.",
    options: ["do", "to do", "doing", "done"],
    correct: 0
  },
  {
    question: "She has known him __________ childhood.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t respond __________ he was busy.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The report must be __________ before submission.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This explanation is __________ clearer than the last one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ responsibility for the failure.",
    options: ["take", "to take", "taking", "took"],
    correct: 1
  },
  {
    question: "She is interested __________ modern art.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such helpful advice.",
    options: ["receive", "received", "receiving", "receives"],
    correct: 1
  },
  {
    question: "The children were __________ tired to continue the trip.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He went outside __________ he heard the noise.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He is __________ to complete the task today.",
    options: ["able", "capable", "possible", "enable"],
    correct: 0
  },
  {
    question: "She was __________ surprised by the news.",
    options: ["extreme", "extremely", "extremity", "extremes"],
    correct: 1
  },
  {
    question: "If we __________ more time, we would finish earlier.",
    options: ["have", "had", "will have", "are having"],
    correct: 1
  },
  {
    question: "The files __________ before the system crashed.",
    options: ["were saved", "had been saved", "have saved", "are saving"],
    correct: 1
  },
  {
    question: "This is the first time she __________ such a decision.",
    options: ["makes", "made", "has made", "had made"],
    correct: 2
  },
  {
    question: "He explained the problem __________.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The coach asked the players __________ harder.",
    options: ["train", "to train", "training", "trained"],
    correct: 1
  },
  {
    question: "She was __________ busy to answer the phone.",
    options: ["too", "very", "so", "such"],
    correct: 0
  },
  {
    question: "The man __________ house was damaged is my uncle.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn't have __________ confidence to speak.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the issue later.",
    options: ["discuss", "to discuss", "discussing", "discussed"],
    correct: 2
  },
  {
    question: "She felt __________ after finishing the exam.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The flight arrived __________ schedule despite the delay.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more attention to the details.",
    options: ["pay", "paid", "have paid", "had paid"],
    correct: 3
  },
  {
    question: "He was accused __________ damaging the equipment.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made us __________ the lesson carefully.",
    options: ["study", "to study", "studying", "studied"],
    correct: 0
  },
  {
    question: "She has lived here __________ she got married.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn't reply __________ he was in a meeting.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The assignment must be __________ before noon.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This solution is __________ more effective than the old one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ the blame.",
    options: ["take", "to take", "taking", "took"],
    correct: 1
  },
  {
    question: "She is interested __________ psychology.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a helpful explanation.",
    options: ["hear", "heard", "hearing", "hears"],
    correct: 1
  },
  {
    question: "The children were __________ excited to calm down.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed inside __________ it was raining heavily.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He was __________ surprised by the sudden change.",
    options: ["highly", "high", "height", "higher"],
    correct: 0
  },
  {
    question: "She decided __________ a short break after work.",
    options: ["take", "to take", "taking", "took"],
    correct: 1
  },
  {
    question: "If he __________ more careful, the accident wouldn’t have happened.",
    options: ["is", "was", "had been", "has been"],
    correct: 2
  },
  {
    question: "The presentation __________ before the guests arrived.",
    options: ["was prepared", "had been prepared", "has prepared", "is preparing"],
    correct: 1
  },
  {
    question: "This is the fourth time she __________ late this week.",
    options: ["is", "was", "has been", "had been"],
    correct: 2
  },
  {
    question: "He spoke __________ so that everyone could hear him.",
    options: ["loud", "loudly", "louder", "loudness"],
    correct: 1
  },
  {
    question: "The manager asked the team __________ the deadline.",
    options: ["meet", "to meet", "meeting", "met"],
    correct: 1
  },
  {
    question: "She was __________ exhausted to continue the journey.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The boy __________ bicycle was stolen reported it.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ information to decide.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the discussion until tomorrow.",
    options: ["postpone", "to postpone", "postponing", "postponed"],
    correct: 2
  },
  {
    question: "She felt __________ after completing the project.",
    options: ["satisfy", "satisfied", "satisfying", "satisfaction"],
    correct: 1
  },
  {
    question: "The meeting started __________ time as planned.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ the instructions more carefully.",
    options: ["read", "have read", "had read", "am reading"],
    correct: 2
  },
  {
    question: "He was accused __________ spreading false information.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ their homework.",
    options: ["check", "to check", "checking", "checked"],
    correct: 0
  },
  {
    question: "She has known her best friend __________ many years.",
    options: ["since", "for", "during", "from"],
    correct: 1
  },
  {
    question: "He didn’t join us __________ he had other plans.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The assignment must be __________ before the deadline.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This explanation is __________ clearer than the previous one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ the agreement.",
    options: ["sign", "to sign", "signing", "signed"],
    correct: 1
  },
  {
    question: "She is interested __________ learning new skills.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such an inspiring story.",
    options: ["hear", "heard", "hearing", "hears"],
    correct: 1
  },
  {
    question: "The children were __________ tired to continue walking.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed at home __________ the weather was bad.",
    options: ["because", "although", "however", "so"],
    correct: 0
  }
],
  exam4: [
  {
    question: "He finally managed __________ the heavy box.",
    options: ["lift", "to lift", "lifting", "lifted"],
    correct: 1
  },
  {
    question: "She was __________ worried about the exam results.",
    options: ["extreme", "extremely", "extremity", "extremes"],
    correct: 1
  },
  {
    question: "If they __________ earlier, they wouldn’t be late now.",
    options: ["leave", "left", "had left", "have left"],
    correct: 2
  },
  {
    question: "The project __________ before the deadline last week.",
    options: ["was finished", "had been finished", "has finished", "is finishing"],
    correct: 1
  },
  {
    question: "This is the first time I __________ such a mistake.",
    options: ["make", "made", "have made", "had made"],
    correct: 2
  },
  {
    question: "He spoke __________ to explain the idea clearly.",
    options: ["slow", "slowly", "slowness", "slowed"],
    correct: 1
  },
  {
    question: "The teacher asked us __________ the assignment carefully.",
    options: ["check", "to check", "checking", "checked"],
    correct: 1
  },
  {
    question: "She was __________ tired that she couldn’t continue.",
    options: ["too", "so", "very", "such"],
    correct: 1
  },
  {
    question: "The girl __________ brother won the prize is my cousin.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ information to answer.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the plan once again.",
    options: ["review", "to review", "reviewing", "reviewed"],
    correct: 2
  },
  {
    question: "She felt __________ after hearing the good news.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The train arrived __________ time despite the delay.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more careful with my decision.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ breaking the rules.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ the lesson again.",
    options: ["study", "to study", "studying", "studied"],
    correct: 0
  },
  {
    question: "She has worked here __________ ten years.",
    options: ["since", "for", "during", "from"],
    correct: 1
  },
  {
    question: "He didn’t attend the meeting __________ he was sick.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The report must be __________ before submission.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This solution is __________ better than the previous one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ the invitation politely.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "She is interested __________ learning design.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such an interesting lecture.",
    options: ["attend", "attended", "attending", "attends"],
    correct: 1
  },
  {
    question: "The children were __________ tired to keep running.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed inside __________ it was snowing heavily.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He was __________ surprised by the final decision.",
    options: ["extreme", "extremely", "extremity", "extremes"],
    correct: 1
  },
  {
    question: "She decided __________ the offer after careful thought.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "If he __________ more attention, he wouldn’t make such mistakes.",
    options: ["pay", "paid", "pays", "had paid"],
    correct: 1
  },
  {
    question: "The work __________ before the manager arrived.",
    options: ["was finished", "had been finished", "has finished", "is finishing"],
    correct: 1
  },
  {
    question: "This is the third time she __________ the same question.",
    options: ["asks", "asked", "has asked", "had asked"],
    correct: 2
  },
  {
    question: "He explained the instructions __________.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The coach asked the team __________ harder.",
    options: ["train", "to train", "training", "trained"],
    correct: 1
  },
  {
    question: "She was __________ tired to finish the work.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The man __________ daughter won the medal is proud.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ courage to speak up.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the meeting until next week.",
    options: ["delay", "to delay", "delaying", "delayed"],
    correct: 2
  },
  {
    question: "She felt __________ after hearing the announcement.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The bus arrived __________ schedule despite traffic.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more careful during the test.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ damaging the equipment.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made us __________ the rules carefully.",
    options: ["read", "to read", "reading", "readed"],
    correct: 0
  },
  {
    question: "She has lived here __________ she was a child.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t reply __________ he was busy at work.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The report must be __________ before Friday.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This method is __________ more effective than the old one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ responsibility for the error.",
    options: ["take", "to take", "taking", "took"],
    correct: 1
  },
  {
    question: "She is interested __________ modern technology.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a useful explanation.",
    options: ["hear", "heard", "hearing", "hears"],
    correct: 1
  },
  {
    question: "The children were __________ tired to continue playing.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed home __________ the weather was terrible.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He was __________ surprised by the final decision.",
    options: ["extreme", "extremely", "extremity", "extremes"],
    correct: 1
  },
  {
    question: "She decided __________ the offer after careful thought.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "If he __________ more attention, he wouldn’t make such mistakes.",
    options: ["pay", "paid", "pays", "had paid"],
    correct: 1
  },
  {
    question: "The work __________ before the manager arrived.",
    options: ["was finished", "had been finished", "has finished", "is finishing"],
    correct: 1
  },
  {
    question: "This is the third time she __________ the same question.",
    options: ["asks", "asked", "has asked", "had asked"],
    correct: 2
  },
  {
    question: "He explained the instructions __________.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The coach asked the team __________ harder.",
    options: ["train", "to train", "training", "trained"],
    correct: 1
  },
  {
    question: "She was __________ tired to finish the work.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The man __________ daughter won the medal is proud.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ courage to speak up.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the meeting until next week.",
    options: ["delay", "to delay", "delaying", "delayed"],
    correct: 2
  },
  {
    question: "She felt __________ after hearing the announcement.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The bus arrived __________ schedule despite traffic.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more careful during the test.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ damaging the equipment.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made us __________ the rules carefully.",
    options: ["read", "to read", "reading", "readed"],
    correct: 0
  },
  {
    question: "She has lived here __________ she was a child.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t reply __________ he was busy at work.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The report must be __________ before Friday.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This method is __________ more effective than the old one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ responsibility for the error.",
    options: ["take", "to take", "taking", "took"],
    correct: 1
  },
  {
    question: "She is interested __________ modern technology.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a useful explanation.",
    options: ["hear", "heard", "hearing", "hears"],
    correct: 1
  },
  {
    question: "The children were __________ tired to continue playing.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed home __________ the weather was terrible.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He was __________ proud of his achievements.",
    options: ["extreme", "extremely", "extremity", "extremes"],
    correct: 1
  },
  {
    question: "She decided __________ her studies abroad.",
    options: ["continue", "to continue", "continuing", "continued"],
    correct: 1
  },
  {
    question: "If she __________ harder, she would have passed the test.",
    options: ["study", "studied", "had studied", "has studied"],
    correct: 2
  },
  {
    question: "The building __________ before the storm hit.",
    options: ["was repaired", "had been repaired", "has repaired", "is repairing"],
    correct: 1
  },
  {
    question: "This is the fifth time he __________ the same warning.",
    options: ["receives", "received", "has received", "had received"],
    correct: 2
  },
  {
    question: "He spoke __________ during the meeting.",
    options: ["confident", "confidently", "confidence", "confide"],
    correct: 1
  },
  {
    question: "The teacher asked the students __________ their phones.",
    options: ["turn off", "to turn off", "turning off", "turned off"],
    correct: 1
  },
  {
    question: "She was __________ shocked to say a word.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The man __________ house collapsed needed help.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ strength to continue.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the rules carefully.",
    options: ["read", "to read", "reading", "readed"],
    correct: 2
  },
  {
    question: "She felt __________ after winning the competition.",
    options: ["succeed", "successful", "success", "successfully"],
    correct: 1
  },
  {
    question: "The plane landed __________ time despite the weather.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more patient with others.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ spreading rumors.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ quietly.",
    options: ["sit", "to sit", "sitting", "sat"],
    correct: 0
  },
  {
    question: "She has lived here __________ many years.",
    options: ["since", "for", "during", "from"],
    correct: 1
  },
  {
    question: "He didn’t come __________ he was feeling unwell.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The task must be __________ before tomorrow.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This result is __________ better than expected.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ any further discussion.",
    options: ["continue", "to continue", "continuing", "continued"],
    correct: 1
  },
  {
    question: "She is interested __________ artificial intelligence.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such an important lesson.",
    options: ["learn", "learned", "learning", "learns"],
    correct: 1
  },
  {
    question: "The children were __________ tired to stay awake.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed calm __________ the situation was stressful.",
    options: ["because", "although", "however", "so"],
    correct: 1
  }
],
  exam5: [
  {
    question: "He was __________ disappointed with the final result.",
    options: ["deep", "deeply", "depth", "deepen"],
    correct: 1
  },
  {
    question: "She decided __________ the job offer after thinking carefully.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "If we __________ earlier, we would have reached on time.",
    options: ["leave", "left", "had left", "have left"],
    correct: 2
  },
  {
    question: "The report __________ before the manager arrived.",
    options: ["was completed", "had been completed", "has completed", "is completing"],
    correct: 1
  },
  {
    question: "This is the first time she __________ such a challenge.",
    options: ["faces", "faced", "has faced", "had faced"],
    correct: 2
  },
  {
    question: "He explained the instructions __________.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The teacher asked the students __________ their homework.",
    options: ["finish", "to finish", "finishing", "finished"],
    correct: 1
  },
  {
    question: "She was __________ tired to continue working.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The woman __________ car was stolen called the police.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ energy to go out.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the plan once again.",
    options: ["review", "to review", "reviewing", "reviewed"],
    correct: 2
  },
  {
    question: "She felt __________ after finishing the exam.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The train arrived __________ schedule despite the delay.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more careful with my words.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ cheating in the competition.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The manager made the team __________ late.",
    options: ["work", "to work", "working", "worked"],
    correct: 0
  },
  {
    question: "She has lived here __________ she was a child.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t attend the event __________ he was busy.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The assignment must be __________ by tomorrow.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This method is __________ more effective than the old one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ responsibility for the mistake.",
    options: ["take", "to take", "taking", "took"],
    correct: 1
  },
  {
    question: "She is interested __________ learning new languages.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such an interesting course.",
    options: ["take", "took", "taken", "taking"],
    correct: 2
  },
  {
    question: "The children were __________ excited to sleep.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed at home __________ the weather was terrible.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He was __________ nervous before the interview.",
    options: ["extreme", "extremely", "extremity", "extremes"],
    correct: 1
  },
  {
    question: "She agreed __________ us with the research.",
    options: ["help", "to help", "helping", "helped"],
    correct: 1
  },
  {
    question: "If he __________ more careful, he wouldn’t make such errors.",
    options: ["is", "was", "had been", "were"],
    correct: 2
  },
  {
    question: "The work __________ before the guests arrived.",
    options: ["was finished", "had been finished", "has finished", "is finishing"],
    correct: 1
  },
  {
    question: "This is the second time she __________ this subject.",
    options: ["studies", "studied", "has studied", "had studied"],
    correct: 2
  },
  {
    question: "He spoke __________ to explain the situation.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The coach asked the players __________ harder.",
    options: ["train", "to train", "training", "trained"],
    correct: 1
  },
  {
    question: "She was __________ tired to continue the journey.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The man __________ wallet was found thanked the police.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ patience to wait.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the plan carefully.",
    options: ["review", "to review", "reviewing", "reviewed"],
    correct: 2
  },
  {
    question: "She felt __________ after receiving the good news.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The bus arrived __________ schedule despite traffic.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more attention to details.",
    options: ["pay", "paid", "have paid", "had paid"],
    correct: 3
  },
  {
    question: "He was accused __________ damaging the equipment.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ the lesson again.",
    options: ["study", "to study", "studying", "studied"],
    correct: 0
  },
  {
    question: "She has lived here __________ she graduated.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t answer the phone __________ he was busy.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The task must be __________ before Friday.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This solution is __________ better than the previous one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ the agreement.",
    options: ["sign", "to sign", "signing", "signed"],
    correct: 1
  },
  {
    question: "She is interested __________ digital marketing.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a useful app.",
    options: ["use", "used", "using", "uses"],
    correct: 1
  },
  {
    question: "The children were __________ tired to stay awake.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He was __________ confident before giving the speech.",
    options: ["high", "highly", "height", "higher"],
    correct: 1
  },
  {
    question: "She promised __________ me as soon as she arrived.",
    options: ["call", "to call", "calling", "called"],
    correct: 1
  },
  {
    question: "If they __________ earlier, they would have avoided the problem.",
    options: ["act", "acted", "had acted", "have acted"],
    correct: 2
  },
  {
    question: "The document __________ before it was sent.",
    options: ["was checked", "had been checked", "has checked", "is checking"],
    correct: 1
  },
  {
    question: "This is the third time he __________ the same mistake.",
    options: ["makes", "made", "has made", "had made"],
    correct: 2
  },
  {
    question: "He explained the plan __________ to everyone.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The manager asked the staff __________ earlier.",
    options: ["arrive", "to arrive", "arriving", "arrived"],
    correct: 1
  },
  {
    question: "She was __________ shocked to speak.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The boy __________ phone was lost is crying.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ time to finish the report.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the deadline.",
    options: ["extend", "to extend", "extending", "extended"],
    correct: 2
  },
  {
    question: "She felt __________ after hearing the result.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The train arrived __________ time despite the delay.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more careful during the meeting.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ breaking the agreement.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ attention.",
    options: ["pay", "to pay", "paying", "paid"],
    correct: 0
  },
  {
    question: "She has worked here __________ five years.",
    options: ["since", "for", "during", "from"],
    correct: 1
  },
  {
    question: "He didn’t attend the meeting __________ he was sick.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The task must be __________ today.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This approach is __________ more efficient than the old one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ the proposal again.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "She is interested __________ software development.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a difficult decision.",
    options: ["make", "made", "making", "makes"],
    correct: 1
  },
  {
    question: "The children were __________ tired to continue the game.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed late __________ he wanted to finish the work.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He was __________ pleased with the final outcome.",
    options: ["extreme", "extremely", "extremity", "extremes"],
    correct: 1
  },
  {
    question: "She agreed __________ the meeting earlier.",
    options: ["hold", "to hold", "holding", "held"],
    correct: 1
  },
  {
    question: "If I __________ more time, I would help you.",
    options: ["have", "had", "will have", "am having"],
    correct: 1
  },
  {
    question: "The files __________ before the computer shut down.",
    options: ["were saved", "had been saved", "have saved", "are saving"],
    correct: 1
  },
  {
    question: "This is the fourth time she __________ this exam.",
    options: ["takes", "took", "has taken", "had taken"],
    correct: 2
  },
  {
    question: "He explained the process __________ step by step.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The manager asked the staff __________ the report quickly.",
    options: ["finish", "to finish", "finishing", "finished"],
    correct: 1
  },
  {
    question: "She was __________ tired to go out.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The woman __________ son won the prize was very happy.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ money to buy the ticket.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ a different solution.",
    options: ["try", "to try", "trying", "tried"],
    correct: 2
  },
  {
    question: "She felt __________ after hearing the announcement.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The plane arrived __________ time despite the delay.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more confident during the interview.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ copying the answers.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ silent.",
    options: ["be", "to be", "being", "been"],
    correct: 0
  },
  {
    question: "She has worked here __________ she graduated.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t go out __________ it was raining heavily.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The project must be __________ before Monday.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This solution is __________ better than the previous one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ any further explanation.",
    options: ["give", "to give", "giving", "gave"],
    correct: 1
  },
  {
    question: "She is interested __________ business management.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a useful workshop.",
    options: ["attend", "attended", "attending", "attends"],
    correct: 1
  },
  {
    question: "The children were __________ tired to stay awake.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed calm __________ everyone else was worried.",
    options: ["because", "although", "however", "so"],
    correct: 1
  }
],
  exam6: [
  {
    question: "He was __________ amazed by the performance.",
    options: ["extreme", "extremely", "extremity", "extremes"],
    correct: 1
  },
  {
    question: "She decided __________ a short vacation.",
    options: ["take", "to take", "taking", "took"],
    correct: 1
  },
  {
    question: "If we __________ earlier, we wouldn’t be late now.",
    options: ["leave", "left", "had left", "have left"],
    correct: 2
  },
  {
    question: "The report __________ before the meeting began.",
    options: ["was finished", "had been finished", "has finished", "is finishing"],
    correct: 1
  },
  {
    question: "This is the first time he __________ such success.",
    options: ["achieves", "achieved", "has achieved", "had achieved"],
    correct: 2
  },
  {
    question: "He spoke __________ during the presentation.",
    options: ["confident", "confidently", "confidence", "confide"],
    correct: 1
  },
  {
    question: "The manager asked the team __________ focused.",
    options: ["stay", "to stay", "staying", "stayed"],
    correct: 1
  },
  {
    question: "She was __________ tired to continue studying.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The boy __________ bag was lost started crying.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ confidence to speak.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the issue later.",
    options: ["discuss", "to discuss", "discussing", "discussed"],
    correct: 2
  },
  {
    question: "She felt __________ after completing the task.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The train arrived __________ time despite delays.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more careful with my choices.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ violating the rules.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ quietly.",
    options: ["sit", "to sit", "sitting", "sat"],
    correct: 0
  },
  {
    question: "She has worked here __________ she finished college.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t attend the class __________ he was sick.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The assignment must be __________ by tomorrow.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This method is __________ more reliable than the old one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ any responsibility.",
    options: ["take", "to take", "taking", "took"],
    correct: 1
  },
  {
    question: "She is interested __________ machine learning.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a useful lecture.",
    options: ["attend", "attended", "attending", "attends"],
    correct: 1
  },
  {
    question: "The children were __________ tired to continue.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed home __________ the weather was bad.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He was __________ satisfied with his progress.",
    options: ["complete", "completely", "completion", "completeness"],
    correct: 1
  },
  {
    question: "She agreed __________ the plan after discussion.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "If they __________ earlier, they would be on time now.",
    options: ["leave", "left", "had left", "have left"],
    correct: 2
  },
  {
    question: "The system __________ before the error was discovered.",
    options: ["was updated", "had been updated", "has updated", "is updating"],
    correct: 1
  },
  {
    question: "This is the second time she __________ the instructions.",
    options: ["ignores", "ignored", "has ignored", "had ignored"],
    correct: 2
  },
  {
    question: "He explained the concept __________ with examples.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The supervisor asked the team __________ more carefully.",
    options: ["work", "to work", "working", "worked"],
    correct: 1
  },
  {
    question: "She was __________ busy to answer the call.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The woman __________ keys were missing reported it.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ data to complete the task.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ a new approach.",
    options: ["try", "to try", "trying", "tried"],
    correct: 2
  },
  {
    question: "She felt __________ after resolving the issue.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The meeting started __________ time as scheduled.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ the guidelines more carefully.",
    options: ["read", "have read", "had read", "am reading"],
    correct: 2
  },
  {
    question: "He was accused __________ sharing confidential data.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ attention.",
    options: ["pay", "to pay", "paying", "paid"],
    correct: 0
  },
  {
    question: "She has worked here __________ she moved abroad.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t respond __________ he was in a meeting.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The task must be __________ before submission.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This option is __________ more suitable than the others.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ the request politely.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "She is interested __________ cloud computing.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such clear instructions.",
    options: ["receive", "received", "receiving", "receives"],
    correct: 1
  },
  {
    question: "The children were __________ tired to continue studying.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed late __________ he wanted to help.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He was __________ confident after the training.",
    options: ["more", "much", "very", "most"],
    correct: 2
  },
  {
    question: "She promised __________ the task on time.",
    options: ["finish", "to finish", "finishing", "finished"],
    correct: 1
  },
  {
    question: "If I __________ the answer, I would tell you.",
    options: ["know", "knew", "have known", "had known"],
    correct: 1
  },
  {
    question: "The report __________ before the deadline.",
    options: ["was submitted", "had been submitted", "has submitted", "is submitting"],
    correct: 1
  },
  {
    question: "This is the third time she __________ late this week.",
    options: ["is", "was", "has been", "had been"],
    correct: 2
  },
  {
    question: "He explained the rules __________ to everyone.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The teacher asked the students __________ their books.",
    options: ["open", "to open", "opening", "opened"],
    correct: 1
  },
  {
    question: "She was __________ tired to walk any further.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The man __________ car was damaged called the police.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ information to decide.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the plan again.",
    options: ["review", "to review", "reviewing", "reviewed"],
    correct: 2
  },
  {
    question: "She felt __________ after hearing the good news.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The meeting started __________ time.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more careful yesterday.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ cheating in the exam.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the class __________ silent.",
    options: ["be", "to be", "being", "been"],
    correct: 0
  },
  {
    question: "She has lived here __________ ten years.",
    options: ["since", "for", "during", "from"],
    correct: 1
  },
  {
    question: "He didn’t attend the meeting __________ he was ill.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The work must be __________ today.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This solution is __________ better than the old one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ the offer politely.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "She is interested __________ web development.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a helpful guide.",
    options: ["read", "reads", "reading", "readed"],
    correct: 0
  },
  {
    question: "The children were __________ tired to continue playing.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
    question: "He stayed inside __________ it was raining.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "He was __________ proud of his team’s success.",
    options: ["deep", "deeply", "depth", "deepen"],
    correct: 1
  },
  {
    question: "She decided __________ the problem calmly.",
    options: ["solve", "to solve", "solving", "solved"],
    correct: 1
  },
  {
    question: "If he __________ harder, he would achieve better results.",
    options: ["works", "worked", "will work", "has worked"],
    correct: 1
  },
  {
    question: "The system __________ before the issue was noticed.",
    options: ["was checked", "had been checked", "has checked", "is checking"],
    correct: 1
  },
  {
    question: "This is the first time she __________ such responsibility.",
    options: ["takes", "took", "has taken", "had taken"],
    correct: 2
  },
  {
    question: "He explained the answer __________ to the class.",
    options: ["clear", "clearly", "clearness", "cleared"],
    correct: 1
  },
  {
    question: "The teacher asked us __________ the instructions carefully.",
    options: ["follow", "to follow", "following", "followed"],
    correct: 1
  },
  {
    question: "She was __________ tired to focus on the lesson.",
    options: ["very", "so", "too", "such"],
    correct: 2
  },
  {
    question: "The man __________ opinion mattered led the discussion.",
    options: ["who", "which", "whose", "whom"],
    correct: 2
  },
  {
    question: "I didn’t have __________ time to review the answers.",
    options: ["many", "much", "enough", "too"],
    correct: 2
  },
  {
    question: "He suggested __________ the schedule again.",
    options: ["change", "to change", "changing", "changed"],
    correct: 2
  },
  {
    question: "She felt __________ after solving the problem.",
    options: ["relief", "relieved", "relieving", "relieves"],
    correct: 1
  },
  {
    question: "The lecture started __________ time as planned.",
    options: ["in", "on", "at", "by"],
    correct: 1
  },
  {
    question: "I wish I __________ more confident during the presentation.",
    options: ["am", "was", "were", "had been"],
    correct: 3
  },
  {
    question: "He was accused __________ sharing false information.",
    options: ["for", "with", "of", "about"],
    correct: 2
  },
  {
    question: "The teacher made the students __________ quietly.",
    options: ["work", "to work", "working", "worked"],
    correct: 0
  },
  {
    question: "She has worked here __________ she graduated.",
    options: ["since", "for", "during", "from"],
    correct: 0
  },
  {
    question: "He didn’t answer the question __________ he was unsure.",
    options: ["because", "although", "however", "so"],
    correct: 0
  },
  {
    question: "The task must be __________ before the end of the day.",
    options: ["finish", "finishing", "finished", "finishes"],
    correct: 2
  },
  {
    question: "This method is __________ more accurate than the old one.",
    options: ["much", "more", "most", "very"],
    correct: 0
  },
  {
    question: "He refused __________ the suggestion politely.",
    options: ["accept", "to accept", "accepting", "accepted"],
    correct: 1
  },
  {
    question: "She is interested __________ artificial intelligence research.",
    options: ["on", "in", "at", "for"],
    correct: 1
  },
  {
    question: "I have never __________ such a detailed explanation.",
    options: ["hear", "heard", "hearing", "hears"],
    correct: 1
  },
  {
    question: "The children were __________ tired to stay awake.",
    options: ["very", "too", "so", "such"],
    correct: 1
  },
  {
  question: "He stayed calm ______ the situation.",
  options: ["because", "although", "however", "so"],
  correct: 1
  }
  ]
};