/* Life in the UK – 5-day reading course.
 * Written as original study notes that follow the chapters of the official handbook
 * "Life in the United Kingdom: A Guide for New Residents" (3rd edition).
 * Each section: id, title, body (HTML), facts (key facts to memorise).
 */
export const DAYS = [
  {
    day: 1,
    title: "Values, Principles & What is the UK",
    subtitle: "The test itself, British values, the four nations, symbols and landmarks",
    minutes: 60,
    sections: [
      {
        id: "d1-test",
        title: "About the test",
        body: `
<p>The Life in the UK test is one of the requirements for <strong>settlement (Indefinite Leave to Remain)</strong> and for <strong>British citizenship</strong>. You must also show English language ability at <strong>B1 level</strong> or above (unless exempt).</p>
<p>The test is taken on a computer at an approved test centre and is booked online. Questions are drawn only from the official handbook.</p>
<ul>
<li><strong>24 questions</strong> in <strong>45 minutes</strong>.</li>
<li>Pass mark is <strong>75%</strong> – at least <strong>18 correct</strong>.</li>
<li>Question styles: choose one answer, choose <em>two</em> answers, true/false, and "which statement is correct".</li>
<li>You can retake it if you fail, but you must wait at least 7 days and pay again.</li>
</ul>
<p>This course aims higher than the pass mark: you are trained until you consistently score <strong>24/24</strong> on mock exams.</p>`,
        facts: [
          "24 questions, 45 minutes, pass mark 75% (18/24)",
          "Needed for settlement (ILR) and for citizenship",
          "English language requirement is B1 level",
          "Questions are based only on the official handbook"
        ]
      },
      {
        id: "d1-values",
        title: "Values and principles of the UK",
        body: `
<p>British society is founded on <strong>fundamental principles</strong>:</p>
<ul>
<li>Democracy</li>
<li>The rule of law</li>
<li>Individual liberty</li>
<li>Tolerance of those with different faiths and beliefs</li>
<li>Participation in community life</li>
</ul>
<p>New citizens make an <strong>oath (or affirmation) of allegiance</strong> to the monarch and a <strong>pledge</strong> to respect the rights and freedoms of the UK, uphold its democratic values, observe its laws and fulfil their duties as a citizen.</p>
<h4>Responsibilities of everyone living in the UK</h4>
<ul>
<li>Respect and obey the law</li>
<li>Respect the rights of others, including their right to their own opinions</li>
<li>Treat others with fairness</li>
<li>Look after yourself and your family</li>
<li>Look after the area in which you live and the environment</li>
</ul>
<h4>Freedoms the UK offers in return</h4>
<ul>
<li>Freedom of belief and religion</li>
<li>Freedom of speech</li>
<li>Freedom from unfair discrimination</li>
<li>A right to a fair trial</li>
<li>A right to join in the election of a government</li>
</ul>`,
        facts: [
          "5 principles: democracy, rule of law, individual liberty, tolerance of other faiths/beliefs, participation in community life",
          "Citizenship ceremony: oath or affirmation of allegiance + a pledge",
          "Responsibilities: obey law, respect others' rights, treat others fairly, look after self & family, look after area & environment",
          "Freedoms: belief & religion, speech, freedom from unfair discrimination, fair trial, voting"
        ]
      },
      {
        id: "d1-uk",
        title: "What is the UK?",
        body: `
<p>The <strong>United Kingdom</strong> is made up of <strong>England, Scotland, Wales and Northern Ireland</strong>. The rest of Ireland is an independent country.</p>
<p><strong>Great Britain</strong> means England, Scotland and Wales only (not Northern Ireland). The <strong>British Isles</strong> is the geographical name for the islands including Ireland.</p>
<p>The <strong>Channel Islands</strong> and the <strong>Isle of Man</strong> are <strong>Crown dependencies</strong> – they are closely linked to the UK but are <em>not</em> part of it and have their own governments.</p>
<p>There are also <strong>British overseas territories</strong> such as St Helena and the Falkland Islands. They are linked to the UK but are not part of it.</p>
<p>The UK is governed by the Parliament at Westminster in London. Scotland, Wales and Northern Ireland also have devolved parliaments/assemblies with powers in some areas.</p>
<table class="mini">
<tr><th>Nation</th><th>Capital</th></tr>
<tr><td>England (and the UK)</td><td>London</td></tr>
<tr><td>Scotland</td><td>Edinburgh</td></tr>
<tr><td>Wales</td><td>Cardiff</td></tr>
<tr><td>Northern Ireland</td><td>Belfast</td></tr>
</table>`,
        facts: [
          "UK = England, Scotland, Wales, Northern Ireland",
          "Great Britain = England, Scotland, Wales",
          "Channel Islands & Isle of Man = Crown dependencies, NOT part of the UK",
          "Capitals: London, Edinburgh, Cardiff, Belfast"
        ]
      },
      {
        id: "d1-symbols",
        title: "Flags, patron saints and currency",
        body: `
<p>The <strong>Union Flag</strong> ("Union Jack") combines three crosses:</p>
<ul>
<li><strong>St George</strong> (England) – red cross on a white background</li>
<li><strong>St Andrew</strong> (Scotland) – diagonal white cross on a blue background</li>
<li><strong>St Patrick</strong> (Ireland) – diagonal red cross on a white background</li>
</ul>
<p>The Welsh dragon does <strong>not</strong> appear on the Union Flag because Wales was already united with England when the first Union Flag was created in 1606. The Union Flag took its current form in <strong>1801</strong> when Ireland was united with Great Britain.</p>
<table class="mini">
<tr><th>Patron saint</th><th>Nation</th><th>Day</th></tr>
<tr><td>St David</td><td>Wales</td><td>1 March</td></tr>
<tr><td>St Patrick</td><td>Northern Ireland</td><td>17 March</td></tr>
<tr><td>St George</td><td>England</td><td>23 April</td></tr>
<tr><td>St Andrew</td><td>Scotland</td><td>30 November</td></tr>
</table>
<p>Only <strong>Scotland and Northern Ireland</strong> have their patron saint's day as an official public holiday.</p>
<p>The currency is the <strong>pound sterling (£)</strong>. Coins: 1p, 2p, 5p, 10p, 20p, 50p, £1 and £2. Notes: £5, £10, £20, £50. Northern Ireland and Scotland have their own banknotes, which are valid everywhere in the UK.</p>`,
        facts: [
          "Union Flag = crosses of St George, St Andrew and St Patrick (no Welsh dragon)",
          "St David 1 Mar (Wales), St Patrick 17 Mar (NI), St George 23 Apr (England), St Andrew 30 Nov (Scotland)",
          "Only Scotland and NI have patron saint's day as a public holiday",
          "Union Flag current form dates from 1801",
          "Scottish and NI banknotes are valid everywhere in the UK"
        ]
      },
      {
        id: "d1-people",
        title: "Population, languages and diversity",
        body: `
<p>The UK population has grown steadily and is now well over 60 million. Population is very unevenly spread: roughly <strong>84% live in England</strong>, about 8% in Scotland, 5% in Wales and less than 3% in Northern Ireland.</p>
<p>People are living longer than ever before, and the number of people aged 85 and over is at a record level.</p>
<p>English is spoken with many regional accents and dialects. Other languages include:</p>
<ul>
<li><strong>Welsh</strong> – widely spoken in Wales and taught in schools</li>
<li><strong>Gaelic</strong> – spoken in parts of the Highlands and Islands of Scotland</li>
<li><strong>Irish Gaelic</strong> – spoken by some people in Northern Ireland</li>
</ul>
<p>The UK is a diverse society. Equal rights apply to men and women; women make up about half of the workforce and it is illegal to discriminate against women or pay them less for the same job.</p>`,
        facts: [
          "About 84% of the UK population lives in England",
          "Welsh (Wales), Gaelic (Scotland), Irish Gaelic (NI)",
          "Women make up about half of the workforce; equal pay is the law"
        ]
      },
      {
        id: "d1-landmarks",
        title: "Famous landmarks",
        body: `
<ul>
<li><strong>Big Ben</strong> – the nickname for the great bell of the clock at the Houses of Parliament. The clock tower was renamed <strong>Elizabeth Tower</strong> in 2012 for the Queen's Diamond Jubilee.</li>
<li><strong>The Eden Project</strong> – in <strong>Cornwall</strong>; giant greenhouses housing plants from around the world; also a charity running environmental education.</li>
<li><strong>Edinburgh Castle</strong> – a dominant feature of Edinburgh's skyline; managed by Historic Scotland.</li>
<li><strong>The Giant's Causeway</strong> – on the north-east coast of <strong>Northern Ireland</strong>; about 40,000 interlocking basalt columns formed by a volcanic eruption around 50–60 million years ago.</li>
<li><strong>Loch Lomond and the Trossachs National Park</strong> – Scotland; Loch Lomond is the largest expanse of fresh water in mainland Britain.</li>
<li><strong>The London Eye</strong> – a giant observation wheel on the South Bank of the Thames, built as part of the millennium celebrations.</li>
<li><strong>Snowdonia</strong> – national park in North Wales; its best-known landmark is <strong>Snowdon</strong>, the highest mountain in Wales.</li>
<li><strong>The Tower of London</strong> – first built by William the Conqueror after 1066; home of the <strong>Crown Jewels</strong>; guarded by the <strong>Yeoman Warders</strong> ("Beefeaters").</li>
<li><strong>The Lake District</strong> – England's largest national park; <strong>Windermere</strong> is the largest lake in England. Associated with the poet William Wordsworth.</li>
<li><strong>Ben Nevis</strong> – in Scotland; the highest mountain in the UK.</li>
</ul>`,
        facts: [
          "Big Ben = the bell; tower renamed Elizabeth Tower in 2012",
          "Eden Project = Cornwall",
          "Giant's Causeway = Northern Ireland (basalt columns)",
          "Loch Lomond = largest expanse of fresh water in mainland Britain",
          "Snowdon = highest mountain in Wales; Ben Nevis = highest in UK",
          "Tower of London = Crown Jewels + Yeoman Warders (Beefeaters)",
          "Lake District = England's largest national park; Windermere largest lake in England"
        ]
      }
    ]
  },

  {
    day: 2,
    title: "History I: Early Britain to 1688",
    subtitle: "Stone Age, Romans, Anglo-Saxons, Vikings, Normans, Middle Ages, Tudors and Stuarts",
    minutes: 75,
    sections: [
      {
        id: "d2-early",
        title: "Early Britain",
        body: `
<p>The first people to live in Britain were <strong>hunter-gatherers</strong> in the Stone Age. Britain was connected to the continent by a land bridge; it became separated about <strong>10,000 years ago</strong>.</p>
<p>The first <strong>farmers</strong> arrived about <strong>6,000 years ago</strong>, probably from south-east Europe. They built houses, tombs and monuments.</p>
<ul>
<li><strong>Stonehenge</strong> in <strong>Wiltshire</strong> – a famous monument, probably a special gathering place for seasonal ceremonies.</li>
<li><strong>Skara Brae</strong> on <strong>Orkney</strong> (off the north coast of Scotland) – the best-preserved prehistoric village in northern Europe.</li>
</ul>
<p>The <strong>Bronze Age</strong> began around 4,000 years ago: people worked in bronze and gold and buried their dead in <strong>round barrows</strong>.</p>
<p>In the <strong>Iron Age</strong> people built <strong>hill forts</strong> – an impressive one is <strong>Maiden Castle in Dorset</strong>. Iron Age people spoke a language from the Celtic family. The <strong>first coins to be minted in Britain</strong> date from the Iron Age.</p>`,
        facts: [
          "Britain became an island about 10,000 years ago",
          "First farmers arrived about 6,000 years ago",
          "Stonehenge = Wiltshire; Skara Brae = Orkney",
          "Bronze Age: round barrows. Iron Age: hill forts (Maiden Castle, Dorset), first coins minted in Britain"
        ]
      },
      {
        id: "d2-romans",
        title: "The Romans",
        body: `
<p><strong>Julius Caesar</strong> led an invasion in <strong>55 BC</strong> but it was unsuccessful. In <strong>AD 43</strong> Emperor <strong>Claudius</strong> led a successful invasion.</p>
<p><strong>Boudicca</strong>, queen of the <strong>Iceni</strong> in what is now eastern England (Norfolk), fought against the Romans. Her statue stands on <strong>Westminster Bridge</strong> in London.</p>
<p>The Romans never conquered Scotland. Emperor <strong>Hadrian</strong> built <strong>Hadrian's Wall</strong> in the north of England to keep out the Picts (ancestors of the Scottish people). Parts of it, including forts at Housesteads and Vindolanda, can still be seen and it is a UNESCO World Heritage Site.</p>
<p>The Romans stayed for about <strong>400 years</strong> and left in <strong>AD 410</strong> to defend other parts of their empire. They built roads and public buildings, created a structure of law, and introduced new plants and animals. The first Christian communities in Britain appeared during the 3rd and 4th centuries.</p>`,
        facts: [
          "55 BC Julius Caesar – unsuccessful; AD 43 Emperor Claudius – successful",
          "Boudicca – queen of the Iceni; statue on Westminster Bridge",
          "Hadrian's Wall – kept out the Picts; Romans never conquered Scotland",
          "Romans left AD 410 after about 400 years"
        ]
      },
      {
        id: "d2-saxons",
        title: "Anglo-Saxons and Vikings",
        body: `
<p>After the Romans left, Britain was invaded by tribes from northern Europe: the <strong>Jutes, Angles and Saxons</strong>. By about AD 600 Anglo-Saxon kingdoms were established. Their languages are the basis of modern English.</p>
<p>Parts of the west of Britain – much of Wales – and Scotland remained free of Anglo-Saxon rule.</p>
<p><strong>Sutton Hoo</strong> in <strong>Suffolk</strong> is the burial place of an Anglo-Saxon king, buried with treasure and armour in a ship.</p>
<p>The Anglo-Saxons were originally not Christian. Missionaries came to spread Christianity:</p>
<ul>
<li><strong>St Patrick</strong> – patron saint of Ireland</li>
<li><strong>St Columba</strong> – founded a monastery on the island of <strong>Iona</strong> (off the coast of Scotland)</li>
<li><strong>St Augustine</strong> – led missionaries from Rome; became the <strong>first Archbishop of Canterbury</strong></li>
</ul>
<p>The <strong>Vikings</strong> came from <strong>Denmark and Norway</strong>, first visiting in <strong>AD 789</strong> to raid coastal towns. <strong>King Alfred the Great</strong> united the Anglo-Saxon kingdoms and defeated the Vikings. Many Vikings stayed in the east and north of England in an area known as the <strong>Danelaw</strong>. A Danish king, <strong>Cnut</strong> (Canute), later ruled England.</p>
<p>In the north, the threat of Viking attack helped unite the people under one king, <strong>Kenneth MacAlpin</strong>; the kingdom became known as <strong>Alba</strong>.</p>`,
        facts: [
          "Anglo-Saxons = Jutes, Angles, Saxons",
          "Sutton Hoo (Suffolk) = Anglo-Saxon king's ship burial",
          "St Columba = Iona; St Augustine = first Archbishop of Canterbury",
          "Vikings from Denmark & Norway, first came AD 789",
          "Alfred the Great defeated the Vikings; Danelaw in east & north England",
          "Kenneth MacAlpin united the Scots/Picts (Alba)"
        ]
      },
      {
        id: "d2-normans",
        title: "The Norman Conquest (1066)",
        body: `
<p>In <strong>1066</strong> <strong>William, Duke of Normandy</strong> (in northern France), invaded England and defeated the English king <strong>Harold</strong> at the <strong>Battle of Hastings</strong>. Harold was killed. William became known as <strong>William the Conqueror</strong>.</p>
<p>The battle is commemorated in the <strong>Bayeux Tapestry</strong>, a great embroidery which can still be seen in France.</p>
<p>The Norman Conquest was the <strong>last successful foreign invasion of England</strong>. It brought great changes to government and social structures. Norman French influenced the language of the ruling class.</p>
<p>The Normans used a system of land ownership known as <strong>feudalism</strong>. William sent people all over England to draw up lists of all the towns and villages, who lived there, who owned the land and what animals they owned – this was the <strong>Domesday Book</strong>, which still exists today.</p>`,
        facts: [
          "1066 Battle of Hastings – William of Normandy defeated King Harold",
          "Bayeux Tapestry commemorates the battle",
          "Last successful foreign invasion of England",
          "Domesday Book = record of towns, people, land and animals"
        ]
      },
      {
        id: "d2-middle",
        title: "The Middle Ages",
        body: `
<p><strong>Wars:</strong> King <strong>Edward I</strong> of England annexed Wales; the <strong>Statute of Rhuddlan (1284)</strong> brought Wales under English rule and he built castles such as <strong>Conwy and Caernarvon</strong>. The English failed to conquer Scotland: in <strong>1314</strong> the Scots, led by <strong>Robert the Bruce</strong>, defeated the English at the <strong>Battle of Bannockburn</strong>. In Ireland the English controlled only an area around Dublin known as <strong>the Pale</strong>.</p>
<p>Knights took part in the <strong>Crusades</strong>. England fought the <strong>Hundred Years War</strong> with France (it actually lasted 116 years). One famous battle was <strong>Agincourt (1415)</strong>, where King <strong>Henry V</strong> defeated a much larger French army.</p>
<p><strong>The Black Death (1348)</strong> – a plague that killed about <strong>one third</strong> of the population of England. The shortage of workers led to higher wages and the growth of a new class of land owners, the <strong>gentry</strong>.</p>
<p><strong>Legal and political changes:</strong> In <strong>1215</strong> King <strong>John</strong> was forced by his noblemen to agree to the <strong>Magna Carta</strong> ("Great Charter"), which established that even the king was subject to the law and protected the rights of the nobility. Parliament began to develop, with the <strong>House of Lords</strong> (nobility and senior churchmen) and the <strong>House of Commons</strong> (knights and wealthy people from towns). Judges developed "<strong>common law</strong>" in England through precedent and tradition; Scotland's legal system developed differently, being codified.</p>
<p><strong>A distinct identity:</strong> English gradually became the language of the people and of the court (Middle English). <strong>Geoffrey Chaucer</strong> wrote <em>The Canterbury Tales</em>, a collection of stories about pilgrims travelling to Canterbury. <strong>William Caxton</strong> was the first person in England to print books using a printing press. In Scotland, John Barbour wrote <em>The Bruce</em> about Bannockburn.</p>
<p><strong>The Wars of the Roses (1455)</strong> – a civil war between the <strong>House of Lancaster</strong> (symbol: <strong>red rose</strong>) and the <strong>House of York</strong> (symbol: <strong>white rose</strong>). It ended with the <strong>Battle of Bosworth Field (1485)</strong>, where Henry Tudor (Lancaster) defeated King Richard III. Henry VII married Elizabeth of York, and the <strong>Tudor rose</strong> (red and white) symbolised the union of the two families.</p>`,
        facts: [
          "1215 Magna Carta – King John; the king is subject to the law",
          "1284 Statute of Rhuddlan – Edward I annexes Wales",
          "1314 Bannockburn – Robert the Bruce defeats the English",
          "1348 Black Death – one third of England's population died",
          "1415 Agincourt – Henry V; Hundred Years War lasted 116 years",
          "Chaucer – The Canterbury Tales; Caxton – first printing press in England",
          "1455 Wars of the Roses: Lancaster (red) vs York (white); ended 1485 Bosworth Field → Tudors"
        ]
      },
      {
        id: "d2-tudors",
        title: "The Tudors",
        body: `
<p><strong>Henry VII</strong> strengthened central administration and the royal finances. His son <strong>Henry VIII</strong> is famous for breaking away from the Church of Rome and for marrying <strong>six times</strong>:</p>
<ol>
<li><strong>Catherine of Aragon</strong> – Spanish princess; marriage annulled when she gave him no surviving son</li>
<li><strong>Anne Boleyn</strong> – English; mother of Elizabeth I; executed at the Tower of London</li>
<li><strong>Jane Seymour</strong> – gave Henry his only son, Edward; died shortly after the birth</li>
<li><strong>Anne of Cleves</strong> – German princess; married and divorced soon after</li>
<li><strong>Catherine Howard</strong> – cousin of Anne Boleyn; executed</li>
<li><strong>Catherine Parr</strong> – a widow; she outlived Henry</li>
</ol>
<p>To divorce his first wife, Henry needed the Pope's approval; when it was refused he established the <strong>Church of England</strong> with the king as its head. This was part of the <strong>Reformation</strong>, the movement against the authority of the Pope; its followers were called <strong>Protestants</strong>. During Henry's reign Wales became formally united with England by the <strong>Act for the Government of Wales</strong>.</p>
<p><strong>Edward VI</strong> (strongly Protestant) introduced the <em>Book of Common Prayer</em>. <strong>Mary I</strong> ("Bloody Mary") was a devout Catholic and persecuted Protestants.</p>
<p><strong>Elizabeth I</strong> (Henry VIII and Anne Boleyn's daughter) was Protestant and re-established the Church of England. She is remembered for the defeat of the <strong>Spanish Armada in 1588</strong>. English explorers grew in confidence – <strong>Sir Francis Drake</strong>, one of the commanders against the Armada, was one of the founders of England's naval tradition; his ship the <strong>Golden Hind</strong> was one of the first to sail right around the world. English settlers began to colonise the eastern coast of America.</p>
<p>In Scotland, the Scottish Parliament abolished the authority of the Pope (1560) and the Protestant church became Presbyterian. <strong>Mary, Queen of Scots</strong> (a Catholic, Elizabeth's cousin) fled to England, was held prisoner by Elizabeth for 20 years and was eventually executed. Her son <strong>James VI</strong> was brought up as a Protestant.</p>
<p><strong>William Shakespeare</strong> (1564–1616), born in <strong>Stratford-upon-Avon</strong>, wrote plays and poems that are still performed and studied today – e.g. <em>A Midsummer Night's Dream, Hamlet, Macbeth, Romeo and Juliet</em>. Famous lines include "To be or not to be" and "Once more unto the breach". Many regard him as the greatest playwright of all time.</p>`,
        facts: [
          "Henry VIII: six wives – Catherine of Aragon, Anne Boleyn, Jane Seymour, Anne of Cleves, Catherine Howard, Catherine Parr",
          "Henry VIII broke from Rome → Church of England",
          "Jane Seymour gave Henry his only son, Edward",
          "Elizabeth I – Protestant; defeat of the Spanish Armada 1588",
          "Sir Francis Drake – Golden Hind, sailed around the world",
          "Mary, Queen of Scots – Catholic, executed; son James VI Protestant",
          "Shakespeare (1564–1616), born Stratford-upon-Avon"
        ]
      },
      {
        id: "d2-stuarts",
        title: "The Stuarts, Civil War and Glorious Revolution",
        body: `
<p>Elizabeth I never married and had no children. In <strong>1603</strong> her cousin <strong>James VI of Scotland</strong> became <strong>James I of England, Wales and Ireland</strong>. Scotland remained a separate country. During his reign the <strong>King James Bible</strong> (the "Authorised Version") was produced. In Ireland, Protestant settlers from England and Scotland took land in the north (the <strong>plantations</strong>, especially Ulster).</p>
<p><strong>Charles I</strong> believed in the "Divine Right of Kings" and tried to rule without Parliament. War broke out in <strong>1642</strong> – the <strong>English Civil War</strong> – between the king's supporters (<strong>Cavaliers</strong>) and Parliament's supporters (<strong>Roundheads</strong>). Parliament won with its <strong>New Model Army</strong> at the battles of <strong>Marston Moor</strong> and <strong>Naseby</strong>. Charles I was <strong>executed in 1649</strong>.</p>
<p>England became a <strong>republic</strong> called the <strong>Commonwealth</strong>. <strong>Oliver Cromwell</strong> became <strong>Lord Protector</strong>. His campaign in Ireland was brutal. Charles I's son, Charles II, escaped – famously hiding in an <strong>oak tree</strong>. Cromwell died in 1658 and his son Richard was unable to govern.</p>
<p><strong>The Restoration (1660):</strong> Parliament invited <strong>Charles II</strong> back. During his reign came the <strong>Great Plague (1665)</strong> and the <strong>Great Fire of London (1666)</strong>; <strong>Sir Christopher Wren</strong> rebuilt many churches, including <strong>St Paul's Cathedral</strong>. <strong>Samuel Pepys</strong> wrote a famous diary of these events. The <strong>Habeas Corpus Act (1679)</strong> – every prisoner has a right to a court hearing. The <strong>Royal Society</strong> was formed to promote natural knowledge; <strong>Sir Isaac Newton</strong> (Principia Mathematica, 1687) described gravity.</p>
<p><strong>The Glorious Revolution (1688):</strong> Charles II had no legitimate children; his brother <strong>James II</strong> was a Catholic. Protestant nobles invited <strong>William of Orange</strong> (Dutch, married to James's Protestant daughter <strong>Mary</strong>) to invade. James fled to France. There was no fighting in England, hence "Glorious". William and Mary became joint monarchs. James tried to regain the throne in Ireland but was defeated by William at the <strong>Battle of the Boyne (1690)</strong>.</p>
<p>The <strong>Bill of Rights (1689)</strong> confirmed the rights of Parliament and the limits of the king's power; the monarch must be Protestant. Parliament now had to meet every year and new elections were required every three years (later seven). This was the beginning of <strong>constitutional monarchy</strong>. Two main groups formed in Parliament: the <strong>Whigs</strong> and the <strong>Tories</strong> (the modern Conservative Party is still sometimes called the Tories). From <strong>1695</strong> newspapers no longer needed a government licence – the start of a free press.</p>
<p>Many <strong>Huguenots</strong> (French Protestants) came to Britain between 1680 and 1720 to escape religious persecution.</p>`,
        facts: [
          "1603 James VI of Scotland becomes James I of England – King James Bible",
          "1642 Civil War: Cavaliers (king) vs Roundheads (Parliament)",
          "1649 Charles I executed → republic (Commonwealth), Cromwell Lord Protector",
          "1660 Restoration of Charles II; 1665 Great Plague; 1666 Great Fire of London",
          "Wren rebuilt St Paul's; Pepys' diary; Newton – gravity",
          "1679 Habeas Corpus Act",
          "1688 Glorious Revolution – William of Orange; 1689 Bill of Rights; 1690 Battle of the Boyne",
          "Whigs and Tories; free press from 1695; Huguenots 1680–1720"
        ]
      }
    ]
  },

  {
    day: 3,
    title: "History II: 1707 to the Present",
    subtitle: "Union, Empire, Industry, Victorians, two World Wars and modern Britain",
    minutes: 80,
    sections: [
      {
        id: "d3-union",
        title: "Union and the 18th century",
        body: `
<p>The <strong>Act of Union (1707)</strong> (known in Scotland as the Treaty of Union) created the <strong>Kingdom of Great Britain</strong>. Scotland lost its parliament but kept its own <strong>legal and education systems</strong> and <strong>Presbyterian Church</strong>.</p>
<p>Queen Anne had no surviving children. The throne passed to <strong>George I</strong>, a German from Hanover, a Protestant. George I did not speak very good English and relied on his ministers; the most important was <strong>Sir Robert Walpole</strong>, the <strong>first Prime Minister</strong> (1721–1742).</p>
<p>In <strong>1745</strong> <strong>Charles Edward Stuart</strong> ("<strong>Bonnie Prince Charlie</strong>"), grandson of James II, tried to take the throne with support from Highland clansmen. He was defeated at the <strong>Battle of Culloden (1746)</strong>. Later the <strong>Highland Clearances</strong> saw many Scottish landlords destroy small farms ("crofts") to make room for sheep and cattle.</p>
<p><strong>Robert Burns</strong> (1759–1796), "<strong>The Bard</strong>", was a Scottish poet who wrote in Scots, English and a mix. His best-known work is <em>Auld Lang Syne</em>, sung at New Year (Hogmanay).</p>
<p><strong>The Enlightenment</strong> brought new ideas about science, politics and philosophy. Scottish thinkers included <strong>Adam Smith</strong> (economics) and <strong>David Hume</strong> (human nature). <strong>James Watt</strong>'s work on steam power helped the Industrial Revolution. A key Enlightenment principle was that everyone should have the right to their own political and religious beliefs.</p>`,
        facts: [
          "1707 Act of Union → Kingdom of Great Britain; Scotland kept its law, education and church",
          "Sir Robert Walpole – first Prime Minister (1721–1742)",
          "1745 Bonnie Prince Charlie; defeated at Culloden 1746",
          "Robert Burns – Auld Lang Syne",
          "Enlightenment: Adam Smith, David Hume, James Watt"
        ]
      },
      {
        id: "d3-industry",
        title: "The Industrial Revolution, trade and slavery",
        body: `
<p>The <strong>Industrial Revolution</strong> was the rapid development of industry in Britain in the 18th and 19th centuries. Britain was the first country to industrialise on a large scale, powered by coal and steam. The <strong>Bessemer process</strong> for mass-producing steel led to the development of shipbuilding and railways.</p>
<p><strong>Richard Arkwright</strong> developed the carding machine and a horse-driven spinning machine, then used water power; he is remembered for developing efficient and profitable <strong>factories</strong>. Canals were built to link factories to cities and ports.</p>
<p><strong>Sake Dean Mahomet</strong> (born 1759 in Bengal) opened the <strong>Hindoostane Coffee House</strong> in London in 1810 – the <strong>first curry house</strong> in Britain. He and his wife also introduced "shampooing" (Indian head massage) to Britain.</p>
<p>Britain became heavily involved in the <strong>slave trade</strong>. The first formal anti-slavery groups were set up by the <strong>Quakers</strong>. <strong>William Wilberforce</strong>, an evangelical Christian and MP, played an important part in changing the law. In <strong>1807</strong> it became illegal to trade slaves in British ships or from British ports, and in <strong>1833</strong> the <strong>Emancipation Act</strong> abolished slavery throughout the British Empire. Afterwards, about 2 million Indian and Chinese workers were employed to replace freed slaves.</p>
<p>In <strong>1776</strong> 13 American colonies declared independence; Britain recognised it in 1783.</p>
<p>Wars with France: Admiral <strong>Nelson</strong> won the <strong>Battle of Trafalgar (1805)</strong> but was killed. <strong>Nelson's Column</strong> stands in Trafalgar Square, London, and his ship <strong>HMS Victory</strong> is in Portsmouth. In <strong>1815</strong> the <strong>Duke of Wellington</strong> defeated Napoleon at the <strong>Battle of Waterloo</strong>. Wellington ("the Iron Duke") later became Prime Minister.</p>
<p>In <strong>1801</strong> Ireland became unified with England, Scotland and Wales → the <strong>United Kingdom of Great Britain and Ireland</strong> (the cross of St Patrick was added to the flag).</p>`,
        facts: [
          "Bessemer process = mass production of steel",
          "Richard Arkwright = factories / carding machine",
          "Sake Dean Mahomet = first curry house (1810) + shampooing",
          "Quakers set up first anti-slavery groups; William Wilberforce MP",
          "1807 slave trade abolished; 1833 Emancipation Act abolished slavery in the Empire",
          "1805 Trafalgar – Nelson (HMS Victory, Nelson's Column); 1815 Waterloo – Wellington",
          "1801 Act of Union with Ireland"
        ]
      },
      {
        id: "d3-victoria",
        title: "The Victorian age",
        body: `
<p><strong>Queen Victoria</strong> became queen in <strong>1837</strong> aged 18 and reigned until <strong>1901</strong> – almost 64 years. During her reign the <strong>British Empire</strong> grew to cover all of India, Australia and large parts of Africa – the largest empire the world has seen, with a population of over <strong>400 million</strong>.</p>
<p><strong>Trade and industry:</strong> The Corn Laws were repealed in <strong>1846</strong> (free trade). The <strong>Factory Act (1847)</strong> limited women's and children's working day to <strong>10 hours</strong>. <strong>Isambard Kingdom Brunel</strong> was a great engineer – he built the <strong>Great Western Railway</strong>, tunnels, bridges and ships. The <strong>Great Exhibition (1851)</strong> was held in the <strong>Crystal Palace</strong> in Hyde Park.</p>
<p><strong>Florence Nightingale</strong> (1820–1910) nursed soldiers in the <strong>Crimean War</strong> (1853–1856). In 1860 she founded the <strong>Nightingale Training School for nurses</strong> at St Thomas' Hospital in London. She is regarded as the founder of modern nursing.</p>
<p><strong>Ireland:</strong> The potato crop failed in the 1840s causing a <strong>famine</strong>; over a million people died and 1.5 million emigrated. Many Irish people campaigned for "<strong>Home Rule</strong>".</p>
<p><strong>The right to vote:</strong> The <strong>Reform Act 1832</strong> greatly increased the number of voters and abolished many "rotten boroughs". The <strong>Chartists</strong> campaigned for reform. Women: before 1870 a married woman's property belonged to her husband; acts in 1870 and 1882 gave wives the right to keep their own earnings and property. <strong>Emmeline Pankhurst</strong> (born Manchester, 1858) set up the Women's Franchise League and the <strong>suffragettes</strong>. Women over 30 got the vote in <strong>1918</strong>; at <strong>21</strong>, the same age as men, in <strong>1928</strong>.</p>
<p><strong>Rudyard Kipling</strong> (born in India, 1865) wrote <em>Just So Stories</em>, <em>The Jungle Book</em> and the poem <em>If</em>. He won the <strong>Nobel Prize in Literature in 1907</strong>.</p>
<p>The <strong>Boer War (1899–1902)</strong> was fought in South Africa.</p>`,
        facts: [
          "Victoria reigned 1837–1901 (almost 64 years); Empire population over 400 million",
          "1832 Reform Act; 1846 Corn Laws repealed; 1847 Factory Act – 10-hour day for women & children",
          "Brunel – Great Western Railway; 1851 Great Exhibition – Crystal Palace, Hyde Park",
          "Florence Nightingale – Crimean War; nursing school 1860 at St Thomas' Hospital",
          "Emmeline Pankhurst – suffragettes; women 30+ vote 1918; equal at 21 in 1928",
          "Kipling – Jungle Book, 'If'; Nobel Prize 1907"
        ]
      },
      {
        id: "d3-ww1",
        title: "The First World War and the inter-war years",
        body: `
<p>The <strong>First World War</strong> started in <strong>1914</strong>, triggered by the assassination of <strong>Archduke Franz Ferdinand</strong> of Austria. The <strong>Allied Powers</strong> included the UK, France, Russia, Japan, Belgium, Serbia (and later Greece, Italy, Romania and the USA). They fought the <strong>Central Powers</strong>: Germany, the Austro-Hungarian Empire, the Ottoman Empire and Bulgaria.</p>
<p>The <strong>Battle of the Somme</strong> (July 1916) – the British suffered about <strong>60,000 casualties on the first day</strong>. The war ended at <strong>11.00 am on 11 November 1918</strong> with victory for Britain and its allies.</p>
<p><strong>Ireland:</strong> An uprising (the Easter Rising) took place in Dublin in 1916. In <strong>1921</strong> a peace treaty was signed and in <strong>1922</strong> Ireland became two countries: the six counties in the north stayed part of the UK as <strong>Northern Ireland</strong>, and the rest became the Irish Free State, which became a republic in <strong>1949</strong>.</p>
<p><strong>The inter-war period:</strong> In the 1930s there was the <strong>Great Depression</strong> with mass unemployment, but new industries grew too. The <strong>BBC</strong> started radio broadcasts in 1922 and began the world's first regular television service in 1936. <strong>John Logie Baird</strong> (Scottish) developed television in the 1920s.</p>`,
        facts: [
          "WW1 1914–1918, triggered by assassination of Archduke Franz Ferdinand",
          "Battle of the Somme 1916 – 60,000 British casualties on first day",
          "War ended 11 am, 11 November 1918",
          "1922 Ireland divided – Northern Ireland stays in UK; Irish Free State → republic 1949",
          "John Logie Baird – television; BBC first regular TV service 1936"
        ]
      },
      {
        id: "d3-ww2",
        title: "The Second World War",
        body: `
<p><strong>Adolf Hitler</strong> came to power in Germany in 1933. When Germany invaded <strong>Poland in 1939</strong>, Britain and France declared war. The Axis powers were Germany, Italy and Japan.</p>
<p><strong>Winston Churchill</strong> (1874–1965) became Prime Minister in <strong>1940</strong>. He was a soldier, journalist and Conservative MP. He refused to surrender and was a great inspiration. His famous speeches include:</p>
<ul>
<li>"We shall fight on the beaches…" (after Dunkirk)</li>
<li>"Never in the field of human conflict was so much owed by so many to so few" (Battle of Britain)</li>
<li>"I have nothing to offer but blood, toil, tears and sweat" (first speech as PM)</li>
</ul>
<p>After the war Churchill lost the <strong>1945</strong> general election but became PM again in 1951. He received a state funeral in 1965, and in 2002 was voted the greatest Briton of all time.</p>
<p><strong>Dunkirk (1940):</strong> Many civilian volunteers in small boats helped rescue more than 300,000 men from the beaches of Dunkirk – "the <strong>Dunkirk spirit</strong>".</p>
<p><strong>The Battle of Britain (summer 1940):</strong> The <strong>RAF</strong>, using <strong>Spitfire and Hurricane</strong> aircraft, won the battle in the skies. Germany then bombed London and other cities at night – <strong>the Blitz</strong>.</p>
<p>In December 1941 Japan attacked the US at <strong>Pearl Harbor</strong> and the USA entered the war. On <strong>6 June 1944</strong> (<strong>D-Day</strong>) allied forces landed in <strong>Normandy</strong>. Germany surrendered in <strong>May 1945</strong>. The war against Japan ended in August 1945 after the US dropped atomic bombs on Hiroshima and Nagasaki. Scientists led by <strong>Ernest Rutherford</strong> at Cambridge had earlier been the first to "split the atom".</p>
<p><strong>Alan Turing</strong> (1912–1954), a British mathematician, developed the "<strong>Turing machine</strong>" – a theoretical mathematical device important to the development of the computer. His codebreaking work at <strong>Bletchley Park</strong> helped the war effort.</p>
<p><strong>Sir Alexander Fleming</strong> (Scottish) discovered <strong>penicillin in 1928</strong>; it was developed into a usable drug by Howard Florey and Ernst Chain during the war.</p>`,
        facts: [
          "WW2 began 1939 when Germany invaded Poland",
          "Churchill PM 1940; lost 1945 election; PM again 1951; voted greatest Briton 2002",
          "Dunkirk 1940 – 300,000+ rescued by small boats ('Dunkirk spirit')",
          "Battle of Britain 1940 – RAF Spitfires & Hurricanes; then the Blitz",
          "D-Day 6 June 1944 – Normandy; Germany surrendered May 1945",
          "Alan Turing – Turing machine; Fleming – penicillin 1928; Rutherford – split the atom"
        ]
      },
      {
        id: "d3-postwar",
        title: "Britain since 1945",
        body: `
<p><strong>The welfare state:</strong> In 1945 the Labour Party under <strong>Clement Attlee</strong> won the election and nationalised major industries. <strong>Aneurin (Nye) Bevan</strong>, Minister for Health, led the establishment of the <strong>National Health Service (NHS) in 1948</strong> – free healthcare for all at the point of use. The <strong>Beveridge Report (1942)</strong> by <strong>William Beveridge</strong> identified five "<strong>Giant Evils</strong>": Want, Disease, Ignorance, Squalor and Idleness. <strong>R A Butler</strong> oversaw the <strong>Education Act 1944</strong>, which introduced free secondary education in England and Wales.</p>
<p><strong>End of empire:</strong> In <strong>1947</strong> independence was granted to India, Pakistan and Ceylon (Sri Lanka). Other colonies followed in the 1950s and 1960s.</p>
<p><strong>Migration:</strong> After the war workers were needed to help rebuild Britain. People came from the <strong>West Indies</strong> (the <em>Empire Windrush</em> arrived in 1948), India, Pakistan and later Bangladesh. In the 1950s bus companies set up recruitment centres in the West Indies. In the late 1960s and 1970s refugees came from Uganda (Ugandan Asians).</p>
<p><strong>The 1960s</strong> – the "<strong>Swinging Sixties</strong>": fashion, music and social change. Laws were liberalised on divorce and abortion. The <strong>Equal Pay Act 1970</strong> was passed. British inventions included the <strong>Mini</strong> car (designed by <strong>Sir Alec Issigonis</strong>), the <strong>hovercraft</strong> (Christopher Cockerell), the <strong>Harrier jump jet</strong> and <strong>Concorde</strong> (developed with France).</p>
<p><strong>Problems in the 1970s:</strong> strikes and economic difficulty; serious unrest ("<strong>The Troubles</strong>") in Northern Ireland from 1969. The UK joined the <strong>European Economic Community in 1973</strong>.</p>
<p><strong>Margaret Thatcher</strong> became the UK's <strong>first woman Prime Minister</strong> in <strong>1979</strong> and was the longest-serving PM of the 20th century (until 1990). She privatised industries and reformed trade unions. In <strong>1982</strong> Argentina invaded the <strong>Falkland Islands</strong>; a British task force recovered them.</p>
<p><strong>John Major</strong> (PM 1990–1997) helped establish the Northern Ireland peace process. <strong>Tony Blair</strong> (Labour, PM 1997–2007) introduced devolution: the <strong>Scottish Parliament</strong> and <strong>Welsh Assembly</strong> were formed in <strong>1999</strong>. The <strong>Good Friday Agreement (1998)</strong> led to the Northern Ireland Assembly. <strong>Gordon Brown</strong> followed as PM in 2007. In 2010 a <strong>coalition</strong> was formed between the Conservatives (<strong>David Cameron</strong>) and the Liberal Democrats (<strong>Nick Clegg</strong>).</p>
<p><em>Since the handbook was printed:</em> the UK left the European Union on 31 January 2020, and King Charles III succeeded Queen Elizabeth II in September 2022.</p>`,
        facts: [
          "1945 Attlee (Labour); NHS 1948 – Aneurin (Nye) Bevan",
          "Beveridge Report 1942 – five Giant Evils: Want, Disease, Ignorance, Squalor, Idleness",
          "R A Butler – Education Act 1944 (free secondary education)",
          "1947 independence for India, Pakistan, Ceylon",
          "Mini – Alec Issigonis; Hovercraft – Christopher Cockerell; Concorde with France",
          "UK joined the EEC in 1973",
          "Thatcher – first woman PM (1979–1990); Falklands War 1982",
          "Good Friday Agreement 1998; Scottish Parliament & Welsh Assembly 1999",
          "2010 coalition – Cameron & Clegg"
        ]
      },
      {
        id: "d3-inventions",
        title: "Great British inventions of the 20th century",
        body: `
<table class="mini">
<tr><th>Invention / discovery</th><th>Who</th></tr>
<tr><td>Television</td><td>John Logie Baird (1920s)</td></tr>
<tr><td>Radar</td><td>Sir Robert Watson-Watt (1935)</td></tr>
<tr><td>Jet engine</td><td>Sir Frank Whittle (1930s)</td></tr>
<tr><td>Penicillin</td><td>Sir Alexander Fleming (1928)</td></tr>
<tr><td>Turing machine (computing)</td><td>Alan Turing</td></tr>
<tr><td>Structure of DNA (1953)</td><td>Francis Crick (with James Watson)</td></tr>
<tr><td>IVF – first "test-tube baby" (1978)</td><td>Sir Robert Edwards &amp; Patrick Steptoe</td></tr>
<tr><td>Cloning of a mammal – Dolly the sheep (1996)</td><td>Ian Wilmut &amp; Keith Campbell (Roslin Institute, Scotland)</td></tr>
<tr><td>MRI scanner</td><td>Sir Peter Mansfield</td></tr>
<tr><td>Cash machine (ATM)</td><td>James Goodfellow</td></tr>
<tr><td>Hip replacement surgery</td><td>Sir John Charnley</td></tr>
<tr><td>World Wide Web (1990)</td><td>Sir Tim Berners-Lee</td></tr>
<tr><td>Hovercraft</td><td>Christopher Cockerell</td></tr>
<tr><td>Mini car</td><td>Sir Alec Issigonis</td></tr>
</table>`,
        facts: [
          "TV – Baird; Radar – Watson-Watt; Jet engine – Whittle",
          "DNA structure 1953 – Crick (& Watson)",
          "Dolly the sheep 1996 – Roslin Institute, Scotland",
          "IVF 1978 – Edwards & Steptoe; MRI – Mansfield",
          "ATM – James Goodfellow; hip replacement – John Charnley",
          "World Wide Web – Tim Berners-Lee (1990)"
        ]
      }
    ]
  },

  {
    day: 4,
    title: "A Modern, Thriving Society",
    subtitle: "Religion, festivals, sport, arts, culture and leisure",
    minutes: 80,
    sections: [
      {
        id: "d4-religion",
        title: "Religion",
        body: `
<p>The UK is historically Christian, but many faiths are practised and many people have no religion. In the 2011 Census about <strong>59%</strong> identified as Christian, about 4.8% Muslim, 1.5% Hindu, 0.8% Sikh, 0.5% Jewish and under 0.5% Buddhist; about a quarter said they had no religion.</p>
<p>In England the established church is the <strong>Church of England</strong> (called the Anglican Church elsewhere; the Episcopal Church in Scotland and the US). The <strong>monarch is the Supreme Governor</strong> of the Church of England. The spiritual leader is the <strong>Archbishop of Canterbury</strong>. The monarch appoints the archbishop and senior bishops on the advice of the Prime Minister.</p>
<p>In Scotland the national church is the <strong>Church of Scotland</strong>, a <strong>Presbyterian</strong> church governed by ministers and elders. Its chair is the <strong>Moderator</strong>, appointed for one year.</p>
<p>There is <strong>no established church in Wales or Northern Ireland</strong>.</p>
<p>Other Christian groups include Baptists, Methodists, Presbyterians and <strong>Quakers</strong> (all Protestant). About 10% of the population are Roman Catholic.</p>`,
        facts: [
          "Monarch = Supreme Governor of the Church of England",
          "Archbishop of Canterbury = spiritual leader of the Church of England",
          "Church of Scotland = Presbyterian; chaired by the Moderator (1 year)",
          "No established church in Wales or Northern Ireland",
          "2011 Census: ~59% Christian; ~25% no religion"
        ]
      },
      {
        id: "d4-festivals",
        title: "Customs, festivals and special days",
        body: `
<h4>Christian festivals</h4>
<ul>
<li><strong>Christmas Day (25 December)</strong> – celebrates the birth of Jesus Christ. Traditions: decorated tree, turkey dinner, Christmas pudding, mince pies, Father Christmas (Santa Claus). <strong>Boxing Day (26 December)</strong> is a public holiday.</li>
<li><strong>Easter</strong> – marks the death of Jesus Christ on <strong>Good Friday</strong> and his rising from the dead on <strong>Easter Sunday</strong>. <strong>Lent</strong> is the 40 days before Easter; the day before Lent starts is <strong>Shrove Tuesday</strong> ("Pancake Day"); <strong>Ash Wednesday</strong> is the first day of Lent. Easter eggs are given.</li>
</ul>
<h4>Other religious festivals</h4>
<ul>
<li><strong>Diwali</strong> – Hindus and Sikhs; the "festival of lights", lasting five days; a famous celebration is held in <strong>Leicester</strong>.</li>
<li><strong>Hannukah</strong> – Jewish; 8 days, in November or December; candles lit on a menorah.</li>
<li><strong>Eid al-Fitr</strong> – Muslims celebrate the end of <strong>Ramadan</strong> (a month of fasting).</li>
<li><strong>Eid ul Adha</strong> – remembers that the prophet Ibrahim was willing to sacrifice his son; many Muslims sacrifice an animal.</li>
<li><strong>Vaisakhi</strong> (Baisakhi) – Sikh festival celebrating the founding of the Sikh community (the Khalsa); held on <strong>14 April</strong>.</li>
</ul>
<h4>Other festivals and traditions</h4>
<ul>
<li><strong>New Year</strong> – 1 January (public holiday). In Scotland 31 December is <strong>Hogmanay</strong>, and 2 January is also a holiday.</li>
<li><strong>Valentine's Day</strong> – 14 February; lovers exchange cards and gifts.</li>
<li><strong>April Fool's Day</strong> – 1 April; jokes are played until midday.</li>
<li><strong>Mothering Sunday</strong> – the Sunday <strong>three weeks before Easter</strong>.</li>
<li><strong>Father's Day</strong> – the third Sunday in June.</li>
<li><strong>Halloween</strong> – 31 October; an ancient festival with roots in the pagan festival of the dead; pumpkin lanterns, "trick or treat".</li>
<li><strong>Bonfire Night</strong> – <strong>5 November</strong>; remembers the failed <strong>Gunpowder Plot of 1605</strong>, when a group of Catholics led by <strong>Guy Fawkes</strong> planned to kill the Protestant King (James I) by blowing up the Houses of Parliament.</li>
<li><strong>Remembrance Day</strong> – <strong>11 November</strong>; remembers those who died fighting in the First World War and all later conflicts. People wear <strong>red poppies</strong> and there is a <strong>two-minute silence at 11.00 am</strong>.</li>
</ul>
<p><strong>Bank holidays</strong> are public holidays when banks and many businesses close; they are always on a Monday except Christmas and Good Friday-type fixed days.</p>`,
        facts: [
          "Christmas 25 Dec; Boxing Day 26 Dec",
          "Lent = 40 days before Easter; Shrove Tuesday = Pancake Day",
          "Diwali = Hindus & Sikhs (Leicester); Hannukah = Jewish, 8 days",
          "Eid al-Fitr = end of Ramadan; Vaisakhi = Sikh, 14 April",
          "Hogmanay = 31 Dec in Scotland",
          "Mothering Sunday = 3 weeks before Easter; Father's Day = 3rd Sunday in June",
          "Bonfire Night 5 Nov – Gunpowder Plot 1605, Guy Fawkes",
          "Remembrance Day 11 Nov – poppies, two-minute silence at 11 am"
        ]
      },
      {
        id: "d4-sport",
        title: "Sport",
        body: `
<p>The UK hosted the <strong>Olympic Games</strong> in <strong>1908, 1948 and 2012</strong>. The 2012 main site was in <strong>Stratford, east London</strong>. The <strong>Paralympic Games</strong> have their origins in the work of <strong>Dr Sir Ludwig Guttmann</strong> at <strong>Stoke Mandeville</strong> hospital in Buckinghamshire.</p>
<ul>
<li><strong>Cricket</strong> – originated in England; games can last up to five days; the most famous competition is <strong>the Ashes</strong> (England v Australia).</li>
<li><strong>Football</strong> – the UK's most popular sport; England, Scotland, Wales and NI each have their own leagues and national teams. The English <strong>Premier League</strong> attracts a huge international audience.</li>
<li><strong>Rugby</strong> – originated in England in the early 19th century; two types: <strong>union</strong> and <strong>league</strong>. The <strong>Six Nations Championship</strong> is between England, Ireland, Scotland, Wales, France and Italy.</li>
<li><strong>Horse racing</strong> – <strong>Royal Ascot</strong> (attended by the royal family), the <strong>Grand National at Aintree</strong> near Liverpool, the <strong>Scottish Grand National at Ayr</strong>. The National Horseracing Museum is in <strong>Newmarket, Suffolk</strong>.</li>
<li><strong>Golf</strong> – the modern game can be traced back to 15th-century Scotland; <strong>St Andrews</strong> is known as the <strong>home of golf</strong>. The Open Championship is the only "Major" held outside the US.</li>
<li><strong>Tennis</strong> – modern tennis evolved in England in the late 19th century; the first tennis club was founded in <strong>Leamington Spa in 1872</strong>. <strong>Wimbledon</strong> (All England Club) is the oldest tennis tournament in the world and the only "Grand Slam" played on grass.</li>
<li><strong>Motor sport</strong> – the <strong>British Grand Prix</strong> is part of the Formula 1 championship.</li>
<li><strong>Skiing</strong> – there are five ski centres in Scotland.</li>
</ul>
<h4>Famous sportsmen and women</h4>
<table class="mini">
<tr><td><strong>Sir Roger Bannister</strong></td><td>First man to run a mile in under four minutes (1954)</td></tr>
<tr><td><strong>Sir Jackie Stewart</strong></td><td>Scottish; Formula 1 world champion three times</td></tr>
<tr><td><strong>Bobby Moore</strong></td><td>Captained England's football team to win the World Cup in 1966</td></tr>
<tr><td><strong>Sir Ian Botham</strong></td><td>Captained England's cricket team; holds many records</td></tr>
<tr><td><strong>Jayne Torvill &amp; Christopher Dean</strong></td><td>Ice dancing gold medal, 1984 Olympics</td></tr>
<tr><td><strong>Sir Steve Redgrave</strong></td><td>Rowing gold medals in five consecutive Olympic Games</td></tr>
<tr><td><strong>Baroness Tanni Grey-Thompson</strong></td><td>Wheelchair athlete; 16 Paralympic medals (11 gold); won London Marathon six times</td></tr>
<tr><td><strong>Dame Kelly Holmes</strong></td><td>Two gold medals for running at the 2004 Olympics (800m &amp; 1,500m)</td></tr>
<tr><td><strong>Dame Ellen MacArthur</strong></td><td>Yachtswoman; fastest solo sailor around the world (2004)</td></tr>
<tr><td><strong>Sir Chris Hoy</strong></td><td>Scottish cyclist; six Olympic gold medals</td></tr>
<tr><td><strong>David Weir</strong></td><td>Paralympian wheelchair athlete; six gold medals</td></tr>
<tr><td><strong>Bradley Wiggins</strong></td><td>First Briton to win the Tour de France (2012); Olympic gold</td></tr>
<tr><td><strong>Mo Farah</strong></td><td>Born in Somalia; Olympic gold in 5,000m and 10,000m (2012)</td></tr>
<tr><td><strong>Jessica Ennis</strong></td><td>Heptathlon gold, London 2012</td></tr>
<tr><td><strong>Andy Murray</strong></td><td>Scottish tennis player; first British man since 1936 to win a Grand Slam singles title (US Open 2012)</td></tr>
<tr><td><strong>Ellie Simmonds</strong></td><td>Paralympic swimmer; youngest member of the British team at the 2008 Games</td></tr>
</table>`,
        facts: [
          "UK hosted Olympics in 1908, 1948, 2012 (Stratford)",
          "Paralympics origin: Sir Ludwig Guttmann, Stoke Mandeville",
          "Ashes = cricket, England v Australia",
          "Six Nations = England, Ireland, Scotland, Wales, France, Italy",
          "Grand National = Aintree; Royal Ascot; Horseracing Museum = Newmarket",
          "St Andrews = home of golf; Wimbledon = oldest tennis tournament, only Grand Slam on grass",
          "Bannister – sub-4-minute mile 1954; Bobby Moore – 1966 World Cup captain",
          "Redgrave – 5 consecutive Olympics (rowing); Torvill & Dean – ice dancing 1984"
        ]
      },
      {
        id: "d4-music",
        title: "Music and theatre",
        body: `
<h4>Classical music</h4>
<ul>
<li><strong>Henry Purcell</strong> (1659–1695) – organist at Westminster Abbey; church music, operas.</li>
<li><strong>George Frederick Handel</strong> – German-born; <em>Water Music</em> (for King George I) and <em>Messiah</em>.</li>
<li><strong>Gustav Holst</strong> – <em>The Planets</em>.</li>
<li><strong>Sir Edward Elgar</strong> – born in Worcester; <em>Pomp and Circumstance Marches</em> (March No. 1 = "Land of Hope and Glory", sung at the Last Night of the Proms).</li>
<li><strong>Ralph Vaughan Williams</strong> – influenced by English folk music.</li>
<li><strong>Sir William Walton</strong> – film scores and coronation marches for George VI and Elizabeth II.</li>
<li><strong>Benjamin Britten</strong> – <em>A Young Person's Guide to the Orchestra</em> and the opera <em>Peter Grimes</em>; founded the Aldeburgh festival in Suffolk.</li>
</ul>
<p><strong>The Proms</strong> – an eight-week summer season of orchestral classical music, held mainly at the <strong>Royal Albert Hall</strong> in London, organised by the BBC since 1927 and founded in 1895.</p>
<p>Pop and rock: The <strong>Beatles</strong> and the <strong>Rolling Stones</strong> were hugely influential in the 1960s. Music festivals include <strong>Glastonbury</strong>, the Isle of Wight Festival and the Download Festival. The <strong>National Eisteddfod of Wales</strong> is an annual festival of music, literature and performance, in Welsh. Awards: the <strong>Mercury Music Prize</strong> (best album) and the <strong>Brit Awards</strong>.</p>
<h4>Theatre</h4>
<ul>
<li>London's <strong>West End</strong> ("Theatreland"). <em>The Mousetrap</em>, by <strong>Agatha Christie</strong>, has had the longest initial run of any show in history (since 1952).</li>
<li><strong>Gilbert and Sullivan</strong> – 19th-century comic operas: <em>HMS Pinafore, The Pirates of Penzance, The Mikado</em>.</li>
<li><strong>Andrew Lloyd Webber</strong> – musicals: <em>Jesus Christ Superstar, Evita, Cats, The Phantom of the Opera</em>.</li>
<li><strong>Pantomime</strong> – Christmas family shows based on fairy stories, with a "Dame" played by a man and a pantomime horse or cow.</li>
<li>The <strong>Edinburgh Festival</strong> takes place every summer; the biggest part is the <strong>Fringe</strong>.</li>
<li>The <strong>Laurence Olivier Awards</strong> are held annually in London, named after the British actor Sir Laurence Olivier.</li>
</ul>`,
        facts: [
          "Purcell – organist at Westminster Abbey",
          "Handel – Water Music, Messiah; Holst – The Planets",
          "Elgar – Pomp and Circumstance (Land of Hope and Glory)",
          "Britten – Peter Grimes, Young Person's Guide to the Orchestra",
          "The Proms – 8 weeks in summer, Royal Albert Hall",
          "National Eisteddfod = Wales; Edinburgh Festival = Fringe",
          "The Mousetrap (Agatha Christie) – longest initial run",
          "Gilbert & Sullivan – comic operas; Lloyd Webber – musicals",
          "Laurence Olivier Awards = theatre awards"
        ]
      },
      {
        id: "d4-art",
        title: "Art, architecture and design",
        body: `
<h4>Painters and sculptors</h4>
<ul>
<li><strong>Thomas Gainsborough</strong> (1727–1788) – portraits, often in country landscapes.</li>
<li><strong>David Allan</strong> (1744–1796) – Scottish; known for portraits, e.g. <em>The Origin of Painting</em>.</li>
<li><strong>Joseph Mallord William Turner</strong> (1775–1851) – landscape painter; the <strong>Turner Prize</strong> (est. 1984) is named after him.</li>
<li><strong>John Constable</strong> (1776–1837) – landscapes, especially <strong>Dedham Vale</strong> on the Suffolk–Essex border.</li>
<li><strong>The Pre-Raphaelites</strong> – second half of the 19th century: Holman Hunt, Dante Gabriel Rossetti, Sir John Millais.</li>
<li><strong>Sir John Lavery</strong> (1856–1941) – Northern Irish portrait painter.</li>
<li><strong>Henry Moore</strong> (1898–1986) – English sculptor, large bronze abstract sculptures.</li>
<li><strong>John Petts</strong> (1914–1991) – Welsh artist; engravings and stained glass.</li>
<li><strong>Lucian Freud</strong> (1922–2011) – German-born British artist; portraits.</li>
<li><strong>David Hockney</strong> (born 1937) – important in the "pop art" movement of the 1960s.</li>
</ul>
<p>The <strong>Turner Prize</strong> celebrates contemporary art; exhibition at <strong>Tate Britain</strong>.</p>
<h4>Architecture</h4>
<ul>
<li>Medieval cathedrals: Durham, Lincoln, Canterbury, Salisbury; York Minster's stained glass.</li>
<li><strong>Inigo Jones</strong> (17th century) – Queen's House at Greenwich, Banqueting House in Whitehall.</li>
<li><strong>Sir Christopher Wren</strong> – rebuilt <strong>St Paul's Cathedral</strong> after the Great Fire.</li>
<li><strong>Robert Adam</strong> (18th century) – Scottish; designed <strong>Dumfries House</strong>.</li>
<li><strong>Augustus Pugin</strong> with <strong>Sir Charles Barry</strong> – the Gothic-style <strong>Houses of Parliament</strong> (19th century).</li>
<li><strong>Sir Edwin Lutyens</strong> – much of <strong>New Delhi</strong> and the <strong>Cenotaph</strong> in Whitehall (war memorial).</li>
<li>Modern architects: <strong>Sir Norman Foster</strong>, <strong>Lord (Richard) Rogers</strong>, <strong>Dame Zaha Hadid</strong>.</li>
</ul>
<p><strong>Gardens:</strong> <strong>Capability Brown</strong> (18th-century landscape gardens) and <strong>Gertrude Jekyll</strong> (20th century, colour in gardens). The <strong>Chelsea Flower Show</strong> is a famous garden show.</p>
<h4>Fashion and design</h4>
<p><strong>Thomas Chippendale</strong> (18th-century furniture), <strong>Clarice Cliff</strong> (Art Deco ceramics), <strong>Mary Quant</strong>, <strong>Vivienne Westwood</strong> and <strong>Alexander McQueen</strong> (fashion).</p>`,
        facts: [
          "Gainsborough – portraits; Turner & Constable – landscapes (Constable: Dedham Vale)",
          "Turner Prize est. 1984 – contemporary art, Tate Britain",
          "Henry Moore – sculptor; Hockney – pop art; Lavery – Northern Irish portraits; Petts – Welsh",
          "Wren – St Paul's; Inigo Jones – Queen's House; Robert Adam – Dumfries House",
          "Pugin (with Barry) – Houses of Parliament; Lutyens – New Delhi & the Cenotaph",
          "Capability Brown & Gertrude Jekyll – gardens; Chelsea Flower Show",
          "Chippendale – furniture; Clarice Cliff – ceramics; Quant, Westwood, McQueen – fashion"
        ]
      },
      {
        id: "d4-literature",
        title: "Literature and poetry",
        body: `
<ul>
<li><strong>Jane Austen</strong> (1775–1817) – <em>Pride and Prejudice</em>, <em>Sense and Sensibility</em>.</li>
<li><strong>Charles Dickens</strong> (1812–1870) – <em>Oliver Twist</em>, <em>Great Expectations</em>.</li>
<li><strong>Robert Louis Stevenson</strong> (1850–1894) – Scottish; <em>Treasure Island</em>, <em>Kidnapped</em>, <em>Dr Jekyll and Mr Hyde</em>.</li>
<li><strong>Thomas Hardy</strong> (1840–1928) – <em>Far from the Madding Crowd</em>, <em>Jude the Obscure</em>.</li>
<li><strong>Sir Arthur Conan Doyle</strong> (1859–1930) – Scottish doctor and writer; <strong>Sherlock Holmes</strong>.</li>
<li><strong>Evelyn Waugh</strong> (1903–1966) – satirical novels: <em>Decline and Fall</em>, <em>Scoop</em>, <em>Brideshead Revisited</em>.</li>
<li><strong>Graham Greene</strong> (1904–1991) – novels influenced by his religious beliefs: <em>The Heart of the Matter</em>, <em>Brighton Rock</em>.</li>
<li><strong>J K Rowling</strong> (born 1965) – the <strong>Harry Potter</strong> series.</li>
</ul>
<p><strong>Nobel Prize in Literature</strong> winners include Rudyard Kipling, William Golding (<em>Lord of the Flies</em>), Seamus Heaney (poet) and Harold Pinter (playwright).</p>
<p>The <strong>Man Booker Prize</strong> is awarded annually for the best fiction novel; winners include Ian McEwan, Hilary Mantel and Julian Barnes.</p>
<h4>Poets</h4>
<ul>
<li>Old English poem <em>Beowulf</em>; medieval poets like Chaucer.</li>
<li>19th century: <strong>William Wordsworth</strong> (nature – "I wandered lonely as a cloud", about daffodils), <strong>Sir Walter Scott</strong> (Scottish; also novels), <strong>Robert Burns</strong>, <strong>William Blake</strong>, <strong>John Keats</strong>, <strong>Percy Bysshe Shelley</strong>, <strong>Lord Byron</strong>, <strong>Elizabeth Barrett Browning</strong> and her husband <strong>Robert Browning</strong>.</li>
<li>First World War poets: <strong>Wilfred Owen</strong> (<em>Anthem for Doomed Youth</em>) and <strong>Siegfried Sassoon</strong>; <strong>Rupert Brooke</strong>.</li>
<li>20th century: <strong>Dylan Thomas</strong> (Welsh; <em>Under Milk Wood</em>, "Do not go gentle into that good night").</li>
</ul>
<p>Many great writers are buried or commemorated in <strong>Poets' Corner</strong> in <strong>Westminster Abbey</strong>.</p>`,
        facts: [
          "Austen – Pride and Prejudice; Dickens – Oliver Twist, Great Expectations",
          "Stevenson – Treasure Island, Dr Jekyll and Mr Hyde",
          "Hardy – Far from the Madding Crowd; Conan Doyle – Sherlock Holmes",
          "Waugh – Brideshead Revisited; Greene – Brighton Rock; Rowling – Harry Potter",
          "Nobel: Kipling, Golding, Heaney, Pinter; Man Booker Prize – best fiction",
          "Wordsworth – daffodils; Wilfred Owen – WW1 poet; Dylan Thomas – Welsh",
          "Poets' Corner = Westminster Abbey"
        ]
      },
      {
        id: "d4-leisure",
        title: "Leisure, food, film and comedy",
        body: `
<p><strong>Gardening</strong> is popular; some people rent <strong>allotments</strong> to grow fruit and vegetables.</p>
<h4>Traditional food</h4>
<ul>
<li><strong>England</strong> – roast beef with potatoes, vegetables, <strong>Yorkshire puddings</strong>; fish and chips.</li>
<li><strong>Wales</strong> – <strong>Welsh cakes</strong>, a traditional snack made from flour, dried fruits and spices.</li>
<li><strong>Scotland</strong> – <strong>haggis</strong>, a sheep's stomach stuffed with offal, suet, onions and oatmeal.</li>
<li><strong>Northern Ireland</strong> – <strong>Ulster fry</strong>, a fried meal with bacon, eggs, sausage, black pudding, white pudding, tomatoes, mushrooms, soda bread and potato bread.</li>
</ul>
<h4>Film</h4>
<p>British studios flourished in the 1930s. <strong>Charlie Chaplin</strong> started out in British music hall. <strong>Alfred Hitchcock</strong> began his career in Britain. <strong>Sir Alexander Korda</strong> was an important producer. Films such as the <strong>James Bond</strong> and <strong>Harry Potter</strong> series have been hugely successful. <strong>Nick Park</strong> has won Oscars for his animated films, including <em>Wallace and Gromit</em>. The British Academy Film Awards are known as the <strong>BAFTAs</strong>.</p>
<h4>Comedy</h4>
<p>Humour has a long tradition – from medieval court jesters, satirical 18th-century cartoons and 19th-century music hall to TV programmes such as <strong>Monty Python's Flying Circus</strong>. Satire is a feature of British comedy.</p>
<h4>Television and radio</h4>
<p>The <strong>BBC</strong> is funded by the <strong>TV licence</strong> and is independent of government. Anyone who watches or records live TV on any device must have a TV licence; one licence covers a household. Watching without a licence can lead to a fine of up to £1,000.</p>
<h4>Pubs, clubs and gambling</h4>
<ul>
<li>You must be <strong>18</strong> to buy alcohol in a pub or nightclub.</li>
<li>People aged 16 or 17 accompanied by an adult may drink wine, beer or cider with a meal in a hotel or restaurant.</li>
<li>You must be <strong>18</strong> to go into betting shops or gambling clubs.</li>
</ul>
<h4>Pets</h4>
<p>A dog in a public place must wear a <strong>collar showing the name and address of the owner</strong>. Owners must keep dogs under control and clean up after them. It is illegal to treat a pet cruelly or neglect it.</p>
<h4>Places of interest</h4>
<p>The <strong>National Trust</strong> is a charity founded in <strong>1895</strong> by three volunteers; it preserves important buildings, coastline and countryside. There are many national parks, and many museums are free to visit.</p>`,
        facts: [
          "England – roast beef & Yorkshire puddings; Wales – Welsh cakes",
          "Scotland – haggis; Northern Ireland – Ulster fry",
          "Nick Park – Wallace and Gromit; BAFTAs = film awards",
          "Monty Python's Flying Circus – British comedy",
          "TV licence needed to watch live TV; fine up to £1,000",
          "Must be 18 to buy alcohol and to gamble; 16–17 may drink beer/wine/cider with a meal if with an adult",
          "Dogs in public: collar with owner's name and address",
          "National Trust founded 1895 by three volunteers"
        ]
      }
    ]
  },

  {
    day: 5,
    title: "Government, the Law & Your Role",
    subtitle: "Constitution, Parliament, elections, courts, rights, tax, driving and citizenship",
    minutes: 80,
    sections: [
      {
        id: "d5-constitution",
        title: "The constitution and the monarchy",
        body: `
<p>The British constitution is <strong>not written down in a single document</strong> ("unwritten"). It is made up of laws, conventions and court judgments, and can change through Acts of Parliament.</p>
<p>The UK is a <strong>constitutional monarchy</strong>. The monarch is head of state but does not rule – the government is chosen by an elected Parliament. The monarch's role is largely <strong>ceremonial</strong>; they must not rule against the advice of the government.</p>
<p>The monarch:</p>
<ul>
<li><strong>opens each new parliamentary session</strong>, reading a speech setting out the government's policies (the King's/Queen's Speech);</li>
<li>gives <strong>Royal Assent</strong> to laws passed by Parliament;</li>
<li>has regular meetings with the Prime Minister and can advise, warn and encourage;</li>
<li>represents the UK to the rest of the world and is <strong>Head of the Commonwealth</strong>.</li>
</ul>
<p><strong>King Charles III</strong> became King in September 2022 after the death of <strong>Queen Elizabeth II</strong>, who reigned from 1952 – the longest reign of any British monarch. The heir to the throne is <strong>Prince William</strong>, the Prince of Wales.</p>
<p>The <strong>national anthem</strong> is "God Save the King".</p>`,
        facts: [
          "Constitution is not written in a single document",
          "UK is a constitutional monarchy; the monarch's role is ceremonial",
          "Monarch opens Parliament, gives Royal Assent, meets the PM regularly, is Head of the Commonwealth",
          "Queen Elizabeth II – longest reign; King Charles III from September 2022",
          "National anthem: God Save the King"
        ]
      },
      {
        id: "d5-parliament",
        title: "Parliament, elections and the Prime Minister",
        body: `
<p>The UK is a <strong>parliamentary democracy</strong>. The country is divided into <strong>650 parliamentary constituencies</strong>, each electing one <strong>Member of Parliament (MP)</strong>.</p>
<h4>The House of Commons</h4>
<p>The more important of the two chambers – its members are democratically elected. The Prime Minister and almost all Cabinet members are MPs. MPs represent everyone in their constituency, help create new laws, scrutinise and comment on government and debate important issues.</p>
<p>The <strong>Speaker</strong> chairs debates in the House of Commons. The Speaker is <strong>neutral</strong>, is chosen by other MPs in a <strong>secret ballot</strong>, and remains an MP representing a constituency.</p>
<h4>The House of Lords</h4>
<p>Members (peers) are <strong>not elected</strong>. They include <strong>life peers</strong> (appointed by the monarch on the advice of the Prime Minister), some <strong>hereditary peers</strong> and senior bishops of the Church of England. The Lords are more independent of government; they suggest amendments and propose new laws. The House of Commons can overrule the House of Lords, and the Lords cannot ultimately block laws.</p>
<h4>Elections</h4>
<ul>
<li>A <strong>general election</strong> must be held <strong>at least every five years</strong>.</li>
<li>MPs are elected using the <strong>"first past the post"</strong> system – the candidate with the most votes wins.</li>
<li>If an MP dies or resigns, a <strong>by-election</strong> is held in that constituency.</li>
<li>The government is usually formed by the party that wins the majority of constituencies; if no party has a majority, parties may form a <strong>coalition</strong>.</li>
<li><strong>Whips</strong> are MPs appointed by their party leaders to ensure discipline and attendance at votes.</li>
</ul>
<h4>The government</h4>
<p>The <strong>Prime Minister (PM)</strong> is the leader of the political party in power. The PM's official home is <strong>10 Downing Street</strong>; there is also a country house, <strong>Chequers</strong>. The PM appoints the members of the <strong>Cabinet</strong> (about 20 senior MPs) including the <strong>Chancellor of the Exchequer</strong> (economy), the <strong>Home Secretary</strong> (crime, policing and immigration), the <strong>Foreign Secretary</strong> (relations with other countries) and ministers for education, health and defence.</p>
<p>The <strong>Opposition</strong> is the second-largest party. The <strong>Leader of the Opposition</strong> leads it and appoints <strong>shadow ministers</strong> (the "shadow cabinet"). <strong>Prime Minister's Questions</strong> takes place every week while Parliament is sitting.</p>
<h4>Political parties and the civil service</h4>
<p>Main parties: Conservative, Labour, Liberal Democrats, Scottish National Party (SNP), Plaid Cymru (Wales) and Northern Irish parties. Anyone aged 18 or over can join a party. Some MPs are <strong>independents</strong>. <strong>Pressure and lobby groups</strong> try to influence government policy.</p>
<p><strong>Civil servants</strong> carry out government policy. They are <strong>politically neutral</strong> and are chosen on merit; they do not change when the government changes.</p>
<p><strong>Proceedings in Parliament</strong> are broadcast and recorded in <strong>Hansard</strong>. The public can watch debates from public galleries.</p>`,
        facts: [
          "650 constituencies – one MP each",
          "General election at least every 5 years; 'first past the post'",
          "By-election when an MP dies or resigns",
          "Speaker – neutral, chosen by MPs in secret ballot, still an MP",
          "House of Lords not elected (life peers, hereditary peers, bishops); Commons can overrule Lords",
          "PM – 10 Downing Street & Chequers; appoints the Cabinet",
          "Chancellor = economy; Home Secretary = crime, policing, immigration; Foreign Secretary = foreign affairs",
          "Whips ensure discipline & attendance; civil servants are politically neutral",
          "Hansard = official record of Parliament"
        ]
      },
      {
        id: "d5-devolved",
        title: "Devolved government and local government",
        body: `
<p>Since <strong>1997</strong> some powers have been devolved from central government to give people in Scotland, Wales and Northern Ireland more control over matters that directly affect them. Policy on defence, foreign affairs, immigration, taxation and social security remains with the UK government in many respects.</p>
<ul>
<li><strong>Welsh Parliament (Senedd)</strong> – originally the National Assembly for Wales (1999), based in <strong>Cardiff</strong> (Cardiff Bay). It can make laws on areas such as education, health, housing and the environment.</li>
<li><strong>Scottish Parliament</strong> – formed in <strong>1999</strong>, based at <strong>Holyrood, Edinburgh</strong>; <strong>129 Members (MSPs)</strong> elected by a form of proportional representation. It can pass laws for Scotland on all matters not reserved to Westminster.</li>
<li><strong>Northern Ireland Assembly</strong> – established after the <strong>Good Friday (Belfast) Agreement of 1998</strong>; based at <strong>Stormont, Belfast</strong>. There is a <strong>power-sharing</strong> arrangement which shares ministerial offices among the main parties. The Assembly has been suspended several times.</li>
</ul>
<p><strong>Local government:</strong> Towns, cities and rural areas are governed by elected councils (local authorities) which provide services such as education, housing, waste collection, libraries and social services. Local elections are normally held in <strong>May</strong>. Some cities, including <strong>London</strong>, have a directly elected <strong>Mayor</strong>; London also has the <strong>London Assembly</strong>.</p>
<p>In England and Wales, <strong>Police and Crime Commissioners (PCCs)</strong> are elected to set local police priorities (first elections November 2012).</p>`,
        facts: [
          "Devolution since 1997; Scottish Parliament & Welsh Assembly formed 1999",
          "Scottish Parliament – Holyrood, Edinburgh – 129 MSPs",
          "Welsh Parliament (Senedd) – Cardiff",
          "NI Assembly – Stormont, Belfast – power-sharing; from the Good Friday Agreement 1998",
          "Local elections normally in May; London has an elected Mayor",
          "Police and Crime Commissioners elected in England & Wales"
        ]
      },
      {
        id: "d5-voting",
        title: "Voting and taking part",
        body: `
<p>The UK has had a fully democratic system since <strong>1928</strong> (when women got the vote at 21). The voting age was lowered to <strong>18 in 1969</strong>.</p>
<p><strong>Who can vote</strong> in UK Parliament elections: British citizens, <strong>qualifying Commonwealth citizens</strong> and citizens of the <strong>Republic of Ireland</strong> resident in the UK, aged <strong>18 or over</strong>. In Scotland and Wales, 16- and 17-year-olds can vote in Scottish/Welsh Parliament and local elections.</p>
<p>To vote you must be on the <strong>electoral register</strong>. You can register online or through your <strong>local council</strong>. The register is updated every year, and anyone may look at the full register under supervision.</p>
<p>Voting is in person at a <strong>polling station</strong> (or polling place in Scotland), usually open <strong>7.00 am to 10.00 pm</strong>, or by <strong>postal vote</strong>. Voting is in <strong>secret</strong>. Photo ID is required at polling stations.</p>
<p><strong>Standing for office:</strong> Citizens of the UK, Ireland or a Commonwealth country aged 18 or over can stand for public office. Some people cannot – e.g. members of the armed forces, civil servants and people found guilty of certain criminal offences.</p>
<p><strong>Contacting representatives:</strong> You can write to your MP, or meet them at a local "surgery". You can visit Parliament and watch debates from the public galleries.</p>`,
        facts: [
          "Voting age 18 (since 1969); 16 for Scottish/Welsh Parliament and local elections",
          "Can vote: UK, Irish and qualifying Commonwealth citizens resident in UK",
          "Must be on the electoral register – register through your local council (or online)",
          "Polling stations usually open 7 am – 10 pm; postal voting available; vote is secret",
          "Armed forces members, civil servants and some offenders cannot stand for office"
        ]
      },
      {
        id: "d5-international",
        title: "The UK and international institutions",
        body: `
<ul>
<li><strong>The Commonwealth</strong> – an association of countries, most of which were once part of the British Empire. The <strong>monarch is its head</strong>. Membership is <strong>voluntary</strong>. It aims to support democracy, good government and the rule of law. It has no power over its members.</li>
<li><strong>The Council of Europe</strong> – separate from the EU; the UK is a <strong>founding member</strong>. It is responsible for the protection and promotion of <strong>human rights</strong> and created the <strong>European Convention on Human Rights</strong>.</li>
<li><strong>The European Union</strong> – the UK joined the EEC in 1973 and <strong>left the EU on 31 January 2020</strong>.</li>
<li><strong>The United Nations (UN)</strong> – set up after the Second World War to prevent war and promote international peace and security. The UK is one of <strong>five permanent members of the UN Security Council</strong>.</li>
<li><strong>NATO</strong> – a group of European and North American countries that have agreed to help each other if they come under attack.</li>
</ul>`,
        facts: [
          "Commonwealth – voluntary; the monarch is Head; no power over members",
          "Council of Europe – human rights; European Convention on Human Rights; UK founding member",
          "UN – UK is one of 5 permanent members of the Security Council",
          "NATO – members help each other if attacked"
        ]
      },
      {
        id: "d5-law",
        title: "Respecting the law, police and courts",
        body: `
<p>Everyone in the UK must obey the law. Laws are divided into <strong>criminal law</strong> and <strong>civil law</strong>.</p>
<ul>
<li><strong>Criminal law</strong> – crimes investigated by the police and punished by the courts. Examples: carrying a weapon, selling tobacco or alcohol to anyone under 18, racial crime, smoking in public places such as pubs, buying alcohol for someone under 18, drinking alcohol in a public place where there is a ban.</li>
<li><strong>Civil law</strong> – settles disputes between individuals or groups. Examples: housing (landlords and tenants), consumer rights (faulty goods), employment (unfair dismissal), debt.</li>
</ul>
<h4>The police</h4>
<p>The police protect life and property, prevent disturbances, and prevent and detect crime. They are supported by <strong>Police Community Support Officers (PCSOs)</strong>. Police officers must themselves obey the law. Complaints can be made to the police force or to the independent body (the Independent Office for Police Conduct in England &amp; Wales; the Police Ombudsman in NI). In emergencies call <strong>999 or 112</strong>; non-emergency <strong>101</strong>.</p>
<h4>The courts</h4>
<p>The <strong>judiciary</strong> (judges) is independent of government. Judges interpret the law; if a law is incompatible with human rights they can declare this, but they cannot overturn Acts of Parliament.</p>
<table class="mini">
<tr><th></th><th>England, Wales &amp; NI</th><th>Scotland</th></tr>
<tr><td>Minor criminal cases</td><td>Magistrates' Court</td><td>Justice of the Peace Court</td></tr>
<tr><td>Serious criminal cases</td><td>Crown Court (judge &amp; jury)</td><td>Sheriff Court / High Court</td></tr>
<tr><td>Jury size</td><td>12</td><td>15</td></tr>
<tr><td>Young people</td><td>Youth Court (ages 10–17)</td><td>Children's Hearings System</td></tr>
<tr><td>Civil cases</td><td>County Court; High Court for serious cases</td><td>Sheriff Court; Court of Session</td></tr>
</table>
<p>Magistrates and Justices of the Peace are usually <strong>unpaid</strong> volunteers with <strong>no legal qualifications</strong>; they receive training and are supported by a legal adviser. In Northern Ireland, cases in Magistrates' Courts are heard by a paid, legally qualified District Judge.</p>
<p>In the Youth Court the public is not allowed and the name or photograph of the accused young person cannot be published.</p>
<p>The <strong>small claims procedure</strong> is an informal way to settle minor disputes without a solicitor – in England and Wales for claims under £10,000.</p>
<p><strong>Legal advice:</strong> Solicitors give advice and can represent you in court; you can find one through the Law Society. <strong>Citizens Advice</strong> offers free advice. You may be able to get <strong>legal aid</strong>.</p>`,
        facts: [
          "Criminal law: carrying weapons, selling tobacco/alcohol to under-18s, racial crime, smoking in public places",
          "Civil law: housing, consumer rights, employment, debt",
          "PCSOs support the police; emergency 999 or 112, non-emergency 101",
          "Magistrates' Court (E/W/NI) = Justice of the Peace Court (Scotland) – minor offences",
          "Crown Court (E/W/NI) = Sheriff Court (Scotland) – serious offences",
          "Jury: 12 people in E/W/NI, 15 in Scotland",
          "Youth Court ages 10–17; Scotland uses Children's Hearings",
          "Magistrates are usually unpaid and not legally qualified",
          "Small claims (England & Wales) under £10,000 – no solicitor needed"
        ]
      },
      {
        id: "d5-rights",
        title: "Human rights and equality",
        body: `
<p>The UK played a key role in drawing up the <strong>European Convention on Human Rights</strong>, which is brought into UK law by the <strong>Human Rights Act 1998</strong>. Rights include:</p>
<ul>
<li>right to life; prohibition of torture; prohibition of slavery and forced labour</li>
<li>right to liberty and security; right to a fair trial; no punishment without law</li>
<li>freedom of thought, conscience and religion; freedom of expression (speech)</li>
<li>freedom of assembly and association; right to marry; prohibition of discrimination</li>
</ul>
<p><strong>Equal opportunities:</strong> It is against the law to treat people unfairly because of age, disability, sex, pregnancy and maternity, race, religion or belief, sexuality or marital status. The <strong>Equality Act 2010</strong> applies in England, Wales and Scotland; Northern Ireland has similar laws.</p>
<p><strong>Domestic violence</strong> is a serious crime – anyone who is violent towards their partner (including a husband or wife) can be prosecuted.</p>
<p><strong>Female genital mutilation (FGM)</strong> is illegal in the UK, and it is a crime to take a girl abroad for FGM.</p>
<p><strong>Forced marriage</strong> (where one or both parties do not consent) is illegal – this is different from an arranged marriage, where both parties agree. <strong>Forced Marriage Protection Orders</strong> were introduced in England, Wales and NI in 2008 (under the Forced Marriage (Civil Protection) Act 2007) and in Scotland in 2011.</p>`,
        facts: [
          "European Convention on Human Rights → Human Rights Act 1998",
          "Equality Act 2010 – protects against discrimination",
          "Domestic violence is a crime, including within marriage",
          "FGM is illegal; forced marriage is illegal (arranged marriage is not)",
          "Forced Marriage Protection Orders: E/W/NI 2008, Scotland 2011"
        ]
      },
      {
        id: "d5-tax",
        title: "Tax, National Insurance and driving",
        body: `
<h4>Taxation</h4>
<p><strong>Income tax</strong> is paid on income from employment, self-employment, pensions, property and savings. Money raised pays for roads, education, police and the armed forces. For most employees tax is deducted automatically through <strong>PAYE (Pay As You Earn)</strong>; self-employed people complete a <strong>self-assessment</strong> tax return. Help is available from <strong>HM Revenue &amp; Customs (HMRC)</strong>.</p>
<p><strong>National Insurance (NI) contributions</strong> pay for the <strong>state pension</strong> and the <strong>National Health Service</strong>. Almost everyone in the UK who is paid above a certain level must pay. A <strong>National Insurance number</strong> is a unique personal account number; young people are sent one just before their 16th birthday.</p>
<h4>Driving</h4>
<ul>
<li>You must be at least <strong>17</strong> to drive a car or motorcycle (16 for a moped).</li>
<li>You need a <strong>driving licence</strong>: first a provisional licence, then pass a theory test and a practical test.</li>
<li>A full licence is valid until you are <strong>70</strong>; after that it must be renewed every three years.</li>
<li>All drivers must have <strong>motor insurance</strong> – driving without it is a serious offence.</li>
<li>Vehicles must have road tax, and vehicles over <strong>three years old</strong> must pass an <strong>MOT test</strong> every year.</li>
<li>It is illegal to drive while using a hand-held mobile phone, or over the drink-drive limit. Seat belts must be worn.</li>
<li>If you are involved in an accident, you must stop.</li>
</ul>`,
        facts: [
          "Income tax: PAYE for employees, self-assessment for self-employed; HMRC",
          "National Insurance pays for the state pension and the NHS",
          "NI number sent just before your 16th birthday",
          "Minimum age 17 to drive a car (16 for a moped)",
          "Licence valid until 70, then renewed every 3 years",
          "Insurance is compulsory; MOT yearly for vehicles over 3 years old"
        ]
      },
      {
        id: "d5-role",
        title: "Your role in the community",
        body: `
<p>Being a good citizen means respecting the law, contributing to your community and looking after the environment.</p>
<ul>
<li><strong>Jury service</strong> – anyone on the electoral register (aged 18 to 70, with some variation by nation) can be randomly selected; you must take part unless you have a good reason.</li>
<li><strong>Helping in schools</strong> – parents can join a Parent–Teacher Association (PTA) or become a <strong>school governor</strong> (in Scotland, a member of a parent council). Governors help set the school's strategic direction.</li>
<li><strong>Supporting political parties</strong> and standing for local office.</li>
<li><strong>Volunteering</strong> – helping charities, youth groups, the elderly, the environment.</li>
<li><strong>Donating blood</strong> (NHS Blood and Transplant) and joining the <strong>organ donor register</strong>.</li>
<li><strong>Looking after the environment</strong> – recycling, reducing litter (it is a crime to drop litter), walking or cycling, and shopping locally.</li>
</ul>`,
        facts: [
          "Anyone on the electoral register can be called for jury service",
          "School governors help set the school's strategic direction",
          "Dropping litter is a crime",
          "Recycle, shop locally, volunteer, donate blood/organs"
        ]
      }
    ]
  }
];

export const TOPICS = {
  1: "Values & the UK",
  2: "History I (to 1688)",
  3: "History II (1707–present)",
  4: "Modern Society",
  5: "Government & Law"
};
