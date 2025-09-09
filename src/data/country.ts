// country.ts

export interface Country {
  name: string;
  info: string;
  domain: string;
  phoneCode: string;
  flagUrl: string;
  facts: string[];
  population: number;
  continent: string;
  capital: string;
  id: string; // unique identifier for each country
}

export interface ContinentGroup {
  name: string;
  data: Country[];
}

// export const countries = [
//   {
//     name: "Afghanistan",
//     info: "Afghanistan is a landlocked country in South-Central Asia, bordered by Pakistan, Iran, Turkmenistan, Uzbekistan, Tajikistan, and China. Its geography is defined by rugged mountains, particularly the Hindu Kush range, which has historically acted as both a barrier and a crossroads for various civilizations. The country has a semi-arid climate, with hot summers and cold winters, and fertile valleys that support agriculture. Afghanistan has a rich cultural history, having been influenced by Persian, Greek, Arab, Mongol, and Central Asian traditions. Its cultural heritage is reflected in its music, poetry, and art, especially Persian-influenced miniature paintings and calligraphy. The people are known for their hospitality and resilience. Despite modern challenges, Afghanistan retains a strong sense of cultural identity, rooted in tribal and Islamic traditions. Major cities like Kabul, Herat, and Mazar-i-Sharif are centers of history and culture. The country’s position along the Silk Road made it a key hub for trade and cultural exchange for centuries.",
//     domain: ".af",
//     phoneCode: "+93",
//     flagUrl: "https://flagcdn.com/w320/af.png",
//     facts: [
//       "Afghanistan is often called the 'Heart of Asia' due to its central location.",
//       "Buzkashi, a sport played with a goat carcass, is the national game.",
//       "It has been a key region along the ancient Silk Road."
//     ],
//     population: 38900000,
//     continent: "Asia"
//   },
//   {
//     name: "Albania",
//     info: "Albania is a small Balkan nation situated on the Adriatic and Ionian Seas, sharing borders with Montenegro, Kosovo, North Macedonia, and Greece. Its geography is highly diverse, with mountains covering nearly 70% of the land and beautiful coastlines along the Albanian Riviera. The country has a Mediterranean climate in the coastal areas and continental conditions in the interior. Albania’s culture is shaped by Illyrian, Roman, Byzantine, and Ottoman influences. The capital, Tirana, is vibrant with colorful buildings and a growing cultural scene. Albanian folk music, dance, and traditions remain integral to its identity, and the national language, Albanian, is unique within Europe. Religious harmony is a hallmark of Albania, where Muslims, Orthodox Christians, and Catholics live peacefully. Its cuisine features Mediterranean flavors, with olive oil, fresh vegetables, and grilled meats as staples. Known for its natural beauty and warm hospitality, Albania is often described as one of Europe’s hidden gems.",
//     domain: ".al",
//     phoneCode: "+355",
//     flagUrl: "https://flagcdn.com/w320/al.png",
//     facts: [
//       "Albania was closed off to the world for decades under a strict communist regime.",
//       "The double-headed eagle on its flag symbolizes independence and strength.",
//       "The Albanian Riviera is becoming a popular European travel destination."
//     ],
//     population: 2870000,
//     continent: "Europe"
//   },
//   {
//     name: "Algeria",
//     info: "Algeria, located in North Africa, is the largest country on the African continent. It is bordered by Tunisia, Libya, Niger, Mali, Mauritania, Western Sahara, Morocco, and the Mediterranean Sea. A significant portion of Algeria is covered by the Sahara Desert, characterized by vast sand dunes, rocky plateaus, and occasional oases. The northern region, however, has fertile coastal plains and the Atlas Mountains, making it suitable for agriculture. Algeria’s culture reflects a blend of Arab, Berber, French, and Islamic influences. Traditional Berber heritage remains strong, especially in language, music, and crafts. The capital city, Algiers, is known for its whitewashed buildings and Ottoman-era architecture. Algeria’s cuisine combines Mediterranean and North African flavors, with dishes like couscous and tagines being staples. Despite modern development, traditional music forms like Raï and Chaabi remain popular. Algeria’s history includes French colonization, a long struggle for independence, and strong cultural pride rooted in its diverse heritage.",
//     domain: ".dz",
//     phoneCode: "+213",
//     flagUrl: "https://flagcdn.com/w320/dz.png",
//     facts: [
//       "Algeria is the largest country in Africa.",
//       "Nearly 90% of Algeria is covered by the Sahara Desert.",
//       "Raï music, originating in Algeria, is famous worldwide."
//     ],
//     population: 43800000,
//     continent: "Africa"
//   },
//   {
//     name: "Andorra",
//     info: "Andorra is a tiny, landlocked principality located in the Pyrenees Mountains between France and Spain. Despite its small size, it boasts dramatic landscapes with rugged peaks, deep valleys, and picturesque villages. The country is well known for its ski resorts, hiking trails, and duty-free shopping. Andorra’s culture is shaped by Catalan traditions, as Catalan is the official language and widely spoken alongside Spanish, French, and Portuguese. Folk dances, music, and festivals remain important cultural expressions. The economy relies heavily on tourism, banking, and retail. Andorra has no airport or train station, making it accessible only by road from neighboring countries. Despite its size, it maintains a unique political structure, being a co-principality headed jointly by the President of France and the Bishop of Urgell in Spain. Its cuisine reflects Catalan influences, with dishes like escudella (a traditional stew) being popular. Andorra is a symbol of resilience and cultural preservation in the Pyrenees.",
//     domain: ".ad",
//     phoneCode: "+376",
//     flagUrl: "https://flagcdn.com/w320/ad.png",
//     facts: [
//       "Andorra is one of the smallest countries in the world.",
//       "It has no airports or train stations—only road access.",
//       "Tourism accounts for around 80% of its economy."
//     ],
//     population: 77000,
//     continent: "Europe"
//   },
//   {
//     name: "Angola",
//     info: "Angola is located on the southwestern coast of Africa, bordered by Namibia, Zambia, the Democratic Republic of Congo, and the Atlantic Ocean. The country has diverse landscapes, ranging from coastal plains to tropical forests, savannas, and highland plateaus. Angola’s culture is deeply influenced by Portuguese colonization, as Portuguese remains the official language, blending with African traditions in music, dance, and cuisine. The capital city, Luanda, is a bustling urban center and one of Africa’s fastest-growing cities. Traditional music styles such as semba and kizomba are internationally recognized. Angola is also rich in natural resources, particularly oil and diamonds, which have shaped its modern economy. Despite challenges from a long civil war, the country is experiencing reconstruction and development. Its cuisine includes dishes like funge (cassava porridge) and calulu (a stew made with fish or meat and vegetables). Angola reflects a mix of resilience, cultural pride, and natural beauty.",
//     domain: ".ao",
//     phoneCode: "+244",
//     flagUrl: "https://flagcdn.com/w320/ao.png",
//     facts: [
//       "Portuguese is the official language of Angola.",
//       "Angola is one of Africa’s top oil producers.",
//       "The traditional music style semba influenced Brazilian samba."
//     ],
//     population: 32800000,
//     continent: "Africa"
//   },
//   {
//     name: "Antigua and Barbuda",
//     info: "Antigua and Barbuda is a twin-island nation located in the Caribbean Sea. Antigua, the larger island, is famous for its 365 beaches—one for every day of the year—while Barbuda is more sparsely populated, known for its pristine pink-sand beaches and bird sanctuaries. The islands have a tropical maritime climate, making them attractive for tourism, which is the backbone of their economy. Culturally, the country has a vibrant Afro-Caribbean heritage, with calypso, reggae, and soca music playing important roles in festivals and daily life. Carnival is a highlight of the cultural calendar, showcasing colorful costumes, steel bands, and street parades. English is the official language, reflecting its colonial history under Britain, and cricket is the national sport. The capital city, St. John’s, on Antigua, is a bustling port with a mix of colonial architecture and modern development. Antigua and Barbuda’s natural beauty and rich traditions make it a popular travel destination.",
//     domain: ".ag",
//     phoneCode: "+1-268",
//     flagUrl: "https://flagcdn.com/w320/ag.png",
//     facts: [
//       "The nation has 365 beaches—one for every day of the year.",
//       "Barbuda is home to one of the world’s largest frigate bird colonies.",
//       "Tourism makes up most of the country’s GDP."
//     ],
//     population: 98000,
//     continent: "North America"
//   },
//   {
//     name: "Argentina",
//     info: "Argentina is the second-largest country in South America, stretching from the subtropical north to the subpolar south. It boasts diverse landscapes, from the Andes Mountains and Patagonia’s glaciers to Pampas grasslands and fertile valleys. The capital, Buenos Aires, is known as the ‘Paris of South America’ for its European-style architecture, tango culture, and vibrant nightlife. Argentina has a rich cultural identity influenced by Spanish, Italian, and indigenous heritage. Tango music and dance, born in Buenos Aires, are globally recognized symbols of the nation. The cuisine is famous for beef, particularly the asado (barbecue), along with empanadas and Malbec wine from Mendoza. Football is deeply ingrained in Argentine culture, with legends like Diego Maradona and Lionel Messi revered worldwide. Argentina’s cultural diversity, natural wonders like Iguazu Falls, and resilient spirit make it one of South America’s most dynamic nations.",
//     domain: ".ar",
//     phoneCode: "+54",
//     flagUrl: "https://flagcdn.com/w320/ar.png",
//     facts: [
//       "Argentina is home to both the highest and lowest points in the Southern Hemisphere.",
//       "Tango originated in Buenos Aires in the late 19th century.",
//       "Argentina is the eighth-largest country in the world."
//     ],
//     population: 45100000,
//     continent: "South America"
//   },
//   {
//     name: "Armenia",
//     info: "Armenia is a landlocked country in the South Caucasus, bordered by Turkey, Georgia, Azerbaijan, and Iran. Its landscape is dominated by rugged mountains, high plateaus, and deep valleys. The country has a rich history dating back thousands of years and was the first nation to adopt Christianity as its state religion in 301 AD. Armenian culture is deeply tied to its Christian heritage, seen in its medieval monasteries and unique khachkars (stone crosses). The capital, Yerevan, is one of the world’s oldest continuously inhabited cities, blending Soviet-era architecture with modern development. Armenian cuisine features lavash (traditional flatbread), khorovats (barbecue), and dolma. Music and dance are central cultural expressions, with duduk, a woodwind instrument, recognized by UNESCO as part of world heritage. Despite its small size, Armenia has made significant contributions in art, science, and literature. Its resilience and cultural pride remain defining aspects of Armenian identity.",
//     domain: ".am",
//     phoneCode: "+374",
//     flagUrl: "https://flagcdn.com/w320/am.png",
//     facts: [
//       "Armenia was the first country to adopt Christianity as a state religion.",
//       "Yerevan is older than Rome, founded in 782 BC.",
//       "Mount Ararat, a national symbol, lies just across the border in Turkey."
//     ],
//     population: 2960000,
//     continent: "Asia"
//   },
//   {
//     name: "Australia",
//     info: "Australia is the world’s sixth-largest country and the only nation to occupy an entire continent. Surrounded by the Indian and Pacific Oceans, it is famous for its diverse ecosystems, ranging from the Outback’s arid deserts to lush rainforests and the Great Barrier Reef, the world’s largest coral reef system. Its population is concentrated in coastal cities like Sydney, Melbourne, and Brisbane. Aboriginal and Torres Strait Islander peoples have lived on the continent for over 60,000 years, and their cultural traditions remain a vital part of national identity. Modern Australian culture blends British influences with multicultural traditions from immigration. The nation is passionate about sports, particularly cricket, rugby, and Australian rules football. Its cuisine highlights seafood, barbecues, and multicultural flavors. Australia is also known for unique wildlife, including kangaroos, koalas, and platypuses. The country’s balance of ancient heritage, modern urban life, and stunning natural landscapes makes it unique.",
//     domain: ".au",
//     phoneCode: "+61",
//     flagUrl: "https://flagcdn.com/w320/au.png",
//     facts: [
//       "Australia is the only country that is also a continent.",
//       "It is home to the Great Barrier Reef, the largest coral reef system.",
//       "The Outback covers about 70% of the country’s landmass."
//     ],
//     population: 25600000,
//     continent: "Oceania"
//   },
//   {
//     name: "Austria",
//     info: "Austria is a landlocked country in Central Europe, bordered by eight nations including Germany, Italy, and Switzerland. The country is famous for its Alpine landscapes, which make it a top destination for skiing and hiking. Vienna, the capital, is renowned for its imperial architecture, coffee houses, and classical music heritage. Austria has produced legendary composers such as Mozart, Haydn, and Strauss, cementing its reputation as the ‘land of music’. The culture blends Germanic traditions with Central European influences, seen in its folk dances, festivals, and cuisine. Austrian dishes like schnitzel, strudel, and sausages are world-famous. The country maintains a strong sense of cultural identity while being an integral part of modern Europe. With its scenic beauty, cultural sophistication, and historical significance, Austria is a nation where tradition and modernity coexist harmoniously.",
//     domain: ".at",
//     phoneCode: "+43",
//     flagUrl: "https://flagcdn.com/w320/at.png",
//     facts: [
//       "Austria is famous for its classical music heritage.",
//       "Vienna has been ranked as one of the world’s most livable cities.",
//       "The Alps cover nearly two-thirds of Austria’s land area."
//     ],
//     population: 9000000,
//     continent: "Europe"
//   },
//   {
//     name: "Azerbaijan",
//     info: "Azerbaijan is located in the South Caucasus region, bordered by the Caspian Sea, Russia, Georgia, Armenia, and Iran. The country’s geography includes the Caucasus Mountains, semi-arid plains, and lush lowlands. Its capital, Baku, is a modern city on the Caspian coast, known for its Flame Towers and historic old town. Azerbaijan’s culture blends Turkic, Persian, and Russian influences, reflected in its music, literature, and cuisine. Mugham, a traditional musical form, is recognized by UNESCO as part of world heritage. The country is also famous for carpet weaving, with Azerbaijani carpets valued worldwide. The national dish, plov (pilaf), is a staple of local cuisine. Azerbaijan’s economy has been shaped by its oil and gas reserves, but it also celebrates a rich cultural history. Known as the ‘Land of Fire’ due to its natural burning gas fields, Azerbaijan embodies both tradition and modern development.",
//     domain: ".az",
//     phoneCode: "+994",
//     flagUrl: "https://flagcdn.com/w320/az.png",
//     facts: [
//       "Azerbaijan is known as the 'Land of Fire' due to natural burning gas.",
//       "Baku is the lowest-lying national capital in the world.",
//       "Azerbaijani carpet weaving is a UNESCO-recognized tradition."
//     ],
//     population: 10100000,
//     continent: "Asia"
//   },
//   {
//     name: "Bahamas",
//     info: "The Bahamas is an archipelago of over 700 islands and cays in the Atlantic Ocean, located north of Cuba and east of Florida. Known for its turquoise waters, coral reefs, and white sandy beaches, it is a global tourism hotspot. Nassau, the capital, is a vibrant hub with colorful colonial architecture and bustling markets. Bahamian culture is a fusion of African, British, and Caribbean influences, expressed in music, festivals, and cuisine. Junkanoo, a lively street parade with costumes and music, is the most famous cultural celebration. English is the official language, and the islands have a relaxed yet lively lifestyle. The Bahamas’ economy relies heavily on tourism and offshore banking. Its cuisine features seafood, especially conch, prepared in fritters, salads, and chowders. The Bahamas is celebrated worldwide for its natural beauty, hospitality, and island traditions.",
//     domain: ".bs",
//     phoneCode: "+1-242",
//     flagUrl: "https://flagcdn.com/w320/bs.png",
//     facts: [
//       "The Bahamas is made up of over 700 islands, though only about 30 are inhabited.",
//       "Junkanoo is the most famous Bahamian festival.",
//       "Tourism accounts for more than half of its GDP."
//     ],
//     population: 393000,
//     continent: "North America"
//   },
//   {
//     name: "Bahrain",
//     info: "Bahrain is a small island nation in the Persian Gulf, connected to Saudi Arabia by the King Fahd Causeway. Despite its size, it has a rich history dating back to ancient Dilmun civilization. The geography consists of arid desert, low-lying coastlines, and a cluster of islands. Bahrain’s culture is a blend of Arab traditions with Persian and Indian influences, reflected in its music, crafts, and cuisine. The capital, Manama, is a modern city with skyscrapers, souks, and cultural landmarks. Pearl diving once formed the backbone of Bahrain’s economy, but today it thrives on banking, tourism, and oil. Islamic traditions shape daily life, yet Bahrain is also known for its relatively liberal environment in the Gulf. Traditional foods include machboos (rice with meat or fish) and halwa. With its mix of heritage and modernity, Bahrain represents a cultural and economic hub in the Middle East.",
//     domain: ".bh",
//     phoneCode: "+973",
//     flagUrl: "https://flagcdn.com/w320/bh.png",
//     facts: [
//       "Bahrain was once known for its pearl diving industry.",
//       "It is one of the smallest countries in Asia.",
//       "The King Fahd Causeway links Bahrain to Saudi Arabia."
//     ],
//     population: 1700000,
//     continent: "Asia"
//   },
//   {
//     name: "Bangladesh",
//     info: "Bangladesh is located in South Asia, bordered by India, Myanmar, and the Bay of Bengal. It has a fertile landscape crisscrossed by rivers like the Ganges, Brahmaputra, and Meghna, making it one of the most densely populated and agriculturally productive nations in the world. The Sundarbans mangrove forest, home to the Bengal tiger, is a UNESCO World Heritage site. Dhaka, the capital, is a bustling metropolis with vibrant markets and historic sites. Bangladeshi culture is rich in music, literature, and art, with traditions rooted in Bengali heritage. The Bengali language and literature, celebrated during International Mother Language Day, are central to national identity. Cuisine centers on rice, fish, lentils, and spices, with hilsa fish being iconic. Despite challenges such as floods and cyclones, Bangladesh is known for its resilience and thriving garment industry, which is one of the largest in the world.",
//     domain: ".bd",
//     phoneCode: "+880",
//     flagUrl: "https://flagcdn.com/w320/bd.png",
//     facts: [
//       "Bangladesh has the largest river delta in the world.",
//       "The Sundarbans mangrove forest is home to the Bengal tiger.",
//       "It is the world’s second-largest exporter of garments."
//     ],
//     population: 164700000,
//     continent: "Asia"
//   },
//   {
//     name: "Barbados",
//     info: "Barbados is an island nation in the Caribbean, located in the Atlantic Ocean east of the Windward Islands. Known for its golden beaches, coral reefs, and vibrant culture, it attracts tourists from around the world. The capital, Bridgetown, is a UNESCO World Heritage site with colonial architecture and lively markets. Barbados has a tropical climate with warm temperatures year-round. The culture reflects African, British, and Caribbean influences, with calypso and soca music being central to its festivals, especially Crop Over, the island’s biggest celebration. English is the official language, and cricket is the most popular sport, reflecting its colonial history. The cuisine includes flying fish and cou-cou, which is considered the national dish. Barbados has also earned global recognition as the birthplace of the music superstar Rihanna. With its strong cultural heritage and natural charm, Barbados embodies Caribbean vibrancy.",
//     domain: ".bb",
//     phoneCode: "+1-246",
//     flagUrl: "https://flagcdn.com/w320/bb.png",
//     facts: [
//       "Barbados is often called the 'Land of the Flying Fish'.",
//       "The island was a British colony until 1966.",
//       "Crop Over is its most famous festival."
//     ],
//     population: 287000,
//     continent: "North America"
//   },
//   {
//   name: "Belarus",
//   info: "Belarus is a landlocked country in Eastern Europe, bordered by Russia, Ukraine, Poland, Lithuania, and Latvia. The terrain is characterized by flat plains, forests, and over 11,000 lakes, making it one of Europe’s greenest countries. Minsk, the capital, is a modern city with wide boulevards, Soviet-style architecture, and vibrant cultural life. Belarusian culture is shaped by Slavic traditions, with folk songs, embroidery, and dance playing central roles. The Belarusian language, along with Russian, is spoken widely, reflecting the nation’s history and influences. The cuisine includes hearty dishes such as draniki (potato pancakes) and borscht. Belarus has a strong tradition in literature, ballet, and classical music. Known as the 'Lungs of Europe' due to its vast forests, Belarus has preserved a strong connection to its natural environment and cultural identity.",
//   domain: ".by",
//   phoneCode: "+375",
//   flagUrl: "https://flagcdn.com/w320/by.png",
//   facts: [
//     "Belarus is home to Europe’s largest primeval forest, Białowieża Forest.",
//     "Potato dishes are a staple of Belarusian cuisine.",
//     "Minsk was almost completely rebuilt after World War II."
//   ],
//   population: 9440000,
//   continent: "Europe"
// },
// {
//   name: "Belgium",
//   info: "Belgium is a Western European nation bordered by France, Germany, Luxembourg, and the Netherlands. It has a mix of flat coastal plains, rolling hills, and the Ardennes forest. The capital, Brussels, serves as the de facto capital of the European Union and NATO. Belgium is culturally diverse, with Dutch-speaking Flanders in the north, French-speaking Wallonia in the south, and a small German-speaking community in the east. This linguistic and cultural variety is reflected in its rich traditions, architecture, and cuisine. Belgium is world-famous for its chocolates, waffles, and beer, with a brewing tradition that dates back centuries. Art and history also play a key role in Belgian identity, with renowned painters like René Magritte and Pieter Bruegel originating here. Festivals, carnivals, and cycling culture thrive across the country.",
//   domain: ".be",
//   phoneCode: "+32",
//   flagUrl: "https://flagcdn.com/w320/be.png",
//   facts: [
//     "Belgium produces over 1,000 varieties of beer.",
//     "The country has three official languages: Dutch, French, and German.",
//     "Brussels is home to the headquarters of the European Union."
//   ],
//   population: 11500000,
//   continent: "Europe"
// },
// {
//   name: "Belize",
//   info: "Belize is a small country in Central America, bordered by Mexico, Guatemala, and the Caribbean Sea. It boasts lush jungles, rivers, and the second-largest barrier reef in the world, making it a hotspot for biodiversity and eco-tourism. The Great Blue Hole, a giant marine sinkhole, is one of Belize’s most iconic natural attractions. Culturally, Belize is a melting pot with influences from Mayan, Creole, Mestizo, Garifuna, and European traditions. English is the official language, making it unique in the region. Belizean music includes punta and brukdown, and cultural festivals celebrate the diverse heritage of the nation. The capital, Belmopan, is a planned city, while Belize City is the largest urban center. Traditional foods include rice and beans, tamales, and fresh seafood. Belize’s natural beauty and cultural diversity make it a vibrant destination in the Caribbean and Central America.",
//   domain: ".bz",
//   phoneCode: "+501",
//   flagUrl: "https://flagcdn.com/w320/bz.png",
//   facts: [
//     "Belize is home to the Great Blue Hole, a famous diving site.",
//     "English is the official language, though many other languages are spoken.",
//     "Over 60% of Belize is covered by forests."
//   ],
//   population: 420000,
//   continent: "North America"
// },
// {
//   name: "Benin",
//   info: "Benin is a West African country bordered by Togo, Nigeria, Burkina Faso, Niger, and the Atlantic Ocean. Its geography features coastal lagoons, savannas, and tropical forests. Porto-Novo is the capital, but Cotonou is the largest city and economic hub. Benin is often regarded as the birthplace of the ancient Kingdom of Dahomey, which has left a lasting cultural legacy in art, music, and traditions. Voodoo originated in Benin and remains a significant part of cultural life. The country has a rich heritage of storytelling, drumming, and dance. Agriculture, particularly cotton, forms the backbone of the economy. Benin’s cuisine includes maize, rice, yams, and fish-based stews. The country is known for its colorful markets and lively festivals. Despite being small, Benin holds a significant place in African history and culture.",
//   domain: ".bj",
//   phoneCode: "+229",
//   flagUrl: "https://flagcdn.com/w320/bj.png",
//   facts: [
//     "Benin is the birthplace of the Vodun (Voodoo) religion.",
//     "The Dahomey Kingdom was a powerful pre-colonial state.",
//     "French is the official language."
//   ],
//   population: 12100000,
//   continent: "Africa"
// },
// {
//   name: "Bhutan",
//   info: "Bhutan is a small Himalayan kingdom bordered by India and China. Known as the ‘Land of the Thunder Dragon’, it is famous for its stunning mountain landscapes, monasteries, and deep-rooted Buddhist traditions. The capital, Thimphu, blends traditional architecture with modern life, while Paro is home to the iconic Tiger’s Nest Monastery. Bhutan places strong emphasis on preserving its cultural heritage and natural environment, measuring progress through Gross National Happiness instead of GDP. The majority of the population practices Vajrayana Buddhism, which deeply influences art, festivals, and daily life. Traditional clothing, such as the gho for men and kira for women, is widely worn. Agriculture remains central to the economy, with rice, maize, and potatoes as staples. The cuisine often features chili and cheese dishes. Bhutan’s isolation has helped preserve its traditions, making it one of the most unique countries in the world.",
//   domain: ".bt",
//   phoneCode: "+975",
//   flagUrl: "https://flagcdn.com/w320/bt.png",
//   facts: [
//     "Bhutan measures national progress using Gross National Happiness.",
//     "It is one of the few carbon-negative countries in the world.",
//     "The Tiger’s Nest Monastery is a famous landmark."
//   ],
//   population: 770000,
//   continent: "Asia"
// },
// {
//   name: "Bolivia",
//   info: "Bolivia is a landlocked country in South America, bordered by Brazil, Paraguay, Argentina, Chile, and Peru. It is one of the most geographically diverse nations, with the Andes Mountains, the Amazon Basin, and the Altiplano plateau shaping its landscape. The Salar de Uyuni, the world’s largest salt flat, is one of Bolivia’s most iconic natural wonders. Bolivia is also rich in cultural diversity, with 36 recognized indigenous groups, including the Aymara and Quechua peoples. Spanish, Quechua, and Aymara are widely spoken. The capital cities are La Paz (administrative) and Sucre (constitutional), both known for their colonial architecture and vibrant markets. Bolivian culture is celebrated in music, colorful festivals, and traditional dances such as the Diablada. The cuisine includes quinoa, potatoes, and salteñas (savory pastries). Bolivia is often described as a country where tradition and modernity coexist within breathtaking natural beauty.",
//   domain: ".bo",
//   phoneCode: "+591",
//   flagUrl: "https://flagcdn.com/w320/bo.png",
//   facts: [
//     "Bolivia has two capitals: La Paz and Sucre.",
//     "The Salar de Uyuni is the world’s largest salt flat.",
//     "It has one of the highest percentages of indigenous people in South America."
//   ],
//   population: 11600000,
//   continent: "South America"
// },
// {
//   name: "Bosnia and Herzegovina",
//   info: "Bosnia and Herzegovina is a Balkan nation located in Southeastern Europe, bordered by Croatia, Serbia, and Montenegro. The country features mountainous terrain, rivers, and medieval villages. Sarajevo, the capital, is historically known as the meeting point of East and West, with Ottoman, Austro-Hungarian, and Slavic influences evident in its architecture and culture. Bosnia and Herzegovina has a rich tradition of music, from sevdalinka folk songs to modern pop and rock. The cuisine reflects Turkish, Mediterranean, and Central European flavors, with dishes like cevapi, pita, and baklava being popular. Religious diversity is part of its identity, with Islam, Orthodoxy, and Catholicism coexisting. The country is also known for its natural beauty, such as the waterfalls of Kravica and the historic bridge of Mostar. Despite a turbulent recent past, Bosnia and Herzegovina is rebuilding as a culturally vibrant nation.",
//   domain: ".ba",
//   phoneCode: "+387",
//   flagUrl: "https://flagcdn.com/w320/ba.png",
//   facts: [
//     "The Stari Most (Old Bridge) in Mostar is a UNESCO World Heritage site.",
//     "Sarajevo hosted the 1984 Winter Olympics.",
//     "It is one of the most ethnically diverse countries in Europe."
//   ],
//   population: 3280000,
//   continent: "Europe"
// },
// {
//   name: "Botswana",
//   info: "Botswana is a landlocked country in Southern Africa, bordered by Namibia, Zimbabwe, Zambia, and South Africa. Much of its land is covered by the Kalahari Desert, but it is also home to the Okavango Delta, a unique inland delta that supports incredible wildlife diversity. Botswana has one of the strongest conservation records in Africa, with nearly 40% of its land dedicated to protected areas and national parks. Gaborone, the capital, is a growing city, while the country’s rural areas maintain strong traditional cultures. Tswana culture emphasizes respect for community and heritage, expressed through music, dance, and oral traditions. English is the official language, while Setswana is widely spoken. Botswana’s economy relies heavily on diamond mining, but tourism and agriculture also play important roles. Known for its political stability and wildlife-rich safaris, Botswana is often considered a model of African development.",
//   domain: ".bw",
//   phoneCode: "+267",
//   flagUrl: "https://flagcdn.com/w320/bw.png",
//   facts: [
//     "The Okavango Delta is one of the world’s largest inland deltas.",
//     "Diamonds are a major part of Botswana’s economy.",
//     "Nearly 40% of its land is protected for conservation."
//   ],
//   population: 2400000,
//   continent: "Africa"
// },
// {
//   name: "Brazil",
//   info: "Brazil is the largest country in South America, bordered by every country on the continent except Chile and Ecuador. Its geography is vast and diverse, including the Amazon Rainforest, the Pantanal wetlands, and miles of Atlantic coastline with famous beaches like Copacabana. Brazil is a cultural powerhouse, known for samba, bossa nova, and Carnival, one of the world’s largest festivals. The capital, Brasília, is a planned city recognized for its modernist architecture, while Rio de Janeiro and São Paulo are global centers of culture, economy, and sports. Portuguese is the official language, making Brazil unique in Latin America. Football is a national passion, with Brazil producing legendary players like Pelé, Ronaldinho, and Neymar. Brazilian cuisine includes feijoada, pão de queijo, and a variety of tropical fruits. As one of the world’s most biodiverse nations, Brazil combines natural beauty with a vibrant cultural identity.",
//   domain: ".br",
//   phoneCode: "+55",
//   flagUrl: "https://flagcdn.com/w320/br.png",
//   facts: [
//     "Brazil is the only Portuguese-speaking country in South America.",
//     "The Amazon Rainforest covers nearly 60% of the country.",
//     "Brazil has won the FIFA World Cup five times."
//   ],
//   population: 212600000,
//   continent: "South America"
// },
// {
//   name: "Brunei",
//   info: "Brunei is a small, oil-rich nation located on the island of Borneo in Southeast Asia, bordered by Malaysia and the South China Sea. The country is known for its wealth derived from petroleum and natural gas reserves, which provide its citizens with high living standards. Brunei’s geography includes tropical rainforests, mangroves, and coastal areas. Bandar Seri Begawan, the capital, is home to the stunning Sultan Omar Ali Saifuddien Mosque, a symbol of Islamic architecture. The culture is influenced by Malay traditions and Islam, which shapes daily life and governance. Brunei is a monarchy, ruled by one of the world’s longest-reigning monarchs, the Sultan of Brunei. The cuisine includes dishes like nasi katok, satay, and beef rendang. Despite its small size, Brunei preserves its traditions while embracing modern development.",
//   domain: ".bn",
//   phoneCode: "+673",
//   flagUrl: "https://flagcdn.com/w320/bn.png",
//   facts: [
//     "Brunei is one of the richest nations in the world due to oil and gas.",
//     "It is an absolute monarchy ruled by the Sultan.",
//     "Over 70% of the country is covered in rainforest."
//   ],
//   population: 440000,
//   continent: "Asia"
// },
// {
//   name: "Bulgaria",
//   info: "Bulgaria is a Balkan country in Southeastern Europe, bordered by Romania, Serbia, North Macedonia, Greece, Turkey, and the Black Sea. The landscape is diverse, with mountains, plains, rivers, and a coastline along the Black Sea. Sofia, the capital, is a historic city blending Roman, Ottoman, and Soviet influences. Bulgaria has a rich cultural heritage shaped by Thracian, Slavic, and Byzantine traditions. It is known for its folklore, music, and traditional costumes, as well as Orthodox Christian monasteries and churches. The Cyrillic alphabet, widely used in Eastern Europe, originated here. Bulgarian cuisine includes yogurt, banitsa (pastry with cheese), and grilled meats. The country is also famous for its rose oil production, used in perfumes worldwide. With a mix of history, natural beauty, and cultural depth, Bulgaria is a key part of the Balkan region.",
//   domain: ".bg",
//   phoneCode: "+359",
//   flagUrl: "https://flagcdn.com/w320/bg.png",
//   facts: [
//     "Bulgaria is the birthplace of the Cyrillic alphabet.",
//     "It is one of the world’s largest producers of rose oil.",
//     "The country has some of Europe’s oldest cities, including Plovdiv."
//   ],
//   population: 6900000,
//   continent: "Europe"
// },
// {
//   name: "Burkina Faso",
//   info: "Burkina Faso is a landlocked country in West Africa, bordered by Mali, Niger, Benin, Togo, Ghana, and Côte d'Ivoire. The geography is largely flat with savannas and some scattered hills, and the climate alternates between a dry season and a rainy season. Culturally, Burkina Faso is very diverse, with over 60 ethnic groups, the Mossi being the largest. The country is famous for its strong traditions in music, dance, and storytelling, with the balafon and djembe drums playing key roles in cultural life. Ouagadougou, the capital, is a hub of cultural festivals, especially the FESPACO film festival, which is Africa’s largest. Despite economic challenges, Burkinabé society is rich in communal ties and traditional values. Agriculture is the mainstay of the economy, with cotton being the most important cash crop. Artisanship in bronze, weaving, and masks is also notable, reflecting deep cultural heritage passed down through generations.",
//   domain: ".bf",
//   phoneCode: "+226",
//   flagUrl: "https://flagcdn.com/w320/bf.png",
//   facts: [
//     "Burkina Faso means 'Land of Upright People'.",
//     "It hosts Africa’s largest film festival, FESPACO.",
//     "Over 60 ethnic groups live within its borders."
//   ],
//   population: 20900000,
//   continent: "Africa"
// },
// {
//   name: "Burundi",
//   info: "Burundi is a small, landlocked country in East Africa, bordered by Rwanda, Tanzania, and the Democratic Republic of Congo. It is part of the African Great Lakes region, with Lake Tanganyika forming much of its southwestern border. The country is known for its rolling hills, fertile valleys, and moderate climate. Agriculture is the backbone of the economy, with coffee and tea being the major exports. Burundi’s culture is shaped by traditions of the Hutu, Tutsi, and Twa peoples. Drumming is central to Burundian identity, with the Royal Drummers internationally renowned for their performances. Despite political instability in recent decades, community life and traditions remain strong. Music, dance, and storytelling continue to play a vital role in the preservation of cultural values. The cuisine typically includes beans, bananas, cassava, and fish from Lake Tanganyika.",
//   domain: ".bi",
//   phoneCode: "+257",
//   flagUrl: "https://flagcdn.com/w320/bi.png",
//   facts: [
//     "Lake Tanganyika, one of the world’s deepest lakes, borders Burundi.",
//     "Traditional drumming is a UNESCO cultural heritage.",
//     "Agriculture employs about 90% of the population."
//   ],
//   population: 11800000,
//   continent: "Africa"
// },
// {
//   name: "Cabo Verde",
//   info: "Cabo Verde, also known as Cape Verde, is an island nation off the northwest coast of Africa in the Atlantic Ocean. It consists of ten volcanic islands, some lush and green while others are arid. The country has a tropical climate moderated by ocean winds. Cabo Verde’s culture is a fusion of African and Portuguese influences, reflected in its music, cuisine, and traditions. The islands are famous for morna music, a soulful style popularized by Cesária Évora. Portuguese is the official language, but Cape Verdean Creole is widely spoken in daily life. The economy relies heavily on tourism, remittances, and services. The vibrant markets, festivals, and colorful houses showcase the lively spirit of the people. Despite limited natural resources, Cabo Verde has one of the most stable democracies in Africa and is known for its hospitality.",
//   domain: ".cv",
//   phoneCode: "+238",
//   flagUrl: "https://flagcdn.com/w320/cv.png",
//   facts: [
//     "Cabo Verde is made up of 10 volcanic islands.",
//     "It is known worldwide for morna music.",
//     "The country has one of Africa’s most stable democracies."
//   ],
//   population: 560000,
//   continent: "Africa"
// },
// {
//   name: "Cambodia",
//   info: "Cambodia is a Southeast Asian country bordered by Thailand, Laos, Vietnam, and the Gulf of Thailand. The Mekong River and Tonlé Sap Lake are vital to the country’s geography and agriculture. Cambodia is home to Angkor Wat, the world’s largest religious monument and a symbol of Khmer heritage. The culture is deeply influenced by Theravada Buddhism, which is practiced by the majority of the population. Traditional dance, silk weaving, and shadow puppetry are central to Cambodian arts. Despite a tragic history under the Khmer Rouge, Cambodia has rebuilt its cultural identity and continues to grow economically, largely through agriculture, textiles, and tourism. The cuisine is diverse, with rice and freshwater fish as staples. Phnom Penh, the capital, is a mix of colonial architecture, bustling markets, and Buddhist temples.",
//   domain: ".kh",
//   phoneCode: "+855",
//   flagUrl: "https://flagcdn.com/w320/kh.png",
//   facts: [
//     "Angkor Wat is featured on the national flag.",
//     "Over 90% of Cambodians practice Buddhism.",
//     "The Tonlé Sap Lake changes direction of flow twice a year."
//   ],
//   population: 16700000,
//   continent: "Asia"
// },
// {
//   name: "Cameroon",
//   info: "Cameroon is located in Central Africa, bordered by Nigeria, Chad, the Central African Republic, Equatorial Guinea, Gabon, and the Republic of Congo. Its geography is diverse, with coastal plains, mountains, savannas, and rainforests. Mount Cameroon, an active volcano, is the highest peak in West Africa. Known as 'Africa in Miniature', Cameroon reflects nearly all of Africa’s climates and landscapes. The culture is equally diverse, with over 250 ethnic groups and rich traditions in music, dance, and art. Makossa and Bikutsi are popular music styles originating here. The country’s economy is based on agriculture, oil, and forestry. French and English are both official languages, a legacy of colonial history. Cuisine includes dishes like ndolé (vegetable stew) and grilled fish. Festivals and rituals, often tied to agriculture or spiritual practices, are important to community life.",
//   domain: ".cm",
//   phoneCode: "+237",
//   flagUrl: "https://flagcdn.com/w320/cm.png",
//   facts: [
//     "Cameroon is called 'Africa in Miniature' for its diversity.",
//     "Mount Cameroon is one of Africa’s largest volcanoes.",
//     "It has over 250 ethnic groups."
//   ],
//   population: 26500000,
//   continent: "Africa"
// },
// {
//   name: "Canada",
//   info: "Canada is the second-largest country in the world, stretching from the Atlantic Ocean to the Pacific and northward into the Arctic. Its geography is incredibly varied, with vast forests, prairies, mountains, and tundra. The country is known for its natural beauty, including the Rocky Mountains, Niagara Falls, and countless lakes. Canada’s culture reflects a blend of Indigenous heritage, French and British colonial influences, and multiculturalism from immigrants worldwide. The official languages are English and French, with Indigenous languages also recognized in many regions. Canada values diversity, tolerance, and inclusivity, which are reflected in its policies and society. It is also renowned for its high standard of living, education, and healthcare systems. Canadian identity is tied to outdoor activities such as hockey, skiing, and canoeing, as well as a rich tradition of arts, literature, and music.",
//   domain: ".ca",
//   phoneCode: "+1",
//   flagUrl: "https://flagcdn.com/w320/ca.png",
//   facts: [
//     "Canada has the world’s longest coastline.",
//     "It recognizes both English and French as official languages.",
//     "Over 60% of the world’s lakes are in Canada."
//   ],
//   population: 38000000,
//   continent: "North America"
// },
// {
//   name: "Central African Republic",
//   info: "The Central African Republic (CAR) is a landlocked country in Central Africa, bordered by Chad, Sudan, South Sudan, the Democratic Republic of Congo, the Republic of Congo, and Cameroon. The landscape is dominated by savannas, with tropical forests in the south and dry Sahel zones in the north. The Ubangi River is a major waterway. The culture is diverse, with over 80 ethnic groups, each with its own traditions in music, dance, and storytelling. Despite poverty and political challenges, the people maintain strong community ties and cultural expression. Traditional music often incorporates drums, harps, and string instruments, with dances performed during social and spiritual ceremonies. Subsistence farming is the primary livelihood, with cassava, maize, and millet being staple foods. The CAR’s biodiversity includes elephants, gorillas, and rare bird species, particularly in Dzanga-Sangha National Park.",
//   domain: ".cf",
//   phoneCode: "+236",
//   flagUrl: "https://flagcdn.com/w320/cf.png",
//   facts: [
//     "The CAR is home to Dzanga-Sangha, a UNESCO World Heritage site.",
//     "It has over 80 different ethnic groups.",
//     "Diamonds are a key natural resource."
//   ],
//   population: 4900000,
//   continent: "Africa"
// },
// {
//   name: "Chad",
//   info: "Chad is a landlocked country in north-central Africa, bordered by Libya, Sudan, the Central African Republic, Cameroon, Nigeria, and Niger. Its geography includes the Sahara Desert in the north, arid Sahel zones, and fertile savannas in the south. Lake Chad, once one of Africa’s largest lakes, has significantly shrunk but remains crucial for local livelihoods. The culture reflects influences from over 200 ethnic groups, with Arabic and French as the official languages. Islam and Christianity are the major religions. Traditional music and dance are integral to ceremonies and storytelling. Agriculture and livestock are the main economic activities, with cotton being a major cash crop. Despite challenges such as desertification and poverty, Chad’s cultural diversity and resilience are remarkable. N'Djamena, the capital, is a lively center of trade and cultural exchange.",
//   domain: ".td",
//   phoneCode: "+235",
//   flagUrl: "https://flagcdn.com/w320/td.png",
//   facts: [
//     "Chad is sometimes called 'The Babel Tower of the World' due to its 200+ ethnic groups.",
//     "Lake Chad has shrunk dramatically over the last decades.",
//     "The Zakouma National Park is home to elephants and lions."
//   ],
//   population: 17000000,
//   continent: "Africa"
// },
// {
//   name: "Chile",
//   info: "Chile is a long, narrow country stretching along South America’s western edge, bordered by Peru, Bolivia, Argentina, and the Pacific Ocean. Its geography is extremely diverse, featuring the Atacama Desert in the north, fertile valleys in the center, and glaciers and fjords in the south. The Andes Mountains run along its eastern border. Chile’s culture combines Indigenous traditions, Spanish colonial heritage, and modern influences. Santiago, the capital, is a vibrant metropolis, while Valparaíso is renowned for its colorful houses and street art. Chilean identity is deeply tied to music, dance, and literature, with the cueca recognized as the national dance. The country is also known for producing world-class wines. Festivals, such as Fiestas Patrias in September, celebrate national pride. The cuisine includes empanadas, seafood, and asado barbecues. Chile’s stability and development make it one of the strongest economies in South America.",
//   domain: ".cl",
//   phoneCode: "+56",
//   flagUrl: "https://flagcdn.com/w320/cl.png",
//   facts: [
//     "Chile has the world’s driest desert, the Atacama.",
//     "It is one of the largest producers of copper.",
//     "Easter Island, famous for its moai statues, belongs to Chile."
//   ],
//   population: 19100000,
//   continent: "South America"
// },
// {
//   name: "China",
//   info: "China, located in East Asia, is the world’s most populous country and the fourth largest by area. It has a diverse geography that includes deserts, mountains, plateaus, fertile river valleys, and extensive coastlines. Major rivers such as the Yangtze and Yellow River have supported ancient civilizations for thousands of years. Chinese culture is one of the world’s oldest, with significant contributions in philosophy, art, science, and technology. Confucianism, Taoism, and Buddhism have deeply influenced society. Today, China blends modern development with ancient traditions, visible in cities like Beijing, Shanghai, and Xi’an. The Great Wall, Forbidden City, and Terracotta Army are iconic cultural landmarks. Chinese cuisine varies widely by region, from spicy Sichuan dishes to Cantonese dim sum. Calligraphy, martial arts, and traditional festivals like Lunar New Year remain important cultural elements. China’s rapid economic growth has made it a major global power.",
//   domain: ".cn",
//   phoneCode: "+86",
//   flagUrl: "https://flagcdn.com/w320/cn.png",
//   facts: [
//     "China is the world’s most populous country.",
//     "The Great Wall of China is over 21,000 km long.",
//     "Chinese culture dates back more than 5,000 years."
//   ],
//   population: 1400000000,
//   continent: "Asia"
// },
// {
//   name: "Colombia",
//   info: "Colombia is a country in northern South America, bordered by Venezuela, Brazil, Peru, Ecuador, Panama, the Pacific Ocean, and the Caribbean Sea. Its geography is diverse, including the Andes Mountains, Amazon rainforest, Caribbean beaches, and coffee-growing highlands. Colombia is famous for its vibrant culture, where music and dance play central roles, particularly cumbia and salsa. The country has a strong literary and artistic heritage, with Gabriel García Márquez, a Nobel laureate, being one of its most renowned authors. Colombian cuisine features dishes such as arepas, bandeja paisa, and tropical fruits. Bogotá, the capital, and Medellín are cultural and innovation hubs. Festivals like the Barranquilla Carnival highlight the country’s lively spirit. Despite challenges in the past, Colombia is recognized today for its biodiversity, rich traditions, and growing tourism industry.",
//   domain: ".co",
//   phoneCode: "+57",
//   flagUrl: "https://flagcdn.com/w320/co.png",
//   facts: [
//     "Colombia is the world’s second-most biodiverse country.",
//     "It is famous for high-quality coffee.",
//     "The Barranquilla Carnival is one of the largest in the world."
//   ],
//   population: 50800000,
//   continent: "South America"
// },
// {
//   name: "Comoros",
//   info: "Comoros is a volcanic archipelago in the Indian Ocean, located between Madagascar and Mozambique. The islands are lush and tropical, with sandy beaches, mangroves, and volcanic peaks such as Mount Karthala. Its culture blends African, Arab, and French influences, with Islam playing a central role in daily life. Traditional dances, Swahili-influenced music, and folk tales are part of its cultural identity. Agriculture, particularly vanilla, cloves, and ylang-ylang, is central to the economy. The islands’ diverse cuisine combines seafood, coconut, and spices, reflecting its multicultural heritage.",
//   domain: ".km",
//   phoneCode: "+269",
//   flagUrl: "https://flagcdn.com/w320/km.png",
//   facts: [
//     "Comoros is one of the world's largest producers of ylang-ylang.",
//     "It is among the smallest African countries by land area.",
//     "Mount Karthala is an active volcano."
//   ],
//   population: 870000,
//   continent: "Africa"
// },
// {
//   name: "Congo, Democratic Republic of the",
//   info: "The Democratic Republic of the Congo (DRC) is the second-largest country in Africa, located in Central Africa. It has vast rainforests, the Congo River, and immense biodiversity, making it one of the most resource-rich nations in the world. Despite abundant natural wealth, including minerals, the DRC has faced long-standing political and social challenges. Its culture is rich with music, including Congolese rumba and soukous, which are internationally popular. The people are ethnically diverse, with hundreds of languages spoken, though French is the official language. Kinshasa, the capital, is a hub for African arts and culture.",
//   domain: ".cd",
//   phoneCode: "+243",
//   flagUrl: "https://flagcdn.com/w320/cd.png",
//   facts: [
//     "The Congo River is the deepest river in the world.",
//     "The DRC is home to the endangered bonobo ape.",
//     "Kinshasa is one of the largest cities in Africa."
//   ],
//   population: 89560000,
//   continent: "Africa"
// },
// {
//   name: "Congo, Republic of the",
//   info: "The Republic of the Congo is located in Central Africa, bordered by Gabon, Cameroon, the Central African Republic, the Democratic Republic of Congo, and the Atlantic Ocean. Its terrain includes coastal plains, forests, and the basin of the Congo River. The economy is heavily reliant on oil, though agriculture and forestry also play roles. Congolese culture reflects both traditional customs and French colonial influence. Music and dance are vibrant, with genres like soukous being popular. Brazzaville, the capital, is known for its cultural life and historical significance.",
//   domain: ".cg",
//   phoneCode: "+242",
//   flagUrl: "https://flagcdn.com/w320/cg.png",
//   facts: [
//     "Brazzaville is located directly across the river from Kinshasa, DRC.",
//     "Forests cover about two-thirds of the Republic of Congo.",
//     "It is one of Africa's top oil producers."
//   ],
//   population: 5518000,
//   continent: "Africa"
// },
// {
//   name: "Costa Rica",
//   info: "Costa Rica is a Central American country bordered by Nicaragua, Panama, the Pacific Ocean, and the Caribbean Sea. Known for its biodiversity, it is home to rainforests, volcanoes, and pristine beaches. The country is a leader in eco-tourism and renewable energy, with protected national parks covering a quarter of its land. Its culture blends Spanish influences with indigenous traditions, and 'Pura Vida' (pure life) is a national motto expressing a laid-back lifestyle. The cuisine features rice, beans, and fresh tropical fruits. Costa Rica has no standing army, focusing instead on education and healthcare.",
//   domain: ".cr",
//   phoneCode: "+506",
//   flagUrl: "https://flagcdn.com/w320/cr.png",
//   facts: [
//     "Costa Rica abolished its army in 1949.",
//     "It has over 5% of the world’s biodiversity.",
//     "Renewable energy powers almost all of the country."
//   ],
//   population: 5094000,
//   continent: "North America"
// },
// {
//   name: "Croatia",
//   info: "Croatia is a European country located on the Adriatic Sea, bordered by Slovenia, Hungary, Serbia, Bosnia and Herzegovina, and Montenegro. Its coastline is famous for thousands of islands, medieval towns, and crystal-clear waters. Inland regions include mountains, rivers, and fertile plains. Croatian culture reflects Slavic, Roman, and Venetian influences, visible in architecture, language, and traditions. Dubrovnik and Split are major cultural centers, attracting tourists worldwide. Croatia is known for its cuisine that combines Mediterranean and Central European flavors. Traditional music, folk costumes, and dances remain an integral part of cultural life.",
//   domain: ".hr",
//   phoneCode: "+385",
//   flagUrl: "https://flagcdn.com/w320/hr.png",
//   facts: [
//     "Dubrovnik is known as the 'Pearl of the Adriatic.'",
//     "The necktie (cravat) originated in Croatia.",
//     "Croatia has over 1,000 islands along its coast."
//   ],
//   population: 4048000,
//   continent: "Europe"
// },
// {
//   name: "Cuba",
//   info: "Cuba is the largest island in the Caribbean, located south of Florida and the Bahamas. It has fertile plains, mountains, and beautiful coastlines with white-sand beaches. The culture is a mix of Spanish, African, and Caribbean influences, evident in its music, dance, and traditions. Havana, the capital, is famous for its colonial architecture, classic cars, and vibrant nightlife. Cuban music genres like salsa, son, and mambo are known worldwide. Despite economic challenges, Cuba maintains a strong focus on healthcare and education. Cuban cuisine blends Spanish and African elements, with dishes like rice and beans as staples.",
//   domain: ".cu",
//   phoneCode: "+53",
//   flagUrl: "https://flagcdn.com/w320/cu.png",
//   facts: [
//     "Cuba has one of the highest literacy rates in the world.",
//     "Classic American cars from the 1950s are still common in Cuba.",
//     "It is the birthplace of salsa music."
//   ],
//   population: 11330000,
//   continent: "North America"
// },
// {
//   name: "Cyprus",
//   info: "Cyprus is an island nation in the eastern Mediterranean, south of Turkey. It has a varied landscape, with mountains, forests, and beautiful beaches. The island is historically significant, influenced by Greek, Roman, Byzantine, and Ottoman civilizations. Today, it is divided into the Republic of Cyprus and the Turkish-controlled north. The culture reflects both Greek and Middle Eastern traditions, with rich folklore, music, and cuisine. Halloumi cheese is a well-known specialty. Cyprus has a Mediterranean climate, making it a popular tourist destination for sun, sea, and historical sites.",
//   domain: ".cy",
//   phoneCode: "+357",
//   flagUrl: "https://flagcdn.com/w320/cy.png",
//   facts: [
//     "Cyprus is one of the oldest wine-producing regions in the world.",
//     "Halloumi cheese originated in Cyprus.",
//     "The island has been divided since 1974."
//   ],
//   population: 1207000,
//   continent: "Europe"
// },
// {
//   name: "Czechia (Czech Republic)",
//   info: "Czechia, also known as the Czech Republic, is a landlocked country in Central Europe bordered by Germany, Austria, Slovakia, and Poland. Its geography includes rolling hills, rivers, and historic cities. Prague, the capital, is famous for its medieval architecture, Charles Bridge, and cultural vibrancy. Czechia has a rich history, being part of the Austro-Hungarian Empire and later Czechoslovakia. The culture emphasizes literature, music, and brewing traditions, as Czech beer is world-renowned. Traditional cuisine features dishes like dumplings, roasted meats, and hearty soups. Folk traditions remain strong in rural areas.",
//   domain: ".cz",
//   phoneCode: "+420",
//   flagUrl: "https://flagcdn.com/w320/cz.png",
//   facts: [
//     "Czechia is home to the largest ancient castle complex in the world (Prague Castle).",
//     "It has one of the highest beer consumptions per capita globally.",
//     "The Czech language belongs to the Slavic family."
//   ],
//   population: 10700000,
//   continent: "Europe"
// },
// {
//   name: "Denmark",
//   info: "Denmark is a Scandinavian country in Northern Europe, consisting of the Jutland Peninsula and many islands, bordered by Germany and surrounded by the North and Baltic Seas. Its geography includes flat farmlands, sandy coasts, and islands like Zealand and Funen. Danish culture emphasizes design, architecture, and the concept of 'hygge'—a sense of coziness and well-being. Copenhagen, the capital, is a hub for culture, cycling, and gastronomy. Denmark has a strong welfare state, providing high-quality healthcare and education. Folk traditions, Viking heritage, and modern innovations coexist in Danish life.",
//   domain: ".dk",
//   phoneCode: "+45",
//   flagUrl: "https://flagcdn.com/w320/dk.png",
//   facts: [
//     "Denmark is consistently ranked as one of the happiest countries in the world.",
//     "The Danish flag (Dannebrog) is the oldest national flag still in use.",
//     "Copenhagen is famous for cycling culture."
//   ],
//   population: 5831000,
//   continent: "Europe"
// },
// {
//   name: "Djibouti",
//   info: "Djibouti is a small country in the Horn of Africa, bordered by Eritrea, Ethiopia, Somalia, and the Red Sea. It has arid landscapes, salt lakes like Lake Assal, and volcanic formations. The country’s location makes it strategically important as a maritime hub. Its culture is influenced by Somali, Afar, Arab, and French heritage. Islam is the dominant religion, and French and Arabic are official languages. Djibouti City, the capital, is a busy port. Traditional music, storytelling, and dances are important aspects of cultural life.",
//   domain: ".dj",
//   phoneCode: "+253",
//   flagUrl: "https://flagcdn.com/w320/dj.png",
//   facts: [
//     "Lake Assal is one of the saltiest bodies of water on Earth.",
//     "Djibouti hosts military bases from several countries due to its strategic location.",
//     "It has one of the hottest climates in the world."
//   ],
//   population: 988000,
//   continent: "Africa"
// },
// {
//   name: "Dominica",
//   info: "Dominica is a small island nation in the Caribbean, located between Guadeloupe and Martinique. Known as the 'Nature Island,' it has lush rainforests, waterfalls, hot springs, and volcanic peaks, including Morne Trois Pitons. Dominica’s culture blends African, French, and Carib indigenous influences. Traditional music like cadence and creole cuisine are central to its identity. The island is less touristy than its neighbors, offering eco-tourism and cultural authenticity. Agriculture, particularly bananas, also plays a major role in the economy.",
//   domain: ".dm",
//   phoneCode: "+1-767",
//   flagUrl: "https://flagcdn.com/w320/dm.png",
//   facts: [
//     "Dominica has the world’s second-largest boiling lake.",
//     "It is one of the youngest islands in the Lesser Antilles, still volcanically active.",
//     "It is nicknamed the 'Nature Island of the Caribbean.'"
//   ],
//   population: 72000,
//   continent: "North America"
// },
// {
//   name: "Dominican Republic",
//   info: "The Dominican Republic is located on the island of Hispaniola in the Caribbean, sharing the island with Haiti. It has diverse geography including beaches, mountains, and fertile valleys. Its culture blends Spanish, African, and indigenous Taino influences, most visible in music, dance, and festivals. Merengue and bachata, both born in the Dominican Republic, are internationally recognized music genres. The cuisine features rice, beans, plantains, and meat dishes. Santo Domingo, the capital, is one of the oldest European settlements in the Americas. Tourism is a key industry, alongside agriculture.",
//   domain: ".do",
//   phoneCode: "+1-809",
//   flagUrl: "https://flagcdn.com/w320/do.png",
//   facts: [
//     "The Dominican Republic is the most visited tourist destination in the Caribbean.",
//     "It is the birthplace of merengue and bachata music.",
//     "Santo Domingo is the oldest continuously inhabited city in the Americas."
//   ],
//   population: 10850000,
//   continent: "North America"
// },
// {
//   name: "Ecuador",
//   info: "Ecuador is a country in South America, located along the Pacific coast and bordered by Colombia and Peru. It is geographically diverse, with the Amazon rainforest, the Andes Mountains, and the Galápagos Islands. Quito, the capital, is known for its colonial architecture, while Guayaquil is the economic hub. Ecuador’s culture is shaped by indigenous, Spanish, and mestizo traditions. Traditional crafts, music, and festivals remain central to daily life. The country’s cuisine includes dishes like ceviche, roasted guinea pig, and plantain-based foods. Ecuador is a leader in environmental conservation, especially in the Galápagos.",
//   domain: ".ec",
//   phoneCode: "+593",
//   flagUrl: "https://flagcdn.com/w320/ec.png",
//   facts: [
//     "The equator runs through Ecuador, giving the country its name.",
//     "The Galápagos Islands are a UNESCO World Heritage Site.",
//     "Quito is the highest official capital city in the world."
//   ],
//   population: 17640000,
//   continent: "South America"
// },
// {
//   name: "Egypt",
//   info: "Egypt is a transcontinental country in North Africa, with the Sinai Peninsula extending into Asia. It is one of the world’s oldest civilizations, famous for its ancient monuments like the Pyramids of Giza, the Sphinx, and the temples of Luxor. The Nile River, the world’s longest river, flows through Egypt, providing fertile land in an otherwise desert landscape. Modern Egypt blends its ancient heritage with Arabic and Islamic culture. Cairo, the capital, is a bustling metropolis. Traditional Egyptian music, art, and cuisine remain deeply rooted in society. Egypt is also a major cultural and political hub in the Arab world.",
//   domain: ".eg",
//   phoneCode: "+20",
//   flagUrl: "https://flagcdn.com/w320/eg.png",
//   facts: [
//     "Egypt is home to one of the Seven Wonders of the Ancient World—the Great Pyramid of Giza.",
//     "The Nile River is the lifeline of Egypt.",
//     "It has one of the longest continuous histories of any country."
//   ],
//   population: 102300000,
//   continent: "Africa"
// },
// {
//   name: "El Salvador",
//   info: "El Salvador is the smallest country in Central America, bordered by Honduras, Guatemala, and the Pacific Ocean. Despite its size, it has varied geography, including volcanoes, mountains, and coastal plains. The culture blends indigenous Pipil traditions with Spanish colonial heritage. Festivals, music, and traditional crafts play important roles in society. Pupusas, thick corn tortillas stuffed with beans, cheese, or meat, are the national dish. San Salvador, the capital, is a modern city with a vibrant cultural scene. Agriculture, especially coffee, remains important, though remittances from abroad are also significant to the economy.",
//   domain: ".sv",
//   phoneCode: "+503",
//   flagUrl: "https://flagcdn.com/w320/sv.png",
//   facts: [
//     "El Salvador is known as the 'Land of Volcanoes.'",
//     "Pupusas are the national dish.",
//     "It is the only Central American country without a Caribbean coastline."
//   ],
//   population: 6486000,
//   continent: "North America"
// },
// {
//   name: "Equatorial Guinea",
//   info: "Equatorial Guinea is a small country on the west coast of Central Africa, consisting of a mainland region (Río Muni) and several islands, including Bioko. It is unique as the only African country where Spanish is an official language. The terrain includes tropical forests, volcanic mountains, and coastal plains. The culture blends Spanish, Portuguese, and indigenous influences. Malabo, the capital, is located on Bioko Island. Oil production is central to the economy, though inequality remains a challenge. Traditional music, dance, and rituals are deeply tied to ethnic groups such as the Fang and Bubi.",
//   domain: ".gq",
//   phoneCode: "+240",
//   flagUrl: "https://flagcdn.com/w320/gq.png",
//   facts: [
//     "Spanish is an official language, a rarity in Africa.",
//     "Equatorial Guinea is one of the smallest countries in Africa.",
//     "It relies heavily on oil exports."
//   ],
//   population: 1403000,
//   continent: "Africa"
// },
// {
//   name: "Eritrea",
//   info: "Eritrea is located in the Horn of Africa, bordered by Sudan, Ethiopia, Djibouti, and the Red Sea. Its geography includes mountains, coastal plains, and deserts. The country has a mix of cultural influences from its ethnic groups, including Tigrinya, Tigre, and Afar. Traditional music, dance, and colorful clothing are important aspects of daily life. Asmara, the capital, is known for its Italian colonial architecture and Art Deco buildings. Eritrea’s history includes periods of colonization and conflict, but it has maintained a strong cultural identity. Its cuisine features spicy stews and injera, similar to Ethiopian food.",
//   domain: ".er",
//   phoneCode: "+291",
//   flagUrl: "https://flagcdn.com/w320/er.png",
//   facts: [
//     "Asmara is a UNESCO World Heritage Site for its modernist architecture.",
//     "Eritrea has nine recognized ethnic groups.",
//     "The Red Sea coastline is over 1,000 km long."
//   ],
//   population: 3546000,
//   continent: "Africa"
// },
// {
//   name: "Estonia",
//   info: "Estonia is a Northern European country located on the eastern coast of the Baltic Sea, sharing borders with Latvia and Russia. It is known for its flat terrain, numerous lakes, and extensive forests, which cover nearly half of the country. Estonia has a strong maritime identity, with over 2,000 islands. The capital, Tallinn, is famous for its well-preserved medieval Old Town, a UNESCO World Heritage Site. Culturally, Estonia blends Nordic and Baltic traditions, influenced by German, Swedish, and Russian heritage. It is also one of the world’s most digitally advanced nations, pioneering e-governance and online services. Folklore, song festivals, and traditional handicrafts remain central to Estonian identity, while modern culture emphasizes technology and innovation. Estonian cuisine often features rye bread, fish, and dairy products, reflecting its northern climate. The people are proud of their language, Estonian, which belongs to the Finno-Ugric family and is closely related to Finnish.",
//   domain: ".ee",
//   phoneCode: "+372",
//   flagUrl: "https://flagcdn.com/w320/ee.png",
//   facts: [
//     "Estonia is one of the most digitally advanced countries in the world.",
//     "Tallinn’s Old Town is a UNESCO World Heritage Site.",
//     "Nearly half of Estonia is covered by forest."
//   ],
//   population: 1330000,
//   continent: "Europe"
// },
// {
//   name: "Eswatini",
//   info: "Eswatini, formerly known as Swaziland, is a small landlocked country in Southern Africa, bordered by South Africa and Mozambique. Despite its size, it is rich in culture and natural beauty. The landscape includes mountains, savannas, and lush forests. The country has a dual monarchy system, blending traditional and modern governance under King Mswati III. Eswatini is deeply rooted in cultural traditions, with vibrant ceremonies like the Umhlanga (Reed Dance) and Incwala (Kingship Ceremony) attracting global attention. The Swazi people maintain a strong connection to their heritage through dance, music, and crafts. Wildlife reserves such as Hlane Royal National Park are home to elephants, rhinos, and lions, making the country a safari destination. Eswatini’s economy is based on agriculture, textiles, and tourism. Traditional Swazi cuisine often includes maize, sorghum, and goat meat. The country is admired for its cultural richness, warm hospitality, and scenic landscapes.",
//   domain: ".sz",
//   phoneCode: "+268",
//   flagUrl: "https://flagcdn.com/w320/sz.png",
//   facts: [
//     "Eswatini is one of the world’s last absolute monarchies.",
//     "The Umhlanga (Reed Dance) is a famous cultural festival.",
//     "It is Africa’s smallest country outside island nations."
//   ],
//   population: 1160000,
//   continent: "Africa"
// },
// {
//   name: "Ethiopia",
//   info: "Ethiopia, located in the Horn of Africa, is a landlocked country bordered by Eritrea, Djibouti, Somalia, Kenya, South Sudan, and Sudan. It is known for its diverse landscapes, from the highlands of the Ethiopian Plateau to the arid Danakil Depression, one of the hottest places on Earth. Ethiopia has a rich cultural heritage as one of the world’s oldest nations, with human history tracing back millions of years. It is the only African country never to be fully colonized, maintaining a strong sense of independence. The country is home to diverse ethnic groups, languages, and traditions, with Amharic serving as the official language. Christianity and Islam are the dominant religions, with the Ethiopian Orthodox Church playing a central role in cultural life. Ethiopia is also famous for its unique cuisine, particularly injera with spicy stews, and for being the birthplace of coffee. Festivals like Timkat and Meskel showcase its vibrant traditions.",
//   domain: ".et",
//   phoneCode: "+251",
//   flagUrl: "https://flagcdn.com/w320/et.png",
//   facts: [
//     "Ethiopia is the only African country never fully colonized.",
//     "It is considered the birthplace of coffee.",
//     "The Great Rift Valley runs through Ethiopia."
//   ],
//   population: 115000000,
//   continent: "Africa"
// },
// {
//   name: "Fiji",
//   info: "Fiji is an island country in the South Pacific Ocean, consisting of over 330 islands, of which around 100 are permanently inhabited. It is renowned for its stunning beaches, coral reefs, and lush tropical landscapes. Fiji’s geography includes volcanic mountains, rainforests, and turquoise lagoons, making it a popular tourist destination. The culture of Fiji is a blend of Indigenous Fijian traditions, Indian influences, and colonial British heritage. The native iTaukei people have strong communal traditions, with ceremonies like the kava ritual symbolizing hospitality and unity. Fijian music, dance, and crafts are integral to cultural life. English, Fijian, and Hindi are official languages, reflecting its multicultural population. Rugby is a national passion, with Fiji being a global powerhouse in rugby sevens. The cuisine often features fresh seafood, tropical fruits, and root crops like taro and cassava. Fiji is admired worldwide for its natural beauty, cultural warmth, and welcoming spirit.",
//   domain: ".fj",
//   phoneCode: "+679",
//   flagUrl: "https://flagcdn.com/w320/fj.png",
//   facts: [
//     "Fiji has over 330 islands, with about 100 permanently inhabited.",
//     "Kava ceremonies are a central part of Fijian culture.",
//     "Fiji is world-famous for rugby sevens."
//   ],
//   population: 896000,
//   continent: "Oceania"
// },
// {
//   name: "Finland",
//   info: "Finland is a Nordic country in Northern Europe, bordered by Sweden, Norway, and Russia, with a long coastline along the Baltic Sea. It is known for its thousands of lakes and islands, vast forests, and northern wilderness, including Lapland, where the Northern Lights can be seen. Finland is often ranked among the world’s happiest countries due to its high quality of life, education system, and social equality. Culturally, Finland has strong traditions in music, design, and literature, with influences from both Western Europe and its Finno-Ugric roots. Sauna culture is deeply ingrained in Finnish life, with almost every household having access to one. Finland is also famous for its contributions to technology, being the birthplace of Nokia. Traditional Finnish cuisine features rye bread, fish, and hearty stews. The Finnish language, related to Estonian and distantly to Hungarian, is central to national identity.",
//   domain: ".fi",
//   phoneCode: "+358",
//   flagUrl: "https://flagcdn.com/w320/fi.png",
//   facts: [
//     "Finland has around 188,000 lakes.",
//     "It is consistently ranked the happiest country in the world.",
//     "Sauna is an essential part of Finnish culture."
//   ],
//   population: 5530000,
//   continent: "Europe"
// },
// {
//   name: "France",
//   info: "France, located in Western Europe, is one of the world’s most influential nations in terms of culture, politics, and history. It shares borders with Belgium, Luxembourg, Germany, Switzerland, Italy, Spain, and Andorra, with coastlines along the Atlantic Ocean and Mediterranean Sea. France’s geography is diverse, featuring the Alps, Pyrenees, rolling countryside, and river valleys. The capital, Paris, is renowned as a global center of art, fashion, and cuisine. French culture emphasizes philosophy, literature, fine arts, and gastronomy, with traditions like café culture and wine-making deeply embedded in daily life. France has played a pivotal role in shaping European history, from the Enlightenment to the French Revolution. The French language and culinary traditions are celebrated worldwide. Regional diversity is strong, with Brittany, Provence, and Alsace each offering unique heritage. Its cuisine is globally influential, from bread and cheese to fine wines and haute cuisine.",
//   domain: ".fr",
//   phoneCode: "+33",
//   flagUrl: "https://flagcdn.com/w320/fr.png",
//   facts: [
//     "France is the most visited country in the world.",
//     "The Eiffel Tower is one of the most recognizable landmarks globally.",
//     "French cuisine and wine are UNESCO-recognized cultural treasures."
//   ],
//   population: 67000000,
//   continent: "Europe"
// },
// {
//   name: "Gabon",
//   info: "Gabon is located on the west coast of Central Africa, bordered by Equatorial Guinea, Cameroon, the Republic of the Congo, and the Atlantic Ocean. It is known for its lush rainforests, national parks, and diverse wildlife, including gorillas, elephants, and leopards. Around 80% of Gabon is covered by forest, making it one of the most ecologically rich countries in Africa. The capital, Libreville, is situated along the coast and reflects both modern urban life and colonial French heritage. Gabon’s culture is influenced by Bantu traditions, with music, dance, and mask rituals playing a key role. The official language is French, but numerous indigenous languages are spoken. Gabon is also a major oil producer, though it has worked to preserve its natural resources through eco-tourism and conservation efforts. Gabonese cuisine often includes cassava, plantains, and fish. Its blend of biodiversity and cultural traditions makes it a fascinating African nation.",
//   domain: ".ga",
//   phoneCode: "+241",
//   flagUrl: "https://flagcdn.com/w320/ga.png",
//   facts: [
//     "Over 80% of Gabon is covered by rainforest.",
//     "It is one of Africa’s richest countries in terms of biodiversity.",
//     "French is the official language."
//   ],
//   population: 2200000,
//   continent: "Africa"
// },
// {
//   name: "Gambia",
//   info: "The Gambia is the smallest country on mainland Africa, located in West Africa and surrounded almost entirely by Senegal except for its Atlantic coastline. The country follows the Gambia River inland, giving it a narrow shape. Its geography consists of fertile floodplains, savannas, and mangrove swamps. The Gambia has a rich cultural heritage, with music and oral storytelling being vital aspects of society. Traditional kora music played with a 21-string harp-lute is world-famous. The official language is English, reflecting its colonial history, but numerous indigenous languages are spoken. Islam is the predominant religion, shaping much of cultural and social life. The capital, Banjul, and nearby Serekunda are cultural hubs. Agriculture, fishing, and tourism form the backbone of the economy. Gambian cuisine features rice, fish, and peanut-based stews. Despite its small size, The Gambia is admired for its hospitality and vibrant traditions.",
//   domain: ".gm",
//   phoneCode: "+220",
//   flagUrl: "https://flagcdn.com/w320/gm.png",
//   facts: [
//     "The Gambia is the smallest country on mainland Africa.",
//     "It is centered around the Gambia River.",
//     "Kora music, using a 21-string instrument, is a cultural treasure."
//   ],
//   population: 2400000,
//   continent: "Africa"
// },
// {
//   name: "Georgia",
//   info: "Georgia is a country located at the crossroads of Eastern Europe and Western Asia, bordered by Russia, Turkey, Armenia, and Azerbaijan, with a coastline along the Black Sea. Its landscape ranges from the Caucasus Mountains to fertile valleys and wine-producing regions. Georgia is often called the birthplace of wine, with a tradition dating back over 8,000 years. The capital, Tbilisi, is known for its diverse architecture, historic churches, and vibrant arts scene. Georgian culture blends European and Asian influences, with its own unique alphabet and language. The Georgian Orthodox Church plays a central role in cultural identity. Music, polyphonic singing, and folk dances are integral traditions. Georgian cuisine is globally celebrated, with dishes like khachapuri (cheese-filled bread) and khinkali (dumplings). The country’s history includes ancient kingdoms, Soviet rule, and a strong modern national identity. Its hospitality and scenic beauty make it a cultural and natural gem of the Caucasus.",
//   domain: ".ge",
//   phoneCode: "+995",
//   flagUrl: "https://flagcdn.com/w320/ge.png",
//   facts: [
//     "Georgia is considered the birthplace of wine.",
//     "It has its own unique alphabet, unrelated to most others.",
//     "The Caucasus Mountains dominate its landscape."
//   ],
//   population: 3700000,
//   continent: "Asia"
// },
// {
//   name: "Germany",
//   info: "Germany is a Central European country bordered by nine nations, including France, Poland, and Austria, with coastlines along the North and Baltic Seas. It is known for its varied landscapes, from the Bavarian Alps to the Rhine River valleys and dense forests. Germany is one of the world’s largest economies and a cultural powerhouse. Berlin, its capital, is a hub for history, art, and innovation. German culture is rich in philosophy, literature, classical music, and science, having produced figures like Goethe, Beethoven, and Einstein. Festivals such as Oktoberfest and Christmas markets reflect deep traditions. Germany’s cuisine includes bread, sausages, and beer, with regional variations. It is also a leader in engineering, technology, and renewable energy. The German language unites its diverse regions, though strong local identities remain. With a blend of tradition and modernity, Germany is a cornerstone of European culture and progress.",
//   domain: ".de",
//   phoneCode: "+49",
//   flagUrl: "https://flagcdn.com/w320/de.png",
//   facts: [
//     "Germany is the most populous country in the European Union.",
//     "It is home to the famous Oktoberfest in Munich.",
//     "Germany is a global leader in engineering and renewable energy."
//   ],
//   population: 83000000,
//   continent: "Europe"
// },
// {
//   name: "Ghana",
//   info: "Ghana, located along the Gulf of Guinea and the Atlantic Ocean in West Africa, is known for its diverse landscapes, vibrant culture, and historical significance. The country features lush rainforests, rolling savannas, and a coastline dotted with beautiful beaches. It is also home to Lake Volta, one of the largest man-made lakes in the world. Ghana’s culture is a blend of traditional customs and modern influences, with music and dance playing a central role—especially highlife and hiplife genres. The Ashanti Kingdom remains a symbol of cultural pride, with rich traditions of crafts, festivals, and kente cloth weaving. Ghana is also historically important as a center for the transatlantic slave trade, with many forts and castles along the coast now recognized as UNESCO World Heritage sites. Today, Ghana is considered one of Africa’s more stable democracies, attracting visitors with its warmth, colorful festivals, and strong sense of community.",
//   domain: ".gh",
//   phoneCode: "+233",
//   flagUrl: "https://flagcdn.com/w320/gh.png",
//   facts: [
//     "Ghana was the first sub-Saharan African country to gain independence in 1957.",
//     "Kente cloth from Ghana is world-renowned.",
//     "Lake Volta is one of the largest artificial lakes in the world."
//   ],
//   population: 31000000,
//   continent: "Africa"
// },
// {
//   name: "Greece",
//   info: "Greece, situated in southeastern Europe, is celebrated for its rich history, breathtaking landscapes, and deep cultural heritage. Known as the cradle of Western civilization, Greece is the birthplace of democracy, philosophy, and the Olympic Games. Its geography is defined by thousands of islands scattered across the Aegean and Ionian Seas, alongside mountainous mainland regions. The country enjoys a Mediterranean climate, with sunny summers that attract millions of tourists each year. Greek culture emphasizes family, tradition, and hospitality, and its cuisine—featuring olives, feta cheese, seafood, and fresh vegetables—is beloved worldwide. Ancient monuments such as the Parthenon in Athens and the ruins of Delphi reflect Greece’s classical past, while Byzantine churches and Venetian fortresses reveal layers of history. Today, Greece is a dynamic mix of old and new, where modern life coexists with timeless traditions like village festivals, folk dances, and Orthodox Christianity.",
//   domain: ".gr",
//   phoneCode: "+30",
//   flagUrl: "https://flagcdn.com/w320/gr.png",
//   facts: [
//     "Greece has more than 6,000 islands, though only about 200 are inhabited.",
//     "The Olympic Games originated in ancient Olympia in 776 BC.",
//     "Greek is one of the oldest recorded languages still in use."
//   ],
//   population: 10700000,
//   continent: "Europe"
// },
// {
//   name: "Grenada",
//   info: "Grenada, often called the 'Spice Isle,' is a small island nation in the Caribbean renowned for its nutmeg, cinnamon, and clove production. Its lush volcanic landscapes feature rainforests, waterfalls, and beautiful white-sand beaches, making it a popular destination for ecotourism and relaxation. Grenada’s culture is a blend of African, French, and British influences, reflected in its Creole cuisine, calypso and soca music, and colorful festivals like Carnival. St. George’s, the capital, is considered one of the most picturesque harbor towns in the Caribbean, with its colonial architecture and vibrant markets. Grenadians are known for their warmth and hospitality, often welcoming visitors with open arms. The island also offers excellent diving opportunities, with thriving coral reefs and shipwrecks. Despite being small, Grenada preserves a strong identity rooted in community, cultural pride, and the natural abundance of its tropical environment.",
//   domain: ".gd",
//   phoneCode: "+1-473",
//   flagUrl: "https://flagcdn.com/w320/gd.png",
//   facts: [
//     "Grenada is the world’s second-largest producer of nutmeg.",
//     "Its capital, St. George’s, is often ranked among the most beautiful ports in the Caribbean.",
//     "Grenada is home to the world’s first underwater sculpture park."
//   ],
//   population: 112000,
//   continent: "North America"
// },
// {
//   name: "Guatemala",
//   info: "Guatemala, located in Central America, is known for its stunning landscapes, Mayan heritage, and vibrant culture. The country’s geography is diverse, with volcanoes, highlands, rainforests, and scenic lakes, including the famous Lake Atitlán. Guatemala is considered the heart of the ancient Mayan civilization, and ruins like Tikal and El Mirador are major archaeological treasures. Culturally, Guatemala is rich with traditions, particularly among its large Indigenous population, who maintain distinct languages, dress, and customs. The colorful handwoven textiles, markets, and festivals showcase this heritage vividly. The Day of the Dead and Semana Santa (Holy Week) are celebrated with elaborate rituals and decorations. Guatemalan cuisine features corn, beans, tamales, and coffee, which is among the finest in the world. Despite challenges with poverty and inequality, Guatemala remains a country of resilience, warmth, and extraordinary natural and cultural wealth.",
//   domain: ".gt",
//   phoneCode: "+502",
//   flagUrl: "https://flagcdn.com/w320/gt.png",
//   facts: [
//     "Guatemala is home to more than 20 different Mayan languages.",
//     "Lake Atitlán is surrounded by three volcanoes and Indigenous villages.",
//     "The Mayan city of Tikal is a UNESCO World Heritage Site."
//   ],
//   population: 18000000,
//   continent: "North America"
// },
// {
//   name: "Guinea",
//   info: "Guinea, located on the west coast of Africa, is a country rich in natural resources and cultural diversity. Its geography includes coastal plains, forested highlands, and the mountainous Fouta Djallon region, which serves as the source of several major West African rivers, including the Niger, Senegal, and Gambia. Guinea’s climate is tropical, with distinct wet and dry seasons. The population is ethnically diverse, including Fulani, Malinké, and Soussou peoples, each contributing to the nation’s traditions, music, and festivals. Music, especially drumming, plays a central cultural role and is often linked to communal storytelling and ceremonies. Despite being resource-rich, Guinea faces challenges with infrastructure and development, but its people remain resilient and deeply connected to their cultural heritage. Markets, traditional clothing, and local cuisine, often based on rice and sauces, highlight daily life in this vibrant West African nation.",
//   domain: ".gn",
//   phoneCode: "+224",
//   flagUrl: "https://flagcdn.com/w320/gn.png",
//   facts: [
//     "Guinea holds over 25% of the world’s bauxite reserves.",
//     "The Fouta Djallon highlands are known as the 'water tower of West Africa.'",
//     "Traditional West African drumming is central to Guinean culture."
//   ],
//   population: 14000000,
//   continent: "Africa"
// },
// {
//   name: "Guinea-Bissau",
//   info: "Guinea-Bissau, a small West African nation, is known for its coastal beauty, cultural diversity, and unique traditions. The Bijagós Archipelago, with its pristine islands and rich biodiversity, is a UNESCO Biosphere Reserve and a central feature of the country’s geography. Culturally, Guinea-Bissau is influenced by a mix of African traditions and Portuguese colonial heritage, with Portuguese Creole widely spoken. The country is home to diverse ethnic groups such as the Balanta, Fula, and Mandinka, each contributing to music, dance, and rituals. Traditional music, especially gumbe and drumming, plays a vital role in community life. Guinea-Bissau faces economic and political challenges but retains a strong sense of identity and resilience. The vibrant carnivals, traditional wrestling matches, and colorful markets highlight the country’s lively culture, while its coastal wetlands and islands hold ecological significance.",
//   domain: ".gw",
//   phoneCode: "+245",
//   flagUrl: "https://flagcdn.com/w320/gw.png",
//   facts: [
//     "The Bijagós Archipelago is a UNESCO Biosphere Reserve.",
//     "Portuguese Creole is the most widely spoken language.",
//     "Guinea-Bissau is one of the world’s smallest and least developed nations."
//   ],
//   population: 2100000,
//   continent: "Africa"
// },
// {
//   name: "Guyana",
//   info: "Guyana, located on the northern coast of South America, is a country of immense natural beauty and cultural diversity. It is the only English-speaking nation in South America and is heavily influenced by Caribbean culture. The country is known for its rainforests, savannas, and spectacular waterfalls, including Kaieteur Falls, one of the world’s tallest single-drop waterfalls. The population is a blend of Indo-Guyanese, Afro-Guyanese, Indigenous peoples, and other groups, resulting in a rich cultural mix reflected in festivals, cuisine, and traditions. The capital, Georgetown, is famous for its colonial wooden architecture and bustling markets. Guyana’s cuisine blends African, Indian, and Caribbean flavors, featuring dishes like roti, curry, and pepperpot. Despite being underdeveloped in some areas, Guyana is rapidly changing with new oil discoveries, positioning it as one of the fastest-growing economies in the region.",
//   domain: ".gy",
//   phoneCode: "+592",
//   flagUrl: "https://flagcdn.com/w320/gy.png",
//   facts: [
//     "Kaieteur Falls is nearly five times higher than Niagara Falls.",
//     "Guyana is the only English-speaking country in South America.",
//     "The country is part of the Caribbean Community (CARICOM)."
//   ],
//   population: 800000,
//   continent: "South America"
// },
// {
//   name: "Haiti",
//   info: "Haiti, located on the island of Hispaniola in the Caribbean, is known for its vibrant culture, resilient people, and rich history. It was the first independent Black republic and the first nation in the Western Hemisphere to abolish slavery, gaining independence in 1804. Haiti’s geography includes mountains, coastal plains, and beautiful beaches. Despite frequent natural disasters, Haitians maintain a strong cultural identity rooted in music, art, and spirituality. Vodou, along with Catholic and Protestant faiths, plays an important role in Haitian culture. Compas and rara are popular musical genres, and colorful art and crafts are widely celebrated. Haitian cuisine is flavorful, often based on rice, beans, plantains, and spicy meats. While the country faces economic and political struggles, Haiti remains a place of cultural pride and historical significance, with traditions that continue to inspire resilience and unity.",
//   domain: ".ht",
//   phoneCode: "+509",
//   flagUrl: "https://flagcdn.com/w320/ht.png",
//   facts: [
//     "Haiti was the first independent Black republic in 1804.",
//     "The Citadelle Laferrière is the largest fortress in the Americas.",
//     "Vodou is an officially recognized religion in Haiti."
//   ],
//   population: 11700000,
//   continent: "North America"
// },
// {
//   name: "Honduras",
//   info: "Honduras, located in Central America, is a country of diverse geography and vibrant traditions. It boasts Caribbean beaches, Pacific coastlines, mountain ranges, and dense rainforests, including parts of the Mesoamerican Barrier Reef. The Mayan ruins of Copán are a major archaeological treasure and reflect the nation’s pre-Columbian heritage. Honduran culture is a mix of Indigenous, Spanish, and African influences, expressed through music, dance, and cuisine. Punta music, originating from the Garifuna community, is a central cultural expression. Traditional dishes include baleadas, tamales, and seafood along the coast. Despite economic struggles, Honduras is a country of resilience and strong communal ties. Colorful festivals, markets, and football (soccer) play an important role in daily life. Nature lovers are drawn to Honduras for its national parks, wildlife, and opportunities for diving and hiking.",
//   domain: ".hn",
//   phoneCode: "+504",
//   flagUrl: "https://flagcdn.com/w320/hn.png",
//   facts: [
//     "The Mayan ruins of Copán are a UNESCO World Heritage Site.",
//     "Honduras has both Caribbean and Pacific coastlines.",
//     "The Garifuna people preserve unique cultural traditions and music."
//   ],
//   population: 10000000,
//   continent: "North America"
// },
// {
//   name: "Hungary",
//   info: "Hungary, a landlocked country in Central Europe, is known for its rich history, cultural traditions, and architectural beauty. The Danube River flows through the heart of the nation, dividing the capital, Budapest, into Buda and Pest, each with distinct charm. Hungary has a long legacy of music, from classical composers like Franz Liszt to lively folk traditions still performed in rural areas. Its cuisine is hearty, featuring goulash, paprika-seasoned dishes, and sweet pastries. Hungary’s history includes periods under the Ottoman Empire, the Austro-Hungarian Empire, and Soviet influence, each leaving cultural and architectural imprints. Thermal baths and spas, many dating back to Roman and Turkish times, are central to Hungarian life. Festivals, operas, and folk dances continue to highlight its cultural vibrancy, while castles, Parliament buildings, and medieval towns reflect centuries of heritage.",
//   domain: ".hu",
//   phoneCode: "+36",
//   flagUrl: "https://flagcdn.com/w320/hu.png",
//   facts: [
//     "Budapest is called the 'City of Spas' with over 100 thermal springs.",
//     "Hungarian is one of the few European languages not related to Indo-European.",
//     "The Rubik’s Cube was invented by a Hungarian, Ernő Rubik."
//   ],
//   population: 9600000,
//   continent: "Europe"
// },
// {
//   name: "Iceland",
//   info: "Iceland, often called the 'Land of Fire and Ice,' is a Nordic island nation located in the North Atlantic Ocean. Geographically, it is renowned for its dramatic landscapes shaped by volcanic activity and glaciers, with striking features like geysers, hot springs, waterfalls, and black sand beaches. The country has a relatively small population concentrated around its capital, Reykjavik, but offers vast open spaces where nature dominates. Culturally, Iceland is rich in traditions rooted in Norse mythology and sagas, which continue to influence literature, art, and music. Icelanders have a deep respect for their environment, reflected in their leadership in renewable energy—geothermal and hydropower supply almost all of their electricity. Despite its isolated location, Iceland has a modern and highly connected society, with strong emphasis on gender equality, education, and cultural preservation. Its unique blend of old traditions and modern innovation makes it a distinctive country in Europe and the world.",
//   domain: ".is",
//   phoneCode: "+354",
//   flagUrl: "https://flagcdn.com/w320/is.png",
//   facts: [
//     "Iceland runs almost entirely on renewable energy.",
//     "It has no standing army, navy, or air force.",
//     "Iceland is one of the world's most active volcanic regions.",
//     "Icelandic horses are a unique breed not found elsewhere.",
//     "The country has some of the cleanest air and water in the world."
//   ],
//   population: 370000,
//   continent: "Europe"
// },
// {
//   name: "India",
//   info: "India is a vast and diverse country located in South Asia, known for its rich cultural heritage and varied geography. Geographically, India stretches from the towering Himalayas in the north to the tropical beaches of the south, encompassing deserts, fertile plains, and dense forests. The Ganges River is central to the agricultural and spiritual life of the country. Culturally, India is a mosaic of languages, religions, and traditions. Hinduism, Buddhism, Jainism, and Sikhism originated here, while Islam, Christianity, and other faiths also have deep roots. Festivals like Diwali, Holi, Eid, and Christmas are celebrated with enthusiasm across the nation. Indian cuisine, famous for its spices and regional variations, reflects this cultural diversity. India is also renowned for its contributions to art, music, dance, yoga, and cinema. With its fast-growing economy, democratic governance, and youthful population, India continues to play a significant role on the global stage while holding firmly to its centuries-old traditions.",
//   domain: ".in",
//   phoneCode: "+91",
//   flagUrl: "https://flagcdn.com/w320/in.png",
//   facts: [
//     "India is the world's largest democracy.",
//     "It has over 22 officially recognized languages.",
//     "The country is home to the Taj Mahal, a UNESCO World Heritage Site.",
//     "Yoga originated in India over 5,000 years ago.",
//     "Cricket is the most popular sport in the country."
//   ],
//   population: 1380000000,
//   continent: "Asia"
// },
// {
//   name: "Indonesia",
//   info: "Indonesia is the world’s largest archipelago, consisting of over 17,000 islands spread across Southeast Asia and Oceania. Its geography is diverse, with volcanic mountains, tropical rainforests, and extensive coastlines that host some of the richest biodiversity on the planet. The country lies on the Pacific Ring of Fire, making it prone to earthquakes and volcanic eruptions, but also giving it fertile soils. Culturally, Indonesia is a mosaic of hundreds of ethnic groups, languages, and traditions, with Javanese being the largest community. Islam is the predominant religion, though Hinduism, Christianity, and Buddhism also have significant followings, reflecting its long history as a crossroads of trade and cultural exchange. Balinese Hindu traditions, batik textiles, gamelan music, and shadow puppetry are integral parts of Indonesian heritage. Modern Indonesia is also known for its vibrant cities like Jakarta and Yogyakarta, and for being one of the world’s largest economies, balancing tradition with rapid development.",
//   domain: ".id",
//   phoneCode: "+62",
//   flagUrl: "https://flagcdn.com/w320/id.png",
//   facts: [
//     "Indonesia is the world's largest Muslim-majority country.",
//     "It is made up of over 17,000 islands.",
//     "The island of Java is the most populous island in the world.",
//     "Indonesia is home to endangered species like orangutans and Komodo dragons.",
//     "Batik, a traditional cloth-dyeing technique, originates from Indonesia."
//   ],
//   population: 273000000,
//   continent: "Asia"
// },
// {
//   name: "Iran",
//   info: "Iran, historically known as Persia, is located in Western Asia and is a country of striking geographical and cultural diversity. Geographically, Iran features vast deserts, towering mountain ranges like the Zagros and Alborz, and lush forests along the Caspian Sea. The Persian Gulf and Gulf of Oman form its southern borders. Culturally, Iran has one of the world’s oldest continuous civilizations, with a history that stretches back thousands of years. Persian art, poetry, architecture, and calligraphy have had a profound influence across Asia and beyond. Traditional Persian gardens and mosques with intricate tilework are iconic symbols of its heritage. Today, Iran blends its deep-rooted traditions with modern influences, though its culture remains strongly tied to Islamic and Persian identity. The Persian New Year, Nowruz, is celebrated widely. Iranian cuisine, featuring saffron, rice dishes, and kebabs, also reflects its cultural richness. Despite modern challenges, Iran retains its role as a significant cultural and historical center in the region.",
//   domain: ".ir",
//   phoneCode: "+98",
//   flagUrl: "https://flagcdn.com/w320/ir.png",
//   facts: [
//     "Iran is home to one of the world's oldest continuous civilizations.",
//     "The Persian language (Farsi) is widely spoken.",
//     "Nowruz, the Persian New Year, marks the arrival of spring.",
//     "Iran has 24 UNESCO World Heritage Sites.",
//     "Persian carpets are world-renowned for their quality and design."
//   ],
//   population: 85000000,
//   continent: "Asia"
// },
// {
//   name: "Iraq",
//   info: "Iraq, located in Western Asia, is often referred to as the cradle of civilization due to its historical connection with Mesopotamia, where some of the earliest human civilizations developed. The country is shaped by the Tigris and Euphrates rivers, which have supported agriculture and settlement for thousands of years. Its geography includes desert regions, fertile plains, and mountainous areas in the north. Culturally, Iraq has been influenced by Sumerian, Babylonian, Assyrian, Persian, Arab, and Ottoman traditions, making it a rich mosaic of history and heritage. Baghdad, once a center of Islamic learning and culture, is symbolic of Iraq’s intellectual past. Modern Iraq is predominantly Arab, with significant Kurdish and other minority populations. Islam is the dominant religion, with both Shia and Sunni communities playing vital roles in the country’s cultural identity. Despite recent conflicts, Iraq retains immense cultural significance with ancient archaeological sites and traditions deeply tied to its historic roots.",
//   domain: ".iq",
//   phoneCode: "+964",
//   flagUrl: "https://flagcdn.com/w320/iq.png",
//   facts: [
//     "Iraq is home to ancient Mesopotamia, known as the cradle of civilization.",
//     "Baghdad was once the leading center of learning during the Islamic Golden Age.",
//     "The ruins of Babylon are located in Iraq.",
//     "The Tigris and Euphrates rivers run through the country.",
//     "Iraq has a diverse population including Arabs, Kurds, and Turkmen."
//   ],
//   population: 41000000,
//   continent: "Asia"
// },
// {
//   name: "Ireland",
//   info: "Ireland, often called the Emerald Isle, is located in Northwestern Europe and is known for its lush green landscapes shaped by a mild, wet climate. Geographically, it features rolling hills, rugged coastlines, and scenic lakes, with the Atlantic Ocean playing a strong role in its weather and culture. Culturally, Ireland has a rich heritage rooted in Celtic traditions, music, folklore, and literature. It is renowned for its storytelling, with writers like James Joyce and W.B. Yeats leaving lasting legacies. Traditional Irish music and dance, such as the fiddle and the famous Riverdance, are celebrated worldwide. Ireland is also deeply Catholic in heritage, though it has become more diverse and progressive in recent decades. Festivals such as St. Patrick’s Day highlight its cultural pride. Irish pubs, hospitality, and cuisine add to its charm, while Gaelic sports like hurling and Gaelic football remain integral to community life. Ireland today blends its traditions with a modern economy and global outlook.",
//   domain: ".ie",
//   phoneCode: "+353",
//   flagUrl: "https://flagcdn.com/w320/ie.png",
//   facts: [
//     "Ireland is nicknamed the Emerald Isle for its green landscapes.",
//     "St. Patrick’s Day is celebrated around the world.",
//     "Gaelic football and hurling are traditional Irish sports.",
//     "The Irish language (Gaelic) is still spoken in parts of the country.",
//     "Ireland has produced many Nobel Prize-winning writers."
//   ],
//   population: 5000000,
//   continent: "Europe"
// },
// {
//   name: "Israel",
//   info: "Israel is a Middle Eastern country on the eastern shore of the Mediterranean Sea. Its geography ranges from the fertile northern Galilee region to the arid Negev Desert in the south, with the Dead Sea—the lowest point on Earth—lying along its eastern border. Jerusalem, its capital, is one of the holiest cities in the world, significant to Judaism, Christianity, and Islam. Culturally, Israel is diverse, shaped by Jewish, Arab, and immigrant communities from across the globe. Hebrew is the official language, with Arabic also widely spoken. Israel is known for its innovation and technology sector, often referred to as the 'Start-Up Nation.' Traditional foods like falafel, hummus, and challah bread reflect its cultural mix. Religious festivals, such as Passover, Hanukkah, and Ramadan, are widely observed. Israel’s ancient history, modern dynamism, and cultural diversity make it a country of profound contrasts and significance.",
//   domain: ".il",
//   phoneCode: "+972",
//   flagUrl: "https://flagcdn.com/w320/il.png",
//   facts: [
//     "Jerusalem is sacred to Judaism, Christianity, and Islam.",
//     "The Dead Sea in Israel is the lowest point on Earth.",
//     "Israel is known as the 'Start-Up Nation' for its tech innovations.",
//     "Hebrew was revived as a spoken language in the modern era.",
//     "Israel is home to many important archaeological sites."
//   ],
//   population: 9700000,
//   continent: "Asia"
// },
// {
//   name: "Italy",
//   info: "Italy, located in Southern Europe, is a country celebrated for its history, art, and diverse landscapes. Geographically, Italy is a peninsula shaped like a boot, bordered by the Mediterranean Sea and featuring mountain ranges like the Alps and Apennines. It is also home to volcanic regions, such as Mount Vesuvius and Mount Etna. Culturally, Italy has had a profound influence on Western civilization through the Roman Empire and the Renaissance, with contributions in law, architecture, painting, and literature. Italian cities like Rome, Florence, and Venice are world-renowned for their historic monuments and artistic treasures. Catholicism is deeply ingrained, with Vatican City—the seat of the Pope—located within Rome. Italian cuisine, from pasta and pizza to espresso and gelato, is celebrated globally. Italians are also passionate about fashion, design, and sports, especially football. Today, Italy harmonizes its ancient traditions with a modern lifestyle, remaining one of the cultural powerhouses of Europe.",
//   domain: ".it",
//   phoneCode: "+39",
//   flagUrl: "https://flagcdn.com/w320/it.png",
//   facts: [
//     "Italy is home to the most UNESCO World Heritage Sites in the world.",
//     "Rome was the capital of the Roman Empire.",
//     "Pizza and pasta originated in Italy.",
//     "The Vatican City, the world’s smallest country, is located within Rome.",
//     "Italy is one of the fashion capitals of the world."
//   ],
//   population: 59000000,
//   continent: "Europe"
// },
// {
//   name: "Jamaica",
//   info: "Jamaica is an island nation located in the Caribbean Sea, south of Cuba. Geographically, it is known for its lush mountains, tropical forests, white sandy beaches, and vibrant coral reefs. The Blue Mountains are famous for their scenic beauty and world-class coffee. Culturally, Jamaica has had a global impact through its music, particularly reggae, ska, and dancehall, with legendary artists like Bob Marley shaping its identity. Jamaican culture is also reflected in its cuisine, featuring jerk seasoning, tropical fruits, and seafood. English is the official language, but Jamaican Patois is widely spoken. The island’s history includes indigenous Taino influences, African heritage from the transatlantic slave trade, and colonial legacies. Festivals, storytelling, and sports—especially track and field and cricket—are important aspects of Jamaican life. Despite its small size, Jamaica’s cultural influence on the world, especially in music and sports, far exceeds its geography, making it a proud and vibrant nation.",
//   domain: ".jm",
//   phoneCode: "+1-876",
//   flagUrl: "https://flagcdn.com/w320/jm.png",
//   facts: [
//     "Jamaica is the birthplace of reggae music.",
//     "The island is famous for its Blue Mountain coffee.",
//     "Usain Bolt, the world’s fastest sprinter, is Jamaican.",
//     "Jamaica was the first Caribbean nation to gain independence (1962).",
//     "The national motto is 'Out of Many, One People'."
//   ],
//   population: 3000000,
//   continent: "North America"
// },
// {
//   name: "Japan",
//   info: "Japan is an island nation in East Asia, consisting of four main islands—Honshu, Hokkaido, Kyushu, and Shikoku—along with thousands of smaller islands. Its geography includes mountain ranges, forests, and coastal plains, with Mount Fuji being the country’s iconic peak. Japan lies in a seismically active zone, leading to frequent earthquakes and volcanic activity. Culturally, Japan blends ancient traditions with cutting-edge modernity. It is known for Shinto and Buddhist practices, tea ceremonies, and traditional arts such as calligraphy and ikebana. Japanese cuisine, including sushi, ramen, and tempura, is celebrated worldwide. Festivals, cherry blossom viewing (hanami), and martial arts like judo and karate are integral parts of Japanese life. Japan is also recognized for its global influence in technology, fashion, and popular culture, including anime and manga. With a strong sense of discipline, respect for nature, and innovation, Japan stands as a unique cultural and economic leader in Asia.",
//   domain: ".jp",
//   phoneCode: "+81",
//   flagUrl: "https://flagcdn.com/w320/jp.png",
//   facts: [
//     "Japan is made up of over 6,800 islands.",
//     "Mount Fuji is the highest peak in Japan.",
//     "Tokyo is the most populous metropolitan area in the world.",
//     "Japan is famous for cherry blossoms in spring.",
//     "It has one of the highest life expectancies in the world."
//   ],
//   population: 126000000,
//   continent: "Asia"
// },
// {
//   name: "Jordan",
//   info: "Jordan, officially the Hashemite Kingdom of Jordan, is a Middle Eastern country that sits at the crossroads of Asia, Africa, and Europe. Known for its desert landscapes, historical ruins, and significant religious sites, Jordan is home to the world-famous ancient city of Petra, a UNESCO World Heritage Site often called the 'Rose City.' Its geography ranges from the fertile Jordan Valley to the arid deserts of Wadi Rum, where red sand dunes and dramatic rock formations attract travelers. The Dead Sea, one of the saltiest bodies of water on Earth, lies on Jordan’s western border and is renowned for its healing properties. Jordanian culture is deeply rooted in Arab traditions, with a strong emphasis on hospitality, family, and community. The cuisine features dishes such as mansaf, the national dish made with lamb, rice, and fermented yogurt. While modern cities like Amman showcase contemporary Arab culture, rural areas still reflect centuries-old traditions. Jordan is also a center of religious significance, with sites sacred to Christians, Jews, and Muslims. Despite being located in a turbulent region, Jordan has maintained relative stability and is known for its welcoming nature, making it a bridge between past and present, tradition and modernity.",
//   domain: ".jo",
//   phoneCode: "+962",
//   flagUrl: "https://flagcdn.com/w320/jo.png",
//   facts: [
//     "Petra is one of the New Seven Wonders of the World.",
//     "The Dead Sea is the lowest point on Earth.",
//     "Jordan is one of the most water-scarce countries globally.",
//     "Hospitality is a core cultural value in Jordan.",
//     "Mansaf is the national dish."
//   ],
//   population: 10200000,
//   continent: "Asia"
// },
// {
//   name: "Kazakhstan",
//   info: "Kazakhstan, the world’s largest landlocked country, lies at the heart of Central Asia and stretches into Eastern Europe. It is renowned for its vast steppes, deserts, and mountains that span across an immense territory. The landscape includes the Altai Mountains, the Caspian Sea, and remnants of the Aral Sea. Rich in natural resources, particularly oil, gas, and minerals, Kazakhstan is a country balancing traditional nomadic culture with rapid modernization. The capital, Astana (now called Nur-Sultan), is a futuristic city with modern architecture, while Almaty, the former capital, remains a cultural and financial hub. Kazakh culture is deeply influenced by Turkic and nomadic traditions, including the use of yurts, horseback riding, and music played on instruments like the dombra. Hospitality is highly valued, and kumis, a fermented mare’s milk, is a traditional drink. Kazakhstan is home to diverse ethnic groups, including Kazakhs, Russians, Uzbeks, and Ukrainians. Its history includes ties to the Silk Road and the Soviet Union, from which it gained independence in 1991. Today, Kazakhstan plays an important geopolitical role, bridging East and West while maintaining its unique cultural heritage rooted in the steppes.",
//   domain: ".kz",
//   phoneCode: "+7",
//   flagUrl: "https://flagcdn.com/w320/kz.png",
//   facts: [
//     "Kazakhstan is the ninth largest country in the world by area.",
//     "It was the last Soviet republic to declare independence.",
//     "The Baikonur Cosmodrome, the world’s oldest spaceport, is located in Kazakhstan.",
//     "Kazakh culture has deep nomadic traditions.",
//     "The national drink is kumis, fermented mare’s milk."
//   ],
//   population: 19500000,
//   continent: "Asia"
// },
// {
//   name: "Kenya",
//   info: "Kenya, located in East Africa, is a country celebrated for its dramatic landscapes, diverse wildlife, and vibrant cultural heritage. Its geography includes the Great Rift Valley, fertile highlands, savannas, and coastal plains along the Indian Ocean. Kenya is world-famous for its wildlife safaris in national parks such as Maasai Mara, Amboseli, and Tsavo, where visitors can see the Big Five: lions, leopards, elephants, buffaloes, and rhinos. Mount Kenya, Africa’s second-highest peak, is a symbol of national pride and natural beauty. The country is culturally diverse, home to over 40 ethnic groups, including the Kikuyu, Luo, and Maasai, each with distinct traditions, languages, and customs. Nairobi, the capital, is a modern metropolis, while Mombasa on the coast blends Swahili, Arab, and Portuguese influences. Swahili and English are the official languages, and Kenya’s cuisine often features dishes like ugali, sukuma wiki, and nyama choma (grilled meat). Kenya is also globally recognized as a powerhouse in long-distance running, producing many world-class athletes. With its rich biodiversity, vibrant traditions, and pivotal role in African history and politics, Kenya remains a dynamic country that represents the essence of East Africa.",
//   domain: ".ke",
//   phoneCode: "+254",
//   flagUrl: "https://flagcdn.com/w320/ke.png",
//   facts: [
//     "Kenya is famous for its world-class long-distance runners.",
//     "The Great Rift Valley passes through the country.",
//     "Maasai Mara hosts the Great Wildebeest Migration.",
//     "Mount Kenya is Africa’s second-highest peak.",
//     "Swahili culture blends African, Arab, and Indian influences."
//   ],
//   population: 53700000,
//   continent: "Africa"
// },
// {
//   name: "Kiribati",
//   info: "Kiribati is a small island nation in the central Pacific Ocean, made up of 33 atolls and reef islands scattered over a vast area of ocean. Its unique geography places it across both the equator and the International Date Line, making it one of the first countries to greet the new day. The islands are low-lying and vulnerable to the impacts of climate change, particularly rising sea levels and coastal erosion. Despite its small size and challenges, Kiribati is rich in culture and traditions rooted in its oceanic environment. Fishing, canoe building, and weaving are integral parts of daily life, while music and dance play important roles in community celebrations. The people of Kiribati, known as I-Kiribati, have strong connections to the sea, relying on it for food and livelihoods. The official languages are Gilbertese and English, with the former reflecting indigenous heritage. Christianity is the predominant religion, introduced during the colonial period. Although resources are limited, Kiribati is known for its warm hospitality and resilience. Its unique geographical position, cultural richness, and environmental struggles make it a country of global importance in discussions of climate change.",
//   domain: ".ki",
//   phoneCode: "+686",
//   flagUrl: "https://flagcdn.com/w320/ki.png",
//   facts: [
//     "Kiribati is spread across all four hemispheres (north, south, east, and west).",
//     "It is one of the first countries to see the sunrise each day.",
//     "The nation is highly vulnerable to climate change and rising sea levels.",
//     "Fishing is a primary source of food and income.",
//     "Kiribati gained independence from the UK in 1979."
//   ],
//   population: 120000,
//   continent: "Oceania"
// },
// {
//   name: "North Korea",
//   info: "North Korea, officially the Democratic People’s Republic of Korea (DPRK), is a country in East Asia occupying the northern part of the Korean Peninsula. It borders China, Russia, and South Korea, with the Korean Demilitarized Zone (DMZ) separating it from the South. Its geography includes mountains, valleys, and the Taedong River running through the capital, Pyongyang. North Korea maintains a closed and highly centralized political system under the Kim dynasty, with strict control over daily life. Despite its isolation, North Korea has a rich cultural heritage rooted in Korean traditions, including music, dance, and cuisine featuring kimchi and cold noodles (naengmyeon). The country has a long history dating back to ancient Korean kingdoms, but its modern identity was shaped after the Korean War in the 1950s. North Korea emphasizes self-reliance, known as Juche, and tightly restricts foreign influence. While tourism is limited, visitors can experience grand monuments, mass performances, and historic sites. The natural landscape includes Mount Paektu, a sacred volcanic mountain. Despite challenges such as economic sanctions and limited resources, North Korea maintains a distinct cultural and political identity unlike any other nation in the world.",
//   domain: ".kp",
//   phoneCode: "+850",
//   flagUrl: "https://flagcdn.com/w320/kp.png",
//   facts: [
//     "The DMZ between North and South Korea is one of the most heavily fortified borders in the world.",
//     "Mount Paektu is considered a sacred mountain in Korean culture.",
//     "North Korea follows the ideology of Juche, or self-reliance.",
//     "The capital, Pyongyang, is known for its large monuments and strict planning.",
//     "Tourism is highly restricted and controlled by the state."
//   ],
//   population: 25700000,
//   continent: "Asia"
// },
// {
//   name: "South Korea",
//   info: "South Korea, officially the Republic of Korea, is located in East Asia, occupying the southern part of the Korean Peninsula. It is known for its rapid economic growth, advanced technology, and vibrant culture. The country’s geography includes mountains, rivers, and coastal plains, with the capital Seoul serving as a global hub of innovation, business, and culture. South Korea is famous for its cultural exports, including K-pop, Korean dramas, and cuisine such as kimchi, bibimbap, and Korean barbecue. The society blends ancient traditions like Confucian values and Buddhist influences with cutting-edge modernity. Festivals such as Chuseok (harvest festival) and Seollal (Lunar New Year) highlight cultural continuity. South Korea is also a leader in technology, with companies like Samsung and Hyundai shaping global markets. Education is highly valued, and the country consistently ranks among the top in literacy and innovation. Natural attractions include Jeju Island, Seoraksan National Park, and the scenic Han River. South Korea’s history is deeply tied to its relationship with North Korea, separated by the DMZ. Today, South Korea represents a balance of modern progress and traditional heritage, making it a dynamic and influential country worldwide.",
//   domain: ".kr",
//   phoneCode: "+82",
//   flagUrl: "https://flagcdn.com/w320/kr.png",
//   facts: [
//     "South Korea is a global leader in technology and innovation.",
//     "K-pop and Korean dramas have created a worldwide cultural wave known as the Korean Wave or Hallyu.",
//     "Seoul is one of the largest metropolitan areas in the world.",
//     "The country is famous for its cuisine, particularly kimchi.",
//     "Education is highly competitive and deeply valued."
//   ],
//   population: 51700000,
//   continent: "Asia"
// },
// {
//   name: "Kosovo",
//   info: "Kosovo is a landlocked country in the Balkans, Southeastern Europe, known for its mountainous landscapes and diverse cultural heritage. Bordered by Serbia, Montenegro, Albania, and North Macedonia, Kosovo declared independence from Serbia in 2008, though its sovereignty is still partially recognized internationally. The geography is dominated by the Sharr Mountains and fertile valleys, while rivers such as the Ibar and Drin flow through its territory. Kosovo has a young population, and its culture reflects a blend of Albanian, Serbian, Ottoman, and European influences. Traditional music, dance, and folk costumes remain important, particularly during weddings and festivals. The capital, Pristina, is a growing urban center with universities, cafes, and cultural institutions. Religion in Kosovo is diverse, with Islam and Christianity both practiced. The cuisine is hearty and Mediterranean-influenced, with dishes such as flija (layered pastry) and grilled meats. Despite challenges in governance and economic development, Kosovo’s cultural vitality and natural beauty make it unique. Its people are known for their warmth and resilience, striving to build a modern identity while preserving their deep-rooted traditions and historical heritage in a region marked by complexity.",
//   domain: ".xk",
//   phoneCode: "+383",
//   flagUrl: "https://flagcdn.com/w320/xk.png",
//   facts: [
//     "Kosovo declared independence in 2008.",
//     "It is one of the youngest countries in the world.",
//     "The majority of the population is ethnically Albanian.",
//     "The Sharr Mountains are a major natural landmark.",
//     "Flija is a traditional layered pastry dish."
//   ],
//   population: 1800000,
//   continent: "Europe"
// },
// {
//   name: "Kuwait",
//   info: "Kuwait is a small but wealthy country located at the northern tip of the Persian Gulf in Western Asia. It shares borders with Iraq and Saudi Arabia and has a long coastline along the Gulf. Kuwait’s geography is primarily desert, but its strategic location has made it a historical center for trade and cultural exchange. The discovery of oil in the 20th century transformed Kuwait into one of the richest nations per capita in the world. Kuwait City, the capital, is a modern hub featuring skyscrapers, cultural institutions, and traditional souks. Kuwaiti culture blends Arab traditions with cosmopolitan influences, evident in its music, literature, and cuisine. Hospitality is highly valued, and dishes such as machboos, a spiced rice with meat, are central to meals. Kuwait also has a vibrant art scene, with museums and cultural centers promoting regional heritage. While oil wealth drives the economy, Kuwait remains mindful of preserving cultural traditions, including Islamic values and Bedouin customs. Its desert landscapes contrast with the modern skyline, showcasing a balance between heritage and progress. Despite its small size, Kuwait holds significant influence in the Gulf region and globally through its oil exports.",
//   domain: ".kw",
//   phoneCode: "+965",
//   flagUrl: "https://flagcdn.com/w320/kw.png",
//   facts: [
//     "Kuwait has one of the world’s highest GDP per capita.",
//     "The discovery of oil transformed its economy in the 20th century.",
//     "Machboos is the national dish of Kuwait.",
//     "Kuwait Towers are a landmark symbol of the country.",
//     "Kuwait was the first Gulf country to establish a constitution and parliament."
//   ],
//   population: 4300000,
//   continent: "Asia"
// },
// {
//   name: "Kyrgyzstan",
//   info: "Kyrgyzstan, a mountainous country in Central Asia, is known for its natural beauty, nomadic traditions, and cultural diversity. Bordered by Kazakhstan, Uzbekistan, Tajikistan, and China, its geography is dominated by the Tien Shan mountains, which cover about 80% of the land. Alpine lakes like Issyk-Kul, one of the world’s largest and deepest, are major landmarks. Kyrgyzstan’s culture is deeply influenced by its nomadic heritage, with yurts, horseback games like kok-boru, and traditional music playing central roles. The people are predominantly Kyrgyz, but significant Uzbek, Russian, and other minority communities contribute to cultural richness. Bishkek, the capital, blends Soviet-era architecture with modern development. The cuisine includes dishes such as beshbarmak, made of noodles and meat, and fermented drinks like kumis. Kyrgyzstan is also home to vibrant festivals celebrating its nomadic past and Islamic traditions. Known for its stunning trekking routes and hospitable people, the country has become a destination for adventure tourism. Despite economic challenges, Kyrgyzstan preserves its identity as a land of mountains and resilient traditions, embodying the spirit of Central Asia through its history, culture, and natural splendor.",
//   domain: ".kg",
//   phoneCode: "+996",
//   flagUrl: "https://flagcdn.com/w320/kg.png",
//   facts: [
//     "About 80% of Kyrgyzstan is covered by mountains.",
//     "Issyk-Kul Lake is one of the world’s largest alpine lakes.",
//     "Kok-boru, a traditional horseback game, is still played today.",
//     "The traditional Kyrgyz dwelling is the yurt.",
//     "Beshbarmak is the national dish of Kyrgyzstan."
//   ],
//   population: 6600000,
//   continent: "Asia"
// },
// {
//   name: "Laos",
//   info: "Laos, officially the Lao People’s Democratic Republic, is a landlocked country in Southeast Asia bordered by Vietnam, Cambodia, Thailand, Myanmar, and China. Known for its lush mountains, rivers, and forests, Laos is traversed by the Mekong River, which plays a vital role in its culture, economy, and daily life. The country has a predominantly Buddhist population, and temples, or 'wats,' are central to community life. The capital, Vientiane, combines French colonial architecture with traditional Lao culture, while Luang Prabang, a UNESCO World Heritage Site, is famous for its temples and serene atmosphere. Laotian culture emphasizes spirituality, simplicity, and hospitality. Festivals like Pi Mai (Lao New Year) are celebrated with water splashing and communal joy. Traditional dishes include sticky rice, laap (minced meat salad), and spicy soups, often flavored with fresh herbs. Laos remains one of the least developed countries in Asia, but its natural beauty, cultural authenticity, and slower pace of life make it attractive to visitors. With a strong emphasis on preserving traditions and Buddhist practices, Laos represents a harmonious blend of spirituality and nature in Southeast Asia.",
//   domain: ".la",
//   phoneCode: "+856",
//   flagUrl: "https://flagcdn.com/w320/la.png",
//   facts: [
//     "Laos is one of the few landlocked countries in Asia.",
//     "Luang Prabang is a UNESCO World Heritage Site.",
//     "The Mekong River runs through much of the country.",
//     "Sticky rice is a staple food and holds cultural significance.",
//     "Buddhism plays a central role in daily life and culture."
//   ],
//   population: 7300000,
//   continent: "Asia"
// },{
//   name: "Latvia",
//   info: "Latvia, a Baltic nation in Northern Europe, is known for its rich forests, pristine lakes, and long sandy beaches along the Baltic Sea. Its capital, Riga, is famous for its Art Nouveau architecture and medieval Old Town, a UNESCO World Heritage Site. Latvia has a diverse cultural identity influenced by German, Swedish, and Russian rule, while maintaining strong traditions in folk music, song festivals, and handicrafts. The countryside is dotted with castles, manors, and wooden farmhouses, reflecting its deep history. Latvians are proud of their connection to nature, with traditions like midsummer celebrations (Jāņi) centered around bonfires, songs, and dancing. The country is also highly digitalized, offering widespread e-governance services. While winters are long and snowy, summers are mild and vibrant, making outdoor festivals and seaside visits popular. Latvia’s population is relatively small, which adds to its tight-knit community feel. The nation values education, innovation, and green living, making it one of the more eco-friendly states in Europe.",
//   domain: ".lv",
//   phoneCode: "+371",
//   flagUrl: "https://flagcdn.com/w320/lv.png",
//   facts: [
//     "Riga has one of the largest collections of Art Nouveau buildings in the world.",
//     "Latvia has over 12,000 rivers and 3,000 small lakes.",
//     "The Latvian Song and Dance Festival is recognized by UNESCO."
//   ],
//   population: 1900000,
//   continent: "Europe"
// },
// {
//   name: "Lebanon",
//   info: "Lebanon, a small yet historically significant country in the Middle East, lies along the eastern Mediterranean coast. Despite its size, Lebanon is known for its remarkable diversity in culture, religion, and geography. The country features a stunning coastline, the snow-capped Lebanon Mountains, and fertile valleys like the Bekaa. Its capital, Beirut, often called the 'Paris of the Middle East,' has long been a hub of art, education, and trade. Lebanon has a rich cultural heritage influenced by Phoenician, Roman, Ottoman, and French civilizations, reflected in its architecture, cuisine, and multilingual population. Lebanese food, particularly mezze and dishes like hummus and tabbouleh, is beloved worldwide. The country celebrates a vibrant mix of Christian and Muslim traditions, coexisting in a multicultural society. Despite political and economic challenges, Lebanese people are known for their resilience, warmth, and emphasis on family and hospitality. Festivals, music, and poetry remain integral to national identity.",
//   domain: ".lb",
//   phoneCode: "+961",
//   flagUrl: "https://flagcdn.com/w320/lb.png",
//   facts: [
//     "Lebanon is home to the ancient city of Byblos, one of the world’s oldest continuously inhabited cities.",
//     "The cedar tree on the national flag symbolizes strength and endurance.",
//     "Beirut was once considered the banking capital of the Arab world."
//   ],
//   population: 6800000,
//   continent: "Asia"
// },
// {
//   name: "Lesotho",
//   info: "Lesotho, often called the 'Kingdom in the Sky,' is a small, mountainous country entirely surrounded by South Africa. Its unique geography means most of the country sits above 1,400 meters, with the Maloti Mountains dominating the landscape. Lesotho’s cool climate and dramatic scenery include snow in winter, making it rare among African nations. The Basotho people, who make up the majority of the population, have a strong cultural identity expressed through music, storytelling, and traditional dress, including the famous Basotho blanket. Agriculture, particularly subsistence farming and livestock herding, is central to rural life, though the country also benefits from diamond mining and remittances from migrant workers. The nation’s rivers provide hydroelectric power and water exports to South Africa. Horseback is still a common mode of transport in mountainous areas. Lesotho values communal living and extended family networks, with many cultural practices tied to respect for elders and ancestral traditions.",
//   domain: ".ls",
//   phoneCode: "+266",
//   flagUrl: "https://flagcdn.com/w320/ls.png",
//   facts: [
//     "Lesotho is one of the few countries entirely above 1,000 meters in elevation.",
//     "The Basotho blanket is both a cultural symbol and practical clothing.",
//     "Snowfall is common in the mountains, making skiing possible."
//   ],
//   population: 2200000,
//   continent: "Africa"
// },
// {
//   name: "Liberia",
//   info: "Liberia, located on West Africa’s Atlantic coast, is notable as the first African republic founded by freed African Americans and formerly enslaved people from the United States in the early 19th century. Its capital, Monrovia, is named after U.S. President James Monroe, who supported the colonization movement. Liberia is a tropical country with lush rainforests, golden beaches, and diverse wildlife. Despite its natural richness, the country has faced challenges from civil wars and economic instability. Culturally, Liberia is a blend of indigenous traditions and influences from its American settlers, seen in governance, architecture, and language. English is the official language, but numerous ethnic groups maintain their own languages and customs. Music, particularly drum-based rhythms, plays a vital role in community life, along with storytelling and dance. Liberians are known for their resilience and community spirit, maintaining vibrant festivals and social gatherings despite hardships.",
//   domain: ".lr",
//   phoneCode: "+231",
//   flagUrl: "https://flagcdn.com/w320/lr.png",
//   facts: [
//     "Liberia’s flag resembles the U.S. flag, reflecting its historical ties.",
//     "It is home to the largest remaining tract of Upper Guinean rainforest.",
//     "The country has one of Africa’s oldest universities, the University of Liberia."
//   ],
//   population: 5200000,
//   continent: "Africa"
// },
// {
//   name: "Libya",
//   info: "Libya, located in North Africa, is a country of vast deserts, ancient cities, and Mediterranean coastline. The Sahara Desert dominates most of its landscape, with dramatic sand dunes and rocky plateaus. Along the coast, fertile land supports agriculture and bustling urban centers. Tripoli, the capital, and Benghazi are key cultural and economic hubs. Libya has a rich history, influenced by ancient Greek, Roman, and Islamic civilizations. Its archaeological treasures include the ruins of Leptis Magna and Cyrene. The population is predominantly Arab-Berber, with Islam playing a central role in cultural and social life. Traditional hospitality and family values are important, alongside vibrant music and cuisine featuring couscous, lamb, and dates. Libya possesses some of the largest oil reserves in Africa, making it a key player in global energy markets. Despite modern challenges, Libya remains a country of deep heritage and cultural pride.",
//   domain: ".ly",
//   phoneCode: "+218",
//   flagUrl: "https://flagcdn.com/w320/ly.png",
//   facts: [
//     "The Sahara Desert covers about 90% of Libya’s territory.",
//     "Leptis Magna is one of the best-preserved Roman cities outside Italy.",
//     "Libya has one of the largest proven oil reserves in Africa."
//   ],
//   population: 6800000,
//   continent: "Africa"
// },
// {
//   name: "Liechtenstein",
//   info: "Liechtenstein, a tiny landlocked principality between Switzerland and Austria, is one of the smallest countries in the world yet highly developed. The Rhine River forms much of its western border, while the Alps dominate the landscape, offering stunning views and opportunities for skiing and hiking. Its capital, Vaduz, is known for its medieval castle perched on a hill and its modern art museum. Liechtenstein’s economy is highly industrialized, specializing in precision instruments, financial services, and manufacturing. Despite its size, it boasts one of the highest standards of living in the world. The country maintains strong traditions, celebrating cultural festivals, folk music, and alpine heritage. It is also unique for being a constitutional monarchy under the leadership of the Prince of Liechtenstein. Residents enjoy a strong sense of community, low crime rates, and a pristine natural environment.",
//   domain: ".li",
//   phoneCode: "+423",
//   flagUrl: "https://flagcdn.com/w320/li.png",
//   facts: [
//     "Liechtenstein has no airport; the nearest is in Switzerland.",
//     "It is one of only two doubly landlocked countries in the world.",
//     "Liechtenstein has more registered companies than citizens."
//   ],
//   population: 39000,
//   continent: "Europe"
// },
// {
//   name: "Lithuania",
//   info: "Lithuania, the southernmost of the Baltic states, is a country of rolling plains, dense forests, and a strong national identity. Its capital, Vilnius, is known for its Baroque Old Town and vibrant cultural life. Lithuania’s history is marked by the powerful Grand Duchy of Lithuania, which once stretched across much of Eastern Europe. Despite centuries of foreign domination, the Lithuanian people preserved their language, traditions, and Catholic faith. Folk songs, wooden crafts, and traditional festivals remain central to cultural life. Basketball is almost a national religion, with Lithuania consistently performing at high levels internationally. The country is also embracing technology and innovation, becoming a hub for startups in the region. The Curonian Spit, a UNESCO site, showcases unique sand dunes and coastal beauty. Lithuanians are known for their hospitality, strong family ties, and resilience, having regained independence in 1990 after Soviet rule.",
//   domain: ".lt",
//   phoneCode: "+370",
//   flagUrl: "https://flagcdn.com/w320/lt.png",
//   facts: [
//     "Lithuania was the first Soviet republic to declare independence in 1990.",
//     "Basketball is the most popular sport in the country.",
//     "The Curonian Spit is a UNESCO World Heritage Site."
//   ],
//   population: 2800000,
//   continent: "Europe"
// },
// {
//   name: "Luxembourg",
//   info: "Luxembourg, a small but wealthy nation in Western Europe, is bordered by Belgium, France, and Germany. Despite its size, it plays an outsized role in European politics and finance, being one of the EU’s founding members and home to several major EU institutions. Its capital, Luxembourg City, sits dramatically on cliffs and is known for its fortifications, Old Town, and cosmopolitan feel. The country has a high standard of living, with a strong economy driven by banking, steel, and technology. Luxembourg is multilingual, with residents commonly speaking Luxembourgish, French, and German. Its cultural life blends influences from neighboring countries, while also celebrating local traditions through music, folk festivals, and cuisine that mixes French refinement with German heartiness. The countryside is picturesque, with rolling hills, vineyards in the Moselle Valley, and medieval castles. Despite being modern and globalized, Luxembourg maintains a deep pride in its identity and traditions.",
//   domain: ".lu",
//   phoneCode: "+352",
//   flagUrl: "https://flagcdn.com/w320/lu.png",
//   facts: [
//     "Luxembourg is one of the world’s richest countries by GDP per capita.",
//     "It has three official languages: Luxembourgish, French, and German.",
//     "The country is home to more than 100 castles."
//   ],
//   population: 640000,
//   continent: "Europe"
// },
// {
//   name: "Madagascar",
//   info: "Madagascar, the world’s fourth-largest island, lies off Africa’s southeastern coast in the Indian Ocean. Known for its incredible biodiversity, nearly 90% of its wildlife is found nowhere else on Earth, including lemurs, baobab trees, and unique reptiles. The island’s landscapes range from rainforests and highland plateaus to desert regions and coral reefs. Madagascar’s people, the Malagasy, have a unique culture influenced by both African and Austronesian heritage, reflected in their language, music, and traditions. Agriculture, particularly rice and vanilla cultivation, is central to daily life and the economy. Malagasy music, often featuring string instruments and rhythmic dance, plays an important role in community celebrations. Despite facing poverty and environmental challenges, the country maintains a strong cultural identity and hospitality. Sacred traditions and respect for ancestors remain integral, with elaborate burial ceremonies and rituals linking families to their heritage.",
//   domain: ".mg",
//   phoneCode: "+261",
//   flagUrl: "https://flagcdn.com/w320/mg.png",
//   facts: [
//     "About 90% of Madagascar’s wildlife is endemic to the island.",
//     "It is the world’s leading exporter of vanilla.",
//     "The island is sometimes called the 'eighth continent' due to its unique biodiversity."
//   ],
//   population: 28000000,
//   continent: "Africa"
// },
// {
//   name: "Malawi",
//   info: "Malawi, often referred to as the 'Warm Heart of Africa,' is a landlocked country in southeastern Africa known for its friendly people and stunning natural beauty. The defining feature of the country is Lake Malawi, one of the largest freshwater lakes in the world, home to hundreds of species of colorful cichlid fish found nowhere else. The landscape includes highlands, valleys, and plateaus, supporting agriculture that sustains most of the population. Malawi’s culture emphasizes community, with traditions of music, dance, and storytelling central to village life. Christianity and indigenous beliefs coexist, shaping cultural practices and festivals. Despite economic challenges, Malawians are known for their hospitality and resilience. Tourism, especially eco-tourism and wildlife safaris, is growing as the country works to preserve its national parks and biodiversity.",
//   domain: ".mw",
//   phoneCode: "+265",
//   flagUrl: "https://flagcdn.com/w320/mw.png",
//   facts: [
//     "Lake Malawi contains more fish species than any other lake in the world.",
//     "The country is nicknamed the 'Warm Heart of Africa' for its hospitality.",
//     "Malawi is one of the most densely populated countries in Africa."
//   ],
//   population: 20000000,
//   continent: "Africa"
// },
// {
//   name: "Malaysia",
//   info: "Malaysia, located in Southeast Asia, is a diverse nation split between the Malay Peninsula and the island of Borneo. Its landscapes include modern skyscrapers in Kuala Lumpur, lush rainforests, tropical islands, and mountain ranges. Malaysia is a multicultural society, with Malay, Chinese, Indian, and indigenous groups coexisting and shaping the nation’s culture. This diversity is reflected in religion, festivals, and cuisine, making Malaysia a hub of cultural fusion. Islam is the official religion, but religious tolerance is an important part of society. Economically, Malaysia is known for palm oil, electronics, and petroleum production, while also being a popular tourist destination. The country emphasizes education, technology, and development, balancing tradition with modern growth. Cultural expressions such as batik, traditional dance, and gamelan music remain significant. The natural environment is rich in biodiversity, with rainforests and marine parks hosting countless species.",
//   domain: ".my",
//   phoneCode: "+60",
//   flagUrl: "https://flagcdn.com/w320/my.png",
//   facts: [
//     "Malaysia is home to the world’s oldest tropical rainforest, older than the Amazon.",
//     "The Petronas Twin Towers in Kuala Lumpur were once the tallest buildings in the world.",
//     "Malaysia celebrates multiple religious and cultural festivals nationwide."
//   ],
//   population: 33000000,
//   continent: "Asia"
// },
// {
//   name: "Maldives",
//   info: "The Maldives, a tropical paradise in the Indian Ocean, consists of 26 atolls and over 1,000 islands, though only about 200 are inhabited. Known for its white sandy beaches, turquoise waters, and coral reefs, it is one of the world’s top luxury travel destinations. The country’s economy heavily depends on tourism, fishing, and shipping. Culturally, the Maldives is influenced by South Asian, Arab, and African heritage, reflected in its language (Dhivehi), cuisine, and Islamic traditions. Maldivians value hospitality and maintain traditional practices like boduberu drumming and storytelling. The nation faces environmental challenges, as much of its land lies only a few meters above sea level, making it vulnerable to rising ocean levels. Despite this, the Maldives remains a symbol of beauty and tranquility, attracting visitors from across the globe.",
//   domain: ".mv",
//   phoneCode: "+960",
//   flagUrl: "https://flagcdn.com/w320/mv.png",
//   facts: [
//     "The Maldives is the lowest-lying country in the world, with an average ground level of 1.5 meters above sea.",
//     "Tourism accounts for more than a quarter of its GDP.",
//     "It is made up of over 1,000 islands, but most are uninhabited."
//   ],
//   population: 550000,
//   continent: "Asia"
// },
// {
//   name: "Mali",
//   info: "Mali, located in West Africa, is a landlocked country known for its historical significance, rich cultural heritage, and vast Sahelian and Saharan landscapes. The Niger River flows through the country, supporting agriculture and traditional livelihoods. Mali was home to some of Africa’s great medieval empires, including the Mali Empire, famous for wealth, trade, and the legendary city of Timbuktu, a center of Islamic learning and manuscripts. The country is culturally diverse, with ethnic groups like the Bambara, Tuareg, and Fulani contributing music, dance, and traditional crafts. Festivals such as the Festival in the Desert celebrate Tuareg culture. Mali’s economy relies on agriculture, livestock, and gold mining. Despite facing challenges like desertification and political instability, Mali maintains a proud cultural identity, expressed through music genres like the blues-influenced desert music, storytelling, and vibrant markets.",
//   domain: ".ml",
//   phoneCode: "+223",
//   flagUrl: "https://flagcdn.com/w320/ml.png",
//   facts: [
//     "Timbuktu was a historic center of learning and trade.",
//     "Mali is one of the largest countries in West Africa by area.",
//     "Desertification is a major environmental challenge."
//   ],
//   population: 20500000,
//   continent: "Africa"
// },
// {
//   name: "Malta",
//   info: "Malta, an island nation in the Mediterranean, is known for its rich history, stunning architecture, and strategic location between Europe and North Africa. Valletta, the capital, is a UNESCO World Heritage Site, famed for Baroque buildings, fortifications, and museums. Malta’s culture is influenced by Phoenician, Roman, Arab, Norman, and British rule, creating a unique blend visible in language, cuisine, and festivals. Traditional festas, featuring processions, fireworks, and local food, are celebrated in towns throughout the islands. The Mediterranean climate and clear waters make Malta a popular tourist destination, with diving, sailing, and hiking as popular activities. Maltese cuisine combines Italian and Arabic influences, with dishes such as rabbit stew and pastizzi. Despite its small size, Malta plays an active role in European politics and maintains a high standard of living.",
//   domain: ".mt",
//   phoneCode: "+356",
//   flagUrl: "https://flagcdn.com/w320/mt.png",
//   facts: [
//     "Valletta is a UNESCO World Heritage Site.",
//     "Malta has its own language, Maltese, influenced by Arabic and Italian.",
//     "It has one of the highest population densities in Europe."
//   ],
//   population: 520000,
//   continent: "Europe"
// },
// {
//   name: "Marshall Islands",
//   info: "The Marshall Islands, located in the central Pacific Ocean, consist of 29 coral atolls and 5 islands spread across thousands of kilometers of ocean. Known for their stunning lagoons, coral reefs, and marine biodiversity, the islands are culturally rich, with traditions of navigation, fishing, and storytelling passed down through generations. The population is predominantly Micronesian, and the local language, Marshallese, is widely spoken alongside English. The islands played a significant role during World War II and were used for nuclear testing by the United States, which has had lasting environmental and health impacts. Economy relies on aid, fishing, and limited agriculture. Traditional dances, weaving, and canoe-making remain important cultural expressions. Despite geographical isolation and climate challenges, the Marshallese are known for resilience and strong community ties, celebrating heritage through festivals and ceremonies.",
//   domain: ".mh",
//   phoneCode: "+692",
//   flagUrl: "https://flagcdn.com/w320/mh.png",
//   facts: [
//     "The Marshall Islands consist of 29 atolls and 5 individual islands.",
//     "It was the site of US nuclear testing during the 1940s and 1950s.",
//     "Traditional navigation and canoe culture are still practiced."
//   ],
//   population: 59000,
//   continent: "Oceania"
// },
// {
//   name: "Mauritania",
//   info: "Mauritania, located in Northwest Africa, is a vast country dominated by the Sahara Desert. Its population is concentrated along the Senegal River in the south, while nomadic life persists in desert regions. Mauritania’s culture blends Arab, Berber, and African influences, visible in music, dress, and cuisine. Islam is the predominant religion, shaping daily life and traditions. The country has ancient trading routes and historic towns like Chinguetti, once a center of Islamic learning. Mauritania’s economy relies on mining, particularly iron ore, as well as livestock and agriculture. Despite environmental challenges such as desertification and limited water resources, Mauritanian society maintains strong family ties, hospitality, and traditional festivals. Camel herding, desert festivals, and artisanal crafts are integral to cultural life.",
//   domain: ".mr",
//   phoneCode: "+222",
//   flagUrl: "https://flagcdn.com/w320/mr.png",
//   facts: [
//     "Mauritania is mostly desert and sparsely populated.",
//     "Chinguetti is a historic Islamic center and UNESCO site.",
//     "Camel herding is a traditional livelihood."
//   ],
//   population: 4600000,
//   continent: "Africa"
// },
// {
//   name: "Mauritius",
//   info: "Mauritius, an island nation in the Indian Ocean, is famous for its white sandy beaches, turquoise waters, and diverse multicultural society. The population includes descendants of Indian, African, Chinese, and European settlers, contributing to a blend of languages, religions, and traditions. The capital, Port Louis, is a bustling port city with colonial architecture, markets, and cultural sites. The island’s interior features volcanic mountains, waterfalls, and sugarcane plantations. Mauritian cuisine reflects the multicultural mix, with dishes like dholl puri, rougaille, and seafood specialties. Festivals, music, and dance are important, with influences from Hindu, Christian, and Islamic traditions. Mauritius has a stable economy driven by tourism, sugar, textiles, and financial services. Its biodiversity, including the endemic dodo (now extinct), makes it ecologically unique, and the island is a center for marine conservation and eco-tourism.",
//   domain: ".mu",
//   phoneCode: "+230",
//   flagUrl: "https://flagcdn.com/w320/mu.png",
//   facts: [
//     "The dodo bird, now extinct, was native to Mauritius.",
//     "Mauritius has a multicultural population with diverse languages and religions.",
//     "Tourism is a major part of the economy."
//   ],
//   population: 1270000,
//   continent: "Africa"
// },
// {
//   name: "Mexico",
//   info: "Mexico, located in North America, is a country of rich history, diverse geography, and vibrant culture. Its landscape ranges from deserts in the north to tropical beaches in the south, with mountains, volcanoes, and highlands in between. Mexico is home to ancient civilizations such as the Maya and Aztecs, leaving behind impressive archaeological sites like Chichen Itza and Teotihuacan. The capital, Mexico City, blends colonial architecture with modern urban life and is a cultural hub for art, music, and cuisine. Mexican culture emphasizes family, religion, and traditions, with festivals like Día de los Muertos celebrated nationwide. Mexican cuisine, including tacos, mole, and tamales, is recognized globally. Mexico’s economy is diverse, including manufacturing, oil, tourism, and agriculture. The country is known for its vibrant arts, colorful markets, and warm hospitality, offering a blend of indigenous heritage and contemporary influence.",
//   domain: ".mx",
//   phoneCode: "+52",
//   flagUrl: "https://flagcdn.com/w320/mx.png",
//   facts: [
//     "Mexico is home to ancient civilizations like the Maya and Aztecs.",
//     "Día de los Muertos is a major cultural festival.",
//     "Mexican cuisine is recognized by UNESCO as an intangible cultural heritage."
//   ],
//   population: 132000000,
//   continent: "North America"
// },
// {
//   name: "Micronesia",
//   info: "Micronesia, officially the Federated States of Micronesia (FSM), is a country in the western Pacific Ocean composed of over 600 islands across four states: Yap, Chuuk, Pohnpei, and Kosrae. The islands are known for their coral reefs, marine biodiversity, and tropical landscapes. The population is culturally diverse, with traditions of navigation, fishing, and community governance deeply rooted in local history. The capital, Palikir, is located on Pohnpei. Micronesia’s economy relies on fishing, agriculture, and U.S. financial aid under the Compact of Free Association. Traditional dances, ceremonies, and storytelling are central to cultural life. The islands are vulnerable to climate change, particularly rising sea levels and extreme weather. Despite challenges, Micronesians maintain strong social cohesion and preserve their maritime heritage, ensuring the continuation of ancient practices and customs.",
//   domain: ".fm",
//   phoneCode: "+691",
//   flagUrl: "https://flagcdn.com/w320/fm.png",
//   facts: [
//     "Micronesia consists of over 600 islands spread across the Pacific.",
//     "Traditional navigation using stars is still practiced.",
//     "The country relies on U.S. aid under the Compact of Free Association."
//   ],
//   population: 115000,
//   continent: "Oceania"
// },
// {
//   name: "Moldova",
//   info: "Moldova, a landlocked country in Eastern Europe, is known for its rolling hills, vineyards, and rich history influenced by Romania, the Ottoman Empire, and the Soviet Union. The capital, Chișinău, is a cultural and economic center, featuring Soviet-era architecture alongside modern developments. Moldova’s economy relies heavily on agriculture, particularly wine production, which is central to its culture and traditions. Folk music, dances, and festivals celebrate Moldovan heritage, while Orthodox Christianity plays a significant role in daily life. The country is known for its underground wine cellars, such as Cricova and Milestii Mici, some of the largest in the world. Moldova values hospitality, and social gatherings are often accompanied by traditional foods, music, and wine. Despite economic challenges, the nation maintains a strong sense of national identity and pride in its cultural heritage.",
//   domain: ".md",
//   phoneCode: "+373",
//   flagUrl: "https://flagcdn.com/w320/md.png",
//   facts: [
//     "Moldova is famous for its extensive underground wine cellars.",
//     "Wine production is central to the culture and economy.",
//     "Orthodox Christianity shapes cultural traditions."
//   ],
//   population: 2600000,
//   continent: "Europe"
// },
// {
//   name: "Monaco",
//   info: "Monaco, a tiny sovereign city-state on the French Riviera, is famous for its luxury lifestyle, casinos, and Mediterranean views. Despite its small size, Monaco is densely populated and highly affluent, known for attracting the wealthy and celebrities. The principality is ruled by the Grimaldi family and has a constitutional monarchy. Monaco’s economy relies on tourism, banking, real estate, and hosting international events such as the Monaco Grand Prix. The official language is French, and the population enjoys high standards of living, healthcare, and education. Cultural life includes opera, ballet, and art exhibitions. Monaco balances modern luxury with historical charm, evident in the old town of Monaco-Ville, the Prince’s Palace, and coastal promenades. Its scenic harbor and Mediterranean climate make it a unique combination of history, culture, and glamour.",
//   domain: ".mc",
//   phoneCode: "+377",
//   flagUrl: "https://flagcdn.com/w320/mc.png",
//   facts: [
//     "Monaco is the second smallest country in the world.",
//     "It is famous for the Monaco Grand Prix and luxury casinos.",
//     "The Grimaldi family has ruled Monaco for over 700 years."
//   ],
//   population: 39000,
//   continent: "Europe"
// },
// {
//   name: "Mongolia",
//   info: "Mongolia, a vast country in East Asia, is known for its steppes, deserts, and nomadic culture. The Gobi Desert, mountain ranges, and grasslands dominate the landscape, making it one of the most sparsely populated countries in the world. Ulaanbaatar, the capital, is a modern city surrounded by traditional ger (yurt) communities. Mongolian culture is deeply rooted in nomadic traditions, including horseback riding, herding, archery, and wrestling. Festivals such as Naadam celebrate these sports alongside music and dance. Buddhism and shamanism influence spiritual and daily life. Mongolia’s history includes the rise of the Mongol Empire under Genghis Khan, leaving a legacy of cultural pride. Livestock and animal husbandry are central to the economy, while mining and tourism are growing sectors. Mongolians maintain a strong connection to nature, celebrating seasonal cycles and traditional knowledge passed through generations.",
//   domain: ".mn",
//   phoneCode: "+976",
//   flagUrl: "https://flagcdn.com/w320/mn.png",
//   facts: [
//     "Mongolia was the heart of the Mongol Empire founded by Genghis Khan.",
//     "Naadam Festival celebrates wrestling, horse racing, and archery.",
//     "Nomadic lifestyle is still prevalent across the country."
//   ],
//   population: 3300000,
//   continent: "Asia"
// },
// {
//   name: "Montenegro",
//   info: "Montenegro, located in Southeastern Europe along the Adriatic Sea, is known for its stunning coastline, rugged mountains, and medieval towns. The Bay of Kotor, Durmitor National Park, and Tara River Canyon highlight the country’s natural beauty. Podgorica, the capital, is a modern city, while coastal towns like Kotor and Budva retain historical charm with fortified walls and ancient streets. Montenegro’s culture blends Slavic, Ottoman, and Venetian influences, evident in architecture, cuisine, and music. Orthodox Christianity is predominant, shaping traditions and festivals. Montenegrin cuisine includes seafood, cheeses, and hearty stews. Tourism, particularly eco-tourism and adventure sports, is a major economic driver. Despite its small size, Montenegro offers diverse landscapes and rich heritage, making it a sought-after destination for travelers seeking both natural beauty and history.",
//   domain: ".me",
//   phoneCode: "+382",
//   flagUrl: "https://flagcdn.com/w320/me.png",
//   facts: [
//     "Montenegro has a stunning Adriatic coastline and mountainous interior.",
//     "The Bay of Kotor is a UNESCO World Heritage Site.",
//     "Durmitor National Park offers skiing, hiking, and biodiversity."
//   ],
//   population: 620000,
//   continent: "Europe"
// },
// {
//   name: "Morocco",
//   info: "Morocco, located in North Africa, is known for its diverse landscapes, from the Atlas Mountains and Sahara Desert to Atlantic and Mediterranean coastlines. Its cities, including Marrakesh, Fes, and Casablanca, blend historical architecture with vibrant souks and modern developments. Morocco’s culture reflects Arab, Berber, and French influences, seen in language, cuisine, music, and art. The country celebrates Islamic traditions, with festivals like Ramadan and Eid observed nationwide. Moroccan cuisine is renowned for tagine, couscous, and mint tea. The economy is diverse, including tourism, agriculture, and phosphate production. Morocco’s geography and heritage attract travelers seeking desert experiences, mountain trekking, and cultural exploration. With centuries of history, traditional crafts, and a welcoming culture, Morocco remains a jewel of North Africa.",
//   domain: ".ma",
//   phoneCode: "+212",
//   flagUrl: "https://flagcdn.com/w320/ma.png",
//   facts: [
//     "Morocco has both Mediterranean and Atlantic coastlines.",
//     "The Atlas Mountains span the country with diverse ecosystems.",
//     "Marrakesh is famous for its bustling markets and historical architecture."
//   ],
//   population: 36700000,
//   continent: "Africa"
// },
// {
//   name: "Mozambique",
//   info: "Mozambique, located in southeastern Africa along the Indian Ocean, is known for its long coastline, diverse cultures, and rich natural resources. The country features tropical beaches, coral reefs, and inland rivers and plateaus. Its population is a mix of Bantu ethnic groups, each with unique traditions, music, and dances. Maputo, the capital, is vibrant with Portuguese colonial architecture, lively markets, and cultural institutions. Mozambique’s economy relies on agriculture, fishing, mining, and increasingly tourism. Despite facing challenges from past conflicts and cyclones, the country retains a strong sense of community and cultural heritage. Traditional crafts, culinary diversity, and music, especially Marrabenta, play important roles in daily life. The country celebrates festivals that highlight both indigenous and colonial influences, maintaining cultural resilience and pride.",
//   domain: ".mz",
//   phoneCode: "+258",
//   flagUrl: "https://flagcdn.com/w320/mz.png",
//   facts: [
//     "Mozambique has a coastline of over 2,400 km along the Indian Ocean.",
//     "The country is known for traditional dance and Marrabenta music.",
//     "It is rich in natural resources including coal and natural gas."
//   ],
//   population: 32000000,
//   continent: "Africa"
// },
// {
//   name: "Myanmar",
//   info: "Myanmar, also known as Burma, is a Southeast Asian country known for its rich Buddhist heritage, ancient temples, and diverse ethnic groups. The Irrawaddy River flows through the heart of the country, supporting agriculture and settlements. Cities like Yangon and Mandalay are cultural hubs with colonial architecture, pagodas, and bustling markets. The Shwedagon Pagoda in Yangon is a symbol of national pride. Myanmar’s culture blends traditional practices with influences from India, China, and Southeast Asia. Festivals, music, dance, and handicrafts are important aspects of cultural life. Rice cultivation is central to the economy, alongside gems and oil. Despite political and social challenges, the people maintain strong community bonds and a deep connection to their history, religion, and natural surroundings.",
//   domain: ".mm",
//   phoneCode: "+95",
//   flagUrl: "https://flagcdn.com/w320/mm.png",
//   facts: [
//     "Myanmar is home to over 100 ethnic groups.",
//     "The Shwedagon Pagoda is one of the most sacred Buddhist sites.",
//     "Bagan has thousands of ancient temples and stupas."
//   ],
//   population: 55000000,
//   continent: "Asia"
// },
// {
//   name: "Namibia",
//   info: "Namibia, located in southwestern Africa, is famous for its arid deserts, wildlife, and dramatic landscapes. The Namib Desert stretches along the Atlantic coast, featuring towering sand dunes and unique ecosystems. Etosha National Park and other reserves host elephants, lions, and rare desert-adapted species. Windhoek, the capital, is the political and cultural hub, blending German colonial architecture with modern developments. Namibian culture is diverse, including Herero, Himba, and Ovambo traditions, reflected in clothing, crafts, and ceremonies. The economy relies on mining, tourism, and agriculture. Namibia is known for its conservation efforts, eco-tourism, and outdoor adventure opportunities such as sandboarding and safari experiences. The country’s low population density and stunning natural scenery make it a remarkable destination.",
//   domain: ".na",
//   phoneCode: "+264",
//   flagUrl: "https://flagcdn.com/w320/na.png",
//   facts: [
//     "The Namib Desert is one of the oldest deserts in the world.",
//     "Etosha National Park is a major wildlife conservation area.",
//     "Namibia has one of the lowest population densities in the world."
//   ],
//   population: 2600000,
//   continent: "Africa"
// },
// {
//   name: "Nauru",
//   info: "Nauru, the world’s third smallest country by area, is a tiny island nation in Micronesia, Pacific Ocean. Known historically for phosphate mining, much of its economy once depended on this resource. The island has a tropical climate, with coastal beaches and inland plateau regions. Nauruan culture reflects Polynesian and Micronesian heritage, with music, dance, and community life central to daily life. The country has limited natural resources and imports most goods, relying heavily on international aid. Despite its small size and population, Nauru maintains a strong sense of identity, celebrating traditional festivals and practicing communal decision-making. Environmental conservation and sustainable development are emerging priorities given the ecological impact of past mining activities.",
//   domain: ".nr",
//   phoneCode: "+674",
//   flagUrl: "https://flagcdn.com/w320/nr.png",
//   facts: [
//     "Nauru is the world’s smallest republic by area and population.",
//     "Phosphate mining was historically the main economic activity.",
//     "The island has a tropical climate with coral reefs surrounding it."
//   ],
//   population: 11000,
//   continent: "Oceania"
// },
// {
//   name: "Nepal",
//   info: "Nepal, a landlocked country in South Asia, is famed for its dramatic Himalayan landscapes, including Mount Everest, the world’s tallest peak. Kathmandu, the capital, is rich in ancient temples, stupas, and palaces reflecting Hindu and Buddhist heritage. Nepalese culture is deeply spiritual, with festivals like Dashain and Tihar celebrating religion, family, and seasonal cycles. The country’s diverse population includes numerous ethnic groups, each with unique traditions, languages, and crafts. Agriculture is central to the economy, while tourism, trekking, and mountaineering play a significant role. Nepali cuisine, music, dance, and traditional clothing reflect the country’s cultural richness. Despite economic and developmental challenges, Nepal maintains strong community ties, a reverence for nature, and a proud national identity.",
//   domain: ".np",
//   phoneCode: "+977",
//   flagUrl: "https://flagcdn.com/w320/np.png",
//   facts: [
//     "Nepal is home to Mount Everest, the world’s highest peak.",
//     "Kathmandu Valley has several UNESCO World Heritage Sites.",
//     "Nepalese culture blends Hindu and Buddhist traditions."
//   ],
//   population: 30000000,
//   continent: "Asia"
// },
// {
//   name: "Netherlands",
//   info: "The Netherlands, located in Western Europe, is known for its flat landscape, windmills, tulip fields, and extensive canal systems. Amsterdam, the capital, is famous for its historic architecture, museums, and vibrant cultural life. Dutch society is known for tolerance, innovation, and cycling culture. The country has a strong economy driven by trade, agriculture, and technology, with ports like Rotterdam playing a global role. Dutch art and culture, including painters like Rembrandt and Van Gogh, are celebrated worldwide. The Netherlands also has a rich maritime history, reflected in museums and coastal towns. Environmental management is central, with sophisticated systems of dikes and polders protecting low-lying areas. Festivals, music, and culinary traditions such as cheese and herring are integral to Dutch culture.",
//   domain: ".nl",
//   phoneCode: "+31",
//   flagUrl: "https://flagcdn.com/w320/nl.png",
//   facts: [
//     "The Netherlands is famous for windmills, tulips, and canals.",
//     "Amsterdam’s canals are a UNESCO World Heritage Site.",
//     "It is one of the world’s most bicycle-friendly countries."
//   ],
//   population: 17500000,
//   continent: "Europe"
// },
// {
//   name: "New Zealand",
//   info: "New Zealand, located in the southwestern Pacific, consists of two main islands known for stunning landscapes including mountains, fjords, beaches, and geothermal areas. The country has a rich Maori cultural heritage, alongside European influences, reflected in language, art, and traditions. Wellington, the capital, and Auckland, the largest city, are cultural and economic centers. New Zealand is globally recognized for outdoor activities like hiking, skiing, and water sports. Agriculture, tourism, and film production (notably The Lord of the Rings) contribute to the economy. The country emphasizes environmental conservation and sustainable development. Festivals, music, and traditional Maori practices, such as the haka, play an important role in cultural life, while New Zealanders are known for friendliness and community spirit.",
//   domain: ".nz",
//   phoneCode: "+64",
//   flagUrl: "https://flagcdn.com/w320/nz.png",
//   facts: [
//     "New Zealand is home to the Maori people and their cultural heritage.",
//     "It features diverse landscapes from beaches to mountains.",
//     "The haka is a traditional Maori war dance performed at ceremonies."
//   ],
//   population: 5100000,
//   continent: "Oceania"
// },
// {
//   name: "Nicaragua",
//   info: "Nicaragua, in Central America, is known for its lakes, volcanoes, and colonial cities. Managua, the capital, is a hub of political, economic, and cultural activity. The country has a rich indigenous and Spanish colonial heritage, reflected in architecture, festivals, and cuisine. Lake Nicaragua, one of the largest freshwater lakes in the world, and volcanoes like Momotombo define the landscape. Nicaragua’s economy relies on agriculture, particularly coffee and sugar, alongside tourism. Music, dance, and folk traditions are integral to cultural life, and local crafts such as pottery and weaving are widespread. Despite economic challenges, Nicaraguans are known for resilience, hospitality, and a strong sense of community. Festivals like La Purísima celebrate religious and cultural identity with song, dance, and social gatherings.",
//   domain: ".ni",
//   phoneCode: "+505",
//   flagUrl: "https://flagcdn.com/w320/ni.png",
//   facts: [
//     "Nicaragua is home to Lake Nicaragua, one of the largest freshwater lakes.",
//     "It has numerous volcanoes, many of which are active.",
//     "Granada and León are historic colonial cities with rich heritage."
//   ],
//   population: 6800000,
//   continent: "North America"
// },
// {
//   name: "Niger",
//   info: "Niger, a landlocked country in West Africa, is dominated by the Sahara Desert, with some fertile areas in the south near the Niger River. The country has a diverse population, including Hausa, Zarma, and Tuareg ethnic groups, each with unique languages and traditions. Niger’s culture features music, storytelling, and traditional crafts, often linked to nomadic and agricultural lifestyles. Niamey, the capital, is the political and cultural center, with markets, museums, and festivals. The economy relies heavily on agriculture, livestock, and uranium mining. Environmental challenges such as desertification and droughts affect livelihoods. Despite hardships, Nigerien communities maintain strong social cohesion, hospitality, and cultural practices, including festivals celebrating music, dance, and heritage.",
//   domain: ".ne",
//   phoneCode: "+227",
//   flagUrl: "https://flagcdn.com/w320/ne.png",
//   facts: [
//     "Niger is largely covered by the Sahara Desert.",
//     "Uranium mining is a major part of the economy.",
//     "Traditional music and storytelling are important cultural elements."
//   ],
//   population: 26000000,
//   continent: "Africa"
// },
// {
//   name: "Nigeria",
//   info: "Nigeria, located in West Africa, is the continent’s most populous country, with diverse ethnic groups including Hausa, Yoruba, and Igbo. Its geography ranges from coastal plains and rivers in the south to savannas and highlands in the north. Abuja, the capital, and Lagos, the largest city, are major economic, cultural, and political hubs. Nigeria has a rich cultural heritage with music, literature, and festivals, including Nollywood, one of the largest film industries globally. The economy is driven by oil, agriculture, and services. Traditional crafts, dance, and cuisine vary across regions, reflecting the country’s ethnic diversity. Despite challenges, Nigerians are known for resilience, entrepreneurial spirit, and strong community networks, celebrating their culture through vibrant music, art, and social ceremonies.",
//   domain: ".ng",
//   phoneCode: "+234",
//   flagUrl: "https://flagcdn.com/w320/ng.png",
//   facts: [
//     "Nigeria is the most populous country in Africa.",
//     "Nollywood is the second largest film industry in the world by volume.",
//     "It has over 500 indigenous languages."
//   ],
//   population: 223000000,
//   continent: "Africa"
// },
// {
//   name: "North Macedonia",
//   info: "North Macedonia, a landlocked country in the Balkans, is known for its mountainous landscapes, lakes, and rich cultural heritage. Skopje, the capital, features a mix of Ottoman, Byzantine, and modern architecture, including ancient churches and historic bazaars. The country’s culture reflects Slavic and Mediterranean influences, with traditions in music, dance, and cuisine. Lake Ohrid, a UNESCO World Heritage Site, is both a natural and cultural treasure. North Macedonia celebrates Orthodox Christian festivals alongside local folk traditions. Agriculture, energy, and tourism are central to the economy. Despite its small size, the country has a proud identity shaped by centuries of history, balancing tradition with modern development.",
//   domain: ".mk",
//   phoneCode: "+389",
//   flagUrl: "https://flagcdn.com/w320/mk.png",
//   facts: [
//     "Lake Ohrid is one of the oldest and deepest lakes in Europe.",
//     "The country has a rich blend of Slavic and Mediterranean culture.",
//     "Skopje features a mix of historic Ottoman architecture and modern buildings."
//   ],
//   population: 2080000,
//   continent: "Europe"
// },
// {
//   name: "Norway",
//   info: "Norway, in Northern Europe, is renowned for its fjords, mountains, and Arctic landscapes. The country enjoys a high standard of living, robust social systems, and a strong economy based on oil, shipping, and renewable energy. Oslo, the capital, combines modern architecture with historical landmarks. Norwegian culture emphasizes outdoor activities, music, and literature, with traditions such as folk dancing and Viking heritage celebrated widely. Norway experiences long summer days and polar nights in the north. Tourism is significant, drawing visitors to the Northern Lights, fjords, and ski resorts. The country values environmental sustainability and conservation, preserving its natural beauty for future generations.",
//   domain: ".no",
//   phoneCode: "+47",
//   flagUrl: "https://flagcdn.com/w320/no.png",
//   facts: [
//     "Norway is famous for its fjords and Northern Lights.",
//     "It has one of the highest standards of living in the world.",
//     "Vikings originated from Norway and neighboring regions."
//   ],
//   population: 5500000,
//   continent: "Europe"
// },
// {
//   name: "Oman",
//   info: "Oman, located on the southeastern coast of the Arabian Peninsula, is known for its desert landscapes, mountains, and historic ports. Muscat, the capital, features traditional architecture, forts, and vibrant souks. Omani culture emphasizes hospitality, Islamic traditions, and Bedouin heritage, reflected in music, dance, and festivals. The country has a long maritime history, with trade routes connecting it to Africa, India, and beyond. The economy relies on oil, gas, tourism, and fisheries. Oman’s natural beauty includes the Hajar Mountains, Wahiba Sands, and pristine beaches. Traditional crafts, such as silverwork and weaving, remain important, and the country is noted for preserving its cultural and environmental heritage.",
//   domain: ".om",
//   phoneCode: "+968",
//   flagUrl: "https://flagcdn.com/w320/om.png",
//   facts: [
//     "Oman is known for its desert landscapes and mountains.",
//     "The country has a rich maritime and trading history.",
//     "Muscat is famous for its forts and traditional architecture."
//   ],
//   population: 5100000,
//   continent: "Asia"
// },
// {
//   name: "Pakistan",
//   info: "Pakistan, in South Asia, is a country of diverse landscapes including mountains, deserts, and rivers. The northern regions feature the Himalayas and Karakoram ranges, home to K2, the world’s second-highest peak. Islamabad, the capital, is a modern city, while Lahore and Karachi are cultural and economic hubs. Pakistani culture is influenced by Islamic traditions, Mughal history, and regional ethnic groups such as Punjabis, Sindhis, and Pashtuns. Festivals, music, poetry, and cuisine such as biryani and kebabs reflect this diversity. The economy includes agriculture, textiles, industry, and IT. Pakistan’s rich heritage, scenic beauty, and vibrant traditions make it a culturally and geographically significant nation.",
//   domain: ".pk",
//   phoneCode: "+92",
//   flagUrl: "https://flagcdn.com/w320/pk.png",
//   facts: [
//     "Pakistan is home to K2, the second-highest mountain in the world.",
//     "The Indus Valley Civilization, one of the world's oldest, was located here.",
//     "Lahore is known for its Mughal architecture and vibrant culture."
//   ],
//   population: 240000000,
//   continent: "Asia"
// },
// {
//   name: "Palau",
//   info: "Palau, an island country in the western Pacific Ocean, consists of over 500 islands with tropical landscapes, coral reefs, and rich marine biodiversity. The capital, Ngerulmud, is located on Babeldaob island, while Koror is the main commercial center. Palauan culture emphasizes community, traditional navigation, and respect for nature. The economy relies on tourism, fishing, and subsistence agriculture. Palau is a popular destination for scuba diving and marine conservation efforts. Festivals, storytelling, and traditional ceremonies preserve the cultural heritage of the islands. Despite its small size, Palau is noted for sustainable tourism, pristine ecosystems, and a strong connection to ancestral traditions.",
//   domain: ".pw",
//   phoneCode: "+680",
//   flagUrl: "https://flagcdn.com/w320/pw.png",
//   facts: [
//     "Palau is famous for its coral reefs and marine biodiversity.",
//     "Traditional navigation and community life are central to culture.",
//     "Tourism, especially diving, is a key part of the economy."
//   ],
//   population: 18000,
//   continent: "Oceania"
// },
// {
//   name: "Palestine",
//   info: "Palestine, located in the Middle East, comprises the West Bank and Gaza Strip. It has a rich historical and cultural heritage, with cities like Jerusalem, Bethlehem, and Hebron hosting significant religious sites. Palestinian culture blends Arab traditions, Islamic and Christian heritage, and local customs. Traditional music, dance, embroidery, and cuisine are integral to daily life. The economy is challenged by political conflicts but relies on agriculture, services, and international aid. Palestinians celebrate festivals, religious events, and maintain strong family and community bonds. Despite political difficulties, Palestinian society is marked by resilience, pride in heritage, and preservation of historical and cultural identity.",
//   domain: ".ps",
//   phoneCode: "+970",
//   flagUrl: "https://flagcdn.com/w320/ps.png",
//   facts: [
//     "Palestine has a rich religious and historical heritage.",
//     "Olive cultivation is an important traditional practice.",
//     "Cultural traditions include music, dance, and embroidery."
//   ],
//   population: 5100000,
//   continent: "Asia"
// },
// {
//   name: "Panama",
//   info: "Panama, in Central America, is known for the Panama Canal, connecting the Atlantic and Pacific Oceans, facilitating global trade. Panama City, the capital, blends modern skyscrapers with historic districts. The country has tropical rainforests, mountains, and coastal beaches. Panamanian culture is a mix of indigenous, African, and Spanish influences, reflected in music, dance, festivals, and cuisine. Agriculture, banking, commerce, and tourism are key economic sectors. The economy benefits from its strategic location and the canal. Traditional festivals, folklore, and the vibrant Carnival showcase Panama’s cultural diversity. The country is also a hub for biodiversity, with protected national parks and abundant wildlife.",
//   domain: ".pa",
//   phoneCode: "+507",
//   flagUrl: "https://flagcdn.com/w320/pa.png",
//   facts: [
//     "Panama is home to the famous Panama Canal.",
//     "Panamanian culture is a blend of indigenous, African, and Spanish traditions.",
//     "The country has tropical rainforests and rich biodiversity."
//   ],
//   population: 4500000,
//   continent: "North America"
// },
// {
//   name: "Papua New Guinea",
//   info: "Papua New Guinea, located in Oceania, occupies the eastern half of the island of New Guinea and numerous smaller islands. The country is renowned for its cultural and linguistic diversity, with over 800 languages spoken and a variety of tribal traditions. Papua New Guinea has dense rainforests, mountains, and coral reefs, supporting unique wildlife and ecosystems. Port Moresby is the capital, while local communities maintain traditional lifestyles. The economy relies on agriculture, mining, and forestry. Festivals, traditional dances, and art play a key role in preserving cultural heritage. Despite challenges in infrastructure and development, the nation has a rich cultural identity and close relationship with its natural environment.",
//   domain: ".pg",
//   phoneCode: "+675",
//   flagUrl: "https://flagcdn.com/w320/pg.png",
//   facts: [
//     "Papua New Guinea has over 800 indigenous languages.",
//     "The country has dense rainforests and rich biodiversity.",
//     "Traditional ceremonies and dances are central to cultural life."
//   ],
//   population: 9000000,
//   continent: "Oceania"
// },
// {
//   name: "Paraguay",
//   info: "Paraguay, a landlocked country in South America, is known for its rivers, forests, and subtropical landscapes. Asunción, the capital, blends colonial architecture with modern development. Paraguay’s culture is influenced by Guarani indigenous heritage and Spanish colonial history, reflected in language, music, and cuisine. The country celebrates traditional festivals, including folk music and dance, and maintains a strong sense of community. Agriculture, including soy, corn, and cattle, is central to the economy. The country is known for its bilingualism, with Spanish and Guarani as official languages. Paraguay’s natural environment features the Gran Chaco and Paraguay River, supporting biodiversity and traditional livelihoods.",
//   domain: ".py",
//   phoneCode: "+595",
//   flagUrl: "https://flagcdn.com/w320/py.png",
//   facts: [
//     "Paraguay is a bilingual nation with Spanish and Guarani languages.",
//     "The Paraguay River is a major waterway in South America.",
//     "Folk music and dance are integral to cultural traditions."
//   ],
//   population: 7100000,
//   continent: "South America"
// },
// {
//   name: "Peru",
//   info: "Peru, in western South America, is renowned for its Andes Mountains, Amazon rainforest, and rich Inca heritage. Lima, the capital, combines colonial architecture with modern urban life. Peru is home to Machu Picchu, the ancient Inca citadel, and other archaeological sites. Peruvian culture blends indigenous traditions with Spanish influences, visible in festivals, music, dance, and cuisine, such as ceviche and quinoa dishes. Agriculture, mining, and tourism are key economic sectors. Festivals like Inti Raymi celebrate Inca heritage and Andean traditions. Peru’s biodiversity ranges from mountains and deserts to tropical rainforest, offering unique flora and fauna. The country values both cultural preservation and natural conservation.",
//   domain: ".pe",
//   phoneCode: "+51",
//   flagUrl: "https://flagcdn.com/w320/pe.png",
//   facts: [
//     "Machu Picchu is an iconic Inca citadel and UNESCO World Heritage Site.",
//     "Peru has diverse ecosystems from Andes to Amazon rainforest.",
//     "Traditional festivals reflect a blend of indigenous and Spanish cultures."
//   ],
//   population: 33500000,
//   continent: "South America"
// },
// {
//   name: "Philippines",
//   info: "The Philippines, an archipelago in Southeast Asia, consists of over 7,000 islands with tropical beaches, mountains, and rich biodiversity. Manila, the capital, is a bustling city with Spanish colonial architecture and modern districts. Filipino culture blends indigenous, Spanish, American, and Asian influences, evident in language, religion, festivals, and cuisine. Catholicism plays a central role, with festivals such as Sinulog and Ati-Atihan celebrated nationwide. The economy relies on agriculture, manufacturing, services, and remittances from overseas workers. Traditional music, dance, and crafts remain important, and the islands are known for their hospitality. Tourism, coastal resources, and cultural heritage contribute to national identity and pride.",
//   domain: ".ph",
//   phoneCode: "+63",
//   flagUrl: "https://flagcdn.com/w320/ph.png",
//   facts: [
//     "The Philippines consists of over 7,000 islands.",
//     "Festivals like Sinulog celebrate religion and culture.",
//     "Filipino culture blends indigenous, Spanish, American, and Asian influences."
//   ],
//   population: 116000000,
//   continent: "Asia"
// },
// {
//   name: "Poland",
//   info: "Poland, in Central Europe, features diverse landscapes including mountains, forests, and Baltic coastlines. Warsaw, the capital, blends modern architecture with historical sites rebuilt after World War II. Poland’s culture is shaped by Slavic heritage, Catholicism, and European history, visible in music, literature, festivals, and cuisine. Cities like Kraków and Gdańsk are rich in medieval and Renaissance architecture. The economy is diverse, including manufacturing, agriculture, and technology. Poland celebrates traditional holidays and folk festivals, and classical music, particularly Chopin’s works, plays a central role in cultural life. The country values education, history, and national identity, maintaining vibrant cultural expressions alongside modern development.",
//   domain: ".pl",
//   phoneCode: "+48",
//   flagUrl: "https://flagcdn.com/w320/pl.png",
//   facts: [
//     "Poland has a rich medieval and Renaissance architectural heritage.",
//     "Famous composer Frédéric Chopin was Polish.",
//     "The country has diverse landscapes from mountains to Baltic coastlines."
//   ],
//   population: 38500000,
//   continent: "Europe"
// },
// {
//   name: "Portugal",
//   info: "Portugal, located on the Iberian Peninsula in southwestern Europe, is known for its Atlantic coastline, historic cities, and maritime heritage. Lisbon, the capital, features historic neighborhoods, monuments, and vibrant culture. Porto, known for wine production, is famous for its riverside architecture. Portuguese culture includes Fado music, traditional cuisine such as bacalhau, and festivals celebrating religion and local traditions. Portugal has a Mediterranean climate, picturesque landscapes, and islands such as Madeira and the Azores. The economy relies on tourism, agriculture, and services. Portugal’s explorers played a significant role in global maritime history, and the nation preserves a rich cultural and historical legacy.",
//   domain: ".pt",
//   phoneCode: "+351",
//   flagUrl: "https://flagcdn.com/w320/pt.png",
//   facts: [
//     "Portugal has a long Atlantic coastline and historic maritime heritage.",
//     "Fado is a traditional Portuguese music genre.",
//     "Lisbon and Porto are cultural and historical hubs."
//   ],
//   population: 10300000,
//   continent: "Europe"
// },{
//   name: "Qatar",
//   info: "Qatar, a small country on the northeastern coast of the Arabian Peninsula, is known for its wealth, modern skyline, and natural gas reserves. Doha, the capital, features futuristic architecture, cultural institutions, and museums like the Museum of Islamic Art. Qatari culture blends Bedouin traditions with Islamic heritage, emphasizing hospitality, music, and festivals. The economy is dominated by oil and natural gas, with significant investment in education, tourism, and sports, including hosting global events like the FIFA World Cup. The desert landscape, coastal beaches, and cultural festivals make Qatar a unique blend of tradition and modernity. Traditional crafts, falconry, and camel racing remain important cultural practices.",
//   domain: ".qa",
//   phoneCode: "+974",
//   flagUrl: "https://flagcdn.com/w320/qa.png",
//   facts: [
//     "Qatar has one of the highest per capita incomes in the world.",
//     "Doha is known for futuristic architecture and museums.",
//     "The country hosted the FIFA World Cup in 2022."
//   ],
//   population: 3000000,
//   continent: "Asia"
// },
// {
//   name: "Romania",
//   info: "Romania, in Eastern Europe, features scenic landscapes including the Carpathian Mountains, Black Sea coast, and rolling plains. Bucharest, the capital, is known for its mix of historical and modern architecture. Romania’s culture combines Latin heritage, Orthodox Christianity, and influences from neighboring countries, reflected in music, dance, and festivals. The country is famous for medieval castles, including Bran Castle, often associated with Dracula legends. Romania’s economy includes agriculture, industry, and services, with growing technology and tourism sectors. Folk traditions, crafts, and gastronomy are celebrated, and natural parks offer rich biodiversity. Romania maintains a strong national identity while embracing European integration and cultural preservation.",
//   domain: ".ro",
//   phoneCode: "+40",
//   flagUrl: "https://flagcdn.com/w320/ro.png",
//   facts: [
//     "Bran Castle is often linked to the Dracula legend.",
//     "Romania has the Carpathian Mountains and Black Sea coast.",
//     "Traditional folk music and dance remain popular."
//   ],
//   population: 19400000,
//   continent: "Europe"
// },
// {
//   name: "Russia",
//   info: "Russia, the world’s largest country by area, spans Eastern Europe and northern Asia, with diverse landscapes including tundra, taiga, mountains, and steppes. Moscow, the capital, is a political, cultural, and economic center, while St. Petersburg is famous for historic architecture and art. Russia has a rich cultural heritage, including literature, music, ballet, and visual arts, influenced by centuries of history and multiple ethnic groups. The economy relies on natural resources, industry, and technology. Russian culture is reflected in festivals, Orthodox Christianity traditions, and culinary specialties. Despite its vast size, Russia maintains a cohesive national identity, with deep connections to history, arts, and natural beauty.",
//   domain: ".ru",
//   phoneCode: "+7",
//   flagUrl: "https://flagcdn.com/w320/ru.png",
//   facts: [
//     "Russia is the largest country in the world by land area.",
//     "It has diverse landscapes from tundra to mountains and forests.",
//     "Russian literature, ballet, and music are internationally renowned."
//   ],
//   population: 146000000,
//   continent: "Europe/Asia"
// },
// {
//   name: "Rwanda",
//   info: "Rwanda, in East Africa, is known as the 'Land of a Thousand Hills' due to its mountainous terrain and scenic landscapes. Kigali, the capital, is modern and clean, with memorials commemorating the 1994 genocide. Rwanda has a strong focus on conservation, particularly for mountain gorillas in Volcanoes National Park. The population is predominantly Hutu, Tutsi, and Twa, with cultural traditions including music, dance, and storytelling. Agriculture, including coffee and tea, is central to the economy, alongside growing tourism. Festivals, community events, and traditional crafts are important aspects of Rwandan culture. Despite past challenges, Rwanda has made significant social and economic progress while preserving its rich heritage and natural environment.",
//   domain: ".rw",
//   phoneCode: "+250",
//   flagUrl: "https://flagcdn.com/w320/rw.png",
//   facts: [
//     "Rwanda is called the 'Land of a Thousand Hills'.",
//     "Mountain gorilla conservation is a key focus.",
//     "Kigali is noted for cleanliness and modern development."
//   ],
//   population: 13300000,
//   continent: "Africa"
// },
// {
//   name: "Saint Kitts and Nevis",
//   info: "Saint Kitts and Nevis, a twin-island nation in the Caribbean, is known for its volcanic landscapes, beaches, and tropical climate. Basseterre, the capital of Saint Kitts, features colonial architecture and vibrant local markets. The islands have a rich Afro-Caribbean culture, with music, dance, and festivals such as Carnival celebrated annually. The economy relies on tourism, agriculture, and offshore finance. Traditional crafts, local cuisine, and community events highlight the islands’ cultural heritage. Scenic mountains, rainforests, and coral reefs make Saint Kitts and Nevis a popular destination for eco-tourism and beach vacations, offering a blend of natural beauty and cultural richness.",
//   domain: ".kn",
//   phoneCode: "+1-869",
//   flagUrl: "https://flagcdn.com/w320/kn.png",
//   facts: [
//     "Saint Kitts and Nevis are the smallest sovereign state in the Western Hemisphere by population.",
//     "The islands have volcanic landscapes and tropical beaches.",
//     "Carnival is a major cultural festival."
//   ],
//   population: 52000,
//   continent: "North America"
// },
// {
//   name: "Saint Lucia",
//   info: "Saint Lucia, in the Caribbean, is famed for its volcanic beaches, rainforests, and iconic Pitons mountains. Castries, the capital, is a hub for commerce and culture, while the island maintains a vibrant Afro-Caribbean heritage expressed through music, dance, and festivals. Tourism is the main economic driver, with eco-tourism, sailing, and cultural tours attracting visitors. Traditional cuisine, crafts, and Creole culture are central to daily life. The island celebrates festivals such as the Saint Lucia Jazz & Arts Festival, blending local music with international performances. Saint Lucia balances natural beauty with cultural expression, offering a unique Caribbean experience.",
//   domain: ".lc",
//   phoneCode: "+1-758",
//   flagUrl: "https://flagcdn.com/w320/lc.png",
//   facts: [
//     "Saint Lucia is known for the Pitons, volcanic mountains.",
//     "The island has lush rainforests and beautiful beaches.",
//     "Saint Lucia Jazz & Arts Festival is a major cultural event."
//   ],
//   population: 183000,
//   continent: "North America"
// },
// {
//   name: "Saint Vincent and the Grenadines",
//   info: "Saint Vincent and the Grenadines, in the Caribbean, consists of the main island Saint Vincent and a chain of smaller islands. Kingstown, the capital, features colonial architecture and local markets. The islands are known for beaches, coral reefs, and volcanic landscapes. The culture blends African, Carib, and European influences, expressed in music, festivals, and cuisine. Agriculture, particularly banana farming, and tourism are central to the economy. Traditional ceremonies, storytelling, and local crafts maintain cultural heritage. The islands attract visitors for sailing, diving, and eco-tourism, highlighting their natural beauty and vibrant cultural identity.",
//   domain: ".vc",
//   phoneCode: "+1-784",
//   flagUrl: "https://flagcdn.com/w320/vc.png",
//   facts: [
//     "Saint Vincent and the Grenadines are known for sailing and diving tourism.",
//     "The islands have volcanic landscapes and coral reefs.",
//     "Agriculture, especially bananas, is important to the economy."
//   ],
//   population: 110000,
//   continent: "North America"
// },
// {
//   name: "Samoa",
//   info: "Samoa, an island nation in the South Pacific, consists of two main islands and several smaller ones, known for lush landscapes, volcanic mountains, and beaches. Apia, the capital, blends colonial architecture with local markets. Samoan culture emphasizes community, traditional ceremonies, dance, and music, with the 'fa’a Samoa' way of life guiding daily interactions. Agriculture, fishing, and remittances are key economic activities. Festivals and traditional tattooing practices preserve heritage. Samoa attracts tourists for its natural beauty, waterfalls, and cultural experiences. Despite its small size, the country maintains a strong sense of identity and connection to traditions and the environment.",
//   domain: ".ws",
//   phoneCode: "+685",
//   flagUrl: "https://flagcdn.com/w320/ws.png",
//   facts: [
//     "Samoa practices the 'fa’a Samoa' traditional way of life.",
//     "The islands feature volcanic landscapes and lush forests.",
//     "Traditional dance and tattooing are important cultural practices."
//   ],
//   population: 200000,
//   continent: "Oceania"
// },
// {
//   name: "San Marino",
//   info: "San Marino, a microstate in Southern Europe, is completely surrounded by Italy and is one of the world’s oldest republics. The capital, also called San Marino, is situated on Mount Titano, featuring medieval architecture, fortresses, and cobblestone streets. San Marino maintains a strong cultural heritage with traditions, festivals, and historical ceremonies. The economy relies on tourism, banking, and small-scale manufacturing. Despite its small size, San Marino preserves independence, culture, and identity. The country celebrates national festivals, medieval re-enactments, and religious events, attracting visitors interested in history and heritage. Its location offers panoramic views of the surrounding Italian countryside.",
//   domain: ".sm",
//   phoneCode: "+378",
//   flagUrl: "https://flagcdn.com/w320/sm.png",
//   facts: [
//     "San Marino is one of the world’s oldest republics.",
//     "The capital is located on Mount Titano.",
//     "Tourism and banking are central to the economy."
//   ],
//   population: 34000,
//   continent: "Europe"
// },
// {
//   name: "São Tomé and Príncipe",
//   info: "São Tomé and Príncipe, an island nation in the Gulf of Guinea, consists of two main islands with volcanic origins, tropical forests, and beautiful coastlines. São Tomé, the capital, features colonial architecture and local markets. The culture blends African and Portuguese influences, evident in music, dance, festivals, and cuisine. The economy relies on cocoa production, fishing, and tourism. Traditional crafts and community events play important roles in preserving cultural identity. The islands are recognized for biodiversity, with unique plant and animal species, attracting eco-tourists and researchers. Despite limited resources, São Tomé and Príncipe maintains a peaceful and culturally rich environment.",
//   domain: ".st",
//   phoneCode: "+239",
//   flagUrl: "https://flagcdn.com/w320/st.png",
//   facts: [
//     "São Tomé and Príncipe is Africa’s smallest Portuguese-speaking country.",
//     "The islands are volcanic with tropical forests and unique biodiversity.",
//     "Cocoa production is a major economic activity."
//   ],
//   population: 220000,
//   continent: "Africa"
// },
// {
//   name: "Saudi Arabia",
//   info: "Saudi Arabia, located on the Arabian Peninsula, is known for its vast deserts, oil wealth, and Islamic heritage. Riyadh, the capital, is a modern city with skyscrapers and cultural institutions. The country is home to the holy cities of Mecca and Medina, attracting millions of pilgrims annually. Saudi culture emphasizes Islamic traditions, hospitality, and tribal heritage. The economy relies heavily on oil exports, but diversification efforts include tourism, technology, and entertainment. Traditional music, cuisine, and festivals reflect Bedouin roots and regional history. Despite rapid modernization, Saudi Arabia preserves religious and cultural identity, balancing tradition with contemporary development.",
//   domain: ".sa",
//   phoneCode: "+966",
//   flagUrl: "https://flagcdn.com/w320/sa.png",
//   facts: [
//     "Saudi Arabia is home to Mecca and Medina, Islam's holiest cities.",
//     "Oil is the main driver of the economy.",
//     "Traditional Bedouin culture influences daily life."
//   ],
//   population: 35500000,
//   continent: "Asia"
// },
// {
//   name: "Senegal",
//   info: "Senegal, in West Africa, features diverse landscapes including savannas, beaches, and the Sahel region. Dakar, the capital, is a vibrant cultural and economic center. Senegalese culture blends African traditions with French colonial influence, reflected in music, dance, and festivals like the Dakar Biennale. Islam is predominant, shaping social and cultural life. Agriculture, fishing, and tourism are key economic sectors. Traditional crafts, storytelling, and cuisine are important cultural aspects. Senegal is known for its hospitality, music styles like Mbalax, and community cohesion. The country emphasizes environmental conservation and preserving its rich cultural heritage.",
//   domain: ".sn",
//   phoneCode: "+221",
//   flagUrl: "https://flagcdn.com/w320/sn.png",
//   facts: [
//     "Dakar is a major cultural and economic hub in West Africa.",
//     "Mbalax music is a popular Senegalese genre.",
//     "Senegal has savannas, beaches, and Sahel landscapes."
//   ],
//   population: 16800000,
//   continent: "Africa"
// },
// {
//   name: "Serbia",
//   info: "Serbia, in Southeast Europe, is characterized by its rolling plains, rivers, and mountainous regions. Belgrade, the capital, is a historic and cultural hub with a mix of architecture from Ottoman, Austro-Hungarian, and modern influences. Serbian culture includes Orthodox Christian traditions, music, dance, and cuisine. Festivals celebrate folk heritage and contemporary arts. The economy is diverse, including agriculture, industry, and services. Historical sites, monasteries, and cultural institutions reflect a rich past. Serbia balances traditional customs with modern development, maintaining a strong sense of national identity and community life.",
//   domain: ".rs",
//   phoneCode: "+381",
//   flagUrl: "https://flagcdn.com/w320/rs.png",
//   facts: [
//     "Belgrade is known for its historic architecture and cultural life.",
//     "Serbia has rich Orthodox Christian traditions.",
//     "The country features plains, rivers, and mountains."
//   ],
//   population: 7000000,
//   continent: "Europe"
// },
// {
//   name: "Seychelles",
//   info: "Seychelles, an archipelago in the Indian Ocean, is famous for its pristine beaches, coral reefs, and biodiversity. Victoria, the capital, is a small city with colonial charm. The culture blends African, French, and British influences, reflected in Creole cuisine, music, and festivals. Tourism and fishing are the main economic activities. The islands are renowned for endemic species of flora and fauna, nature reserves, and marine conservation. Cultural traditions, including dance and storytelling, preserve the heritage of the islands. Seychelles attracts travelers seeking natural beauty, eco-tourism, and a tranquil tropical environment.",
//   domain: ".sc",
//   phoneCode: "+248",
//   flagUrl: "https://flagcdn.com/w320/sc.png",
//   facts: [
//     "Seychelles is known for pristine beaches and coral reefs.",
//     "The culture is a mix of African, French, and British influences.",
//     "Tourism and fishing drive the economy."
//   ],
//   population: 98000,
//   continent: "Africa"
// },
// {
//   name: "Sierra Leone",
//   info: "Sierra Leone, in West Africa, features coastal plains, mountains, and tropical rainforests. Freetown, the capital, is a historic port city with colonial architecture and vibrant markets. Sierra Leonean culture is rich in music, dance, storytelling, and traditions of ethnic groups such as the Mende and Temne. Agriculture, mining (especially diamonds), and fishing are central to the economy. Festivals celebrate religious and cultural heritage. Despite historical challenges including civil conflict, Sierra Leone maintains resilient communities and cultural continuity, emphasizing hospitality and local customs.",
//   domain: ".sl",
//   phoneCode: "+232",
//   flagUrl: "https://flagcdn.com/w320/sl.png",
//   facts: [
//     "Freetown was founded as a settlement for freed slaves.",
//     "Sierra Leone is rich in diamonds and mineral resources.",
//     "Music and dance are central to cultural traditions."
//   ],
//   population: 8200000,
//   continent: "Africa"
// },
// {
//   name: "Singapore",
//   info: "Singapore, a city-state in Southeast Asia, is a global financial hub known for its modern skyline, efficient infrastructure, and multicultural society. The population is a mix of Chinese, Malay, Indian, and other communities, reflected in cuisine, festivals, and cultural institutions. The economy is driven by finance, trade, technology, and tourism. Singapore maintains a clean, green urban environment with gardens, parks, and sustainable initiatives. Cultural festivals, museums, and performing arts showcase the city-state's rich heritage. The government emphasizes education, innovation, and economic growth, balancing modernity with respect for tradition and diversity.",
//   domain: ".sg",
//   phoneCode: "+65",
//   flagUrl: "https://flagcdn.com/w320/sg.png",
//   facts: [
//     "Singapore is a major financial and trade hub in Asia.",
//     "The population is ethnically diverse, including Chinese, Malay, and Indian communities.",
//     "The city-state is renowned for cleanliness and green urban planning."
//   ],
//   population: 5700000,
//   continent: "Asia"
// },
// {
//   name: "Slovakia",
//   info: "Slovakia, in Central Europe, is known for its mountainous terrain, castles, and historic towns. Bratislava, the capital, is a cultural and economic center with medieval and modern architecture. Slovak culture emphasizes folk traditions, music, dance, and crafts. Festivals celebrate national history and regional customs. The economy includes industry, services, and tourism. The High Tatras mountains offer outdoor recreation, while historical sites reflect centuries of Central European heritage. Slovakia balances tradition with modern development, maintaining a strong cultural identity.",
//   domain: ".sk",
//   phoneCode: "+421",
//   flagUrl: "https://flagcdn.com/w320/sk.png",
//   facts: [
//     "Slovakia is known for the High Tatras mountains and castles.",
//     "Bratislava has medieval and modern architecture.",
//     "Folk music and crafts are important cultural elements."
//   ],
//   population: 5450000,
//   continent: "Europe"
// },
// {
//   name: "Slovenia",
//   info: "Slovenia, in Central Europe, features mountains, lakes, forests, and a small Adriatic coastline. Ljubljana, the capital, combines historical architecture with modern urban development. Slovenian culture blends Slavic heritage with Central European influences, visible in music, literature, festivals, and cuisine. Outdoor activities like skiing, hiking, and water sports are popular due to the country’s diverse terrain. Tourism, industry, and services support the economy. Slovenia emphasizes environmental protection and cultural preservation. Festivals, folk traditions, and crafts are important to national identity.",
//   domain: ".si",
//   phoneCode: "+386",
//   flagUrl: "https://flagcdn.com/w320/si.png",
//   facts: [
//     "Slovenia has mountains, lakes, and a small Adriatic coastline.",
//     "Ljubljana is a blend of historical and modern architecture.",
//     "Outdoor activities like hiking and skiing are popular."
//   ],
//   population: 2100000,
//   continent: "Europe"
// },
// {
//   name: "Solomon Islands",
//   info: "The Solomon Islands, in Oceania, consist of nearly 1,000 islands with tropical forests, coral reefs, and diverse marine life. Honiara, the capital, is a port city on Guadalcanal. Solomon Islands culture emphasizes Melanesian traditions, including music, dance, and community ceremonies. Subsistence agriculture, fishing, and tourism are central to the economy. The islands have rich biodiversity and are known for World War II historical sites. Traditional crafts, storytelling, and cultural festivals preserve heritage. The nation’s natural beauty attracts ecotourists seeking adventure and marine experiences.",
//   domain: ".sb",
//   phoneCode: "+677",
//   flagUrl: "https://flagcdn.com/w320/sb.png",
//   facts: [
//     "The Solomon Islands have nearly 1,000 islands with tropical landscapes.",
//     "Melanesian traditions influence culture and community life.",
//     "World War II sites are significant historical attractions."
//   ],
//   population: 700000,
//   continent: "Oceania"
// },
// {
//   name: "Somalia",
//   info: "Somalia, in the Horn of Africa, features arid landscapes, plateaus, and a long coastline along the Indian Ocean. Mogadishu, the capital, is a historic port city. Somali culture emphasizes clan traditions, poetry, music, and Islamic heritage. Livestock, agriculture, and trade are central to the economy. Despite political challenges, the Somali people maintain strong social bonds and cultural identity. Traditional crafts, oral storytelling, and festivals are integral. Coastal areas and natural landscapes provide unique ecological and economic resources. Somalia’s culture reflects resilience, hospitality, and the preservation of centuries-old traditions.",
//   domain: ".so",
//   phoneCode: "+252",
//   flagUrl: "https://flagcdn.com/w320/so.png",
//   facts: [
//     "Somalia has a long coastline along the Indian Ocean.",
//     "Poetry and oral storytelling are central to Somali culture.",
//     "Livestock and trade are major economic activities."
//   ],
//   population: 17000000,
//   continent: "Africa"
// },
// {
//   name: "South Africa",
//   info: "South Africa, at the southern tip of Africa, has diverse landscapes including mountains, savannas, deserts, and coastlines. Pretoria, the administrative capital, and Cape Town, known for Table Mountain, are key cities. South Africa is culturally diverse, with 11 official languages and multiple ethnic groups. Music, dance, art, and festivals celebrate heritage. The economy is diverse, including mining, agriculture, manufacturing, and tourism. Wildlife and national parks attract tourists globally. South Africa has a history of apartheid and struggle for equality, influencing its modern social and political landscape. Traditional and modern cultures coexist, creating a vibrant and multifaceted society.",
//   domain: ".za",
//   phoneCode: "+27",
//   flagUrl: "https://flagcdn.com/w320/za.png",
//   facts: [
//     "South Africa has 11 official languages and diverse cultures.",
//     "Table Mountain and national parks are major tourist attractions.",
//     "The country has a history of apartheid and social transformation."
//   ],
//   population: 60000000,
//   continent: "Africa"
// },
// {
//   name: "South Sudan",
//   info: "South Sudan, in East-Central Africa, is the world’s youngest country, gaining independence in 2011. Juba, the capital, is developing as an administrative and cultural center. The country features tropical forests, savannas, and the White Nile. South Sudanese culture is diverse, with multiple ethnic groups, traditional music, dance, and community rituals. Agriculture, livestock, and oil production are central to the economy. Despite conflicts and developmental challenges, the people maintain strong cultural traditions and community resilience. Festivals, storytelling, and local crafts preserve heritage and identity. The country’s natural environment provides potential for biodiversity and agriculture.",
//   domain: ".ss",
//   phoneCode: "+211",
//   flagUrl: "https://flagcdn.com/w320/ss.png",
//   facts: [
//     "South Sudan became independent in 2011, the world’s youngest country.",
//     "The White Nile flows through South Sudan.",
//     "Multiple ethnic groups maintain diverse cultural traditions."
//   ],
//   population: 12000000,
//   continent: "Africa"
// },
// {
//   name: "Spain",
//   info: "Spain, located in Southwestern Europe, features diverse landscapes including beaches, mountains, and plains. Madrid, the capital, is a vibrant cultural and political center, while Barcelona is known for its architecture and art. Spanish culture blends historical influences from Romans, Moors, and Christians, reflected in music, dance, cuisine, and festivals such as flamenco and La Tomatina. Tourism, agriculture, and industry drive the economy. Spain has a Mediterranean climate in much of the country, with rich traditions in art, literature, and gastronomy. Regional identities, such as Catalonia and Andalusia, contribute to the country’s cultural diversity, preserving local languages, customs, and folklore.",
//   domain: ".es",
//   phoneCode: "+34",
//   flagUrl: "https://flagcdn.com/w320/es.png",
//   facts: [
//     "Spain is famous for flamenco music and dance.",
//     "The country has diverse landscapes from beaches to mountains.",
//     "Barcelona is known for its unique architecture by Antoni Gaudí."
//   ],
//   population: 47000000,
//   continent: "Europe"
// },
// {
//   name: "Sri Lanka",
//   info: "Sri Lanka, an island nation in South Asia, is known for its tropical beaches, lush highlands, and ancient Buddhist heritage. Colombo is the commercial capital, while Kandy and Anuradhapura are historic cities. Sri Lankan culture blends Sinhalese, Tamil, and colonial influences, expressed in music, dance, festivals, and cuisine such as rice and curry. Tea production, tourism, and agriculture are important economic sectors. Natural landscapes include rainforests, mountains, and national parks with diverse wildlife. Cultural festivals, religious ceremonies, and traditional crafts preserve the rich heritage of the island, offering a vibrant blend of nature and culture.",
//   domain: ".lk",
//   phoneCode: "+94",
//   flagUrl: "https://flagcdn.com/w320/lk.png",
//   facts: [
//     "Sri Lanka is famous for tea plantations and tropical landscapes.",
//     "Ancient Buddhist heritage sites include Anuradhapura and Kandy.",
//     "The culture blends Sinhalese, Tamil, and colonial influences."
//   ],
//   population: 22000000,
//   continent: "Asia"
// },
// {
//   name: "Sudan",
//   info: "Sudan, in northeastern Africa, features deserts, the Nile River, and fertile plains. Khartoum, the capital, lies at the confluence of the Blue and White Nile. Sudanese culture is influenced by Arab, African, and Islamic traditions, reflected in music, art, clothing, and cuisine. Agriculture, livestock, and oil production are central to the economy. Sudan has a rich archaeological heritage, including Nubian pyramids and ancient trading centers. Festivals, traditional music, and community life are important cultural aspects. Despite political and economic challenges, Sudan maintains strong social bonds and cultural identity.",
//   domain: ".sd",
//   phoneCode: "+249",
//   flagUrl: "https://flagcdn.com/w320/sd.png",
//   facts: [
//     "Sudan lies at the confluence of the Blue and White Nile.",
//     "It has Nubian pyramids and ancient archaeological sites.",
//     "Agriculture and livestock are central to the economy."
//   ],
//   population: 45000000,
//   continent: "Africa"
// },
// {
//   name: "Suriname",
//   info: "Suriname, in South America, is known for its tropical rainforests, rivers, and cultural diversity. Paramaribo, the capital, has colonial Dutch architecture and vibrant local markets. Surinamese culture reflects African, Asian, and European influences, expressed in language, religion, cuisine, and festivals. Mining, agriculture, and services are key economic sectors. The country maintains rich biodiversity with national parks and protected areas. Traditional crafts, music, and community celebrations preserve cultural heritage. Suriname’s blend of natural beauty and multicultural society makes it unique in the South American context.",
//   domain: ".sr",
//   phoneCode: "+597",
//   flagUrl: "https://flagcdn.com/w320/sr.png",
//   facts: [
//     "Suriname has tropical rainforests and rich biodiversity.",
//     "Paramaribo features colonial Dutch architecture.",
//     "The culture is influenced by African, Asian, and European traditions."
//   ],
//   population: 600000,
//   continent: "South America"
// },
// {
//   name: "Sweden",
//   info: "Sweden, in Northern Europe, is known for its forests, lakes, and archipelagos. Stockholm, the capital, combines modernity with historical architecture. Swedish culture emphasizes equality, innovation, and outdoor activities. Traditional music, festivals, and cuisine reflect a rich heritage, while design and technology are globally recognized. The economy is diversified, with manufacturing, technology, and services contributing significantly. Sweden values sustainability and environmental conservation. Midsummer celebrations, folk traditions, and cultural institutions preserve Swedish identity, balancing modernity with a strong connection to nature and heritage.",
//   domain: ".se",
//   phoneCode: "+46",
//   flagUrl: "https://flagcdn.com/w320/se.png",
//   facts: [
//     "Sweden has extensive forests, lakes, and islands.",
//     "Stockholm blends historical and modern architecture.",
//     "Midsummer is an important cultural festival."
//   ],
//   population: 10500000,
//   continent: "Europe"
// },
// {
//   name: "Switzerland",
//   info: "Switzerland, in Central Europe, is renowned for the Alps, lakes, and efficient infrastructure. Bern is the de facto capital, while Zurich and Geneva are major financial centers. Swiss culture emphasizes neutrality, precision, and multilingualism, with German, French, Italian, and Romansh spoken. The country celebrates traditional festivals, music, and culinary specialties such as cheese and chocolate. Tourism, finance, and manufacturing are key economic sectors. Switzerland maintains high standards of living, environmental conservation, and cultural preservation. Historical towns, ski resorts, and scenic landscapes make it a popular tourist destination.",
//   domain: ".ch",
//   phoneCode: "+41",
//   flagUrl: "https://flagcdn.com/w320/ch.png",
//   facts: [
//     "Switzerland is known for the Alps and ski resorts.",
//     "It has four official languages and diverse culture.",
//     "Swiss cheese and chocolate are world-renowned."
//   ],
//   population: 8700000,
//   continent: "Europe"
// },
// {
//   name: "Syria",
//   info: "Syria, in Western Asia, has a rich historical heritage with ancient cities such as Damascus and Aleppo. The culture is influenced by Arab, Islamic, and Mediterranean traditions, reflected in music, cuisine, literature, and architecture. Agriculture, industry, and oil production are important economic sectors. Despite conflicts and political challenges, Syrian cultural identity is preserved through crafts, storytelling, and traditional festivals. Historical landmarks, mosques, churches, and archaeological sites demonstrate Syria’s long and diverse history. The country’s geography includes mountains, deserts, and fertile plains along the Euphrates River.",
//   domain: ".sy",
//   phoneCode: "+963",
//   flagUrl: "https://flagcdn.com/w320/sy.png",
//   facts: [
//     "Damascus is one of the oldest continuously inhabited cities in the world.",
//     "Syria has rich Arab, Islamic, and Mediterranean cultural heritage.",
//     "The Euphrates River runs through fertile plains in Syria."
//   ],
//   population: 17500000,
//   continent: "Asia"
// },
// {
//   name: "Taiwan",
//   info: "Taiwan, an island nation in East Asia, is known for its mountainous terrain, bustling cities, and vibrant cultural scene. Taipei, the capital, features modern skyscrapers alongside temples and night markets. Taiwanese culture blends Chinese heritage, indigenous traditions, and Japanese influences. Technology, manufacturing, and services drive the economy. Festivals, tea culture, cuisine, and traditional arts preserve heritage. Taiwan has a subtropical climate, with scenic coastlines, mountains, and hot springs attracting tourists. Cultural identity is expressed through music, performing arts, and community celebrations, balancing modernization with tradition.",
//   domain: ".tw",
//   phoneCode: "+886",
//   flagUrl: "https://flagcdn.com/w320/tw.png",
//   facts: [
//     "Taipei 101 was once the tallest building in the world.",
//     "Taiwan blends Chinese, indigenous, and Japanese cultural influences.",
//     "The country has mountainous terrain and scenic coastlines."
//   ],
//   population: 23500000,
//   continent: "Asia"
// },
// {
//   name: "Tajikistan",
//   info: "Tajikistan, in Central Asia, is a mountainous country dominated by the Pamir range. Dushanbe, the capital, blends Soviet-era architecture with local traditions. Tajik culture is influenced by Persian heritage and Islamic practices, reflected in music, poetry, and crafts. Agriculture, mining, and remittances contribute to the economy. The country has diverse landscapes including valleys, rivers, and high-altitude mountains. Festivals, traditional ceremonies, and folk arts preserve cultural identity. Tajikistan attracts mountaineers and adventure tourists seeking natural beauty and rich heritage.",
//   domain: ".tj",
//   phoneCode: "+992",
//   flagUrl: "https://flagcdn.com/w320/tj.png",
//   facts: [
//     "Tajikistan is dominated by the Pamir Mountains.",
//     "Persian heritage influences culture, language, and poetry.",
//     "Dushanbe is the capital with Soviet and local architecture."
//   ],
//   population: 9600000,
//   continent: "Asia"
// },
// {
//   name: "Tanzania",
//   info: "Tanzania, in East Africa, features savannas, mountains, and the Indian Ocean coastline. Dodoma is the official capital, while Dar es Salaam is the largest city. Tanzania is home to Mount Kilimanjaro, Serengeti National Park, and Zanzibar islands. The culture blends over 120 ethnic groups with Swahili, Arab, and European influences, reflected in music, dance, and festivals. Agriculture, tourism, and mining are central to the economy. Traditional crafts, storytelling, and community practices preserve heritage. Tanzania’s biodiversity and landscapes make it a top destination for eco-tourism and wildlife experiences.",
//   domain: ".tz",
//   phoneCode: "+255",
//   flagUrl: "https://flagcdn.com/w320/tz.png",
//   facts: [
//     "Mount Kilimanjaro is the highest peak in Africa.",
//     "The Serengeti is famous for wildlife and migration.",
//     "Zanzibar has a rich cultural history influenced by Arab and Swahili traditions."
//   ],
//   population: 64000000,
//   continent: "Africa"
// },
// {
//   name: "Thailand",
//   info: "Thailand, in Southeast Asia, is known for its tropical beaches, ornate temples, and rich cultural heritage. Bangkok, the capital, is a bustling city with vibrant markets, modern skyscrapers, and historic landmarks. Thai culture blends Buddhist traditions, regional influences, and royal heritage, reflected in festivals, cuisine, music, and dance. Tourism, agriculture, and manufacturing are central to the economy. Natural landscapes include mountains, rivers, and islands. Festivals such as Songkran and Loy Krathong celebrate traditions. Thailand is famous for its hospitality, street food, and preservation of cultural and natural beauty.",
//   domain: ".th",
//   phoneCode: "+66",
//   flagUrl: "https://flagcdn.com/w320/th.png",
//   facts: [
//     "Thailand is famous for tropical beaches and ornate temples.",
//     "Bangkok is a major city blending tradition and modernity.",
//     "Festivals like Songkran and Loy Krathong celebrate Thai culture."
//   ],
//   population: 70000000,
//   continent: "Asia"
// },
// {
//   name: "Timor-Leste",
//   info: "Timor-Leste, also known as East Timor, is a Southeast Asian nation on the eastern half of Timor island. Dili, the capital, is the political and cultural center. Timor-Leste has mountainous terrain, tropical forests, and beautiful coastline. The culture blends Austronesian, Portuguese, and indigenous traditions, reflected in language, dance, music, and Catholic festivals. Agriculture, particularly coffee production, and tourism are key economic activities. The country preserves traditional arts, weaving, and community ceremonies. Timor-Leste has a young population and is focused on nation-building, environmental conservation, and cultural preservation.",
//   domain: ".tl",
//   phoneCode: "+670",
//   flagUrl: "https://flagcdn.com/w320/tl.png",
//   facts: [
//     "Timor-Leste became independent in 2002.",
//     "The country is known for coffee production and tropical landscapes.",
//     "Portuguese and indigenous cultural influences are prominent."
//   ],
//   population: 1350000,
//   continent: "Asia"
// },
// {
//   name: "Togo",
//   info: "Togo, in West Africa, is a narrow country stretching from the Gulf of Guinea to the north savannas. Lomé, the capital, is a coastal city with markets and colonial architecture. Togolese culture is diverse, with Ewe, Kabye, and other ethnic groups influencing music, dance, festivals, and crafts. Agriculture, trade, and phosphate mining drive the economy. Traditional storytelling, ceremonies, and community practices preserve cultural heritage. Togo has tropical forests, savannas, and coastal beaches, attracting eco-tourism and cultural exploration. Despite economic challenges, local traditions and social cohesion remain strong.",
//   domain: ".tg",
//   phoneCode: "+228",
//   flagUrl: "https://flagcdn.com/w320/tg.png",
//   facts: [
//     "Togo has diverse landscapes from savannas to coastal beaches.",
//     "Markets and cultural festivals are central to local life.",
//     "Phosphate mining and agriculture are key economic sectors."
//   ],
//   population: 8200000,
//   continent: "Africa"
// },
// {
//   name: "Tonga",
//   info: "Tonga, in Oceania, is an archipelago of over 170 islands in the South Pacific. Nuku'alofa, the capital, is the cultural and administrative center. Tongan culture emphasizes Polynesian traditions, including dance, music, tattooing, and the monarchy. Agriculture, fishing, and remittances are central to the economy. The islands have tropical forests, volcanic landscapes, and coral reefs. Festivals and ceremonies preserve cultural identity, and communal life is highly valued. Tonga attracts visitors for cultural experiences, diving, and natural beauty, maintaining a balance between tradition and modern development.",
//   domain: ".to",
//   phoneCode: "+676",
//   flagUrl: "https://flagcdn.com/w320/to.png",
//   facts: [
//     "Tonga is an archipelago of over 170 islands in the South Pacific.",
//     "Polynesian traditions, music, and dance are central to culture.",
//     "Fishing and agriculture are major economic activities."
//   ],
//   population: 106000,
//   continent: "Oceania"
// },
// {
//   name: "Trinidad and Tobago",
//   info: "Trinidad and Tobago, in the Caribbean, consists of two main islands known for vibrant culture, music, and festivals. Port of Spain, the capital, hosts the famous Carnival celebration. The culture blends African, Indian, European, and indigenous influences, visible in music genres like calypso and soca, cuisine, and religious festivals. Oil and gas, tourism, and manufacturing are central to the economy. Tropical beaches, rainforests, and coral reefs highlight natural beauty. Traditional crafts, storytelling, and community events preserve cultural heritage. The nation is renowned for its cultural diversity, festive spirit, and natural attractions.",
//   domain: ".tt",
//   phoneCode: "+1-868",
//   flagUrl: "https://flagcdn.com/w320/tt.png",
//   facts: [
//     "Carnival in Port of Spain is a world-famous festival.",
//     "Calypso and soca music originate from Trinidad and Tobago.",
//     "Oil, gas, and tourism are important economic sectors."
//   ],
//   population: 1400000,
//   continent: "North America"
// },
// {
//   name: "Tunisia",
//   info: "Tunisia, in North Africa, features Mediterranean coastlines, the Sahara Desert, and fertile plains. Tunis, the capital, has historical medinas and modern districts. Tunisian culture blends Arab, Berber, and Mediterranean influences, reflected in music, cuisine, art, and festivals. Agriculture, tourism, and manufacturing drive the economy. Historical sites include Roman ruins, Islamic architecture, and ancient medinas. Traditional crafts, music, and culinary traditions preserve heritage. Tunisia is known for hospitality, Mediterranean lifestyle, and rich cultural history. The country balances modern development with preservation of historical and cultural identity.",
//   domain: ".tn",
//   phoneCode: "+216",
//   flagUrl: "https://flagcdn.com/w320/tn.png",
//   facts: [
//     "Tunisia has Mediterranean coastlines and Sahara Desert landscapes.",
//     "Roman ruins and historical medinas are key attractions.",
//     "Tunisian culture blends Arab, Berber, and Mediterranean influences."
//   ],
//   population: 12000000,
//   continent: "Africa"
// },
// {
//   name: "Turkey",
//   info: "Turkey, straddling Europe and Asia, features diverse landscapes from mountains to beaches. Ankara is the capital, while Istanbul is a cultural and economic hub with historic sites like Hagia Sophia and Topkapi Palace. Turkish culture blends Byzantine, Ottoman, and modern influences, reflected in cuisine, music, art, and festivals. The economy includes industry, tourism, agriculture, and trade. Historical heritage, bazaars, and architectural landmarks showcase the country’s rich past. Festivals, traditional crafts, and performing arts preserve cultural identity. Turkey serves as a bridge between continents, combining tradition with modern development.",
//   domain: ".tr",
//   phoneCode: "+90",
//   flagUrl: "https://flagcdn.com/w320/tr.png",
//   facts: [
//     "Istanbul spans Europe and Asia across the Bosphorus Strait.",
//     "Turkey has a rich Ottoman and Byzantine heritage.",
//     "Turkish cuisine and bazaars are internationally renowned."
//   ],
//   population: 84000000,
//   continent: "Europe/Asia"
// },
// {
//   name: "Turkmenistan",
//   info: "Turkmenistan, in Central Asia, is dominated by deserts, especially the Karakum Desert, and features oases and ancient Silk Road cities. Ashgabat, the capital, is known for grand architecture and monuments. Turkmen culture emphasizes nomadic heritage, Islamic traditions, carpet weaving, and horse breeding. Natural gas and cotton are central to the economy. Festivals, traditional music, and crafts preserve cultural identity. Despite geographic isolation, Turkmenistan maintains historical sites, desert landscapes, and a distinct national culture, reflecting centuries of Central Asian heritage.",
//   domain: ".tm",
//   phoneCode: "+993",
//   flagUrl: "https://flagcdn.com/w320/tm.png",
//   facts: [
//     "Turkmenistan is largely desert, dominated by the Karakum Desert.",
//     "Ashgabat is known for its monumental architecture.",
//     "Carpet weaving and horse breeding are important cultural traditions."
//   ],
//   population: 6100000,
//   continent: "Asia"
// },
// {
//   name: "Tuvalu",
//   info: "Tuvalu, a small island nation in Oceania, consists of nine low-lying atolls and reef islands. Funafuti, the capital, is a small town with administrative functions. Tuvaluan culture emphasizes Polynesian traditions, community, and customary ceremonies. Fishing, copra production, and remittances drive the economy. The islands face challenges due to climate change and rising sea levels. Festivals, dance, music, and crafts preserve cultural identity. Tuvalu is known for its tranquil environment, coral reefs, and commitment to preserving traditional lifestyle despite modern pressures.",
//   domain: ".tv",
//   phoneCode: "+688",
//   flagUrl: "https://flagcdn.com/w320/tv.png",
//   facts: [
//     "Tuvalu consists of nine low-lying atolls and reef islands.",
//     "Polynesian traditions and community life are central to culture.",
//     "The country is threatened by rising sea levels due to climate change."
//   ],
//   population: 12000,
//   continent: "Oceania"
// },
// {
//   name: "Uganda",
//   info: "Uganda, in East Africa, features diverse landscapes including mountains, lakes, and savannas. Kampala, the capital, is a cultural and economic center. Ugandan culture is rich with over 50 ethnic groups, reflected in music, dance, festivals, and crafts. Agriculture, particularly coffee and tea, is central to the economy, alongside services and industry. Uganda is known for wildlife, including gorillas in Bwindi Impenetrable National Park. Traditional ceremonies, storytelling, and community festivals preserve heritage. The country values cultural diversity and natural conservation while pursuing economic development.",
//   domain: ".ug",
//   phoneCode: "+256",
//   flagUrl: "https://flagcdn.com/w320/ug.png",
//   facts: [
//     "Uganda is home to mountain gorillas in Bwindi Impenetrable National Park.",
//     "Coffee and tea are key agricultural products.",
//     "Over 50 ethnic groups contribute to cultural diversity."
//   ],
//   population: 48000000,
//   continent: "Africa"
// },
// {
//   name: "Ukraine",
//   info: "Ukraine, in Eastern Europe, features vast plains, mountains, and the Black Sea coastline. Kyiv, the capital, is a historic city with cultural and political significance. Ukrainian culture blends Slavic heritage, Orthodox Christianity, folk music, dance, and cuisine. Agriculture, industry, and services drive the economy. Historical sites, churches, and traditional festivals showcase rich heritage. Despite challenges from conflicts, Ukraine maintains strong national identity, traditional crafts, and community life. Cultural expressions, music, and celebrations reflect resilience and pride in heritage.",
//   domain: ".ua",
//   phoneCode: "+380",
//   flagUrl: "https://flagcdn.com/w320/ua.png",
//   facts: [
//     "Ukraine is known for its vast plains and fertile agricultural land.",
//     "Kyiv has historical and cultural significance.",
//     "Folk music, dance, and crafts are important cultural traditions."
//   ],
//   population: 41000000,
//   continent: "Europe"
// },
// {
//   name: "United Arab Emirates",
//   info: "The United Arab Emirates (UAE), in the Arabian Peninsula, is known for its modern cities, skyscrapers, and desert landscapes. Abu Dhabi is the capital, while Dubai is a global hub for tourism, finance, and trade. UAE culture blends traditional Arab and Islamic heritage with cosmopolitan influences. Festivals, music, cuisine, and art reflect local and international traditions. The economy is driven by oil, real estate, tourism, and technology. UAE emphasizes architectural innovation, luxury tourism, and cultural preservation. Despite rapid modernization, traditional practices, hospitality, and Islamic customs remain important.",
//   domain: ".ae",
//   phoneCode: "+971",
//   flagUrl: "https://flagcdn.com/w320/ae.png",
//   facts: [
//     "Dubai is a major global business and tourism hub.",
//     "The UAE has desert landscapes and modern architectural marvels.",
//     "Islamic culture and hospitality remain central to society."
//   ],
//   population: 9800000,
//   continent: "Asia"
// },
// {
//   name: "United Kingdom",
//   info: "The United Kingdom (UK), comprising England, Scotland, Wales, and Northern Ireland, is located in northwestern Europe. London, the capital, is a global financial and cultural center. UK culture reflects a blend of historical heritage, monarchy, literature, music, and art. The economy is diverse, with finance, manufacturing, and services. Landscapes range from rolling hills and lakes to coastlines and highlands. Festivals, theatre, music, and traditional customs preserve cultural identity. The UK has influenced global politics, law, and culture for centuries, balancing tradition with modern innovation.",
//   domain: ".uk",
//   phoneCode: "+44",
//   flagUrl: "https://flagcdn.com/w320/gb.png",
//   facts: [
//     "London is a major cultural and financial hub.",
//     "The UK has diverse landscapes, including highlands and coastlines.",
//     "British literature, music, and theatre have global influence."
//   ],
//   population: 68000000,
//   continent: "Europe"
// },
// {
//   name: "United States of America",
//   info: "The United States of America (USA), in North America, features diverse geography including mountains, plains, deserts, and coastlines. Washington, D.C. is the capital, and cities like New York and Los Angeles are cultural and economic centers. American culture is diverse, shaped by immigration, indigenous heritage, and global influences, visible in music, film, art, and cuisine. The economy is highly developed, with industries including technology, finance, manufacturing, and agriculture. National parks, historical landmarks, and cultural institutions preserve heritage. The USA emphasizes innovation, freedom, and cultural diversity.",
//   domain: ".us",
//   phoneCode: "+1",
//   flagUrl: "https://flagcdn.com/w320/us.png",
//   facts: [
//     "The USA has diverse geography from deserts to mountains and coastlines.",
//     "New York and Los Angeles are major cultural and economic hubs.",
//     "American culture is shaped by immigration and global influences."
//   ],
//   population: 331000000,
//   continent: "North America"
// },
// {
//   name: "Uruguay",
//   info: "Uruguay, in South America, features coastal beaches, rolling plains, and a temperate climate. Montevideo, the capital, is a cultural and economic hub. Uruguayan culture emphasizes music, dance, literature, and cuisine, reflecting European influences and local traditions. Agriculture, particularly livestock and soy, and services are central to the economy. Festivals, folk music, and tango preserve heritage. Uruguay is known for progressive social policies, high literacy, and quality of life. The nation values cultural identity, social cohesion, and environmental preservation.",
//   domain: ".uy",
//   phoneCode: "+598",
//   flagUrl: "https://flagcdn.com/w320/uy.png",
//   facts: [
//     "Uruguay has coastal beaches and rolling plains.",
//     "Montevideo is the cultural and economic capital.",
//     "The country is known for high literacy and progressive policies."
//   ],
//   population: 3500000,
//   continent: "South America"
// },
// {
//   name: "Uzbekistan",
//   info: "Uzbekistan, in Central Asia, features deserts, mountains, and historical Silk Road cities like Samarkand and Bukhara. Tashkent is the capital and a cultural center. Uzbek culture blends Persian, Turkic, and Islamic traditions, reflected in architecture, music, cuisine, and crafts. Agriculture, particularly cotton, and natural resources drive the economy. Festivals, traditional crafts, and music preserve cultural identity. Uzbekistan is known for its ancient madrasahs, mosques, and historical trade routes. The country balances heritage preservation with economic modernization.",
//   domain: ".uz",
//   phoneCode: "+998",
//   flagUrl: "https://flagcdn.com/w320/uz.png",
//   facts: [
//     "Uzbekistan was a central region of the Silk Road.",
//     "Samarkand and Bukhara are famous historical cities.",
//     "Cotton production is important to the economy."
//   ],
//   population: 35000000,
//   continent: "Asia"
// },
// {
//   name: "Vanuatu",
//   info: "Vanuatu, an island nation in Oceania, consists of over 80 islands with tropical forests, volcanoes, and coral reefs. Port Vila, the capital, is a cultural and administrative center. Vanuatuan culture emphasizes Melanesian traditions, community, and customary ceremonies. Agriculture, fishing, and tourism are central to the economy. Festivals, music, and dance preserve heritage, while natural landscapes attract adventure and eco-tourism. The islands are known for their traditional rituals, kastom villages, and volcanic landscapes. Vanuatu balances cultural preservation with sustainable tourism development.",
//   domain: ".vu",
//   phoneCode: "+678",
//   flagUrl: "https://flagcdn.com/w320/vu.png",
//   facts: [
//     "Vanuatu has over 80 tropical islands with volcanoes and coral reefs.",
//     "Melanesian traditions and customary ceremonies are central to culture.",
//     "Tourism, agriculture, and fishing drive the economy."
//   ],
//   population: 310000,
//   continent: "Oceania"
// },
// {
//   name: "Vatican City",
//   info: "Vatican City, a city-state in Europe, is the smallest independent country in the world and the spiritual center of the Roman Catholic Church. Located within Rome, Italy, it serves as the residence of the Pope and hosts religious and cultural landmarks like St. Peter’s Basilica and the Sistine Chapel. Vatican culture is centered on Catholicism, art, history, and diplomacy. Tourism and religious pilgrimage are primary activities. Despite its small size, Vatican City has immense cultural and spiritual significance, preserving centuries of religious art, architecture, and traditions.",
//   domain: ".va",
//   phoneCode: "+379",
//   flagUrl: "https://flagcdn.com/w320/va.png",
//   facts: [
//     "Vatican City is the smallest independent country in the world.",
//     "St. Peter's Basilica and the Sistine Chapel are located here.",
//     "It is the spiritual center of the Roman Catholic Church."
//   ],
//   population: 800,
//   continent: "Europe"
// },
// {
//   name: "Venezuela",
//   info: "Venezuela, in South America, features the Andes mountains, Amazon rainforest, and Caribbean coastlines. Caracas, the capital, is the economic and cultural hub. Venezuelan culture blends indigenous, African, and Spanish influences, reflected in music, dance, festivals, and cuisine. Oil is central to the economy, alongside agriculture and services. National parks, Angel Falls, and natural landscapes highlight ecological diversity. Traditional crafts, music genres like joropo, and community celebrations preserve cultural identity. Despite economic and political challenges, Venezuelans maintain vibrant cultural traditions and social cohesion.",
//   domain: ".ve",
//   phoneCode: "+58",
//   flagUrl: "https://flagcdn.com/w320/ve.png",
//   facts: [
//     "Angel Falls in Venezuela is the tallest waterfall in the world.",
//     "Venezuelan culture blends indigenous, African, and Spanish influences.",
//     "Oil is the main driver of the economy."
//   ],
//   population: 28500000,
//   continent: "South America"
// },
// {
//   name: "Vietnam",
//   info: "Vietnam, in Southeast Asia, is characterized by mountains, rivers, and a long coastline along the South China Sea. Hanoi is the capital, and Ho Chi Minh City is the economic hub. Vietnamese culture reflects influences from Chinese, French, and indigenous traditions, visible in cuisine, festivals, music, and art. Agriculture, manufacturing, and services drive the economy. Natural landscapes, including Ha Long Bay and terraced rice fields, attract tourists. Traditional crafts, festivals, and community rituals preserve cultural heritage. Vietnam balances rapid modernization with preservation of history, culture, and natural beauty.",
//   domain: ".vn",
//   phoneCode: "+84",
//   flagUrl: "https://flagcdn.com/w320/vn.png",
//   facts: [
//     "Ha Long Bay is a UNESCO World Heritage site.",
//     "Vietnamese culture blends Chinese, French, and indigenous influences.",
//     "Rice cultivation and agriculture are central to the economy."
//   ],
//   population: 97000000,
//   continent: "Asia"
// },
// {
//   name: "Yemen",
//   info: "Yemen, located on the southern tip of the Arabian Peninsula, features mountains, deserts, and a long Red Sea coastline. Sana'a, the capital, is one of the oldest continuously inhabited cities in the world, known for its distinctive architecture. Yemeni culture reflects Arab, Islamic, and historical influences, visible in music, poetry, cuisine, and traditional crafts. Agriculture, including coffee and qat cultivation, and trade contribute to the economy. Despite ongoing conflict, Yemen preserves rich cultural heritage, traditional markets, and social customs. Festivals, storytelling, and community gatherings remain central to Yemeni life.",
//   domain: ".ye",
//   phoneCode: "+967",
//   flagUrl: "https://flagcdn.com/w320/ye.png",
//   facts: [
//     "Sana'a is one of the world's oldest inhabited cities.",
//     "Yemeni architecture is renowned for its unique tower houses.",
//     "Coffee cultivation originated in Yemen."
//   ],
//   population: 30000000,
//   continent: "Asia"
// },
// {
//   name: "Zambia",
//   info: "Zambia, in southern Africa, features plateaus, rivers, and the famous Victoria Falls along the Zambezi River. Lusaka, the capital, is the political and cultural center. Zambian culture includes over 70 ethnic groups, expressed in music, dance, festivals, and crafts. Agriculture, mining (copper), and tourism are central to the economy. National parks and wildlife reserves protect biodiversity, attracting eco-tourism. Traditional ceremonies, storytelling, and folk arts preserve cultural heritage. Zambia balances modern development with environmental conservation and cultural preservation, emphasizing community and hospitality.",
//   domain: ".zm",
//   phoneCode: "+260",
//   flagUrl: "https://flagcdn.com/w320/zm.png",
//   facts: [
//     "Victoria Falls is one of the largest waterfalls in the world.",
//     "Copper mining is a key economic sector.",
//     "Zambia has over 70 ethnic groups with diverse cultural traditions."
//   ],
//   population: 19000000,
//   continent: "Africa"
// },
// {
//   name: "Zimbabwe",
//   info: "Zimbabwe, in southern Africa, features savannas, mountains, and the Zambezi River. Harare, the capital, is the political and economic hub. Zimbabwean culture blends Shona, Ndebele, and other ethnic influences, reflected in music, dance, crafts, and oral traditions. Agriculture, mining, and tourism are central to the economy. Victoria Falls, wildlife reserves, and national parks are major attractions. Traditional ceremonies and community life preserve cultural heritage. Zimbabwe has a rich history, including Great Zimbabwe ruins, and emphasizes cultural identity, natural beauty, and resilience despite economic challenges.",
//   domain: ".zw",
//   phoneCode: "+263",
//   flagUrl: "https://flagcdn.com/w320/zw.png",
//   facts: [
//     "Victoria Falls is shared with Zambia and is a major tourist attraction.",
//     "Great Zimbabwe ruins reflect historical civilization.",
//     "Shona and Ndebele cultures influence music, art, and traditions."
//   ],
//   population: 16000000,
//   continent: "Africa"
// }

// ]

export const countries = [{
  "name": "Afghanistan",
  "info": "Afghanistan is a landlocked country in South-Central Asia, bordered by Pakistan, Iran, Turkmenistan, Uzbekistan, Tajikistan, and China. Its geography is defined by rugged mountains, particularly the Hindu Kush range, which has historically acted as both a barrier and a crossroads for various civilizations. The country has a semi-arid climate, with hot summers and cold winters, and fertile valleys that support agriculture. Afghanistan has a rich cultural history, having been influenced by Persian, Greek, Arab, Mongol, and Central Asian traditions. Its cultural heritage is reflected in its music, poetry, and art, especially Persian-influenced miniature paintings and calligraphy. The people are known for their hospitality and resilience. Despite modern challenges, Afghanistan retains a strong sense of cultural identity, rooted in tribal and Islamic traditions. Major cities like Kabul, Herat, and Mazar-i-Sharif are centers of history and culture. The country’s position along the Silk Road made it a key hub for trade and cultural exchange for centuries.",
  "domain": ".af",
  "phoneCode": "+93",
  "flagUrl": "https://flagcdn.com/w320/af.png",
  "facts": [
    "Afghanistan is often called the 'Heart of Asia' due to its central location.",
    "Buzkashi, a sport played with a goat carcass, is the national game.",
    "It has been a key region along the ancient Silk Road."
  ],
  "population": 38900000,
  "continent": "Asia",
  "id": "hGmitLd90E",
  "capital": "Kabul"
}, {
  "name": "Albania",
  "info": "Albania is a small Balkan nation situated on the Adriatic and Ionian Seas, sharing borders with Montenegro, Kosovo, North Macedonia, and Greece. Its geography is highly diverse, with mountains covering nearly 70% of the land and beautiful coastlines along the Albanian Riviera. The country has a Mediterranean climate in the coastal areas and continental conditions in the interior. Albania’s culture is shaped by Illyrian, Roman, Byzantine, and Ottoman influences. The capital, Tirana, is vibrant with colorful buildings and a growing cultural scene. Albanian folk music, dance, and traditions remain integral to its identity, and the national language, Albanian, is unique within Europe. Religious harmony is a hallmark of Albania, where Muslims, Orthodox Christians, and Catholics live peacefully. Its cuisine features Mediterranean flavors, with olive oil, fresh vegetables, and grilled meats as staples. Known for its natural beauty and warm hospitality, Albania is often described as one of Europe’s hidden gems.",
  "domain": ".al",
  "phoneCode": "+355",
  "flagUrl": "https://flagcdn.com/w320/al.png",
  "facts": [
    "Albania was closed off to the world for decades under a strict communist regime.",
    "The double-headed eagle on its flag symbolizes independence and strength.",
    "The Albanian Riviera is becoming a popular European travel destination."
  ],
  "population": 2870000,
  "continent": "Europe",
  "id": "li0hZQJ5ku",
  "capital": "Tirana"
}, {
  "name": "Algeria",
  "info": "Algeria, located in North Africa, is the largest country on the African continent. It is bordered by Tunisia, Libya, Niger, Mali, Mauritania, Western Sahara, Morocco, and the Mediterranean Sea. A significant portion of Algeria is covered by the Sahara Desert, characterized by vast sand dunes, rocky plateaus, and occasional oases. The northern region, however, has fertile coastal plains and the Atlas Mountains, making it suitable for agriculture. Algeria’s culture reflects a blend of Arab, Berber, French, and Islamic influences. Traditional Berber heritage remains strong, especially in language, music, and crafts. The capital city, Algiers, is known for its whitewashed buildings and Ottoman-era architecture. Algeria’s cuisine combines Mediterranean and North African flavors, with dishes like couscous and tagines being staples. Despite modern development, traditional music forms like Raï and Chaabi remain popular. Algeria’s history includes French colonization, a long struggle for independence, and strong cultural pride rooted in its diverse heritage.",
  "domain": ".dz",
  "phoneCode": "+213",
  "flagUrl": "https://flagcdn.com/w320/dz.png",
  "facts": [
    "Algeria is the largest country in Africa.",
    "Nearly 90% of Algeria is covered by the Sahara Desert.",
    "Raï music, originating in Algeria, is famous worldwide."
  ],
  "population": 43800000,
  "continent": "Africa",
  "id": "3xWGCdykxJ",
  "capital": "Algiers"
}, {
  "name": "Andorra",
  "info": "Andorra is a tiny, landlocked principality located in the Pyrenees Mountains between France and Spain. Despite its small size, it boasts dramatic landscapes with rugged peaks, deep valleys, and picturesque villages. The country is well known for its ski resorts, hiking trails, and duty-free shopping. Andorra’s culture is shaped by Catalan traditions, as Catalan is the official language and widely spoken alongside Spanish, French, and Portuguese. Folk dances, music, and festivals remain important cultural expressions. The economy relies heavily on tourism, banking, and retail. Andorra has no airport or train station, making it accessible only by road from neighboring countries. Despite its size, it maintains a unique political structure, being a co-principality headed jointly by the President of France and the Bishop of Urgell in Spain. Its cuisine reflects Catalan influences, with dishes like escudella (a traditional stew) being popular. Andorra is a symbol of resilience and cultural preservation in the Pyrenees.",
  "domain": ".ad",
  "phoneCode": "+376",
  "flagUrl": "https://flagcdn.com/w320/ad.png",
  "facts": [
    "Andorra is one of the smallest countries in the world.",
    "It has no airports or train stations—only road access.",
    "Tourism accounts for around 80% of its economy."
  ],
  "population": 77000,
  "continent": "Europe",
  "id": "rPUT8Y2qwq",
  "capital": "Andorra la Vella"
}, {
  "name": "Angola",
  "info": "Angola is located on the southwestern coast of Africa, bordered by Namibia, Zambia, the Democratic Republic of Congo, and the Atlantic Ocean. The country has diverse landscapes, ranging from coastal plains to tropical forests, savannas, and highland plateaus. Angola’s culture is deeply influenced by Portuguese colonization, as Portuguese remains the official language, blending with African traditions in music, dance, and cuisine. The capital city, Luanda, is a bustling urban center and one of Africa’s fastest-growing cities. Traditional music styles such as semba and kizomba are internationally recognized. Angola is also rich in natural resources, particularly oil and diamonds, which have shaped its modern economy. Despite challenges from a long civil war, the country is experiencing reconstruction and development. Its cuisine includes dishes like funge (cassava porridge) and calulu (a stew made with fish or meat and vegetables). Angola reflects a mix of resilience, cultural pride, and natural beauty.",
  "domain": ".ao",
  "phoneCode": "+244",
  "flagUrl": "https://flagcdn.com/w320/ao.png",
  "facts": [
    "Portuguese is the official language of Angola.",
    "Angola is one of Africa’s top oil producers.",
    "The traditional music style semba influenced Brazilian samba."
  ],
  "population": 32800000,
  "continent": "Africa",
  "id": "9f4vkp0G6U",
  "capital": "Luanda"
}, {
  "name": "Antigua and Barbuda",
  "info": "Antigua and Barbuda is a twin-island nation located in the Caribbean Sea. Antigua, the larger island, is famous for its 365 beaches—one for every day of the year—while Barbuda is more sparsely populated, known for its pristine pink-sand beaches and bird sanctuaries. The islands have a tropical maritime climate, making them attractive for tourism, which is the backbone of their economy. Culturally, the country has a vibrant Afro-Caribbean heritage, with calypso, reggae, and soca music playing important roles in festivals and daily life. Carnival is a highlight of the cultural calendar, showcasing colorful costumes, steel bands, and street parades. English is the official language, reflecting its colonial history under Britain, and cricket is the national sport. The capital city, St. John’s, on Antigua, is a bustling port with a mix of colonial architecture and modern development. Antigua and Barbuda’s natural beauty and rich traditions make it a popular travel destination.",
  "domain": ".ag",
  "phoneCode": "+1-268",
  "flagUrl": "https://flagcdn.com/w320/ag.png",
  "facts": [
    "The nation has 365 beaches—one for every day of the year.",
    "Barbuda is home to one of the world’s largest frigate bird colonies.",
    "Tourism makes up most of the country’s GDP."
  ],
  "population": 98000,
  "continent": "North America",
  "id": "UoF7ai7Kjy",
  "capital": "Saint John's"
}, {
  "name": "Argentina",
  "info": "Argentina is the second-largest country in South America, stretching from the subtropical north to the subpolar south. It boasts diverse landscapes, from the Andes Mountains and Patagonia’s glaciers to Pampas grasslands and fertile valleys. The capital, Buenos Aires, is known as the ‘Paris of South America’ for its European-style architecture, tango culture, and vibrant nightlife. Argentina has a rich cultural identity influenced by Spanish, Italian, and indigenous heritage. Tango music and dance, born in Buenos Aires, are globally recognized symbols of the nation. The cuisine is famous for beef, particularly the asado (barbecue), along with empanadas and Malbec wine from Mendoza. Football is deeply ingrained in Argentine culture, with legends like Diego Maradona and Lionel Messi revered worldwide. Argentina’s cultural diversity, natural wonders like Iguazu Falls, and resilient spirit make it one of South America’s most dynamic nations.",
  "domain": ".ar",
  "phoneCode": "+54",
  "flagUrl": "https://flagcdn.com/w320/ar.png",
  "facts": [
    "Argentina is home to both the highest and lowest points in the Southern Hemisphere.",
    "Tango originated in Buenos Aires in the late 19th century.",
    "Argentina is the eighth-largest country in the world."
  ],
  "population": 45100000,
  "continent": "South America",
  "id": "d7l3p5p1RJ",
  "capital": "Buenos Aires"
}, {
  "name": "Armenia",
  "info": "Armenia is a landlocked country in the South Caucasus, bordered by Turkey, Georgia, Azerbaijan, and Iran. Its landscape is dominated by rugged mountains, high plateaus, and deep valleys. The country has a rich history dating back thousands of years and was the first nation to adopt Christianity as its state religion in 301 AD. Armenian culture is deeply tied to its Christian heritage, seen in its medieval monasteries and unique khachkars (stone crosses). The capital, Yerevan, is one of the world’s oldest continuously inhabited cities, blending Soviet-era architecture with modern development. Armenian cuisine features lavash (traditional flatbread), khorovats (barbecue), and dolma. Music and dance are central cultural expressions, with duduk, a woodwind instrument, recognized by UNESCO as part of world heritage. Despite its small size, Armenia has made significant contributions in art, science, and literature. Its resilience and cultural pride remain defining aspects of Armenian identity.",
  "domain": ".am",
  "phoneCode": "+374",
  "flagUrl": "https://flagcdn.com/w320/am.png",
  "facts": [
    "Armenia was the first country to adopt Christianity as a state religion.",
    "Yerevan is older than Rome, founded in 782 BC.",
    "Mount Ararat, a national symbol, lies just across the border in Turkey."
  ],
  "population": 2960000,
  "continent": "Asia",
  "id": "YaH1YOnCjK",
  "capital": "Yerevan"
}, {
  "name": "Australia",
  "info": "Australia is the world’s sixth-largest country and the only nation to occupy an entire continent. Surrounded by the Indian and Pacific Oceans, it is famous for its diverse ecosystems, ranging from the Outback’s arid deserts to lush rainforests and the Great Barrier Reef, the world’s largest coral reef system. Its population is concentrated in coastal cities like Sydney, Melbourne, and Brisbane. Aboriginal and Torres Strait Islander peoples have lived on the continent for over 60,000 years, and their cultural traditions remain a vital part of national identity. Modern Australian culture blends British influences with multicultural traditions from immigration. The nation is passionate about sports, particularly cricket, rugby, and Australian rules football. Its cuisine highlights seafood, barbecues, and multicultural flavors. Australia is also known for unique wildlife, including kangaroos, koalas, and platypuses. The country’s balance of ancient heritage, modern urban life, and stunning natural landscapes makes it unique.",
  "domain": ".au",
  "phoneCode": "+61",
  "flagUrl": "https://flagcdn.com/w320/au.png",
  "facts": [
    "Australia is the only country that is also a continent.",
    "It is home to the Great Barrier Reef, the largest coral reef system.",
    "The Outback covers about 70% of the country’s landmass."
  ],
  "population": 25600000,
  "continent": "Oceania",
  "id": "3zrKexOxdS",
  "capital": "Canberra"
}, {
  "name": "Austria",
  "info": "Austria is a landlocked country in Central Europe, bordered by eight nations including Germany, Italy, and Switzerland. The country is famous for its Alpine landscapes, which make it a top destination for skiing and hiking. Vienna, the capital, is renowned for its imperial architecture, coffee houses, and classical music heritage. Austria has produced legendary composers such as Mozart, Haydn, and Strauss, cementing its reputation as the ‘land of music’. The culture blends Germanic traditions with Central European influences, seen in its folk dances, festivals, and cuisine. Austrian dishes like schnitzel, strudel, and sausages are world-famous. The country maintains a strong sense of cultural identity while being an integral part of modern Europe. With its scenic beauty, cultural sophistication, and historical significance, Austria is a nation where tradition and modernity coexist harmoniously.",
  "domain": ".at",
  "phoneCode": "+43",
  "flagUrl": "https://flagcdn.com/w320/at.png",
  "facts": [
    "Austria is famous for its classical music heritage.",
    "Vienna has been ranked as one of the world’s most livable cities.",
    "The Alps cover nearly two-thirds of Austria’s land area."
  ],
  "population": 9000000,
  "continent": "Europe",
  "id": "DrcUhy9AAk",
  "capital": "Vienna"
}, {
  "name": "Azerbaijan",
  "info": "Azerbaijan is located in the South Caucasus region, bordered by the Caspian Sea, Russia, Georgia, Armenia, and Iran. The country’s geography includes the Caucasus Mountains, semi-arid plains, and lush lowlands. Its capital, Baku, is a modern city on the Caspian coast, known for its Flame Towers and historic old town. Azerbaijan’s culture blends Turkic, Persian, and Russian influences, reflected in its music, literature, and cuisine. Mugham, a traditional musical form, is recognized by UNESCO as part of world heritage. The country is also famous for carpet weaving, with Azerbaijani carpets valued worldwide. The national dish, plov (pilaf), is a staple of local cuisine. Azerbaijan’s economy has been shaped by its oil and gas reserves, but it also celebrates a rich cultural history. Known as the ‘Land of Fire’ due to its natural burning gas fields, Azerbaijan embodies both tradition and modern development.",
  "domain": ".az",
  "phoneCode": "+994",
  "flagUrl": "https://flagcdn.com/w320/az.png",
  "facts": [
    "Azerbaijan is known as the 'Land of Fire' due to natural burning gas.",
    "Baku is the lowest-lying national capital in the world.",
    "Azerbaijani carpet weaving is a UNESCO-recognized tradition."
  ],
  "population": 10100000,
  "continent": "Asia",
  "id": "bfh8dTpNO2",
  "capital": "Baku"
}, {
  "name": "Bahamas",
  "info": "The Bahamas is an archipelago of over 700 islands and cays in the Atlantic Ocean, located north of Cuba and east of Florida. Known for its turquoise waters, coral reefs, and white sandy beaches, it is a global tourism hotspot. Nassau, the capital, is a vibrant hub with colorful colonial architecture and bustling markets. Bahamian culture is a fusion of African, British, and Caribbean influences, expressed in music, festivals, and cuisine. Junkanoo, a lively street parade with costumes and music, is the most famous cultural celebration. English is the official language, and the islands have a relaxed yet lively lifestyle. The Bahamas’ economy relies heavily on tourism and offshore banking. Its cuisine features seafood, especially conch, prepared in fritters, salads, and chowders. The Bahamas is celebrated worldwide for its natural beauty, hospitality, and island traditions.",
  "domain": ".bs",
  "phoneCode": "+1-242",
  "flagUrl": "https://flagcdn.com/w320/bs.png",
  "facts": [
    "The Bahamas is made up of over 700 islands, though only about 30 are inhabited.",
    "Junkanoo is the most famous Bahamian festival.",
    "Tourism accounts for more than half of its GDP."
  ],
  "population": 393000,
  "continent": "North America",
  "id": "5WbfB4W66Y",
  "capital": "Nassau"
}, {
  "name": "Bahrain",
  "info": "Bahrain is a small island nation in the Persian Gulf, connected to Saudi Arabia by the King Fahd Causeway. Despite its size, it has a rich history dating back to ancient Dilmun civilization. The geography consists of arid desert, low-lying coastlines, and a cluster of islands. Bahrain’s culture is a blend of Arab traditions with Persian and Indian influences, reflected in its music, crafts, and cuisine. The capital, Manama, is a modern city with skyscrapers, souks, and cultural landmarks. Pearl diving once formed the backbone of Bahrain’s economy, but today it thrives on banking, tourism, and oil. Islamic traditions shape daily life, yet Bahrain is also known for its relatively liberal environment in the Gulf. Traditional foods include machboos (rice with meat or fish) and halwa. With its mix of heritage and modernity, Bahrain represents a cultural and economic hub in the Middle East.",
  "domain": ".bh",
  "phoneCode": "+973",
  "flagUrl": "https://flagcdn.com/w320/bh.png",
  "facts": [
    "Bahrain was once known for its pearl diving industry.",
    "It is one of the smallest countries in Asia.",
    "The King Fahd Causeway links Bahrain to Saudi Arabia."
  ],
  "population": 1700000,
  "continent": "Asia",
  "id": "NaE3eqemQh",
  "capital": "Manama"
}, {
  "name": "Bangladesh",
  "info": "Bangladesh is located in South Asia, bordered by India, Myanmar, and the Bay of Bengal. It has a fertile landscape crisscrossed by rivers like the Ganges, Brahmaputra, and Meghna, making it one of the most densely populated and agriculturally productive nations in the world. The Sundarbans mangrove forest, home to the Bengal tiger, is a UNESCO World Heritage site. Dhaka, the capital, is a bustling metropolis with vibrant markets and historic sites. Bangladeshi culture is rich in music, literature, and art, with traditions rooted in Bengali heritage. The Bengali language and literature, celebrated during International Mother Language Day, are central to national identity. Cuisine centers on rice, fish, lentils, and spices, with hilsa fish being iconic. Despite challenges such as floods and cyclones, Bangladesh is known for its resilience and thriving garment industry, which is one of the largest in the world.",
  "domain": ".bd",
  "phoneCode": "+880",
  "flagUrl": "https://flagcdn.com/w320/bd.png",
  "facts": [
    "Bangladesh has the largest river delta in the world.",
    "The Sundarbans mangrove forest is home to the Bengal tiger.",
    "It is the world’s second-largest exporter of garments."
  ],
  "population": 164700000,
  "continent": "Asia",
  "id": "wQrBfK8s4a",
  "capital": "Dhaka"
}, {
  "name": "Barbados",
  "info": "Barbados is an island nation in the Caribbean, located in the Atlantic Ocean east of the Windward Islands. Known for its golden beaches, coral reefs, and vibrant culture, it attracts tourists from around the world. The capital, Bridgetown, is a UNESCO World Heritage site with colonial architecture and lively markets. Barbados has a tropical climate with warm temperatures year-round. The culture reflects African, British, and Caribbean influences, with calypso and soca music being central to its festivals, especially Crop Over, the island’s biggest celebration. English is the official language, and cricket is the most popular sport, reflecting its colonial history. The cuisine includes flying fish and cou-cou, which is considered the national dish. Barbados has also earned global recognition as the birthplace of the music superstar Rihanna. With its strong cultural heritage and natural charm, Barbados embodies Caribbean vibrancy.",
  "domain": ".bb",
  "phoneCode": "+1-246",
  "flagUrl": "https://flagcdn.com/w320/bb.png",
  "facts": [
    "Barbados is often called the 'Land of the Flying Fish'.",
    "The island was a British colony until 1966.",
    "Crop Over is its most famous festival."
  ],
  "population": 287000,
  "continent": "North America",
  "id": "kIhaTQ8u6W",
  "capital": "Bridgetown"
}, {
  "name": "Belarus",
  "info": "Belarus is a landlocked country in Eastern Europe, bordered by Russia, Ukraine, Poland, Lithuania, and Latvia. The terrain is characterized by flat plains, forests, and over 11,000 lakes, making it one of Europe’s greenest countries. Minsk, the capital, is a modern city with wide boulevards, Soviet-style architecture, and vibrant cultural life. Belarusian culture is shaped by Slavic traditions, with folk songs, embroidery, and dance playing central roles. The Belarusian language, along with Russian, is spoken widely, reflecting the nation’s history and influences. The cuisine includes hearty dishes such as draniki (potato pancakes) and borscht. Belarus has a strong tradition in literature, ballet, and classical music. Known as the 'Lungs of Europe' due to its vast forests, Belarus has preserved a strong connection to its natural environment and cultural identity.",
  "domain": ".by",
  "phoneCode": "+375",
  "flagUrl": "https://flagcdn.com/w320/by.png",
  "facts": [
    "Belarus is home to Europe’s largest primeval forest, Białowieża Forest.",
    "Potato dishes are a staple of Belarusian cuisine.",
    "Minsk was almost completely rebuilt after World War II."
  ],
  "population": 9440000,
  "continent": "Europe",
  "id": "RbiWdpYKaT",
  "capital": "Minsk"
}, {
  "name": "Belgium",
  "info": "Belgium is a Western European nation bordered by France, Germany, Luxembourg, and the Netherlands. It has a mix of flat coastal plains, rolling hills, and the Ardennes forest. The capital, Brussels, serves as the de facto capital of the European Union and NATO. Belgium is culturally diverse, with Dutch-speaking Flanders in the north, French-speaking Wallonia in the south, and a small German-speaking community in the east. This linguistic and cultural variety is reflected in its rich traditions, architecture, and cuisine. Belgium is world-famous for its chocolates, waffles, and beer, with a brewing tradition that dates back centuries. Art and history also play a key role in Belgian identity, with renowned painters like René Magritte and Pieter Bruegel originating here. Festivals, carnivals, and cycling culture thrive across the country.",
  "domain": ".be",
  "phoneCode": "+32",
  "flagUrl": "https://flagcdn.com/w320/be.png",
  "facts": [
    "Belgium produces over 1,000 varieties of beer.",
    "The country has three official languages: Dutch, French, and German.",
    "Brussels is home to the headquarters of the European Union."
  ],
  "population": 11500000,
  "continent": "Europe",
  "id": "uc9rpGWvSA",
  "capital": "Brussels"
}, {
  "name": "Belize",
  "info": "Belize is a small country in Central America, bordered by Mexico, Guatemala, and the Caribbean Sea. It boasts lush jungles, rivers, and the second-largest barrier reef in the world, making it a hotspot for biodiversity and eco-tourism. The Great Blue Hole, a giant marine sinkhole, is one of Belize’s most iconic natural attractions. Culturally, Belize is a melting pot with influences from Mayan, Creole, Mestizo, Garifuna, and European traditions. English is the official language, making it unique in the region. Belizean music includes punta and brukdown, and cultural festivals celebrate the diverse heritage of the nation. The capital, Belmopan, is a planned city, while Belize City is the largest urban center. Traditional foods include rice and beans, tamales, and fresh seafood. Belize’s natural beauty and cultural diversity make it a vibrant destination in the Caribbean and Central America.",
  "domain": ".bz",
  "phoneCode": "+501",
  "flagUrl": "https://flagcdn.com/w320/bz.png",
  "facts": [
    "Belize is home to the Great Blue Hole, a famous diving site.",
    "English is the official language, though many other languages are spoken.",
    "Over 60% of Belize is covered by forests."
  ],
  "population": 420000,
  "continent": "North America",
  "id": "fliPuAND1W",
  "capital": "Belmopan"
}, {
  "name": "Benin",
  "info": "Benin is a West African country bordered by Togo, Nigeria, Burkina Faso, Niger, and the Atlantic Ocean. Its geography features coastal lagoons, savannas, and tropical forests. Porto-Novo is the capital, but Cotonou is the largest city and economic hub. Benin is often regarded as the birthplace of the ancient Kingdom of Dahomey, which has left a lasting cultural legacy in art, music, and traditions. Voodoo originated in Benin and remains a significant part of cultural life. The country has a rich heritage of storytelling, drumming, and dance. Agriculture, particularly cotton, forms the backbone of the economy. Benin’s cuisine includes maize, rice, yams, and fish-based stews. The country is known for its colorful markets and lively festivals. Despite being small, Benin holds a significant place in African history and culture.",
  "domain": ".bj",
  "phoneCode": "+229",
  "flagUrl": "https://flagcdn.com/w320/bj.png",
  "facts": [
    "Benin is the birthplace of the Vodun (Voodoo) religion.",
    "The Dahomey Kingdom was a powerful pre-colonial state.",
    "French is the official language."
  ],
  "population": 12100000,
  "continent": "Africa",
  "id": "5WdSbXtoWq",
  "capital": "Porto-Novo"
}, {
  "name": "Bhutan",
  "info": "Bhutan is a small Himalayan kingdom bordered by India and China. Known as the ‘Land of the Thunder Dragon’, it is famous for its stunning mountain landscapes, monasteries, and deep-rooted Buddhist traditions. The capital, Thimphu, blends traditional architecture with modern life, while Paro is home to the iconic Tiger’s Nest Monastery. Bhutan places strong emphasis on preserving its cultural heritage and natural environment, measuring progress through Gross National Happiness instead of GDP. The majority of the population practices Vajrayana Buddhism, which deeply influences art, festivals, and daily life. Traditional clothing, such as the gho for men and kira for women, is widely worn. Agriculture remains central to the economy, with rice, maize, and potatoes as staples. The cuisine often features chili and cheese dishes. Bhutan’s isolation has helped preserve its traditions, making it one of the most unique countries in the world.",
  "domain": ".bt",
  "phoneCode": "+975",
  "flagUrl": "https://flagcdn.com/w320/bt.png",
  "facts": [
    "Bhutan measures national progress using Gross National Happiness.",
    "It is one of the few carbon-negative countries in the world.",
    "The Tiger’s Nest Monastery is a famous landmark."
  ],
  "population": 770000,
  "continent": "Asia",
  "id": "gK6nyt4jyb",
  "capital": "Thimphu"
}, {
  "name": "Bolivia",
  "info": "Bolivia is a landlocked country in South America, bordered by Brazil, Paraguay, Argentina, Chile, and Peru. It is one of the most geographically diverse nations, with the Andes Mountains, the Amazon Basin, and the Altiplano plateau shaping its landscape. The Salar de Uyuni, the world’s largest salt flat, is one of Bolivia’s most iconic natural wonders. Bolivia is also rich in cultural diversity, with 36 recognized indigenous groups, including the Aymara and Quechua peoples. Spanish, Quechua, and Aymara are widely spoken. The capital cities are La Paz (administrative) and Sucre (constitutional), both known for their colonial architecture and vibrant markets. Bolivian culture is celebrated in music, colorful festivals, and traditional dances such as the Diablada. The cuisine includes quinoa, potatoes, and salteñas (savory pastries). Bolivia is often described as a country where tradition and modernity coexist within breathtaking natural beauty.",
  "domain": ".bo",
  "phoneCode": "+591",
  "flagUrl": "https://flagcdn.com/w320/bo.png",
  "facts": [
    "Bolivia has two capitals: La Paz and Sucre.",
    "The Salar de Uyuni is the world’s largest salt flat.",
    "It has one of the highest percentages of indigenous people in South America."
  ],
  "population": 11600000,
  "continent": "South America",
  "id": "McpIv3LCqV",
  "capital": "Sucre"
}, {
  "name": "Bosnia and Herzegovina",
  "info": "Bosnia and Herzegovina is a Balkan nation located in Southeastern Europe, bordered by Croatia, Serbia, and Montenegro. The country features mountainous terrain, rivers, and medieval villages. Sarajevo, the capital, is historically known as the meeting point of East and West, with Ottoman, Austro-Hungarian, and Slavic influences evident in its architecture and culture. Bosnia and Herzegovina has a rich tradition of music, from sevdalinka folk songs to modern pop and rock. The cuisine reflects Turkish, Mediterranean, and Central European flavors, with dishes like cevapi, pita, and baklava being popular. Religious diversity is part of its identity, with Islam, Orthodoxy, and Catholicism coexisting. The country is also known for its natural beauty, such as the waterfalls of Kravica and the historic bridge of Mostar. Despite a turbulent recent past, Bosnia and Herzegovina is rebuilding as a culturally vibrant nation.",
  "domain": ".ba",
  "phoneCode": "+387",
  "flagUrl": "https://flagcdn.com/w320/ba.png",
  "facts": [
    "The Stari Most (Old Bridge) in Mostar is a UNESCO World Heritage site.",
    "Sarajevo hosted the 1984 Winter Olympics.",
    "It is one of the most ethnically diverse countries in Europe."
  ],
  "population": 3280000,
  "continent": "Europe",
  "id": "AiZTomO6qF",
  "capital": "Sarajevo"
}, {
  "name": "Botswana",
  "info": "Botswana is a landlocked country in Southern Africa, bordered by Namibia, Zimbabwe, Zambia, and South Africa. Much of its land is covered by the Kalahari Desert, but it is also home to the Okavango Delta, a unique inland delta that supports incredible wildlife diversity. Botswana has one of the strongest conservation records in Africa, with nearly 40% of its land dedicated to protected areas and national parks. Gaborone, the capital, is a growing city, while the country’s rural areas maintain strong traditional cultures. Tswana culture emphasizes respect for community and heritage, expressed through music, dance, and oral traditions. English is the official language, while Setswana is widely spoken. Botswana’s economy relies heavily on diamond mining, but tourism and agriculture also play important roles. Known for its political stability and wildlife-rich safaris, Botswana is often considered a model of African development.",
  "domain": ".bw",
  "phoneCode": "+267",
  "flagUrl": "https://flagcdn.com/w320/bw.png",
  "facts": [
    "The Okavango Delta is one of the world’s largest inland deltas.",
    "Diamonds are a major part of Botswana’s economy.",
    "Nearly 40% of its land is protected for conservation."
  ],
  "population": 2400000,
  "continent": "Africa",
  "id": "9FEeOEvDDg",
  "capital": "Gaborone"
}, {
  "name": "Brazil",
  "info": "Brazil is the largest country in South America, bordered by every country on the continent except Chile and Ecuador. Its geography is vast and diverse, including the Amazon Rainforest, the Pantanal wetlands, and miles of Atlantic coastline with famous beaches like Copacabana. Brazil is a cultural powerhouse, known for samba, bossa nova, and Carnival, one of the world’s largest festivals. The capital, Brasília, is a planned city recognized for its modernist architecture, while Rio de Janeiro and São Paulo are global centers of culture, economy, and sports. Portuguese is the official language, making Brazil unique in Latin America. Football is a national passion, with Brazil producing legendary players like Pelé, Ronaldinho, and Neymar. Brazilian cuisine includes feijoada, pão de queijo, and a variety of tropical fruits. As one of the world’s most biodiverse nations, Brazil combines natural beauty with a vibrant cultural identity.",
  "domain": ".br",
  "phoneCode": "+55",
  "flagUrl": "https://flagcdn.com/w320/br.png",
  "facts": [
    "Brazil is the only Portuguese-speaking country in South America.",
    "The Amazon Rainforest covers nearly 60% of the country.",
    "Brazil has won the FIFA World Cup five times."
  ],
  "population": 212600000,
  "continent": "South America",
  "id": "yLyN0TwxSM",
  "capital": "Brasília"
}, {
  "name": "Brunei",
  "info": "Brunei is a small, oil-rich nation located on the island of Borneo in Southeast Asia, bordered by Malaysia and the South China Sea. The country is known for its wealth derived from petroleum and natural gas reserves, which provide its citizens with high living standards. Brunei’s geography includes tropical rainforests, mangroves, and coastal areas. Bandar Seri Begawan, the capital, is home to the stunning Sultan Omar Ali Saifuddien Mosque, a symbol of Islamic architecture. The culture is influenced by Malay traditions and Islam, which shapes daily life and governance. Brunei is a monarchy, ruled by one of the world’s longest-reigning monarchs, the Sultan of Brunei. The cuisine includes dishes like nasi katok, satay, and beef rendang. Despite its small size, Brunei preserves its traditions while embracing modern development.",
  "domain": ".bn",
  "phoneCode": "+673",
  "flagUrl": "https://flagcdn.com/w320/bn.png",
  "facts": [
    "Brunei is one of the richest nations in the world due to oil and gas.",
    "It is an absolute monarchy ruled by the Sultan.",
    "Over 70% of the country is covered in rainforest."
  ],
  "population": 440000,
  "continent": "Asia",
  "id": "aDHlAioIBl",
  "capital": "Bandar Seri Begawan"
}, {
  "name": "Bulgaria",
  "info": "Bulgaria is a Balkan country in Southeastern Europe, bordered by Romania, Serbia, North Macedonia, Greece, Turkey, and the Black Sea. The landscape is diverse, with mountains, plains, rivers, and a coastline along the Black Sea. Sofia, the capital, is a historic city blending Roman, Ottoman, and Soviet influences. Bulgaria has a rich cultural heritage shaped by Thracian, Slavic, and Byzantine traditions. It is known for its folklore, music, and traditional costumes, as well as Orthodox Christian monasteries and churches. The Cyrillic alphabet, widely used in Eastern Europe, originated here. Bulgarian cuisine includes yogurt, banitsa (pastry with cheese), and grilled meats. The country is also famous for its rose oil production, used in perfumes worldwide. With a mix of history, natural beauty, and cultural depth, Bulgaria is a key part of the Balkan region.",
  "domain": ".bg",
  "phoneCode": "+359",
  "flagUrl": "https://flagcdn.com/w320/bg.png",
  "facts": [
    "Bulgaria is the birthplace of the Cyrillic alphabet.",
    "It is one of the world’s largest producers of rose oil.",
    "The country has some of Europe’s oldest cities, including Plovdiv."
  ],
  "population": 6900000,
  "continent": "Europe",
  "id": "UiUXs9Nnrg",
  "capital": "Sofia"
}, {
  "name": "Burkina Faso",
  "info": "Burkina Faso is a landlocked country in West Africa, bordered by Mali, Niger, Benin, Togo, Ghana, and Côte d'Ivoire. The geography is largely flat with savannas and some scattered hills, and the climate alternates between a dry season and a rainy season. Culturally, Burkina Faso is very diverse, with over 60 ethnic groups, the Mossi being the largest. The country is famous for its strong traditions in music, dance, and storytelling, with the balafon and djembe drums playing key roles in cultural life. Ouagadougou, the capital, is a hub of cultural festivals, especially the FESPACO film festival, which is Africa’s largest. Despite economic challenges, Burkinabé society is rich in communal ties and traditional values. Agriculture is the mainstay of the economy, with cotton being the most important cash crop. Artisanship in bronze, weaving, and masks is also notable, reflecting deep cultural heritage passed down through generations.",
  "domain": ".bf",
  "phoneCode": "+226",
  "flagUrl": "https://flagcdn.com/w320/bf.png",
  "facts": [
    "Burkina Faso means 'Land of Upright People'.",
    "It hosts Africa’s largest film festival, FESPACO.",
    "Over 60 ethnic groups live within its borders."
  ],
  "population": 20900000,
  "continent": "Africa",
  "id": "oeSh3vkKSX",
  "capital": "Ouagadougou"
}, {
  "name": "Burundi",
  "info": "Burundi is a small, landlocked country in East Africa, bordered by Rwanda, Tanzania, and the Democratic Republic of Congo. It is part of the African Great Lakes region, with Lake Tanganyika forming much of its southwestern border. The country is known for its rolling hills, fertile valleys, and moderate climate. Agriculture is the backbone of the economy, with coffee and tea being the major exports. Burundi’s culture is shaped by traditions of the Hutu, Tutsi, and Twa peoples. Drumming is central to Burundian identity, with the Royal Drummers internationally renowned for their performances. Despite political instability in recent decades, community life and traditions remain strong. Music, dance, and storytelling continue to play a vital role in the preservation of cultural values. The cuisine typically includes beans, bananas, cassava, and fish from Lake Tanganyika.",
  "domain": ".bi",
  "phoneCode": "+257",
  "flagUrl": "https://flagcdn.com/w320/bi.png",
  "facts": [
    "Lake Tanganyika, one of the world’s deepest lakes, borders Burundi.",
    "Traditional drumming is a UNESCO cultural heritage.",
    "Agriculture employs about 90% of the population."
  ],
  "population": 11800000,
  "continent": "Africa",
  "id": "EFK3IvAJ1y",
  "capital": "Gitega"
}, {
  "name": "Cabo Verde",
  "info": "Cabo Verde, also known as Cape Verde, is an island nation off the northwest coast of Africa in the Atlantic Ocean. It consists of ten volcanic islands, some lush and green while others are arid. The country has a tropical climate moderated by ocean winds. Cabo Verde’s culture is a fusion of African and Portuguese influences, reflected in its music, cuisine, and traditions. The islands are famous for morna music, a soulful style popularized by Cesária Évora. Portuguese is the official language, but Cape Verdean Creole is widely spoken in daily life. The economy relies heavily on tourism, remittances, and services. The vibrant markets, festivals, and colorful houses showcase the lively spirit of the people. Despite limited natural resources, Cabo Verde has one of the most stable democracies in Africa and is known for its hospitality.",
  "domain": ".cv",
  "phoneCode": "+238",
  "flagUrl": "https://flagcdn.com/w320/cv.png",
  "facts": [
    "Cabo Verde is made up of 10 volcanic islands.",
    "It is known worldwide for morna music.",
    "The country has one of Africa’s most stable democracies."
  ],
  "population": 560000,
  "continent": "Africa",
  "id": "4wmcgbUsgR",
  "capital": "Praia"
}, {
  "name": "Cambodia",
  "info": "Cambodia is a Southeast Asian country bordered by Thailand, Laos, Vietnam, and the Gulf of Thailand. The Mekong River and Tonlé Sap Lake are vital to the country’s geography and agriculture. Cambodia is home to Angkor Wat, the world’s largest religious monument and a symbol of Khmer heritage. The culture is deeply influenced by Theravada Buddhism, which is practiced by the majority of the population. Traditional dance, silk weaving, and shadow puppetry are central to Cambodian arts. Despite a tragic history under the Khmer Rouge, Cambodia has rebuilt its cultural identity and continues to grow economically, largely through agriculture, textiles, and tourism. The cuisine is diverse, with rice and freshwater fish as staples. Phnom Penh, the capital, is a mix of colonial architecture, bustling markets, and Buddhist temples.",
  "domain": ".kh",
  "phoneCode": "+855",
  "flagUrl": "https://flagcdn.com/w320/kh.png",
  "facts": [
    "Angkor Wat is featured on the national flag.",
    "Over 90% of Cambodians practice Buddhism.",
    "The Tonlé Sap Lake changes direction of flow twice a year."
  ],
  "population": 16700000,
  "continent": "Asia",
  "id": "9ivcABDXmB",
  "capital": "Phnom Penh"
}, {
  "name": "Cameroon",
  "info": "Cameroon is located in Central Africa, bordered by Nigeria, Chad, the Central African Republic, Equatorial Guinea, Gabon, and the Republic of Congo. Its geography is diverse, with coastal plains, mountains, savannas, and rainforests. Mount Cameroon, an active volcano, is the highest peak in West Africa. Known as 'Africa in Miniature', Cameroon reflects nearly all of Africa’s climates and landscapes. The culture is equally diverse, with over 250 ethnic groups and rich traditions in music, dance, and art. Makossa and Bikutsi are popular music styles originating here. The country’s economy is based on agriculture, oil, and forestry. French and English are both official languages, a legacy of colonial history. Cuisine includes dishes like ndolé (vegetable stew) and grilled fish. Festivals and rituals, often tied to agriculture or spiritual practices, are important to community life.",
  "domain": ".cm",
  "phoneCode": "+237",
  "flagUrl": "https://flagcdn.com/w320/cm.png",
  "facts": [
    "Cameroon is called 'Africa in Miniature' for its diversity.",
    "Mount Cameroon is one of Africa’s largest volcanoes.",
    "It has over 250 ethnic groups."
  ],
  "population": 26500000,
  "continent": "Africa",
  "id": "yJoCp6GU65",
  "capital": "Yaoundé"
}, {
  "name": "Canada",
  "info": "Canada is the second-largest country in the world, stretching from the Atlantic Ocean to the Pacific and northward into the Arctic. Its geography is incredibly varied, with vast forests, prairies, mountains, and tundra. The country is known for its natural beauty, including the Rocky Mountains, Niagara Falls, and countless lakes. Canada’s culture reflects a blend of Indigenous heritage, French and British colonial influences, and multiculturalism from immigrants worldwide. The official languages are English and French, with Indigenous languages also recognized in many regions. Canada values diversity, tolerance, and inclusivity, which are reflected in its policies and society. It is also renowned for its high standard of living, education, and healthcare systems. Canadian identity is tied to outdoor activities such as hockey, skiing, and canoeing, as well as a rich tradition of arts, literature, and music.",
  "domain": ".ca",
  "phoneCode": "+1",
  "flagUrl": "https://flagcdn.com/w320/ca.png",
  "facts": [
    "Canada has the world’s longest coastline.",
    "It recognizes both English and French as official languages.",
    "Over 60% of the world’s lakes are in Canada."
  ],
  "population": 38000000,
  "continent": "North America",
  "id": "pA9xGoZ5u0",
  "capital": "Ottawa"
}, {
  "name": "Central African Republic",
  "info": "The Central African Republic (CAR) is a landlocked country in Central Africa, bordered by Chad, Sudan, South Sudan, the Democratic Republic of Congo, the Republic of Congo, and Cameroon. The landscape is dominated by savannas, with tropical forests in the south and dry Sahel zones in the north. The Ubangi River is a major waterway. The culture is diverse, with over 80 ethnic groups, each with its own traditions in music, dance, and storytelling. Despite poverty and political challenges, the people maintain strong community ties and cultural expression. Traditional music often incorporates drums, harps, and string instruments, with dances performed during social and spiritual ceremonies. Subsistence farming is the primary livelihood, with cassava, maize, and millet being staple foods. The CAR’s biodiversity includes elephants, gorillas, and rare bird species, particularly in Dzanga-Sangha National Park.",
  "domain": ".cf",
  "phoneCode": "+236",
  "flagUrl": "https://flagcdn.com/w320/cf.png",
  "facts": [
    "The CAR is home to Dzanga-Sangha, a UNESCO World Heritage site.",
    "It has over 80 different ethnic groups.",
    "Diamonds are a key natural resource."
  ],
  "population": 4900000,
  "continent": "Africa",
  "id": "4sai53RO22",
  "capital": "Bangui"
}, {
  "name": "Chad",
  "info": "Chad is a landlocked country in north-central Africa, bordered by Libya, Sudan, the Central African Republic, Cameroon, Nigeria, and Niger. Its geography includes the Sahara Desert in the north, arid Sahel zones, and fertile savannas in the south. Lake Chad, once one of Africa’s largest lakes, has significantly shrunk but remains crucial for local livelihoods. The culture reflects influences from over 200 ethnic groups, with Arabic and French as the official languages. Islam and Christianity are the major religions. Traditional music and dance are integral to ceremonies and storytelling. Agriculture and livestock are the main economic activities, with cotton being a major cash crop. Despite challenges such as desertification and poverty, Chad’s cultural diversity and resilience are remarkable. N'Djamena, the capital, is a lively center of trade and cultural exchange.",
  "domain": ".td",
  "phoneCode": "+235",
  "flagUrl": "https://flagcdn.com/w320/td.png",
  "facts": [
    "Chad is sometimes called 'The Babel Tower of the World' due to its 200+ ethnic groups.",
    "Lake Chad has shrunk dramatically over the last decades.",
    "The Zakouma National Park is home to elephants and lions."
  ],
  "population": 17000000,
  "continent": "Africa",
  "id": "qDvRo80ja2",
  "capital": "N'Djamena"
}, {
  "name": "Chile",
  "info": "Chile is a long, narrow country stretching along South America’s western edge, bordered by Peru, Bolivia, Argentina, and the Pacific Ocean. Its geography is extremely diverse, featuring the Atacama Desert in the north, fertile valleys in the center, and glaciers and fjords in the south. The Andes Mountains run along its eastern border. Chile’s culture combines Indigenous traditions, Spanish colonial heritage, and modern influences. Santiago, the capital, is a vibrant metropolis, while Valparaíso is renowned for its colorful houses and street art. Chilean identity is deeply tied to music, dance, and literature, with the cueca recognized as the national dance. The country is also known for producing world-class wines. Festivals, such as Fiestas Patrias in September, celebrate national pride. The cuisine includes empanadas, seafood, and asado barbecues. Chile’s stability and development make it one of the strongest economies in South America.",
  "domain": ".cl",
  "phoneCode": "+56",
  "flagUrl": "https://flagcdn.com/w320/cl.png",
  "facts": [
    "Chile has the world’s driest desert, the Atacama.",
    "It is one of the largest producers of copper.",
    "Easter Island, famous for its moai statues, belongs to Chile."
  ],
  "population": 19100000,
  "continent": "South America",
  "id": "feFAlrNSPb",
  "capital": "Santiago"
}, {
  "name": "China",
  "info": "China, located in East Asia, is the world’s most populous country and the fourth largest by area. It has a diverse geography that includes deserts, mountains, plateaus, fertile river valleys, and extensive coastlines. Major rivers such as the Yangtze and Yellow River have supported ancient civilizations for thousands of years. Chinese culture is one of the world’s oldest, with significant contributions in philosophy, art, science, and technology. Confucianism, Taoism, and Buddhism have deeply influenced society. Today, China blends modern development with ancient traditions, visible in cities like Beijing, Shanghai, and Xi’an. The Great Wall, Forbidden City, and Terracotta Army are iconic cultural landmarks. Chinese cuisine varies widely by region, from spicy Sichuan dishes to Cantonese dim sum. Calligraphy, martial arts, and traditional festivals like Lunar New Year remain important cultural elements. China’s rapid economic growth has made it a major global power.",
  "domain": ".cn",
  "phoneCode": "+86",
  "flagUrl": "https://flagcdn.com/w320/cn.png",
  "facts": [
    "China is the world’s most populous country.",
    "The Great Wall of China is over 21,000 km long.",
    "Chinese culture dates back more than 5,000 years."
  ],
  "population": 1400000000,
  "continent": "Asia",
  "id": "7LmlJ1GEnz",
  "capital": "Beijing"
}, {
  "name": "Colombia",
  "info": "Colombia is a country in northern South America, bordered by Venezuela, Brazil, Peru, Ecuador, Panama, the Pacific Ocean, and the Caribbean Sea. Its geography is diverse, including the Andes Mountains, Amazon rainforest, Caribbean beaches, and coffee-growing highlands. Colombia is famous for its vibrant culture, where music and dance play central roles, particularly cumbia and salsa. The country has a strong literary and artistic heritage, with Gabriel García Márquez, a Nobel laureate, being one of its most renowned authors. Colombian cuisine features dishes such as arepas, bandeja paisa, and tropical fruits. Bogotá, the capital, and Medellín are cultural and innovation hubs. Festivals like the Barranquilla Carnival highlight the country’s lively spirit. Despite challenges in the past, Colombia is recognized today for its biodiversity, rich traditions, and growing tourism industry.",
  "domain": ".co",
  "phoneCode": "+57",
  "flagUrl": "https://flagcdn.com/w320/co.png",
  "facts": [
    "Colombia is the world’s second-most biodiverse country.",
    "It is famous for high-quality coffee.",
    "The Barranquilla Carnival is one of the largest in the world."
  ],
  "population": 50800000,
  "continent": "South America",
  "id": "BpXHyHQ3af",
  "capital": "Bogotá"
}, {
  "name": "Comoros",
  "info": "Comoros is a volcanic archipelago in the Indian Ocean, located between Madagascar and Mozambique. The islands are lush and tropical, with sandy beaches, mangroves, and volcanic peaks such as Mount Karthala. Its culture blends African, Arab, and French influences, with Islam playing a central role in daily life. Traditional dances, Swahili-influenced music, and folk tales are part of its cultural identity. Agriculture, particularly vanilla, cloves, and ylang-ylang, is central to the economy. The islands’ diverse cuisine combines seafood, coconut, and spices, reflecting its multicultural heritage.",
  "domain": ".km",
  "phoneCode": "+269",
  "flagUrl": "https://flagcdn.com/w320/km.png",
  "facts": [
    "Comoros is one of the world's largest producers of ylang-ylang.",
    "It is among the smallest African countries by land area.",
    "Mount Karthala is an active volcano."
  ],
  "population": 870000,
  "continent": "Africa",
  "id": "U1vK6a56i2",
  "capital": "Moroni"
}, {
  "name": "Congo, Democratic Republic of the",
  "info": "The Democratic Republic of the Congo (DRC) is the second-largest country in Africa, located in Central Africa. It has vast rainforests, the Congo River, and immense biodiversity, making it one of the most resource-rich nations in the world. Despite abundant natural wealth, including minerals, the DRC has faced long-standing political and social challenges. Its culture is rich with music, including Congolese rumba and soukous, which are internationally popular. The people are ethnically diverse, with hundreds of languages spoken, though French is the official language. Kinshasa, the capital, is a hub for African arts and culture.",
  "domain": ".cd",
  "phoneCode": "+243",
  "flagUrl": "https://flagcdn.com/w320/cd.png",
  "facts": [
    "The Congo River is the deepest river in the world.",
    "The DRC is home to the endangered bonobo ape.",
    "Kinshasa is one of the largest cities in Africa."
  ],
  "population": 89560000,
  "continent": "Africa",
  "id": "apru1FNcM9",
  "capital": "Kinshasa"
}, {
  "name": "Congo, Republic of the",
  "info": "The Republic of the Congo is located in Central Africa, bordered by Gabon, Cameroon, the Central African Republic, the Democratic Republic of Congo, and the Atlantic Ocean. Its terrain includes coastal plains, forests, and the basin of the Congo River. The economy is heavily reliant on oil, though agriculture and forestry also play roles. Congolese culture reflects both traditional customs and French colonial influence. Music and dance are vibrant, with genres like soukous being popular. Brazzaville, the capital, is known for its cultural life and historical significance.",
  "domain": ".cg",
  "phoneCode": "+242",
  "flagUrl": "https://flagcdn.com/w320/cg.png",
  "facts": [
    "Brazzaville is located directly across the river from Kinshasa, DRC.",
    "Forests cover about two-thirds of the Republic of Congo.",
    "It is one of Africa's top oil producers."
  ],
  "population": 5518000,
  "continent": "Africa",
  "id": "5Sj3X8I3sg",
  "capital": "Brazzaville"
}, {
  "name": "Costa Rica",
  "info": "Costa Rica is a Central American country bordered by Nicaragua, Panama, the Pacific Ocean, and the Caribbean Sea. Known for its biodiversity, it is home to rainforests, volcanoes, and pristine beaches. The country is a leader in eco-tourism and renewable energy, with protected national parks covering a quarter of its land. Its culture blends Spanish influences with indigenous traditions, and 'Pura Vida' (pure life) is a national motto expressing a laid-back lifestyle. The cuisine features rice, beans, and fresh tropical fruits. Costa Rica has no standing army, focusing instead on education and healthcare.",
  "domain": ".cr",
  "phoneCode": "+506",
  "flagUrl": "https://flagcdn.com/w320/cr.png",
  "facts": [
    "Costa Rica abolished its army in 1949.",
    "It has over 5% of the world’s biodiversity.",
    "Renewable energy powers almost all of the country."
  ],
  "population": 5094000,
  "continent": "North America",
  "id": "KnPRFoZvGU",
  "capital": "San José"
}, {
  "name": "Croatia",
  "info": "Croatia is a European country located on the Adriatic Sea, bordered by Slovenia, Hungary, Serbia, Bosnia and Herzegovina, and Montenegro. Its coastline is famous for thousands of islands, medieval towns, and crystal-clear waters. Inland regions include mountains, rivers, and fertile plains. Croatian culture reflects Slavic, Roman, and Venetian influences, visible in architecture, language, and traditions. Dubrovnik and Split are major cultural centers, attracting tourists worldwide. Croatia is known for its cuisine that combines Mediterranean and Central European flavors. Traditional music, folk costumes, and dances remain an integral part of cultural life.",
  "domain": ".hr",
  "phoneCode": "+385",
  "flagUrl": "https://flagcdn.com/w320/hr.png",
  "facts": [
    "Dubrovnik is known as the 'Pearl of the Adriatic.'",
    "The necktie (cravat) originated in Croatia.",
    "Croatia has over 1,000 islands along its coast."
  ],
  "population": 4048000,
  "continent": "Europe",
  "id": "z6QF1xGYO5",
  "capital": "Zagreb"
}, {
  "name": "Cuba",
  "info": "Cuba is the largest island in the Caribbean, located south of Florida and the Bahamas. It has fertile plains, mountains, and beautiful coastlines with white-sand beaches. The culture is a mix of Spanish, African, and Caribbean influences, evident in its music, dance, and traditions. Havana, the capital, is famous for its colonial architecture, classic cars, and vibrant nightlife. Cuban music genres like salsa, son, and mambo are known worldwide. Despite economic challenges, Cuba maintains a strong focus on healthcare and education. Cuban cuisine blends Spanish and African elements, with dishes like rice and beans as staples.",
  "domain": ".cu",
  "phoneCode": "+53",
  "flagUrl": "https://flagcdn.com/w320/cu.png",
  "facts": [
    "Cuba has one of the highest literacy rates in the world.",
    "Classic American cars from the 1950s are still common in Cuba.",
    "It is the birthplace of salsa music."
  ],
  "population": 11330000,
  "continent": "North America",
  "id": "9rzP3rzkzq",
  "capital": "Havana"
}, {
  "name": "Cyprus",
  "info": "Cyprus is an island nation in the eastern Mediterranean, south of Turkey. It has a varied landscape, with mountains, forests, and beautiful beaches. The island is historically significant, influenced by Greek, Roman, Byzantine, and Ottoman civilizations. Today, it is divided into the Republic of Cyprus and the Turkish-controlled north. The culture reflects both Greek and Middle Eastern traditions, with rich folklore, music, and cuisine. Halloumi cheese is a well-known specialty. Cyprus has a Mediterranean climate, making it a popular tourist destination for sun, sea, and historical sites.",
  "domain": ".cy",
  "phoneCode": "+357",
  "flagUrl": "https://flagcdn.com/w320/cy.png",
  "facts": [
    "Cyprus is one of the oldest wine-producing regions in the world.",
    "Halloumi cheese originated in Cyprus.",
    "The island has been divided since 1974."
  ],
  "population": 1207000,
  "continent": "Europe",
  "id": "8Q1PUgAQBD",
  "capital": "Nicosia"
}, {
  "name": "Czechia (Czech Republic)",
  "info": "Czechia, also known as the Czech Republic, is a landlocked country in Central Europe bordered by Germany, Austria, Slovakia, and Poland. Its geography includes rolling hills, rivers, and historic cities. Prague, the capital, is famous for its medieval architecture, Charles Bridge, and cultural vibrancy. Czechia has a rich history, being part of the Austro-Hungarian Empire and later Czechoslovakia. The culture emphasizes literature, music, and brewing traditions, as Czech beer is world-renowned. Traditional cuisine features dishes like dumplings, roasted meats, and hearty soups. Folk traditions remain strong in rural areas.",
  "domain": ".cz",
  "phoneCode": "+420",
  "flagUrl": "https://flagcdn.com/w320/cz.png",
  "facts": [
    "Czechia is home to the largest ancient castle complex in the world (Prague Castle).",
    "It has one of the highest beer consumptions per capita globally.",
    "The Czech language belongs to the Slavic family."
  ],
  "population": 10700000,
  "continent": "Europe",
  "id": "yhnqJdtPA4",
  "capital": "Prague"
}, {
  "name": "Denmark",
  "info": "Denmark is a Scandinavian country in Northern Europe, consisting of the Jutland Peninsula and many islands, bordered by Germany and surrounded by the North and Baltic Seas. Its geography includes flat farmlands, sandy coasts, and islands like Zealand and Funen. Danish culture emphasizes design, architecture, and the concept of 'hygge'—a sense of coziness and well-being. Copenhagen, the capital, is a hub for culture, cycling, and gastronomy. Denmark has a strong welfare state, providing high-quality healthcare and education. Folk traditions, Viking heritage, and modern innovations coexist in Danish life.",
  "domain": ".dk",
  "phoneCode": "+45",
  "flagUrl": "https://flagcdn.com/w320/dk.png",
  "facts": [
    "Denmark is consistently ranked as one of the happiest countries in the world.",
    "The Danish flag (Dannebrog) is the oldest national flag still in use.",
    "Copenhagen is famous for cycling culture."
  ],
  "population": 5831000,
  "continent": "Europe",
  "id": "G0nt8nkVuL",
  "capital": "Copenhagen"
}, {
  "name": "Djibouti",
  "info": "Djibouti is a small country in the Horn of Africa, bordered by Eritrea, Ethiopia, Somalia, and the Red Sea. It has arid landscapes, salt lakes like Lake Assal, and volcanic formations. The country’s location makes it strategically important as a maritime hub. Its culture is influenced by Somali, Afar, Arab, and French heritage. Islam is the dominant religion, and French and Arabic are official languages. Djibouti City, the capital, is a busy port. Traditional music, storytelling, and dances are important aspects of cultural life.",
  "domain": ".dj",
  "phoneCode": "+253",
  "flagUrl": "https://flagcdn.com/w320/dj.png",
  "facts": [
    "Lake Assal is one of the saltiest bodies of water on Earth.",
    "Djibouti hosts military bases from several countries due to its strategic location.",
    "It has one of the hottest climates in the world."
  ],
  "population": 988000,
  "continent": "Africa",
  "id": "FCrN1VhpXV",
  "capital": "Djibouti"
}, {
  "name": "Dominica",
  "info": "Dominica is a small island nation in the Caribbean, located between Guadeloupe and Martinique. Known as the 'Nature Island,' it has lush rainforests, waterfalls, hot springs, and volcanic peaks, including Morne Trois Pitons. Dominica’s culture blends African, French, and Carib indigenous influences. Traditional music like cadence and creole cuisine are central to its identity. The island is less touristy than its neighbors, offering eco-tourism and cultural authenticity. Agriculture, particularly bananas, also plays a major role in the economy.",
  "domain": ".dm",
  "phoneCode": "+1-767",
  "flagUrl": "https://flagcdn.com/w320/dm.png",
  "facts": [
    "Dominica has the world’s second-largest boiling lake.",
    "It is one of the youngest islands in the Lesser Antilles, still volcanically active.",
    "It is nicknamed the 'Nature Island of the Caribbean.'"
  ],
  "population": 72000,
  "continent": "North America",
  "id": "s93FJTeh60",
  "capital": "Roseau"
}, {
  "name": "Dominican Republic",
  "info": "The Dominican Republic is located on the island of Hispaniola in the Caribbean, sharing the island with Haiti. It has diverse geography including beaches, mountains, and fertile valleys. Its culture blends Spanish, African, and indigenous Taino influences, most visible in music, dance, and festivals. Merengue and bachata, both born in the Dominican Republic, are internationally recognized music genres. The cuisine features rice, beans, plantains, and meat dishes. Santo Domingo, the capital, is one of the oldest European settlements in the Americas. Tourism is a key industry, alongside agriculture.",
  "domain": ".do",
  "phoneCode": "+1-809",
  "flagUrl": "https://flagcdn.com/w320/do.png",
  "facts": [
    "The Dominican Republic is the most visited tourist destination in the Caribbean.",
    "It is the birthplace of merengue and bachata music.",
    "Santo Domingo is the oldest continuously inhabited city in the Americas."
  ],
  "population": 10850000,
  "continent": "North America",
  "id": "xaL2NGviN0",
  "capital": "Santo Domingo"
}, {
  "name": "Ecuador",
  "info": "Ecuador is a country in South America, located along the Pacific coast and bordered by Colombia and Peru. It is geographically diverse, with the Amazon rainforest, the Andes Mountains, and the Galápagos Islands. Quito, the capital, is known for its colonial architecture, while Guayaquil is the economic hub. Ecuador’s culture is shaped by indigenous, Spanish, and mestizo traditions. Traditional crafts, music, and festivals remain central to daily life. The country’s cuisine includes dishes like ceviche, roasted guinea pig, and plantain-based foods. Ecuador is a leader in environmental conservation, especially in the Galápagos.",
  "domain": ".ec",
  "phoneCode": "+593",
  "flagUrl": "https://flagcdn.com/w320/ec.png",
  "facts": [
    "The equator runs through Ecuador, giving the country its name.",
    "The Galápagos Islands are a UNESCO World Heritage Site.",
    "Quito is the highest official capital city in the world."
  ],
  "population": 17640000,
  "continent": "South America",
  "id": "NPxsqo1CUE",
  "capital": "Quito"
}, {
  "name": "Egypt",
  "info": "Egypt is a transcontinental country in North Africa, with the Sinai Peninsula extending into Asia. It is one of the world’s oldest civilizations, famous for its ancient monuments like the Pyramids of Giza, the Sphinx, and the temples of Luxor. The Nile River, the world’s longest river, flows through Egypt, providing fertile land in an otherwise desert landscape. Modern Egypt blends its ancient heritage with Arabic and Islamic culture. Cairo, the capital, is a bustling metropolis. Traditional Egyptian music, art, and cuisine remain deeply rooted in society. Egypt is also a major cultural and political hub in the Arab world.",
  "domain": ".eg",
  "phoneCode": "+20",
  "flagUrl": "https://flagcdn.com/w320/eg.png",
  "facts": [
    "Egypt is home to one of the Seven Wonders of the Ancient World—the Great Pyramid of Giza.",
    "The Nile River is the lifeline of Egypt.",
    "It has one of the longest continuous histories of any country."
  ],
  "population": 102300000,
  "continent": "Africa",
  "id": "SD9kigpF2I",
  "capital": "Cairo"
}, {
  "name": "El Salvador",
  "info": "El Salvador is the smallest country in Central America, bordered by Honduras, Guatemala, and the Pacific Ocean. Despite its size, it has varied geography, including volcanoes, mountains, and coastal plains. The culture blends indigenous Pipil traditions with Spanish colonial heritage. Festivals, music, and traditional crafts play important roles in society. Pupusas, thick corn tortillas stuffed with beans, cheese, or meat, are the national dish. San Salvador, the capital, is a modern city with a vibrant cultural scene. Agriculture, especially coffee, remains important, though remittances from abroad are also significant to the economy.",
  "domain": ".sv",
  "phoneCode": "+503",
  "flagUrl": "https://flagcdn.com/w320/sv.png",
  "facts": [
    "El Salvador is known as the 'Land of Volcanoes.'",
    "Pupusas are the national dish.",
    "It is the only Central American country without a Caribbean coastline."
  ],
  "population": 6486000,
  "continent": "North America",
  "id": "Z0310kdAqa",
  "capital": "San Salvador"
}, {
  "name": "Equatorial Guinea",
  "info": "Equatorial Guinea is a small country on the west coast of Central Africa, consisting of a mainland region (Río Muni) and several islands, including Bioko. It is unique as the only African country where Spanish is an official language. The terrain includes tropical forests, volcanic mountains, and coastal plains. The culture blends Spanish, Portuguese, and indigenous influences. Malabo, the capital, is located on Bioko Island. Oil production is central to the economy, though inequality remains a challenge. Traditional music, dance, and rituals are deeply tied to ethnic groups such as the Fang and Bubi.",
  "domain": ".gq",
  "phoneCode": "+240",
  "flagUrl": "https://flagcdn.com/w320/gq.png",
  "facts": [
    "Spanish is an official language, a rarity in Africa.",
    "Equatorial Guinea is one of the smallest countries in Africa.",
    "It relies heavily on oil exports."
  ],
  "population": 1403000,
  "continent": "Africa",
  "id": "Xq0P9XZbjJ",
  "capital": "Malabo"
}, {
  "name": "Eritrea",
  "info": "Eritrea is located in the Horn of Africa, bordered by Sudan, Ethiopia, Djibouti, and the Red Sea. Its geography includes mountains, coastal plains, and deserts. The country has a mix of cultural influences from its ethnic groups, including Tigrinya, Tigre, and Afar. Traditional music, dance, and colorful clothing are important aspects of daily life. Asmara, the capital, is known for its Italian colonial architecture and Art Deco buildings. Eritrea’s history includes periods of colonization and conflict, but it has maintained a strong cultural identity. Its cuisine features spicy stews and injera, similar to Ethiopian food.",
  "domain": ".er",
  "phoneCode": "+291",
  "flagUrl": "https://flagcdn.com/w320/er.png",
  "facts": [
    "Asmara is a UNESCO World Heritage Site for its modernist architecture.",
    "Eritrea has nine recognized ethnic groups.",
    "The Red Sea coastline is over 1,000 km long."
  ],
  "population": 3546000,
  "continent": "Africa",
  "id": "zzdVLbKDZM",
  "capital": "Asmara"
}, {
  "name": "Estonia",
  "info": "Estonia is a Northern European country located on the eastern coast of the Baltic Sea, sharing borders with Latvia and Russia. It is known for its flat terrain, numerous lakes, and extensive forests, which cover nearly half of the country. Estonia has a strong maritime identity, with over 2,000 islands. The capital, Tallinn, is famous for its well-preserved medieval Old Town, a UNESCO World Heritage Site. Culturally, Estonia blends Nordic and Baltic traditions, influenced by German, Swedish, and Russian heritage. It is also one of the world’s most digitally advanced nations, pioneering e-governance and online services. Folklore, song festivals, and traditional handicrafts remain central to Estonian identity, while modern culture emphasizes technology and innovation. Estonian cuisine often features rye bread, fish, and dairy products, reflecting its northern climate. The people are proud of their language, Estonian, which belongs to the Finno-Ugric family and is closely related to Finnish.",
  "domain": ".ee",
  "phoneCode": "+372",
  "flagUrl": "https://flagcdn.com/w320/ee.png",
  "facts": [
    "Estonia is one of the most digitally advanced countries in the world.",
    "Tallinn’s Old Town is a UNESCO World Heritage Site.",
    "Nearly half of Estonia is covered by forest."
  ],
  "population": 1330000,
  "continent": "Europe",
  "id": "uFsNDZbDK6",
  "capital": "Tallinn"
}, {
  "name": "Eswatini",
  "info": "Eswatini, formerly known as Swaziland, is a small landlocked country in Southern Africa, bordered by South Africa and Mozambique. Despite its size, it is rich in culture and natural beauty. The landscape includes mountains, savannas, and lush forests. The country has a dual monarchy system, blending traditional and modern governance under King Mswati III. Eswatini is deeply rooted in cultural traditions, with vibrant ceremonies like the Umhlanga (Reed Dance) and Incwala (Kingship Ceremony) attracting global attention. The Swazi people maintain a strong connection to their heritage through dance, music, and crafts. Wildlife reserves such as Hlane Royal National Park are home to elephants, rhinos, and lions, making the country a safari destination. Eswatini’s economy is based on agriculture, textiles, and tourism. Traditional Swazi cuisine often includes maize, sorghum, and goat meat. The country is admired for its cultural richness, warm hospitality, and scenic landscapes.",
  "domain": ".sz",
  "phoneCode": "+268",
  "flagUrl": "https://flagcdn.com/w320/sz.png",
  "facts": [
    "Eswatini is one of the world’s last absolute monarchies.",
    "The Umhlanga (Reed Dance) is a famous cultural festival.",
    "It is Africa’s smallest country outside island nations."
  ],
  "population": 1160000,
  "continent": "Africa",
  "id": "aHIBCvoI7I",
  "capital": "Mbabane"
}, {
  "name": "Ethiopia",
  "info": "Ethiopia, located in the Horn of Africa, is a landlocked country bordered by Eritrea, Djibouti, Somalia, Kenya, South Sudan, and Sudan. It is known for its diverse landscapes, from the highlands of the Ethiopian Plateau to the arid Danakil Depression, one of the hottest places on Earth. Ethiopia has a rich cultural heritage as one of the world’s oldest nations, with human history tracing back millions of years. It is the only African country never to be fully colonized, maintaining a strong sense of independence. The country is home to diverse ethnic groups, languages, and traditions, with Amharic serving as the official language. Christianity and Islam are the dominant religions, with the Ethiopian Orthodox Church playing a central role in cultural life. Ethiopia is also famous for its unique cuisine, particularly injera with spicy stews, and for being the birthplace of coffee. Festivals like Timkat and Meskel showcase its vibrant traditions.",
  "domain": ".et",
  "phoneCode": "+251",
  "flagUrl": "https://flagcdn.com/w320/et.png",
  "facts": [
    "Ethiopia is the only African country never fully colonized.",
    "It is considered the birthplace of coffee.",
    "The Great Rift Valley runs through Ethiopia."
  ],
  "population": 115000000,
  "continent": "Africa",
  "id": "F0ubkyA7Iz",
  "capital": "Addis Ababa"
}, {
  "name": "Fiji",
  "info": "Fiji is an island country in the South Pacific Ocean, consisting of over 330 islands, of which around 100 are permanently inhabited. It is renowned for its stunning beaches, coral reefs, and lush tropical landscapes. Fiji’s geography includes volcanic mountains, rainforests, and turquoise lagoons, making it a popular tourist destination. The culture of Fiji is a blend of Indigenous Fijian traditions, Indian influences, and colonial British heritage. The native iTaukei people have strong communal traditions, with ceremonies like the kava ritual symbolizing hospitality and unity. Fijian music, dance, and crafts are integral to cultural life. English, Fijian, and Hindi are official languages, reflecting its multicultural population. Rugby is a national passion, with Fiji being a global powerhouse in rugby sevens. The cuisine often features fresh seafood, tropical fruits, and root crops like taro and cassava. Fiji is admired worldwide for its natural beauty, cultural warmth, and welcoming spirit.",
  "domain": ".fj",
  "phoneCode": "+679",
  "flagUrl": "https://flagcdn.com/w320/fj.png",
  "facts": [
    "Fiji has over 330 islands, with about 100 permanently inhabited.",
    "Kava ceremonies are a central part of Fijian culture.",
    "Fiji is world-famous for rugby sevens."
  ],
  "population": 896000,
  "continent": "Oceania",
  "id": "3x1HKphTMI",
  "capital": "Suva"
}, {
  "name": "Finland",
  "info": "Finland is a Nordic country in Northern Europe, bordered by Sweden, Norway, and Russia, with a long coastline along the Baltic Sea. It is known for its thousands of lakes and islands, vast forests, and northern wilderness, including Lapland, where the Northern Lights can be seen. Finland is often ranked among the world’s happiest countries due to its high quality of life, education system, and social equality. Culturally, Finland has strong traditions in music, design, and literature, with influences from both Western Europe and its Finno-Ugric roots. Sauna culture is deeply ingrained in Finnish life, with almost every household having access to one. Finland is also famous for its contributions to technology, being the birthplace of Nokia. Traditional Finnish cuisine features rye bread, fish, and hearty stews. The Finnish language, related to Estonian and distantly to Hungarian, is central to national identity.",
  "domain": ".fi",
  "phoneCode": "+358",
  "flagUrl": "https://flagcdn.com/w320/fi.png",
  "facts": [
    "Finland has around 188,000 lakes.",
    "It is consistently ranked the happiest country in the world.",
    "Sauna is an essential part of Finnish culture."
  ],
  "population": 5530000,
  "continent": "Europe",
  "id": "sj3fiDrVSI",
  "capital": "Helsinki"
}, {
  "name": "France",
  "info": "France, located in Western Europe, is one of the world’s most influential nations in terms of culture, politics, and history. It shares borders with Belgium, Luxembourg, Germany, Switzerland, Italy, Spain, and Andorra, with coastlines along the Atlantic Ocean and Mediterranean Sea. France’s geography is diverse, featuring the Alps, Pyrenees, rolling countryside, and river valleys. The capital, Paris, is renowned as a global center of art, fashion, and cuisine. French culture emphasizes philosophy, literature, fine arts, and gastronomy, with traditions like café culture and wine-making deeply embedded in daily life. France has played a pivotal role in shaping European history, from the Enlightenment to the French Revolution. The French language and culinary traditions are celebrated worldwide. Regional diversity is strong, with Brittany, Provence, and Alsace each offering unique heritage. Its cuisine is globally influential, from bread and cheese to fine wines and haute cuisine.",
  "domain": ".fr",
  "phoneCode": "+33",
  "flagUrl": "https://flagcdn.com/w320/fr.png",
  "facts": [
    "France is the most visited country in the world.",
    "The Eiffel Tower is one of the most recognizable landmarks globally.",
    "French cuisine and wine are UNESCO-recognized cultural treasures."
  ],
  "population": 67000000,
  "continent": "Europe",
  "id": "XpqEsBDous",
  "capital": "Paris"
}, {
  "name": "Gabon",
  "info": "Gabon is located on the west coast of Central Africa, bordered by Equatorial Guinea, Cameroon, the Republic of the Congo, and the Atlantic Ocean. It is known for its lush rainforests, national parks, and diverse wildlife, including gorillas, elephants, and leopards. Around 80% of Gabon is covered by forest, making it one of the most ecologically rich countries in Africa. The capital, Libreville, is situated along the coast and reflects both modern urban life and colonial French heritage. Gabon’s culture is influenced by Bantu traditions, with music, dance, and mask rituals playing a key role. The official language is French, but numerous indigenous languages are spoken. Gabon is also a major oil producer, though it has worked to preserve its natural resources through eco-tourism and conservation efforts. Gabonese cuisine often includes cassava, plantains, and fish. Its blend of biodiversity and cultural traditions makes it a fascinating African nation.",
  "domain": ".ga",
  "phoneCode": "+241",
  "flagUrl": "https://flagcdn.com/w320/ga.png",
  "facts": [
    "Over 80% of Gabon is covered by rainforest.",
    "It is one of Africa’s richest countries in terms of biodiversity.",
    "French is the official language."
  ],
  "population": 2200000,
  "continent": "Africa",
  "id": "SW1D64szXR",
  "capital": "Libreville"
}, {
  "name": "Gambia",
  "info": "The Gambia is the smallest country on mainland Africa, located in West Africa and surrounded almost entirely by Senegal except for its Atlantic coastline. The country follows the Gambia River inland, giving it a narrow shape. Its geography consists of fertile floodplains, savannas, and mangrove swamps. The Gambia has a rich cultural heritage, with music and oral storytelling being vital aspects of society. Traditional kora music played with a 21-string harp-lute is world-famous. The official language is English, reflecting its colonial history, but numerous indigenous languages are spoken. Islam is the predominant religion, shaping much of cultural and social life. The capital, Banjul, and nearby Serekunda are cultural hubs. Agriculture, fishing, and tourism form the backbone of the economy. Gambian cuisine features rice, fish, and peanut-based stews. Despite its small size, The Gambia is admired for its hospitality and vibrant traditions.",
  "domain": ".gm",
  "phoneCode": "+220",
  "flagUrl": "https://flagcdn.com/w320/gm.png",
  "facts": [
    "The Gambia is the smallest country on mainland Africa.",
    "It is centered around the Gambia River.",
    "Kora music, using a 21-string instrument, is a cultural treasure."
  ],
  "population": 2400000,
  "continent": "Africa",
  "id": "hYzfkSzgP2",
  "capital": "Banjul"
}, {
  "name": "Georgia",
  "info": "Georgia is a country located at the crossroads of Eastern Europe and Western Asia, bordered by Russia, Turkey, Armenia, and Azerbaijan, with a coastline along the Black Sea. Its landscape ranges from the Caucasus Mountains to fertile valleys and wine-producing regions. Georgia is often called the birthplace of wine, with a tradition dating back over 8,000 years. The capital, Tbilisi, is known for its diverse architecture, historic churches, and vibrant arts scene. Georgian culture blends European and Asian influences, with its own unique alphabet and language. The Georgian Orthodox Church plays a central role in cultural identity. Music, polyphonic singing, and folk dances are integral traditions. Georgian cuisine is globally celebrated, with dishes like khachapuri (cheese-filled bread) and khinkali (dumplings). The country’s history includes ancient kingdoms, Soviet rule, and a strong modern national identity. Its hospitality and scenic beauty make it a cultural and natural gem of the Caucasus.",
  "domain": ".ge",
  "phoneCode": "+995",
  "flagUrl": "https://flagcdn.com/w320/ge.png",
  "facts": [
    "Georgia is considered the birthplace of wine.",
    "It has its own unique alphabet, unrelated to most others.",
    "The Caucasus Mountains dominate its landscape."
  ],
  "population": 3700000,
  "continent": "Asia",
  "id": "QzZLpyAC5x",
  "capital": "Tbilisi"
}, {
  "name": "Germany",
  "info": "Germany is a Central European country bordered by nine nations, including France, Poland, and Austria, with coastlines along the North and Baltic Seas. It is known for its varied landscapes, from the Bavarian Alps to the Rhine River valleys and dense forests. Germany is one of the world’s largest economies and a cultural powerhouse. Berlin, its capital, is a hub for history, art, and innovation. German culture is rich in philosophy, literature, classical music, and science, having produced figures like Goethe, Beethoven, and Einstein. Festivals such as Oktoberfest and Christmas markets reflect deep traditions. Germany’s cuisine includes bread, sausages, and beer, with regional variations. It is also a leader in engineering, technology, and renewable energy. The German language unites its diverse regions, though strong local identities remain. With a blend of tradition and modernity, Germany is a cornerstone of European culture and progress.",
  "domain": ".de",
  "phoneCode": "+49",
  "flagUrl": "https://flagcdn.com/w320/de.png",
  "facts": [
    "Germany is the most populous country in the European Union.",
    "It is home to the famous Oktoberfest in Munich.",
    "Germany is a global leader in engineering and renewable energy."
  ],
  "population": 83000000,
  "continent": "Europe",
  "id": "UZrCzUbDci",
  "capital": "Berlin"
}, {
  "name": "Ghana",
  "info": "Ghana, located along the Gulf of Guinea and the Atlantic Ocean in West Africa, is known for its diverse landscapes, vibrant culture, and historical significance. The country features lush rainforests, rolling savannas, and a coastline dotted with beautiful beaches. It is also home to Lake Volta, one of the largest man-made lakes in the world. Ghana’s culture is a blend of traditional customs and modern influences, with music and dance playing a central role—especially highlife and hiplife genres. The Ashanti Kingdom remains a symbol of cultural pride, with rich traditions of crafts, festivals, and kente cloth weaving. Ghana is also historically important as a center for the transatlantic slave trade, with many forts and castles along the coast now recognized as UNESCO World Heritage sites. Today, Ghana is considered one of Africa’s more stable democracies, attracting visitors with its warmth, colorful festivals, and strong sense of community.",
  "domain": ".gh",
  "phoneCode": "+233",
  "flagUrl": "https://flagcdn.com/w320/gh.png",
  "facts": [
    "Ghana was the first sub-Saharan African country to gain independence in 1957.",
    "Kente cloth from Ghana is world-renowned.",
    "Lake Volta is one of the largest artificial lakes in the world."
  ],
  "population": 31000000,
  "continent": "Africa",
  "id": "iMbeTsGWGL",
  "capital": "Accra"
}, {
  "name": "Greece",
  "info": "Greece, situated in southeastern Europe, is celebrated for its rich history, breathtaking landscapes, and deep cultural heritage. Known as the cradle of Western civilization, Greece is the birthplace of democracy, philosophy, and the Olympic Games. Its geography is defined by thousands of islands scattered across the Aegean and Ionian Seas, alongside mountainous mainland regions. The country enjoys a Mediterranean climate, with sunny summers that attract millions of tourists each year. Greek culture emphasizes family, tradition, and hospitality, and its cuisine—featuring olives, feta cheese, seafood, and fresh vegetables—is beloved worldwide. Ancient monuments such as the Parthenon in Athens and the ruins of Delphi reflect Greece’s classical past, while Byzantine churches and Venetian fortresses reveal layers of history. Today, Greece is a dynamic mix of old and new, where modern life coexists with timeless traditions like village festivals, folk dances, and Orthodox Christianity.",
  "domain": ".gr",
  "phoneCode": "+30",
  "flagUrl": "https://flagcdn.com/w320/gr.png",
  "facts": [
    "Greece has more than 6,000 islands, though only about 200 are inhabited.",
    "The Olympic Games originated in ancient Olympia in 776 BC.",
    "Greek is one of the oldest recorded languages still in use."
  ],
  "population": 10700000,
  "continent": "Europe",
  "id": "g9efBr21S1",
  "capital": "Athens"
}, {
  "name": "Grenada",
  "info": "Grenada, often called the 'Spice Isle,' is a small island nation in the Caribbean renowned for its nutmeg, cinnamon, and clove production. Its lush volcanic landscapes feature rainforests, waterfalls, and beautiful white-sand beaches, making it a popular destination for ecotourism and relaxation. Grenada’s culture is a blend of African, French, and British influences, reflected in its Creole cuisine, calypso and soca music, and colorful festivals like Carnival. St. George’s, the capital, is considered one of the most picturesque harbor towns in the Caribbean, with its colonial architecture and vibrant markets. Grenadians are known for their warmth and hospitality, often welcoming visitors with open arms. The island also offers excellent diving opportunities, with thriving coral reefs and shipwrecks. Despite being small, Grenada preserves a strong identity rooted in community, cultural pride, and the natural abundance of its tropical environment.",
  "domain": ".gd",
  "phoneCode": "+1-473",
  "flagUrl": "https://flagcdn.com/w320/gd.png",
  "facts": [
    "Grenada is the world’s second-largest producer of nutmeg.",
    "Its capital, St. George’s, is often ranked among the most beautiful ports in the Caribbean.",
    "Grenada is home to the world’s first underwater sculpture park."
  ],
  "population": 112000,
  "continent": "North America",
  "id": "NXKaLn2SRa",
  "capital": "St. George's"
}, {
  "name": "Guatemala",
  "info": "Guatemala, located in Central America, is known for its stunning landscapes, Mayan heritage, and vibrant culture. The country’s geography is diverse, with volcanoes, highlands, rainforests, and scenic lakes, including the famous Lake Atitlán. Guatemala is considered the heart of the ancient Mayan civilization, and ruins like Tikal and El Mirador are major archaeological treasures. Culturally, Guatemala is rich with traditions, particularly among its large Indigenous population, who maintain distinct languages, dress, and customs. The colorful handwoven textiles, markets, and festivals showcase this heritage vividly. The Day of the Dead and Semana Santa (Holy Week) are celebrated with elaborate rituals and decorations. Guatemalan cuisine features corn, beans, tamales, and coffee, which is among the finest in the world. Despite challenges with poverty and inequality, Guatemala remains a country of resilience, warmth, and extraordinary natural and cultural wealth.",
  "domain": ".gt",
  "phoneCode": "+502",
  "flagUrl": "https://flagcdn.com/w320/gt.png",
  "facts": [
    "Guatemala is home to more than 20 different Mayan languages.",
    "Lake Atitlán is surrounded by three volcanoes and Indigenous villages.",
    "The Mayan city of Tikal is a UNESCO World Heritage Site."
  ],
  "population": 18000000,
  "continent": "North America",
  "id": "sJknsHcF0j",
  "capital": "Guatemala City"
}, {
  "name": "Guinea",
  "info": "Guinea, located on the west coast of Africa, is a country rich in natural resources and cultural diversity. Its geography includes coastal plains, forested highlands, and the mountainous Fouta Djallon region, which serves as the source of several major West African rivers, including the Niger, Senegal, and Gambia. Guinea’s climate is tropical, with distinct wet and dry seasons. The population is ethnically diverse, including Fulani, Malinké, and Soussou peoples, each contributing to the nation’s traditions, music, and festivals. Music, especially drumming, plays a central cultural role and is often linked to communal storytelling and ceremonies. Despite being resource-rich, Guinea faces challenges with infrastructure and development, but its people remain resilient and deeply connected to their cultural heritage. Markets, traditional clothing, and local cuisine, often based on rice and sauces, highlight daily life in this vibrant West African nation.",
  "domain": ".gn",
  "phoneCode": "+224",
  "flagUrl": "https://flagcdn.com/w320/gn.png",
  "facts": [
    "Guinea holds over 25% of the world’s bauxite reserves.",
    "The Fouta Djallon highlands are known as the 'water tower of West Africa.'",
    "Traditional West African drumming is central to Guinean culture."
  ],
  "population": 14000000,
  "continent": "Africa",
  "id": "YFm5pXnUiZ",
  "capital": "Conakry"
}, {
  "name": "Guinea-Bissau",
  "info": "Guinea-Bissau, a small West African nation, is known for its coastal beauty, cultural diversity, and unique traditions. The Bijagós Archipelago, with its pristine islands and rich biodiversity, is a UNESCO Biosphere Reserve and a central feature of the country’s geography. Culturally, Guinea-Bissau is influenced by a mix of African traditions and Portuguese colonial heritage, with Portuguese Creole widely spoken. The country is home to diverse ethnic groups such as the Balanta, Fula, and Mandinka, each contributing to music, dance, and rituals. Traditional music, especially gumbe and drumming, plays a vital role in community life. Guinea-Bissau faces economic and political challenges but retains a strong sense of identity and resilience. The vibrant carnivals, traditional wrestling matches, and colorful markets highlight the country’s lively culture, while its coastal wetlands and islands hold ecological significance.",
  "domain": ".gw",
  "phoneCode": "+245",
  "flagUrl": "https://flagcdn.com/w320/gw.png",
  "facts": [
    "The Bijagós Archipelago is a UNESCO Biosphere Reserve.",
    "Portuguese Creole is the most widely spoken language.",
    "Guinea-Bissau is one of the world’s smallest and least developed nations."
  ],
  "population": 2100000,
  "continent": "Africa",
  "id": "dqEkG6mzLG",
  "capital": "Bissau"
}, {
  "name": "Guyana",
  "info": "Guyana, located on the northern coast of South America, is a country of immense natural beauty and cultural diversity. It is the only English-speaking nation in South America and is heavily influenced by Caribbean culture. The country is known for its rainforests, savannas, and spectacular waterfalls, including Kaieteur Falls, one of the world’s tallest single-drop waterfalls. The population is a blend of Indo-Guyanese, Afro-Guyanese, Indigenous peoples, and other groups, resulting in a rich cultural mix reflected in festivals, cuisine, and traditions. The capital, Georgetown, is famous for its colonial wooden architecture and bustling markets. Guyana’s cuisine blends African, Indian, and Caribbean flavors, featuring dishes like roti, curry, and pepperpot. Despite being underdeveloped in some areas, Guyana is rapidly changing with new oil discoveries, positioning it as one of the fastest-growing economies in the region.",
  "domain": ".gy",
  "phoneCode": "+592",
  "flagUrl": "https://flagcdn.com/w320/gy.png",
  "facts": [
    "Kaieteur Falls is nearly five times higher than Niagara Falls.",
    "Guyana is the only English-speaking country in South America.",
    "The country is part of the Caribbean Community (CARICOM)."
  ],
  "population": 800000,
  "continent": "South America",
  "id": "m0K9p6ZNGr",
  "capital": "Georgetown"
}, {
  "name": "Haiti",
  "info": "Haiti, located on the island of Hispaniola in the Caribbean, is known for its vibrant culture, resilient people, and rich history. It was the first independent Black republic and the first nation in the Western Hemisphere to abolish slavery, gaining independence in 1804. Haiti’s geography includes mountains, coastal plains, and beautiful beaches. Despite frequent natural disasters, Haitians maintain a strong cultural identity rooted in music, art, and spirituality. Vodou, along with Catholic and Protestant faiths, plays an important role in Haitian culture. Compas and rara are popular musical genres, and colorful art and crafts are widely celebrated. Haitian cuisine is flavorful, often based on rice, beans, plantains, and spicy meats. While the country faces economic and political struggles, Haiti remains a place of cultural pride and historical significance, with traditions that continue to inspire resilience and unity.",
  "domain": ".ht",
  "phoneCode": "+509",
  "flagUrl": "https://flagcdn.com/w320/ht.png",
  "facts": [
    "Haiti was the first independent Black republic in 1804.",
    "The Citadelle Laferrière is the largest fortress in the Americas.",
    "Vodou is an officially recognized religion in Haiti."
  ],
  "population": 11700000,
  "continent": "North America",
  "id": "RKH7bXou6Z",
  "capital": "Port-au-Prince"
}, {
  "name": "Honduras",
  "info": "Honduras, located in Central America, is a country of diverse geography and vibrant traditions. It boasts Caribbean beaches, Pacific coastlines, mountain ranges, and dense rainforests, including parts of the Mesoamerican Barrier Reef. The Mayan ruins of Copán are a major archaeological treasure and reflect the nation’s pre-Columbian heritage. Honduran culture is a mix of Indigenous, Spanish, and African influences, expressed through music, dance, and cuisine. Punta music, originating from the Garifuna community, is a central cultural expression. Traditional dishes include baleadas, tamales, and seafood along the coast. Despite economic struggles, Honduras is a country of resilience and strong communal ties. Colorful festivals, markets, and football (soccer) play an important role in daily life. Nature lovers are drawn to Honduras for its national parks, wildlife, and opportunities for diving and hiking.",
  "domain": ".hn",
  "phoneCode": "+504",
  "flagUrl": "https://flagcdn.com/w320/hn.png",
  "facts": [
    "The Mayan ruins of Copán are a UNESCO World Heritage Site.",
    "Honduras has both Caribbean and Pacific coastlines.",
    "The Garifuna people preserve unique cultural traditions and music."
  ],
  "population": 10000000,
  "continent": "North America",
  "id": "jfc2UXjsEi",
  "capital": "Tegucigalpa"
}, {
  "name": "Hungary",
  "info": "Hungary, a landlocked country in Central Europe, is known for its rich history, cultural traditions, and architectural beauty. The Danube River flows through the heart of the nation, dividing the capital, Budapest, into Buda and Pest, each with distinct charm. Hungary has a long legacy of music, from classical composers like Franz Liszt to lively folk traditions still performed in rural areas. Its cuisine is hearty, featuring goulash, paprika-seasoned dishes, and sweet pastries. Hungary’s history includes periods under the Ottoman Empire, the Austro-Hungarian Empire, and Soviet influence, each leaving cultural and architectural imprints. Thermal baths and spas, many dating back to Roman and Turkish times, are central to Hungarian life. Festivals, operas, and folk dances continue to highlight its cultural vibrancy, while castles, Parliament buildings, and medieval towns reflect centuries of heritage.",
  "domain": ".hu",
  "phoneCode": "+36",
  "flagUrl": "https://flagcdn.com/w320/hu.png",
  "facts": [
    "Budapest is called the 'City of Spas' with over 100 thermal springs.",
    "Hungarian is one of the few European languages not related to Indo-European.",
    "The Rubik’s Cube was invented by a Hungarian, Ernő Rubik."
  ],
  "population": 9600000,
  "continent": "Europe",
  "id": "Swy1pGYkEu",
  "capital": "Budapest"
}, {
  "name": "Iceland",
  "info": "Iceland, often called the 'Land of Fire and Ice,' is a Nordic island nation located in the North Atlantic Ocean. Geographically, it is renowned for its dramatic landscapes shaped by volcanic activity and glaciers, with striking features like geysers, hot springs, waterfalls, and black sand beaches. The country has a relatively small population concentrated around its capital, Reykjavik, but offers vast open spaces where nature dominates. Culturally, Iceland is rich in traditions rooted in Norse mythology and sagas, which continue to influence literature, art, and music. Icelanders have a deep respect for their environment, reflected in their leadership in renewable energy—geothermal and hydropower supply almost all of their electricity. Despite its isolated location, Iceland has a modern and highly connected society, with strong emphasis on gender equality, education, and cultural preservation. Its unique blend of old traditions and modern innovation makes it a distinctive country in Europe and the world.",
  "domain": ".is",
  "phoneCode": "+354",
  "flagUrl": "https://flagcdn.com/w320/is.png",
  "facts": [
    "Iceland runs almost entirely on renewable energy.",
    "It has no standing army, navy, or air force.",
    "Iceland is one of the world's most active volcanic regions.",
    "Icelandic horses are a unique breed not found elsewhere.",
    "The country has some of the cleanest air and water in the world."
  ],
  "population": 370000,
  "continent": "Europe",
  "id": "ZLMx2tfUXy",
  "capital": "Reykjavík"
}, {
  "name": "India",
  "info": "India is a vast and diverse country located in South Asia, known for its rich cultural heritage and varied geography. Geographically, India stretches from the towering Himalayas in the north to the tropical beaches of the south, encompassing deserts, fertile plains, and dense forests. The Ganges River is central to the agricultural and spiritual life of the country. Culturally, India is a mosaic of languages, religions, and traditions. Hinduism, Buddhism, Jainism, and Sikhism originated here, while Islam, Christianity, and other faiths also have deep roots. Festivals like Diwali, Holi, Eid, and Christmas are celebrated with enthusiasm across the nation. Indian cuisine, famous for its spices and regional variations, reflects this cultural diversity. India is also renowned for its contributions to art, music, dance, yoga, and cinema. With its fast-growing economy, democratic governance, and youthful population, India continues to play a significant role on the global stage while holding firmly to its centuries-old traditions.",
  "domain": ".in",
  "phoneCode": "+91",
  "flagUrl": "https://flagcdn.com/w320/in.png",
  "facts": [
    "India is the world's largest democracy.",
    "It has over 22 officially recognized languages.",
    "The country is home to the Taj Mahal, a UNESCO World Heritage Site.",
    "Yoga originated in India over 5,000 years ago.",
    "Cricket is the most popular sport in the country."
  ],
  "population": 1380000000,
  "continent": "Asia",
  "id": "CQbjkEcs4I",
  "capital": "New Delhi"
}, {
  "name": "Indonesia",
  "info": "Indonesia is the world’s largest archipelago, consisting of over 17,000 islands spread across Southeast Asia and Oceania. Its geography is diverse, with volcanic mountains, tropical rainforests, and extensive coastlines that host some of the richest biodiversity on the planet. The country lies on the Pacific Ring of Fire, making it prone to earthquakes and volcanic eruptions, but also giving it fertile soils. Culturally, Indonesia is a mosaic of hundreds of ethnic groups, languages, and traditions, with Javanese being the largest community. Islam is the predominant religion, though Hinduism, Christianity, and Buddhism also have significant followings, reflecting its long history as a crossroads of trade and cultural exchange. Balinese Hindu traditions, batik textiles, gamelan music, and shadow puppetry are integral parts of Indonesian heritage. Modern Indonesia is also known for its vibrant cities like Jakarta and Yogyakarta, and for being one of the world’s largest economies, balancing tradition with rapid development.",
  "domain": ".id",
  "phoneCode": "+62",
  "flagUrl": "https://flagcdn.com/w320/id.png",
  "facts": [
    "Indonesia is the world's largest Muslim-majority country.",
    "It is made up of over 17,000 islands.",
    "The island of Java is the most populous island in the world.",
    "Indonesia is home to endangered species like orangutans and Komodo dragons.",
    "Batik, a traditional cloth-dyeing technique, originates from Indonesia."
  ],
  "population": 273000000,
  "continent": "Asia",
  "id": "f3iiKZhs1h",
  "capital": "Jakarta"
}, {
  "name": "Iran",
  "info": "Iran, historically known as Persia, is located in Western Asia and is a country of striking geographical and cultural diversity. Geographically, Iran features vast deserts, towering mountain ranges like the Zagros and Alborz, and lush forests along the Caspian Sea. The Persian Gulf and Gulf of Oman form its southern borders. Culturally, Iran has one of the world’s oldest continuous civilizations, with a history that stretches back thousands of years. Persian art, poetry, architecture, and calligraphy have had a profound influence across Asia and beyond. Traditional Persian gardens and mosques with intricate tilework are iconic symbols of its heritage. Today, Iran blends its deep-rooted traditions with modern influences, though its culture remains strongly tied to Islamic and Persian identity. The Persian New Year, Nowruz, is celebrated widely. Iranian cuisine, featuring saffron, rice dishes, and kebabs, also reflects its cultural richness. Despite modern challenges, Iran retains its role as a significant cultural and historical center in the region.",
  "domain": ".ir",
  "phoneCode": "+98",
  "flagUrl": "https://flagcdn.com/w320/ir.png",
  "facts": [
    "Iran is home to one of the world's oldest continuous civilizations.",
    "The Persian language (Farsi) is widely spoken.",
    "Nowruz, the Persian New Year, marks the arrival of spring.",
    "Iran has 24 UNESCO World Heritage Sites.",
    "Persian carpets are world-renowned for their quality and design."
  ],
  "population": 85000000,
  "continent": "Asia",
  "id": "KTe0njBX5A",
  "capital": "Tehran"
}, {
  "name": "Iraq",
  "info": "Iraq, located in Western Asia, is often referred to as the cradle of civilization due to its historical connection with Mesopotamia, where some of the earliest human civilizations developed. The country is shaped by the Tigris and Euphrates rivers, which have supported agriculture and settlement for thousands of years. Its geography includes desert regions, fertile plains, and mountainous areas in the north. Culturally, Iraq has been influenced by Sumerian, Babylonian, Assyrian, Persian, Arab, and Ottoman traditions, making it a rich mosaic of history and heritage. Baghdad, once a center of Islamic learning and culture, is symbolic of Iraq’s intellectual past. Modern Iraq is predominantly Arab, with significant Kurdish and other minority populations. Islam is the dominant religion, with both Shia and Sunni communities playing vital roles in the country’s cultural identity. Despite recent conflicts, Iraq retains immense cultural significance with ancient archaeological sites and traditions deeply tied to its historic roots.",
  "domain": ".iq",
  "phoneCode": "+964",
  "flagUrl": "https://flagcdn.com/w320/iq.png",
  "facts": [
    "Iraq is home to ancient Mesopotamia, known as the cradle of civilization.",
    "Baghdad was once the leading center of learning during the Islamic Golden Age.",
    "The ruins of Babylon are located in Iraq.",
    "The Tigris and Euphrates rivers run through the country.",
    "Iraq has a diverse population including Arabs, Kurds, and Turkmen."
  ],
  "population": 41000000,
  "continent": "Asia",
  "id": "KsAd1forhr",
  "capital": "Baghdad"
}, {
  "name": "Ireland",
  "info": "Ireland, often called the Emerald Isle, is located in Northwestern Europe and is known for its lush green landscapes shaped by a mild, wet climate. Geographically, it features rolling hills, rugged coastlines, and scenic lakes, with the Atlantic Ocean playing a strong role in its weather and culture. Culturally, Ireland has a rich heritage rooted in Celtic traditions, music, folklore, and literature. It is renowned for its storytelling, with writers like James Joyce and W.B. Yeats leaving lasting legacies. Traditional Irish music and dance, such as the fiddle and the famous Riverdance, are celebrated worldwide. Ireland is also deeply Catholic in heritage, though it has become more diverse and progressive in recent decades. Festivals such as St. Patrick’s Day highlight its cultural pride. Irish pubs, hospitality, and cuisine add to its charm, while Gaelic sports like hurling and Gaelic football remain integral to community life. Ireland today blends its traditions with a modern economy and global outlook.",
  "domain": ".ie",
  "phoneCode": "+353",
  "flagUrl": "https://flagcdn.com/w320/ie.png",
  "facts": [
    "Ireland is nicknamed the Emerald Isle for its green landscapes.",
    "St. Patrick’s Day is celebrated around the world.",
    "Gaelic football and hurling are traditional Irish sports.",
    "The Irish language (Gaelic) is still spoken in parts of the country.",
    "Ireland has produced many Nobel Prize-winning writers."
  ],
  "population": 5000000,
  "continent": "Europe",
  "id": "RqdVQAhFeB",
  "capital": "Dublin"
}, {
  "name": "Israel",
  "info": "Israel is a Middle Eastern country on the eastern shore of the Mediterranean Sea. Its geography ranges from the fertile northern Galilee region to the arid Negev Desert in the south, with the Dead Sea—the lowest point on Earth—lying along its eastern border. Jerusalem, its capital, is one of the holiest cities in the world, significant to Judaism, Christianity, and Islam. Culturally, Israel is diverse, shaped by Jewish, Arab, and immigrant communities from across the globe. Hebrew is the official language, with Arabic also widely spoken. Israel is known for its innovation and technology sector, often referred to as the 'Start-Up Nation.' Traditional foods like falafel, hummus, and challah bread reflect its cultural mix. Religious festivals, such as Passover, Hanukkah, and Ramadan, are widely observed. Israel’s ancient history, modern dynamism, and cultural diversity make it a country of profound contrasts and significance.",
  "domain": ".il",
  "phoneCode": "+972",
  "flagUrl": "https://flagcdn.com/w320/il.png",
  "facts": [
    "Jerusalem is sacred to Judaism, Christianity, and Islam.",
    "The Dead Sea in Israel is the lowest point on Earth.",
    "Israel is known as the 'Start-Up Nation' for its tech innovations.",
    "Hebrew was revived as a spoken language in the modern era.",
    "Israel is home to many important archaeological sites."
  ],
  "population": 9700000,
  "continent": "Asia",
  "id": "6KJhx9Th53",
  "capital": "Jerusalem"
}, {
  "name": "Italy",
  "info": "Italy, located in Southern Europe, is a country celebrated for its history, art, and diverse landscapes. Geographically, Italy is a peninsula shaped like a boot, bordered by the Mediterranean Sea and featuring mountain ranges like the Alps and Apennines. It is also home to volcanic regions, such as Mount Vesuvius and Mount Etna. Culturally, Italy has had a profound influence on Western civilization through the Roman Empire and the Renaissance, with contributions in law, architecture, painting, and literature. Italian cities like Rome, Florence, and Venice are world-renowned for their historic monuments and artistic treasures. Catholicism is deeply ingrained, with Vatican City—the seat of the Pope—located within Rome. Italian cuisine, from pasta and pizza to espresso and gelato, is celebrated globally. Italians are also passionate about fashion, design, and sports, especially football. Today, Italy harmonizes its ancient traditions with a modern lifestyle, remaining one of the cultural powerhouses of Europe.",
  "domain": ".it",
  "phoneCode": "+39",
  "flagUrl": "https://flagcdn.com/w320/it.png",
  "facts": [
    "Italy is home to the most UNESCO World Heritage Sites in the world.",
    "Rome was the capital of the Roman Empire.",
    "Pizza and pasta originated in Italy.",
    "The Vatican City, the world’s smallest country, is located within Rome.",
    "Italy is one of the fashion capitals of the world."
  ],
  "population": 59000000,
  "continent": "Europe",
  "id": "rcvnc2KUXj",
  "capital": "Rome"
}, {
  "name": "Jamaica",
  "info": "Jamaica is an island nation located in the Caribbean Sea, south of Cuba. Geographically, it is known for its lush mountains, tropical forests, white sandy beaches, and vibrant coral reefs. The Blue Mountains are famous for their scenic beauty and world-class coffee. Culturally, Jamaica has had a global impact through its music, particularly reggae, ska, and dancehall, with legendary artists like Bob Marley shaping its identity. Jamaican culture is also reflected in its cuisine, featuring jerk seasoning, tropical fruits, and seafood. English is the official language, but Jamaican Patois is widely spoken. The island’s history includes indigenous Taino influences, African heritage from the transatlantic slave trade, and colonial legacies. Festivals, storytelling, and sports—especially track and field and cricket—are important aspects of Jamaican life. Despite its small size, Jamaica’s cultural influence on the world, especially in music and sports, far exceeds its geography, making it a proud and vibrant nation.",
  "domain": ".jm",
  "phoneCode": "+1-876",
  "flagUrl": "https://flagcdn.com/w320/jm.png",
  "facts": [
    "Jamaica is the birthplace of reggae music.",
    "The island is famous for its Blue Mountain coffee.",
    "Usain Bolt, the world’s fastest sprinter, is Jamaican.",
    "Jamaica was the first Caribbean nation to gain independence (1962).",
    "The national motto is 'Out of Many, One People'."
  ],
  "population": 3000000,
  "continent": "North America",
  "id": "mlxSrUgFtL",
  "capital": "Kingston"
}, {
  "name": "Japan",
  "info": "Japan is an island nation in East Asia, consisting of four main islands—Honshu, Hokkaido, Kyushu, and Shikoku—along with thousands of smaller islands. Its geography includes mountain ranges, forests, and coastal plains, with Mount Fuji being the country’s iconic peak. Japan lies in a seismically active zone, leading to frequent earthquakes and volcanic activity. Culturally, Japan blends ancient traditions with cutting-edge modernity. It is known for Shinto and Buddhist practices, tea ceremonies, and traditional arts such as calligraphy and ikebana. Japanese cuisine, including sushi, ramen, and tempura, is celebrated worldwide. Festivals, cherry blossom viewing (hanami), and martial arts like judo and karate are integral parts of Japanese life. Japan is also recognized for its global influence in technology, fashion, and popular culture, including anime and manga. With a strong sense of discipline, respect for nature, and innovation, Japan stands as a unique cultural and economic leader in Asia.",
  "domain": ".jp",
  "phoneCode": "+81",
  "flagUrl": "https://flagcdn.com/w320/jp.png",
  "facts": [
    "Japan is made up of over 6,800 islands.",
    "Mount Fuji is the highest peak in Japan.",
    "Tokyo is the most populous metropolitan area in the world.",
    "Japan is famous for cherry blossoms in spring.",
    "It has one of the highest life expectancies in the world."
  ],
  "population": 126000000,
  "continent": "Asia",
  "id": "nBPgA6h4SK",
  "capital": "Tokyo"
}, {
  "name": "Jordan",
  "info": "Jordan, officially the Hashemite Kingdom of Jordan, is a Middle Eastern country that sits at the crossroads of Asia, Africa, and Europe. Known for its desert landscapes, historical ruins, and significant religious sites, Jordan is home to the world-famous ancient city of Petra, a UNESCO World Heritage Site often called the 'Rose City.' Its geography ranges from the fertile Jordan Valley to the arid deserts of Wadi Rum, where red sand dunes and dramatic rock formations attract travelers. The Dead Sea, one of the saltiest bodies of water on Earth, lies on Jordan’s western border and is renowned for its healing properties. Jordanian culture is deeply rooted in Arab traditions, with a strong emphasis on hospitality, family, and community. The cuisine features dishes such as mansaf, the national dish made with lamb, rice, and fermented yogurt. While modern cities like Amman showcase contemporary Arab culture, rural areas still reflect centuries-old traditions. Jordan is also a center of religious significance, with sites sacred to Christians, Jews, and Muslims. Despite being located in a turbulent region, Jordan has maintained relative stability and is known for its welcoming nature, making it a bridge between past and present, tradition and modernity.",
  "domain": ".jo",
  "phoneCode": "+962",
  "flagUrl": "https://flagcdn.com/w320/jo.png",
  "facts": [
    "Petra is one of the New Seven Wonders of the World.",
    "The Dead Sea is the lowest point on Earth.",
    "Jordan is one of the most water-scarce countries globally.",
    "Hospitality is a core cultural value in Jordan.",
    "Mansaf is the national dish."
  ],
  "population": 10200000,
  "continent": "Asia",
  "id": "PVUzQY1CWe",
  "capital": "Amman"
}, {
  "name": "Kazakhstan",
  "info": "Kazakhstan, the world’s largest landlocked country, lies at the heart of Central Asia and stretches into Eastern Europe. It is renowned for its vast steppes, deserts, and mountains that span across an immense territory. The landscape includes the Altai Mountains, the Caspian Sea, and remnants of the Aral Sea. Rich in natural resources, particularly oil, gas, and minerals, Kazakhstan is a country balancing traditional nomadic culture with rapid modernization. The capital, Astana (now called Nur-Sultan), is a futuristic city with modern architecture, while Almaty, the former capital, remains a cultural and financial hub. Kazakh culture is deeply influenced by Turkic and nomadic traditions, including the use of yurts, horseback riding, and music played on instruments like the dombra. Hospitality is highly valued, and kumis, a fermented mare’s milk, is a traditional drink. Kazakhstan is home to diverse ethnic groups, including Kazakhs, Russians, Uzbeks, and Ukrainians. Its history includes ties to the Silk Road and the Soviet Union, from which it gained independence in 1991. Today, Kazakhstan plays an important geopolitical role, bridging East and West while maintaining its unique cultural heritage rooted in the steppes.",
  "domain": ".kz",
  "phoneCode": "+7",
  "flagUrl": "https://flagcdn.com/w320/kz.png",
  "facts": [
    "Kazakhstan is the ninth largest country in the world by area.",
    "It was the last Soviet republic to declare independence.",
    "The Baikonur Cosmodrome, the world’s oldest spaceport, is located in Kazakhstan.",
    "Kazakh culture has deep nomadic traditions.",
    "The national drink is kumis, fermented mare’s milk."
  ],
  "population": 19500000,
  "continent": "Asia",
  "id": "fcIVFbmJDq",
  "capital": "Astana"
}, {
  "name": "Kenya",
  "info": "Kenya, located in East Africa, is a country celebrated for its dramatic landscapes, diverse wildlife, and vibrant cultural heritage. Its geography includes the Great Rift Valley, fertile highlands, savannas, and coastal plains along the Indian Ocean. Kenya is world-famous for its wildlife safaris in national parks such as Maasai Mara, Amboseli, and Tsavo, where visitors can see the Big Five: lions, leopards, elephants, buffaloes, and rhinos. Mount Kenya, Africa’s second-highest peak, is a symbol of national pride and natural beauty. The country is culturally diverse, home to over 40 ethnic groups, including the Kikuyu, Luo, and Maasai, each with distinct traditions, languages, and customs. Nairobi, the capital, is a modern metropolis, while Mombasa on the coast blends Swahili, Arab, and Portuguese influences. Swahili and English are the official languages, and Kenya’s cuisine often features dishes like ugali, sukuma wiki, and nyama choma (grilled meat). Kenya is also globally recognized as a powerhouse in long-distance running, producing many world-class athletes. With its rich biodiversity, vibrant traditions, and pivotal role in African history and politics, Kenya remains a dynamic country that represents the essence of East Africa.",
  "domain": ".ke",
  "phoneCode": "+254",
  "flagUrl": "https://flagcdn.com/w320/ke.png",
  "facts": [
    "Kenya is famous for its world-class long-distance runners.",
    "The Great Rift Valley passes through the country.",
    "Maasai Mara hosts the Great Wildebeest Migration.",
    "Mount Kenya is Africa’s second-highest peak.",
    "Swahili culture blends African, Arab, and Indian influences."
  ],
  "population": 53700000,
  "continent": "Africa",
  "id": "01aoak05e0",
  "capital": "Nairobi"
}, {
  "name": "Kiribati",
  "info": "Kiribati is a small island nation in the central Pacific Ocean, made up of 33 atolls and reef islands scattered over a vast area of ocean. Its unique geography places it across both the equator and the International Date Line, making it one of the first countries to greet the new day. The islands are low-lying and vulnerable to the impacts of climate change, particularly rising sea levels and coastal erosion. Despite its small size and challenges, Kiribati is rich in culture and traditions rooted in its oceanic environment. Fishing, canoe building, and weaving are integral parts of daily life, while music and dance play important roles in community celebrations. The people of Kiribati, known as I-Kiribati, have strong connections to the sea, relying on it for food and livelihoods. The official languages are Gilbertese and English, with the former reflecting indigenous heritage. Christianity is the predominant religion, introduced during the colonial period. Although resources are limited, Kiribati is known for its warm hospitality and resilience. Its unique geographical position, cultural richness, and environmental struggles make it a country of global importance in discussions of climate change.",
  "domain": ".ki",
  "phoneCode": "+686",
  "flagUrl": "https://flagcdn.com/w320/ki.png",
  "facts": [
    "Kiribati is spread across all four hemispheres (north, south, east, and west).",
    "It is one of the first countries to see the sunrise each day.",
    "The nation is highly vulnerable to climate change and rising sea levels.",
    "Fishing is a primary source of food and income.",
    "Kiribati gained independence from the UK in 1979."
  ],
  "population": 120000,
  "continent": "Oceania",
  "id": "okJV1t9tby",
  "capital": "South Tarawa"
}, {
  "name": "North Korea",
  "info": "North Korea, officially the Democratic People’s Republic of Korea (DPRK), is a country in East Asia occupying the northern part of the Korean Peninsula. It borders China, Russia, and South Korea, with the Korean Demilitarized Zone (DMZ) separating it from the South. Its geography includes mountains, valleys, and the Taedong River running through the capital, Pyongyang. North Korea maintains a closed and highly centralized political system under the Kim dynasty, with strict control over daily life. Despite its isolation, North Korea has a rich cultural heritage rooted in Korean traditions, including music, dance, and cuisine featuring kimchi and cold noodles (naengmyeon). The country has a long history dating back to ancient Korean kingdoms, but its modern identity was shaped after the Korean War in the 1950s. North Korea emphasizes self-reliance, known as Juche, and tightly restricts foreign influence. While tourism is limited, visitors can experience grand monuments, mass performances, and historic sites. The natural landscape includes Mount Paektu, a sacred volcanic mountain. Despite challenges such as economic sanctions and limited resources, North Korea maintains a distinct cultural and political identity unlike any other nation in the world.",
  "domain": ".kp",
  "phoneCode": "+850",
  "flagUrl": "https://flagcdn.com/w320/kp.png",
  "facts": [
    "The DMZ between North and South Korea is one of the most heavily fortified borders in the world.",
    "Mount Paektu is considered a sacred mountain in Korean culture.",
    "North Korea follows the ideology of Juche, or self-reliance.",
    "The capital, Pyongyang, is known for its large monuments and strict planning.",
    "Tourism is highly restricted and controlled by the state."
  ],
  "population": 25700000,
  "continent": "Asia",
  "id": "MNn5tQhSEk",
  "capital": "Pyongyang"
}, {
  "name": "South Korea",
  "info": "South Korea, officially the Republic of Korea, is located in East Asia, occupying the southern part of the Korean Peninsula. It is known for its rapid economic growth, advanced technology, and vibrant culture. The country’s geography includes mountains, rivers, and coastal plains, with the capital Seoul serving as a global hub of innovation, business, and culture. South Korea is famous for its cultural exports, including K-pop, Korean dramas, and cuisine such as kimchi, bibimbap, and Korean barbecue. The society blends ancient traditions like Confucian values and Buddhist influences with cutting-edge modernity. Festivals such as Chuseok (harvest festival) and Seollal (Lunar New Year) highlight cultural continuity. South Korea is also a leader in technology, with companies like Samsung and Hyundai shaping global markets. Education is highly valued, and the country consistently ranks among the top in literacy and innovation. Natural attractions include Jeju Island, Seoraksan National Park, and the scenic Han River. South Korea’s history is deeply tied to its relationship with North Korea, separated by the DMZ. Today, South Korea represents a balance of modern progress and traditional heritage, making it a dynamic and influential country worldwide.",
  "domain": ".kr",
  "phoneCode": "+82",
  "flagUrl": "https://flagcdn.com/w320/kr.png",
  "facts": [
    "South Korea is a global leader in technology and innovation.",
    "K-pop and Korean dramas have created a worldwide cultural wave known as the Korean Wave or Hallyu.",
    "Seoul is one of the largest metropolitan areas in the world.",
    "The country is famous for its cuisine, particularly kimchi.",
    "Education is highly competitive and deeply valued."
  ],
  "population": 51700000,
  "continent": "Asia",
  "id": "g9fya8q2Eo",
  "capital": "Seoul"
}, {
  "name": "Kosovo",
  "info": "Kosovo is a landlocked country in the Balkans, Southeastern Europe, known for its mountainous landscapes and diverse cultural heritage. Bordered by Serbia, Montenegro, Albania, and North Macedonia, Kosovo declared independence from Serbia in 2008, though its sovereignty is still partially recognized internationally. The geography is dominated by the Sharr Mountains and fertile valleys, while rivers such as the Ibar and Drin flow through its territory. Kosovo has a young population, and its culture reflects a blend of Albanian, Serbian, Ottoman, and European influences. Traditional music, dance, and folk costumes remain important, particularly during weddings and festivals. The capital, Pristina, is a growing urban center with universities, cafes, and cultural institutions. Religion in Kosovo is diverse, with Islam and Christianity both practiced. The cuisine is hearty and Mediterranean-influenced, with dishes such as flija (layered pastry) and grilled meats. Despite challenges in governance and economic development, Kosovo’s cultural vitality and natural beauty make it unique. Its people are known for their warmth and resilience, striving to build a modern identity while preserving their deep-rooted traditions and historical heritage in a region marked by complexity.",
  "domain": ".xk",
  "phoneCode": "+383",
  "flagUrl": "https://flagcdn.com/w320/xk.png",
  "facts": [
    "Kosovo declared independence in 2008.",
    "It is one of the youngest countries in the world.",
    "The majority of the population is ethnically Albanian.",
    "The Sharr Mountains are a major natural landmark.",
    "Flija is a traditional layered pastry dish."
  ],
  "population": 1800000,
  "continent": "Europe",
  "id": "A2bXAwULl8",
  "capital": "Pristina"
}, {
  "name": "Kuwait",
  "info": "Kuwait is a small but wealthy country located at the northern tip of the Persian Gulf in Western Asia. It shares borders with Iraq and Saudi Arabia and has a long coastline along the Gulf. Kuwait’s geography is primarily desert, but its strategic location has made it a historical center for trade and cultural exchange. The discovery of oil in the 20th century transformed Kuwait into one of the richest nations per capita in the world. Kuwait City, the capital, is a modern hub featuring skyscrapers, cultural institutions, and traditional souks. Kuwaiti culture blends Arab traditions with cosmopolitan influences, evident in its music, literature, and cuisine. Hospitality is highly valued, and dishes such as machboos, a spiced rice with meat, are central to meals. Kuwait also has a vibrant art scene, with museums and cultural centers promoting regional heritage. While oil wealth drives the economy, Kuwait remains mindful of preserving cultural traditions, including Islamic values and Bedouin customs. Its desert landscapes contrast with the modern skyline, showcasing a balance between heritage and progress. Despite its small size, Kuwait holds significant influence in the Gulf region and globally through its oil exports.",
  "domain": ".kw",
  "phoneCode": "+965",
  "flagUrl": "https://flagcdn.com/w320/kw.png",
  "facts": [
    "Kuwait has one of the world’s highest GDP per capita.",
    "The discovery of oil transformed its economy in the 20th century.",
    "Machboos is the national dish of Kuwait.",
    "Kuwait Towers are a landmark symbol of the country.",
    "Kuwait was the first Gulf country to establish a constitution and parliament."
  ],
  "population": 4300000,
  "continent": "Asia",
  "id": "eR3LNESYXr",
  "capital": "Kuwait City"
}, {
  "name": "Kyrgyzstan",
  "info": "Kyrgyzstan, a mountainous country in Central Asia, is known for its natural beauty, nomadic traditions, and cultural diversity. Bordered by Kazakhstan, Uzbekistan, Tajikistan, and China, its geography is dominated by the Tien Shan mountains, which cover about 80% of the land. Alpine lakes like Issyk-Kul, one of the world’s largest and deepest, are major landmarks. Kyrgyzstan’s culture is deeply influenced by its nomadic heritage, with yurts, horseback games like kok-boru, and traditional music playing central roles. The people are predominantly Kyrgyz, but significant Uzbek, Russian, and other minority communities contribute to cultural richness. Bishkek, the capital, blends Soviet-era architecture with modern development. The cuisine includes dishes such as beshbarmak, made of noodles and meat, and fermented drinks like kumis. Kyrgyzstan is also home to vibrant festivals celebrating its nomadic past and Islamic traditions. Known for its stunning trekking routes and hospitable people, the country has become a destination for adventure tourism. Despite economic challenges, Kyrgyzstan preserves its identity as a land of mountains and resilient traditions, embodying the spirit of Central Asia through its history, culture, and natural splendor.",
  "domain": ".kg",
  "phoneCode": "+996",
  "flagUrl": "https://flagcdn.com/w320/kg.png",
  "facts": [
    "About 80% of Kyrgyzstan is covered by mountains.",
    "Issyk-Kul Lake is one of the world’s largest alpine lakes.",
    "Kok-boru, a traditional horseback game, is still played today.",
    "The traditional Kyrgyz dwelling is the yurt.",
    "Beshbarmak is the national dish of Kyrgyzstan."
  ],
  "population": 6600000,
  "continent": "Asia",
  "id": "llsgJxCA1M",
  "capital": "Bishkek"
}, {
  "name": "Laos",
  "info": "Laos, officially the Lao People’s Democratic Republic, is a landlocked country in Southeast Asia bordered by Vietnam, Cambodia, Thailand, Myanmar, and China. Known for its lush mountains, rivers, and forests, Laos is traversed by the Mekong River, which plays a vital role in its culture, economy, and daily life. The country has a predominantly Buddhist population, and temples, or 'wats,' are central to community life. The capital, Vientiane, combines French colonial architecture with traditional Lao culture, while Luang Prabang, a UNESCO World Heritage Site, is famous for its temples and serene atmosphere. Laotian culture emphasizes spirituality, simplicity, and hospitality. Festivals like Pi Mai (Lao New Year) are celebrated with water splashing and communal joy. Traditional dishes include sticky rice, laap (minced meat salad), and spicy soups, often flavored with fresh herbs. Laos remains one of the least developed countries in Asia, but its natural beauty, cultural authenticity, and slower pace of life make it attractive to visitors. With a strong emphasis on preserving traditions and Buddhist practices, Laos represents a harmonious blend of spirituality and nature in Southeast Asia.",
  "domain": ".la",
  "phoneCode": "+856",
  "flagUrl": "https://flagcdn.com/w320/la.png",
  "facts": [
    "Laos is one of the few landlocked countries in Asia.",
    "Luang Prabang is a UNESCO World Heritage Site.",
    "The Mekong River runs through much of the country.",
    "Sticky rice is a staple food and holds cultural significance.",
    "Buddhism plays a central role in daily life and culture."
  ],
  "population": 7300000,
  "continent": "Asia",
  "id": "VZnLTZEtHR",
  "capital": "Vientiane"
}, {
  "name": "Latvia",
  "info": "Latvia, a Baltic nation in Northern Europe, is known for its rich forests, pristine lakes, and long sandy beaches along the Baltic Sea. Its capital, Riga, is famous for its Art Nouveau architecture and medieval Old Town, a UNESCO World Heritage Site. Latvia has a diverse cultural identity influenced by German, Swedish, and Russian rule, while maintaining strong traditions in folk music, song festivals, and handicrafts. The countryside is dotted with castles, manors, and wooden farmhouses, reflecting its deep history. Latvians are proud of their connection to nature, with traditions like midsummer celebrations (Jāņi) centered around bonfires, songs, and dancing. The country is also highly digitalized, offering widespread e-governance services. While winters are long and snowy, summers are mild and vibrant, making outdoor festivals and seaside visits popular. Latvia’s population is relatively small, which adds to its tight-knit community feel. The nation values education, innovation, and green living, making it one of the more eco-friendly states in Europe.",
  "domain": ".lv",
  "phoneCode": "+371",
  "flagUrl": "https://flagcdn.com/w320/lv.png",
  "facts": [
    "Riga has one of the largest collections of Art Nouveau buildings in the world.",
    "Latvia has over 12,000 rivers and 3,000 small lakes.",
    "The Latvian Song and Dance Festival is recognized by UNESCO."
  ],
  "population": 1900000,
  "continent": "Europe",
  "id": "hKEq1HCaPh",
  "capital": "Riga"
}, {
  "name": "Lebanon",
  "info": "Lebanon, a small yet historically significant country in the Middle East, lies along the eastern Mediterranean coast. Despite its size, Lebanon is known for its remarkable diversity in culture, religion, and geography. The country features a stunning coastline, the snow-capped Lebanon Mountains, and fertile valleys like the Bekaa. Its capital, Beirut, often called the 'Paris of the Middle East,' has long been a hub of art, education, and trade. Lebanon has a rich cultural heritage influenced by Phoenician, Roman, Ottoman, and French civilizations, reflected in its architecture, cuisine, and multilingual population. Lebanese food, particularly mezze and dishes like hummus and tabbouleh, is beloved worldwide. The country celebrates a vibrant mix of Christian and Muslim traditions, coexisting in a multicultural society. Despite political and economic challenges, Lebanese people are known for their resilience, warmth, and emphasis on family and hospitality. Festivals, music, and poetry remain integral to national identity.",
  "domain": ".lb",
  "phoneCode": "+961",
  "flagUrl": "https://flagcdn.com/w320/lb.png",
  "facts": [
    "Lebanon is home to the ancient city of Byblos, one of the world’s oldest continuously inhabited cities.",
    "The cedar tree on the national flag symbolizes strength and endurance.",
    "Beirut was once considered the banking capital of the Arab world."
  ],
  "population": 6800000,
  "continent": "Asia",
  "id": "LU5euU8bXy",
  "capital": "Beirut"
}, {
  "name": "Lesotho",
  "info": "Lesotho, often called the 'Kingdom in the Sky,' is a small, mountainous country entirely surrounded by South Africa. Its unique geography means most of the country sits above 1,400 meters, with the Maloti Mountains dominating the landscape. Lesotho’s cool climate and dramatic scenery include snow in winter, making it rare among African nations. The Basotho people, who make up the majority of the population, have a strong cultural identity expressed through music, storytelling, and traditional dress, including the famous Basotho blanket. Agriculture, particularly subsistence farming and livestock herding, is central to rural life, though the country also benefits from diamond mining and remittances from migrant workers. The nation’s rivers provide hydroelectric power and water exports to South Africa. Horseback is still a common mode of transport in mountainous areas. Lesotho values communal living and extended family networks, with many cultural practices tied to respect for elders and ancestral traditions.",
  "domain": ".ls",
  "phoneCode": "+266",
  "flagUrl": "https://flagcdn.com/w320/ls.png",
  "facts": [
    "Lesotho is one of the few countries entirely above 1,000 meters in elevation.",
    "The Basotho blanket is both a cultural symbol and practical clothing.",
    "Snowfall is common in the mountains, making skiing possible."
  ],
  "population": 2200000,
  "continent": "Africa",
  "id": "9S3MjVl01E",
  "capital": "Maseru"
}, {
  "name": "Liberia",
  "info": "Liberia, located on West Africa’s Atlantic coast, is notable as the first African republic founded by freed African Americans and formerly enslaved people from the United States in the early 19th century. Its capital, Monrovia, is named after U.S. President James Monroe, who supported the colonization movement. Liberia is a tropical country with lush rainforests, golden beaches, and diverse wildlife. Despite its natural richness, the country has faced challenges from civil wars and economic instability. Culturally, Liberia is a blend of indigenous traditions and influences from its American settlers, seen in governance, architecture, and language. English is the official language, but numerous ethnic groups maintain their own languages and customs. Music, particularly drum-based rhythms, plays a vital role in community life, along with storytelling and dance. Liberians are known for their resilience and community spirit, maintaining vibrant festivals and social gatherings despite hardships.",
  "domain": ".lr",
  "phoneCode": "+231",
  "flagUrl": "https://flagcdn.com/w320/lr.png",
  "facts": [
    "Liberia’s flag resembles the U.S. flag, reflecting its historical ties.",
    "It is home to the largest remaining tract of Upper Guinean rainforest.",
    "The country has one of Africa’s oldest universities, the University of Liberia."
  ],
  "population": 5200000,
  "continent": "Africa",
  "id": "tl5P50CRDk",
  "capital": "Monrovia"
}, {
  "name": "Libya",
  "info": "Libya, located in North Africa, is a country of vast deserts, ancient cities, and Mediterranean coastline. The Sahara Desert dominates most of its landscape, with dramatic sand dunes and rocky plateaus. Along the coast, fertile land supports agriculture and bustling urban centers. Tripoli, the capital, and Benghazi are key cultural and economic hubs. Libya has a rich history, influenced by ancient Greek, Roman, and Islamic civilizations. Its archaeological treasures include the ruins of Leptis Magna and Cyrene. The population is predominantly Arab-Berber, with Islam playing a central role in cultural and social life. Traditional hospitality and family values are important, alongside vibrant music and cuisine featuring couscous, lamb, and dates. Libya possesses some of the largest oil reserves in Africa, making it a key player in global energy markets. Despite modern challenges, Libya remains a country of deep heritage and cultural pride.",
  "domain": ".ly",
  "phoneCode": "+218",
  "flagUrl": "https://flagcdn.com/w320/ly.png",
  "facts": [
    "The Sahara Desert covers about 90% of Libya’s territory.",
    "Leptis Magna is one of the best-preserved Roman cities outside Italy.",
    "Libya has one of the largest proven oil reserves in Africa."
  ],
  "population": 6800000,
  "continent": "Africa",
  "id": "qKo32uZLew",
  "capital": "Tripoli"
}, {
  "name": "Liechtenstein",
  "info": "Liechtenstein, a tiny landlocked principality between Switzerland and Austria, is one of the smallest countries in the world yet highly developed. The Rhine River forms much of its western border, while the Alps dominate the landscape, offering stunning views and opportunities for skiing and hiking. Its capital, Vaduz, is known for its medieval castle perched on a hill and its modern art museum. Liechtenstein’s economy is highly industrialized, specializing in precision instruments, financial services, and manufacturing. Despite its size, it boasts one of the highest standards of living in the world. The country maintains strong traditions, celebrating cultural festivals, folk music, and alpine heritage. It is also unique for being a constitutional monarchy under the leadership of the Prince of Liechtenstein. Residents enjoy a strong sense of community, low crime rates, and a pristine natural environment.",
  "domain": ".li",
  "phoneCode": "+423",
  "flagUrl": "https://flagcdn.com/w320/li.png",
  "facts": [
    "Liechtenstein has no airport; the nearest is in Switzerland.",
    "It is one of only two doubly landlocked countries in the world.",
    "Liechtenstein has more registered companies than citizens."
  ],
  "population": 39000,
  "continent": "Europe",
  "id": "AgVR4QGmLG",
  "capital": "Vaduz"
}, {
  "name": "Lithuania",
  "info": "Lithuania, the southernmost of the Baltic states, is a country of rolling plains, dense forests, and a strong national identity. Its capital, Vilnius, is known for its Baroque Old Town and vibrant cultural life. Lithuania’s history is marked by the powerful Grand Duchy of Lithuania, which once stretched across much of Eastern Europe. Despite centuries of foreign domination, the Lithuanian people preserved their language, traditions, and Catholic faith. Folk songs, wooden crafts, and traditional festivals remain central to cultural life. Basketball is almost a national religion, with Lithuania consistently performing at high levels internationally. The country is also embracing technology and innovation, becoming a hub for startups in the region. The Curonian Spit, a UNESCO site, showcases unique sand dunes and coastal beauty. Lithuanians are known for their hospitality, strong family ties, and resilience, having regained independence in 1990 after Soviet rule.",
  "domain": ".lt",
  "phoneCode": "+370",
  "flagUrl": "https://flagcdn.com/w320/lt.png",
  "facts": [
    "Lithuania was the first Soviet republic to declare independence in 1990.",
    "Basketball is the most popular sport in the country.",
    "The Curonian Spit is a UNESCO World Heritage Site."
  ],
  "population": 2800000,
  "continent": "Europe",
  "id": "GKfhRGaFs9",
  "capital": "Vilnius"
}, {
  "name": "Luxembourg",
  "info": "Luxembourg, a small but wealthy nation in Western Europe, is bordered by Belgium, France, and Germany. Despite its size, it plays an outsized role in European politics and finance, being one of the EU’s founding members and home to several major EU institutions. Its capital, Luxembourg City, sits dramatically on cliffs and is known for its fortifications, Old Town, and cosmopolitan feel. The country has a high standard of living, with a strong economy driven by banking, steel, and technology. Luxembourg is multilingual, with residents commonly speaking Luxembourgish, French, and German. Its cultural life blends influences from neighboring countries, while also celebrating local traditions through music, folk festivals, and cuisine that mixes French refinement with German heartiness. The countryside is picturesque, with rolling hills, vineyards in the Moselle Valley, and medieval castles. Despite being modern and globalized, Luxembourg maintains a deep pride in its identity and traditions.",
  "domain": ".lu",
  "phoneCode": "+352",
  "flagUrl": "https://flagcdn.com/w320/lu.png",
  "facts": [
    "Luxembourg is one of the world’s richest countries by GDP per capita.",
    "It has three official languages: Luxembourgish, French, and German.",
    "The country is home to more than 100 castles."
  ],
  "population": 640000,
  "continent": "Europe",
  "id": "Z9UpSF0NLk",
  "capital": "Luxembourg City"
}, {
  "name": "Madagascar",
  "info": "Madagascar, the world’s fourth-largest island, lies off Africa’s southeastern coast in the Indian Ocean. Known for its incredible biodiversity, nearly 90% of its wildlife is found nowhere else on Earth, including lemurs, baobab trees, and unique reptiles. The island’s landscapes range from rainforests and highland plateaus to desert regions and coral reefs. Madagascar’s people, the Malagasy, have a unique culture influenced by both African and Austronesian heritage, reflected in their language, music, and traditions. Agriculture, particularly rice and vanilla cultivation, is central to daily life and the economy. Malagasy music, often featuring string instruments and rhythmic dance, plays an important role in community celebrations. Despite facing poverty and environmental challenges, the country maintains a strong cultural identity and hospitality. Sacred traditions and respect for ancestors remain integral, with elaborate burial ceremonies and rituals linking families to their heritage.",
  "domain": ".mg",
  "phoneCode": "+261",
  "flagUrl": "https://flagcdn.com/w320/mg.png",
  "facts": [
    "About 90% of Madagascar’s wildlife is endemic to the island.",
    "It is the world’s leading exporter of vanilla.",
    "The island is sometimes called the 'eighth continent' due to its unique biodiversity."
  ],
  "population": 28000000,
  "continent": "Africa",
  "id": "kQJ1mZB08O",
  "capital": "Antananarivo"
}, {
  "name": "Malawi",
  "info": "Malawi, often referred to as the 'Warm Heart of Africa,' is a landlocked country in southeastern Africa known for its friendly people and stunning natural beauty. The defining feature of the country is Lake Malawi, one of the largest freshwater lakes in the world, home to hundreds of species of colorful cichlid fish found nowhere else. The landscape includes highlands, valleys, and plateaus, supporting agriculture that sustains most of the population. Malawi’s culture emphasizes community, with traditions of music, dance, and storytelling central to village life. Christianity and indigenous beliefs coexist, shaping cultural practices and festivals. Despite economic challenges, Malawians are known for their hospitality and resilience. Tourism, especially eco-tourism and wildlife safaris, is growing as the country works to preserve its national parks and biodiversity.",
  "domain": ".mw",
  "phoneCode": "+265",
  "flagUrl": "https://flagcdn.com/w320/mw.png",
  "facts": [
    "Lake Malawi contains more fish species than any other lake in the world.",
    "The country is nicknamed the 'Warm Heart of Africa' for its hospitality.",
    "Malawi is one of the most densely populated countries in Africa."
  ],
  "population": 20000000,
  "continent": "Africa",
  "id": "JNwrNi1hde",
  "capital": "Lilongwe"
}, {
  "name": "Malaysia",
  "info": "Malaysia, located in Southeast Asia, is a diverse nation split between the Malay Peninsula and the island of Borneo. Its landscapes include modern skyscrapers in Kuala Lumpur, lush rainforests, tropical islands, and mountain ranges. Malaysia is a multicultural society, with Malay, Chinese, Indian, and indigenous groups coexisting and shaping the nation’s culture. This diversity is reflected in religion, festivals, and cuisine, making Malaysia a hub of cultural fusion. Islam is the official religion, but religious tolerance is an important part of society. Economically, Malaysia is known for palm oil, electronics, and petroleum production, while also being a popular tourist destination. The country emphasizes education, technology, and development, balancing tradition with modern growth. Cultural expressions such as batik, traditional dance, and gamelan music remain significant. The natural environment is rich in biodiversity, with rainforests and marine parks hosting countless species.",
  "domain": ".my",
  "phoneCode": "+60",
  "flagUrl": "https://flagcdn.com/w320/my.png",
  "facts": [
    "Malaysia is home to the world’s oldest tropical rainforest, older than the Amazon.",
    "The Petronas Twin Towers in Kuala Lumpur were once the tallest buildings in the world.",
    "Malaysia celebrates multiple religious and cultural festivals nationwide."
  ],
  "population": 33000000,
  "continent": "Asia",
  "id": "XwGm1tV4MN",
  "capital": "Kuala Lumpur"
}, {
  "name": "Maldives",
  "info": "The Maldives, a tropical paradise in the Indian Ocean, consists of 26 atolls and over 1,000 islands, though only about 200 are inhabited. Known for its white sandy beaches, turquoise waters, and coral reefs, it is one of the world’s top luxury travel destinations. The country’s economy heavily depends on tourism, fishing, and shipping. Culturally, the Maldives is influenced by South Asian, Arab, and African heritage, reflected in its language (Dhivehi), cuisine, and Islamic traditions. Maldivians value hospitality and maintain traditional practices like boduberu drumming and storytelling. The nation faces environmental challenges, as much of its land lies only a few meters above sea level, making it vulnerable to rising ocean levels. Despite this, the Maldives remains a symbol of beauty and tranquility, attracting visitors from across the globe.",
  "domain": ".mv",
  "phoneCode": "+960",
  "flagUrl": "https://flagcdn.com/w320/mv.png",
  "facts": [
    "The Maldives is the lowest-lying country in the world, with an average ground level of 1.5 meters above sea.",
    "Tourism accounts for more than a quarter of its GDP.",
    "It is made up of over 1,000 islands, but most are uninhabited."
  ],
  "population": 550000,
  "continent": "Asia",
  "id": "M1g2AIgTFM",
  "capital": "Malé"
}, {
  "name": "Mali",
  "info": "Mali, located in West Africa, is a landlocked country known for its historical significance, rich cultural heritage, and vast Sahelian and Saharan landscapes. The Niger River flows through the country, supporting agriculture and traditional livelihoods. Mali was home to some of Africa’s great medieval empires, including the Mali Empire, famous for wealth, trade, and the legendary city of Timbuktu, a center of Islamic learning and manuscripts. The country is culturally diverse, with ethnic groups like the Bambara, Tuareg, and Fulani contributing music, dance, and traditional crafts. Festivals such as the Festival in the Desert celebrate Tuareg culture. Mali’s economy relies on agriculture, livestock, and gold mining. Despite facing challenges like desertification and political instability, Mali maintains a proud cultural identity, expressed through music genres like the blues-influenced desert music, storytelling, and vibrant markets.",
  "domain": ".ml",
  "phoneCode": "+223",
  "flagUrl": "https://flagcdn.com/w320/ml.png",
  "facts": [
    "Timbuktu was a historic center of learning and trade.",
    "Mali is one of the largest countries in West Africa by area.",
    "Desertification is a major environmental challenge."
  ],
  "population": 20500000,
  "continent": "Africa",
  "id": "EGZO7oxa7U",
  "capital": "Bamako"
}, {
  "name": "Malta",
  "info": "Malta, an island nation in the Mediterranean, is known for its rich history, stunning architecture, and strategic location between Europe and North Africa. Valletta, the capital, is a UNESCO World Heritage Site, famed for Baroque buildings, fortifications, and museums. Malta’s culture is influenced by Phoenician, Roman, Arab, Norman, and British rule, creating a unique blend visible in language, cuisine, and festivals. Traditional festas, featuring processions, fireworks, and local food, are celebrated in towns throughout the islands. The Mediterranean climate and clear waters make Malta a popular tourist destination, with diving, sailing, and hiking as popular activities. Maltese cuisine combines Italian and Arabic influences, with dishes such as rabbit stew and pastizzi. Despite its small size, Malta plays an active role in European politics and maintains a high standard of living.",
  "domain": ".mt",
  "phoneCode": "+356",
  "flagUrl": "https://flagcdn.com/w320/mt.png",
  "facts": [
    "Valletta is a UNESCO World Heritage Site.",
    "Malta has its own language, Maltese, influenced by Arabic and Italian.",
    "It has one of the highest population densities in Europe."
  ],
  "population": 520000,
  "continent": "Europe",
  "id": "eGh3J22mwH",
  "capital": "Valletta"
}, {
  "name": "Marshall Islands",
  "info": "The Marshall Islands, located in the central Pacific Ocean, consist of 29 coral atolls and 5 islands spread across thousands of kilometers of ocean. Known for their stunning lagoons, coral reefs, and marine biodiversity, the islands are culturally rich, with traditions of navigation, fishing, and storytelling passed down through generations. The population is predominantly Micronesian, and the local language, Marshallese, is widely spoken alongside English. The islands played a significant role during World War II and were used for nuclear testing by the United States, which has had lasting environmental and health impacts. Economy relies on aid, fishing, and limited agriculture. Traditional dances, weaving, and canoe-making remain important cultural expressions. Despite geographical isolation and climate challenges, the Marshallese are known for resilience and strong community ties, celebrating heritage through festivals and ceremonies.",
  "domain": ".mh",
  "phoneCode": "+692",
  "flagUrl": "https://flagcdn.com/w320/mh.png",
  "facts": [
    "The Marshall Islands consist of 29 atolls and 5 individual islands.",
    "It was the site of US nuclear testing during the 1940s and 1950s.",
    "Traditional navigation and canoe culture are still practiced."
  ],
  "population": 59000,
  "continent": "Oceania",
  "id": "EjXCUU7dyO",
  "capital": "Majuro"
}, {
  "name": "Mauritania",
  "info": "Mauritania, located in Northwest Africa, is a vast country dominated by the Sahara Desert. Its population is concentrated along the Senegal River in the south, while nomadic life persists in desert regions. Mauritania’s culture blends Arab, Berber, and African influences, visible in music, dress, and cuisine. Islam is the predominant religion, shaping daily life and traditions. The country has ancient trading routes and historic towns like Chinguetti, once a center of Islamic learning. Mauritania’s economy relies on mining, particularly iron ore, as well as livestock and agriculture. Despite environmental challenges such as desertification and limited water resources, Mauritanian society maintains strong family ties, hospitality, and traditional festivals. Camel herding, desert festivals, and artisanal crafts are integral to cultural life.",
  "domain": ".mr",
  "phoneCode": "+222",
  "flagUrl": "https://flagcdn.com/w320/mr.png",
  "facts": [
    "Mauritania is mostly desert and sparsely populated.",
    "Chinguetti is a historic Islamic center and UNESCO site.",
    "Camel herding is a traditional livelihood."
  ],
  "population": 4600000,
  "continent": "Africa",
  "id": "IoPXCjZ8qm",
  "capital": "Nouakchott"
}, {
  "name": "Mauritius",
  "info": "Mauritius, an island nation in the Indian Ocean, is famous for its white sandy beaches, turquoise waters, and diverse multicultural society. The population includes descendants of Indian, African, Chinese, and European settlers, contributing to a blend of languages, religions, and traditions. The capital, Port Louis, is a bustling port city with colonial architecture, markets, and cultural sites. The island’s interior features volcanic mountains, waterfalls, and sugarcane plantations. Mauritian cuisine reflects the multicultural mix, with dishes like dholl puri, rougaille, and seafood specialties. Festivals, music, and dance are important, with influences from Hindu, Christian, and Islamic traditions. Mauritius has a stable economy driven by tourism, sugar, textiles, and financial services. Its biodiversity, including the endemic dodo (now extinct), makes it ecologically unique, and the island is a center for marine conservation and eco-tourism.",
  "domain": ".mu",
  "phoneCode": "+230",
  "flagUrl": "https://flagcdn.com/w320/mu.png",
  "facts": [
    "The dodo bird, now extinct, was native to Mauritius.",
    "Mauritius has a multicultural population with diverse languages and religions.",
    "Tourism is a major part of the economy."
  ],
  "population": 1270000,
  "continent": "Africa",
  "id": "8nYFK8HDED",
  "capital": "Port Louis"
}, {
  "name": "Mexico",
  "info": "Mexico, located in North America, is a country of rich history, diverse geography, and vibrant culture. Its landscape ranges from deserts in the north to tropical beaches in the south, with mountains, volcanoes, and highlands in between. Mexico is home to ancient civilizations such as the Maya and Aztecs, leaving behind impressive archaeological sites like Chichen Itza and Teotihuacan. The capital, Mexico City, blends colonial architecture with modern urban life and is a cultural hub for art, music, and cuisine. Mexican culture emphasizes family, religion, and traditions, with festivals like Día de los Muertos celebrated nationwide. Mexican cuisine, including tacos, mole, and tamales, is recognized globally. Mexico’s economy is diverse, including manufacturing, oil, tourism, and agriculture. The country is known for its vibrant arts, colorful markets, and warm hospitality, offering a blend of indigenous heritage and contemporary influence.",
  "domain": ".mx",
  "phoneCode": "+52",
  "flagUrl": "https://flagcdn.com/w320/mx.png",
  "facts": [
    "Mexico is home to ancient civilizations like the Maya and Aztecs.",
    "Día de los Muertos is a major cultural festival.",
    "Mexican cuisine is recognized by UNESCO as an intangible cultural heritage."
  ],
  "population": 132000000,
  "continent": "North America",
  "id": "6nwiLupmuW",
  "capital": "Mexico City"
}, {
  "name": "Micronesia",
  "info": "Micronesia, officially the Federated States of Micronesia (FSM), is a country in the western Pacific Ocean composed of over 600 islands across four states: Yap, Chuuk, Pohnpei, and Kosrae. The islands are known for their coral reefs, marine biodiversity, and tropical landscapes. The population is culturally diverse, with traditions of navigation, fishing, and community governance deeply rooted in local history. The capital, Palikir, is located on Pohnpei. Micronesia’s economy relies on fishing, agriculture, and U.S. financial aid under the Compact of Free Association. Traditional dances, ceremonies, and storytelling are central to cultural life. The islands are vulnerable to climate change, particularly rising sea levels and extreme weather. Despite challenges, Micronesians maintain strong social cohesion and preserve their maritime heritage, ensuring the continuation of ancient practices and customs.",
  "domain": ".fm",
  "phoneCode": "+691",
  "flagUrl": "https://flagcdn.com/w320/fm.png",
  "facts": [
    "Micronesia consists of over 600 islands spread across the Pacific.",
    "Traditional navigation using stars is still practiced.",
    "The country relies on U.S. aid under the Compact of Free Association."
  ],
  "population": 115000,
  "continent": "Oceania",
  "id": "Z55EiOkZRp",
  "capital": "Palikir"
}, {
  "name": "Moldova",
  "info": "Moldova, a landlocked country in Eastern Europe, is known for its rolling hills, vineyards, and rich history influenced by Romania, the Ottoman Empire, and the Soviet Union. The capital, Chișinău, is a cultural and economic center, featuring Soviet-era architecture alongside modern developments. Moldova’s economy relies heavily on agriculture, particularly wine production, which is central to its culture and traditions. Folk music, dances, and festivals celebrate Moldovan heritage, while Orthodox Christianity plays a significant role in daily life. The country is known for its underground wine cellars, such as Cricova and Milestii Mici, some of the largest in the world. Moldova values hospitality, and social gatherings are often accompanied by traditional foods, music, and wine. Despite economic challenges, the nation maintains a strong sense of national identity and pride in its cultural heritage.",
  "domain": ".md",
  "phoneCode": "+373",
  "flagUrl": "https://flagcdn.com/w320/md.png",
  "facts": [
    "Moldova is famous for its extensive underground wine cellars.",
    "Wine production is central to the culture and economy.",
    "Orthodox Christianity shapes cultural traditions."
  ],
  "population": 2600000,
  "continent": "Europe",
  "id": "Ang4wmgazg",
  "capital": "Chișinău"
}, {
  "name": "Monaco",
  "info": "Monaco, a tiny sovereign city-state on the French Riviera, is famous for its luxury lifestyle, casinos, and Mediterranean views. Despite its small size, Monaco is densely populated and highly affluent, known for attracting the wealthy and celebrities. The principality is ruled by the Grimaldi family and has a constitutional monarchy. Monaco’s economy relies on tourism, banking, real estate, and hosting international events such as the Monaco Grand Prix. The official language is French, and the population enjoys high standards of living, healthcare, and education. Cultural life includes opera, ballet, and art exhibitions. Monaco balances modern luxury with historical charm, evident in the old town of Monaco-Ville, the Prince’s Palace, and coastal promenades. Its scenic harbor and Mediterranean climate make it a unique combination of history, culture, and glamour.",
  "domain": ".mc",
  "phoneCode": "+377",
  "flagUrl": "https://flagcdn.com/w320/mc.png",
  "facts": [
    "Monaco is the second smallest country in the world.",
    "It is famous for the Monaco Grand Prix and luxury casinos.",
    "The Grimaldi family has ruled Monaco for over 700 years."
  ],
  "population": 39000,
  "continent": "Europe",
  "id": "P07P0sDBTl",
  "capital": "Monaco"
}, {
  "name": "Mongolia",
  "info": "Mongolia, a vast country in East Asia, is known for its steppes, deserts, and nomadic culture. The Gobi Desert, mountain ranges, and grasslands dominate the landscape, making it one of the most sparsely populated countries in the world. Ulaanbaatar, the capital, is a modern city surrounded by traditional ger (yurt) communities. Mongolian culture is deeply rooted in nomadic traditions, including horseback riding, herding, archery, and wrestling. Festivals such as Naadam celebrate these sports alongside music and dance. Buddhism and shamanism influence spiritual and daily life. Mongolia’s history includes the rise of the Mongol Empire under Genghis Khan, leaving a legacy of cultural pride. Livestock and animal husbandry are central to the economy, while mining and tourism are growing sectors. Mongolians maintain a strong connection to nature, celebrating seasonal cycles and traditional knowledge passed through generations.",
  "domain": ".mn",
  "phoneCode": "+976",
  "flagUrl": "https://flagcdn.com/w320/mn.png",
  "facts": [
    "Mongolia was the heart of the Mongol Empire founded by Genghis Khan.",
    "Naadam Festival celebrates wrestling, horse racing, and archery.",
    "Nomadic lifestyle is still prevalent across the country."
  ],
  "population": 3300000,
  "continent": "Asia",
  "id": "5UBy2LetUf",
  "capital": "Ulaanbaatar"
}, {
  "name": "Montenegro",
  "info": "Montenegro, located in Southeastern Europe along the Adriatic Sea, is known for its stunning coastline, rugged mountains, and medieval towns. The Bay of Kotor, Durmitor National Park, and Tara River Canyon highlight the country’s natural beauty. Podgorica, the capital, is a modern city, while coastal towns like Kotor and Budva retain historical charm with fortified walls and ancient streets. Montenegro’s culture blends Slavic, Ottoman, and Venetian influences, evident in architecture, cuisine, and music. Orthodox Christianity is predominant, shaping traditions and festivals. Montenegrin cuisine includes seafood, cheeses, and hearty stews. Tourism, particularly eco-tourism and adventure sports, is a major economic driver. Despite its small size, Montenegro offers diverse landscapes and rich heritage, making it a sought-after destination for travelers seeking both natural beauty and history.",
  "domain": ".me",
  "phoneCode": "+382",
  "flagUrl": "https://flagcdn.com/w320/me.png",
  "facts": [
    "Montenegro has a stunning Adriatic coastline and mountainous interior.",
    "The Bay of Kotor is a UNESCO World Heritage Site.",
    "Durmitor National Park offers skiing, hiking, and biodiversity."
  ],
  "population": 620000,
  "continent": "Europe",
  "id": "qiFAhKJlQG",
  "capital": "Podgorica"
}, {
  "name": "Morocco",
  "info": "Morocco, located in North Africa, is known for its diverse landscapes, from the Atlas Mountains and Sahara Desert to Atlantic and Mediterranean coastlines. Its cities, including Marrakesh, Fes, and Casablanca, blend historical architecture with vibrant souks and modern developments. Morocco’s culture reflects Arab, Berber, and French influences, seen in language, cuisine, music, and art. The country celebrates Islamic traditions, with festivals like Ramadan and Eid observed nationwide. Moroccan cuisine is renowned for tagine, couscous, and mint tea. The economy is diverse, including tourism, agriculture, and phosphate production. Morocco’s geography and heritage attract travelers seeking desert experiences, mountain trekking, and cultural exploration. With centuries of history, traditional crafts, and a welcoming culture, Morocco remains a jewel of North Africa.",
  "domain": ".ma",
  "phoneCode": "+212",
  "flagUrl": "https://flagcdn.com/w320/ma.png",
  "facts": [
    "Morocco has both Mediterranean and Atlantic coastlines.",
    "The Atlas Mountains span the country with diverse ecosystems.",
    "Marrakesh is famous for its bustling markets and historical architecture."
  ],
  "population": 36700000,
  "continent": "Africa",
  "id": "M6Hld4cUSc",
  "capital": "Rabat"
}, {
  "name": "Mozambique",
  "info": "Mozambique, located in southeastern Africa along the Indian Ocean, is known for its long coastline, diverse cultures, and rich natural resources. The country features tropical beaches, coral reefs, and inland rivers and plateaus. Its population is a mix of Bantu ethnic groups, each with unique traditions, music, and dances. Maputo, the capital, is vibrant with Portuguese colonial architecture, lively markets, and cultural institutions. Mozambique’s economy relies on agriculture, fishing, mining, and increasingly tourism. Despite facing challenges from past conflicts and cyclones, the country retains a strong sense of community and cultural heritage. Traditional crafts, culinary diversity, and music, especially Marrabenta, play important roles in daily life. The country celebrates festivals that highlight both indigenous and colonial influences, maintaining cultural resilience and pride.",
  "domain": ".mz",
  "phoneCode": "+258",
  "flagUrl": "https://flagcdn.com/w320/mz.png",
  "facts": [
    "Mozambique has a coastline of over 2,400 km along the Indian Ocean.",
    "The country is known for traditional dance and Marrabenta music.",
    "It is rich in natural resources including coal and natural gas."
  ],
  "population": 32000000,
  "continent": "Africa",
  "id": "yOE7uhaKtz",
  "capital": "Maputo"
}, {
  "name": "Myanmar",
  "info": "Myanmar, also known as Burma, is a Southeast Asian country known for its rich Buddhist heritage, ancient temples, and diverse ethnic groups. The Irrawaddy River flows through the heart of the country, supporting agriculture and settlements. Cities like Yangon and Mandalay are cultural hubs with colonial architecture, pagodas, and bustling markets. The Shwedagon Pagoda in Yangon is a symbol of national pride. Myanmar’s culture blends traditional practices with influences from India, China, and Southeast Asia. Festivals, music, dance, and handicrafts are important aspects of cultural life. Rice cultivation is central to the economy, alongside gems and oil. Despite political and social challenges, the people maintain strong community bonds and a deep connection to their history, religion, and natural surroundings.",
  "domain": ".mm",
  "phoneCode": "+95",
  "flagUrl": "https://flagcdn.com/w320/mm.png",
  "facts": [
    "Myanmar is home to over 100 ethnic groups.",
    "The Shwedagon Pagoda is one of the most sacred Buddhist sites.",
    "Bagan has thousands of ancient temples and stupas."
  ],
  "population": 55000000,
  "continent": "Asia",
  "id": "WZyEYJSrcD",
  "capital": "Naypyidaw"
}, {
  "name": "Namibia",
  "info": "Namibia, located in southwestern Africa, is famous for its arid deserts, wildlife, and dramatic landscapes. The Namib Desert stretches along the Atlantic coast, featuring towering sand dunes and unique ecosystems. Etosha National Park and other reserves host elephants, lions, and rare desert-adapted species. Windhoek, the capital, is the political and cultural hub, blending German colonial architecture with modern developments. Namibian culture is diverse, including Herero, Himba, and Ovambo traditions, reflected in clothing, crafts, and ceremonies. The economy relies on mining, tourism, and agriculture. Namibia is known for its conservation efforts, eco-tourism, and outdoor adventure opportunities such as sandboarding and safari experiences. The country’s low population density and stunning natural scenery make it a remarkable destination.",
  "domain": ".na",
  "phoneCode": "+264",
  "flagUrl": "https://flagcdn.com/w320/na.png",
  "facts": [
    "The Namib Desert is one of the oldest deserts in the world.",
    "Etosha National Park is a major wildlife conservation area.",
    "Namibia has one of the lowest population densities in the world."
  ],
  "population": 2600000,
  "continent": "Africa",
  "id": "In63mPiZLs",
  "capital": "Windhoek"
}, {
  "name": "Nauru",
  "info": "Nauru, the world’s third smallest country by area, is a tiny island nation in Micronesia, Pacific Ocean. Known historically for phosphate mining, much of its economy once depended on this resource. The island has a tropical climate, with coastal beaches and inland plateau regions. Nauruan culture reflects Polynesian and Micronesian heritage, with music, dance, and community life central to daily life. The country has limited natural resources and imports most goods, relying heavily on international aid. Despite its small size and population, Nauru maintains a strong sense of identity, celebrating traditional festivals and practicing communal decision-making. Environmental conservation and sustainable development are emerging priorities given the ecological impact of past mining activities.",
  "domain": ".nr",
  "phoneCode": "+674",
  "flagUrl": "https://flagcdn.com/w320/nr.png",
  "facts": [
    "Nauru is the world’s smallest republic by area and population.",
    "Phosphate mining was historically the main economic activity.",
    "The island has a tropical climate with coral reefs surrounding it."
  ],
  "population": 11000,
  "continent": "Oceania",
  "id": "4vQW8uzC1N",
  "capital": "Yaren"
}, {
  "name": "Nepal",
  "info": "Nepal, a landlocked country in South Asia, is famed for its dramatic Himalayan landscapes, including Mount Everest, the world’s tallest peak. Kathmandu, the capital, is rich in ancient temples, stupas, and palaces reflecting Hindu and Buddhist heritage. Nepalese culture is deeply spiritual, with festivals like Dashain and Tihar celebrating religion, family, and seasonal cycles. The country’s diverse population includes numerous ethnic groups, each with unique traditions, languages, and crafts. Agriculture is central to the economy, while tourism, trekking, and mountaineering play a significant role. Nepali cuisine, music, dance, and traditional clothing reflect the country’s cultural richness. Despite economic and developmental challenges, Nepal maintains strong community ties, a reverence for nature, and a proud national identity.",
  "domain": ".np",
  "phoneCode": "+977",
  "flagUrl": "https://flagcdn.com/w320/np.png",
  "facts": [
    "Nepal is home to Mount Everest, the world’s highest peak.",
    "Kathmandu Valley has several UNESCO World Heritage Sites.",
    "Nepalese culture blends Hindu and Buddhist traditions."
  ],
  "population": 30000000,
  "continent": "Asia",
  "id": "HUZ4urXsqW",
  "capital": "Kathmandu"
}, {
  "name": "Netherlands",
  "info": "The Netherlands, located in Western Europe, is known for its flat landscape, windmills, tulip fields, and extensive canal systems. Amsterdam, the capital, is famous for its historic architecture, museums, and vibrant cultural life. Dutch society is known for tolerance, innovation, and cycling culture. The country has a strong economy driven by trade, agriculture, and technology, with ports like Rotterdam playing a global role. Dutch art and culture, including painters like Rembrandt and Van Gogh, are celebrated worldwide. The Netherlands also has a rich maritime history, reflected in museums and coastal towns. Environmental management is central, with sophisticated systems of dikes and polders protecting low-lying areas. Festivals, music, and culinary traditions such as cheese and herring are integral to Dutch culture.",
  "domain": ".nl",
  "phoneCode": "+31",
  "flagUrl": "https://flagcdn.com/w320/nl.png",
  "facts": [
    "The Netherlands is famous for windmills, tulips, and canals.",
    "Amsterdam’s canals are a UNESCO World Heritage Site.",
    "It is one of the world’s most bicycle-friendly countries."
  ],
  "population": 17500000,
  "continent": "Europe",
  "id": "aRqSLithSW",
  "capital": "Amsterdam"
}, {
  "name": "New Zealand",
  "info": "New Zealand, located in the southwestern Pacific, consists of two main islands known for stunning landscapes including mountains, fjords, beaches, and geothermal areas. The country has a rich Maori cultural heritage, alongside European influences, reflected in language, art, and traditions. Wellington, the capital, and Auckland, the largest city, are cultural and economic centers. New Zealand is globally recognized for outdoor activities like hiking, skiing, and water sports. Agriculture, tourism, and film production (notably The Lord of the Rings) contribute to the economy. The country emphasizes environmental conservation and sustainable development. Festivals, music, and traditional Maori practices, such as the haka, play an important role in cultural life, while New Zealanders are known for friendliness and community spirit.",
  "domain": ".nz",
  "phoneCode": "+64",
  "flagUrl": "https://flagcdn.com/w320/nz.png",
  "facts": [
    "New Zealand is home to the Maori people and their cultural heritage.",
    "It features diverse landscapes from beaches to mountains.",
    "The haka is a traditional Maori war dance performed at ceremonies."
  ],
  "population": 5100000,
  "continent": "Oceania",
  "id": "hM1WxhaUwv",
  "capital": "Wellington"
}, {
  "name": "Nicaragua",
  "info": "Nicaragua, in Central America, is known for its lakes, volcanoes, and colonial cities. Managua, the capital, is a hub of political, economic, and cultural activity. The country has a rich indigenous and Spanish colonial heritage, reflected in architecture, festivals, and cuisine. Lake Nicaragua, one of the largest freshwater lakes in the world, and volcanoes like Momotombo define the landscape. Nicaragua’s economy relies on agriculture, particularly coffee and sugar, alongside tourism. Music, dance, and folk traditions are integral to cultural life, and local crafts such as pottery and weaving are widespread. Despite economic challenges, Nicaraguans are known for resilience, hospitality, and a strong sense of community. Festivals like La Purísima celebrate religious and cultural identity with song, dance, and social gatherings.",
  "domain": ".ni",
  "phoneCode": "+505",
  "flagUrl": "https://flagcdn.com/w320/ni.png",
  "facts": [
    "Nicaragua is home to Lake Nicaragua, one of the largest freshwater lakes.",
    "It has numerous volcanoes, many of which are active.",
    "Granada and León are historic colonial cities with rich heritage."
  ],
  "population": 6800000,
  "continent": "North America",
  "id": "bJb7fFwPKT",
  "capital": "Managua"
}, {
  "name": "Niger",
  "info": "Niger, a landlocked country in West Africa, is dominated by the Sahara Desert, with some fertile areas in the south near the Niger River. The country has a diverse population, including Hausa, Zarma, and Tuareg ethnic groups, each with unique languages and traditions. Niger’s culture features music, storytelling, and traditional crafts, often linked to nomadic and agricultural lifestyles. Niamey, the capital, is the political and cultural center, with markets, museums, and festivals. The economy relies heavily on agriculture, livestock, and uranium mining. Environmental challenges such as desertification and droughts affect livelihoods. Despite hardships, Nigerien communities maintain strong social cohesion, hospitality, and cultural practices, including festivals celebrating music, dance, and heritage.",
  "domain": ".ne",
  "phoneCode": "+227",
  "flagUrl": "https://flagcdn.com/w320/ne.png",
  "facts": [
    "Niger is largely covered by the Sahara Desert.",
    "Uranium mining is a major part of the economy.",
    "Traditional music and storytelling are important cultural elements."
  ],
  "population": 26000000,
  "continent": "Africa",
  "id": "b7fhFZPc0C",
  "capital": "Niamey"
}, {
  "name": "Nigeria",
  "info": "Nigeria, located in West Africa, is the continent’s most populous country, with diverse ethnic groups including Hausa, Yoruba, and Igbo. Its geography ranges from coastal plains and rivers in the south to savannas and highlands in the north. Abuja, the capital, and Lagos, the largest city, are major economic, cultural, and political hubs. Nigeria has a rich cultural heritage with music, literature, and festivals, including Nollywood, one of the largest film industries globally. The economy is driven by oil, agriculture, and services. Traditional crafts, dance, and cuisine vary across regions, reflecting the country’s ethnic diversity. Despite challenges, Nigerians are known for resilience, entrepreneurial spirit, and strong community networks, celebrating their culture through vibrant music, art, and social ceremonies.",
  "domain": ".ng",
  "phoneCode": "+234",
  "flagUrl": "https://flagcdn.com/w320/ng.png",
  "facts": [
    "Nigeria is the most populous country in Africa.",
    "Nollywood is the second largest film industry in the world by volume.",
    "It has over 500 indigenous languages."
  ],
  "population": 223000000,
  "continent": "Africa",
  "id": "o0BO8jKFdY",
  "capital": "Abuja"
}, {
  "name": "North Macedonia",
  "info": "North Macedonia, a landlocked country in the Balkans, is known for its mountainous landscapes, lakes, and rich cultural heritage. Skopje, the capital, features a mix of Ottoman, Byzantine, and modern architecture, including ancient churches and historic bazaars. The country’s culture reflects Slavic and Mediterranean influences, with traditions in music, dance, and cuisine. Lake Ohrid, a UNESCO World Heritage Site, is both a natural and cultural treasure. North Macedonia celebrates Orthodox Christian festivals alongside local folk traditions. Agriculture, energy, and tourism are central to the economy. Despite its small size, the country has a proud identity shaped by centuries of history, balancing tradition with modern development.",
  "domain": ".mk",
  "phoneCode": "+389",
  "flagUrl": "https://flagcdn.com/w320/mk.png",
  "facts": [
    "Lake Ohrid is one of the oldest and deepest lakes in Europe.",
    "The country has a rich blend of Slavic and Mediterranean culture.",
    "Skopje features a mix of historic Ottoman architecture and modern buildings."
  ],
  "population": 2080000,
  "continent": "Europe",
  "id": "80XL0VMOTU",
  "capital": "Skopje"
}, {
  "name": "Norway",
  "info": "Norway, in Northern Europe, is renowned for its fjords, mountains, and Arctic landscapes. The country enjoys a high standard of living, robust social systems, and a strong economy based on oil, shipping, and renewable energy. Oslo, the capital, combines modern architecture with historical landmarks. Norwegian culture emphasizes outdoor activities, music, and literature, with traditions such as folk dancing and Viking heritage celebrated widely. Norway experiences long summer days and polar nights in the north. Tourism is significant, drawing visitors to the Northern Lights, fjords, and ski resorts. The country values environmental sustainability and conservation, preserving its natural beauty for future generations.",
  "domain": ".no",
  "phoneCode": "+47",
  "flagUrl": "https://flagcdn.com/w320/no.png",
  "facts": [
    "Norway is famous for its fjords and Northern Lights.",
    "It has one of the highest standards of living in the world.",
    "Vikings originated from Norway and neighboring regions."
  ],
  "population": 5500000,
  "continent": "Europe",
  "id": "HJbYzzPPhl",
  "capital": "Oslo"
}, {
  "name": "Oman",
  "info": "Oman, located on the southeastern coast of the Arabian Peninsula, is known for its desert landscapes, mountains, and historic ports. Muscat, the capital, features traditional architecture, forts, and vibrant souks. Omani culture emphasizes hospitality, Islamic traditions, and Bedouin heritage, reflected in music, dance, and festivals. The country has a long maritime history, with trade routes connecting it to Africa, India, and beyond. The economy relies on oil, gas, tourism, and fisheries. Oman’s natural beauty includes the Hajar Mountains, Wahiba Sands, and pristine beaches. Traditional crafts, such as silverwork and weaving, remain important, and the country is noted for preserving its cultural and environmental heritage.",
  "domain": ".om",
  "phoneCode": "+968",
  "flagUrl": "https://flagcdn.com/w320/om.png",
  "facts": [
    "Oman is known for its desert landscapes and mountains.",
    "The country has a rich maritime and trading history.",
    "Muscat is famous for its forts and traditional architecture."
  ],
  "population": 5100000,
  "continent": "Asia",
  "id": "SIXMaQj61Z",
  "capital": "Muscat"
}, {
  "name": "Pakistan",
  "info": "Pakistan, in South Asia, is a country of diverse landscapes including mountains, deserts, and rivers. The northern regions feature the Himalayas and Karakoram ranges, home to K2, the world’s second-highest peak. Islamabad, the capital, is a modern city, while Lahore and Karachi are cultural and economic hubs. Pakistani culture is influenced by Islamic traditions, Mughal history, and regional ethnic groups such as Punjabis, Sindhis, and Pashtuns. Festivals, music, poetry, and cuisine such as biryani and kebabs reflect this diversity. The economy includes agriculture, textiles, industry, and IT. Pakistan’s rich heritage, scenic beauty, and vibrant traditions make it a culturally and geographically significant nation.",
  "domain": ".pk",
  "phoneCode": "+92",
  "flagUrl": "https://flagcdn.com/w320/pk.png",
  "facts": [
    "Pakistan is home to K2, the second-highest mountain in the world.",
    "The Indus Valley Civilization, one of the world's oldest, was located here.",
    "Lahore is known for its Mughal architecture and vibrant culture."
  ],
  "population": 240000000,
  "continent": "Asia",
  "id": "J7wmGAR79p",
  "capital": "Islamabad"
}, {
  "name": "Palau",
  "info": "Palau, an island country in the western Pacific Ocean, consists of over 500 islands with tropical landscapes, coral reefs, and rich marine biodiversity. The capital, Ngerulmud, is located on Babeldaob island, while Koror is the main commercial center. Palauan culture emphasizes community, traditional navigation, and respect for nature. The economy relies on tourism, fishing, and subsistence agriculture. Palau is a popular destination for scuba diving and marine conservation efforts. Festivals, storytelling, and traditional ceremonies preserve the cultural heritage of the islands. Despite its small size, Palau is noted for sustainable tourism, pristine ecosystems, and a strong connection to ancestral traditions.",
  "domain": ".pw",
  "phoneCode": "+680",
  "flagUrl": "https://flagcdn.com/w320/pw.png",
  "facts": [
    "Palau is famous for its coral reefs and marine biodiversity.",
    "Traditional navigation and community life are central to culture.",
    "Tourism, especially diving, is a key part of the economy."
  ],
  "population": 18000,
  "continent": "Oceania",
  "id": "EdIlTUaH43",
  "capital": "Ngerulmud"
}, {
  "name": "Palestine",
  "info": "Palestine, located in the Middle East, comprises the West Bank and Gaza Strip. It has a rich historical and cultural heritage, with cities like Jerusalem, Bethlehem, and Hebron hosting significant religious sites. Palestinian culture blends Arab traditions, Islamic and Christian heritage, and local customs. Traditional music, dance, embroidery, and cuisine are integral to daily life. The economy is challenged by political conflicts but relies on agriculture, services, and international aid. Palestinians celebrate festivals, religious events, and maintain strong family and community bonds. Despite political difficulties, Palestinian society is marked by resilience, pride in heritage, and preservation of historical and cultural identity.",
  "domain": ".ps",
  "phoneCode": "+970",
  "flagUrl": "https://flagcdn.com/w320/ps.png",
  "facts": [
    "Palestine has a rich religious and historical heritage.",
    "Olive cultivation is an important traditional practice.",
    "Cultural traditions include music, dance, and embroidery."
  ],
  "population": 5100000,
  "continent": "Asia",
  "id": "lqFm3451YU",
  "capital": "Ramallah"
}, {
  "name": "Panama",
  "info": "Panama, in Central America, is known for the Panama Canal, connecting the Atlantic and Pacific Oceans, facilitating global trade. Panama City, the capital, blends modern skyscrapers with historic districts. The country has tropical rainforests, mountains, and coastal beaches. Panamanian culture is a mix of indigenous, African, and Spanish influences, reflected in music, dance, festivals, and cuisine. Agriculture, banking, commerce, and tourism are key economic sectors. The economy benefits from its strategic location and the canal. Traditional festivals, folklore, and the vibrant Carnival showcase Panama’s cultural diversity. The country is also a hub for biodiversity, with protected national parks and abundant wildlife.",
  "domain": ".pa",
  "phoneCode": "+507",
  "flagUrl": "https://flagcdn.com/w320/pa.png",
  "facts": [
    "Panama is home to the famous Panama Canal.",
    "Panamanian culture is a blend of indigenous, African, and Spanish traditions.",
    "The country has tropical rainforests and rich biodiversity."
  ],
  "population": 4500000,
  "continent": "North America",
  "id": "0kpdq4moC0",
  "capital": "Panama City"
}, {
  "name": "Papua New Guinea",
  "info": "Papua New Guinea, located in Oceania, occupies the eastern half of the island of New Guinea and numerous smaller islands. The country is renowned for its cultural and linguistic diversity, with over 800 languages spoken and a variety of tribal traditions. Papua New Guinea has dense rainforests, mountains, and coral reefs, supporting unique wildlife and ecosystems. Port Moresby is the capital, while local communities maintain traditional lifestyles. The economy relies on agriculture, mining, and forestry. Festivals, traditional dances, and art play a key role in preserving cultural heritage. Despite challenges in infrastructure and development, the nation has a rich cultural identity and close relationship with its natural environment.",
  "domain": ".pg",
  "phoneCode": "+675",
  "flagUrl": "https://flagcdn.com/w320/pg.png",
  "facts": [
    "Papua New Guinea has over 800 indigenous languages.",
    "The country has dense rainforests and rich biodiversity.",
    "Traditional ceremonies and dances are central to cultural life."
  ],
  "population": 9000000,
  "continent": "Oceania",
  "id": "kI3rxwvblG",
  "capital": "Port Moresby"
}, {
  "name": "Paraguay",
  "info": "Paraguay, a landlocked country in South America, is known for its rivers, forests, and subtropical landscapes. Asunción, the capital, blends colonial architecture with modern development. Paraguay’s culture is influenced by Guarani indigenous heritage and Spanish colonial history, reflected in language, music, and cuisine. The country celebrates traditional festivals, including folk music and dance, and maintains a strong sense of community. Agriculture, including soy, corn, and cattle, is central to the economy. The country is known for its bilingualism, with Spanish and Guarani as official languages. Paraguay’s natural environment features the Gran Chaco and Paraguay River, supporting biodiversity and traditional livelihoods.",
  "domain": ".py",
  "phoneCode": "+595",
  "flagUrl": "https://flagcdn.com/w320/py.png",
  "facts": [
    "Paraguay is a bilingual nation with Spanish and Guarani languages.",
    "The Paraguay River is a major waterway in South America.",
    "Folk music and dance are integral to cultural traditions."
  ],
  "population": 7100000,
  "continent": "South America",
  "id": "8VNqao1CYD",
  "capital": "Asunción"
}, {
  "name": "Peru",
  "info": "Peru, in western South America, is renowned for its Andes Mountains, Amazon rainforest, and rich Inca heritage. Lima, the capital, combines colonial architecture with modern urban life. Peru is home to Machu Picchu, the ancient Inca citadel, and other archaeological sites. Peruvian culture blends indigenous traditions with Spanish influences, visible in festivals, music, dance, and cuisine, such as ceviche and quinoa dishes. Agriculture, mining, and tourism are key economic sectors. Festivals like Inti Raymi celebrate Inca heritage and Andean traditions. Peru’s biodiversity ranges from mountains and deserts to tropical rainforest, offering unique flora and fauna. The country values both cultural preservation and natural conservation.",
  "domain": ".pe",
  "phoneCode": "+51",
  "flagUrl": "https://flagcdn.com/w320/pe.png",
  "facts": [
    "Machu Picchu is an iconic Inca citadel and UNESCO World Heritage Site.",
    "Peru has diverse ecosystems from Andes to Amazon rainforest.",
    "Traditional festivals reflect a blend of indigenous and Spanish cultures."
  ],
  "population": 33500000,
  "continent": "South America",
  "id": "csZKWFlQaz",
  "capital": "Lima"
}, {
  "name": "Philippines",
  "info": "The Philippines, an archipelago in Southeast Asia, consists of over 7,000 islands with tropical beaches, mountains, and rich biodiversity. Manila, the capital, is a bustling city with Spanish colonial architecture and modern districts. Filipino culture blends indigenous, Spanish, American, and Asian influences, evident in language, religion, festivals, and cuisine. Catholicism plays a central role, with festivals such as Sinulog and Ati-Atihan celebrated nationwide. The economy relies on agriculture, manufacturing, services, and remittances from overseas workers. Traditional music, dance, and crafts remain important, and the islands are known for their hospitality. Tourism, coastal resources, and cultural heritage contribute to national identity and pride.",
  "domain": ".ph",
  "phoneCode": "+63",
  "flagUrl": "https://flagcdn.com/w320/ph.png",
  "facts": [
    "The Philippines consists of over 7,000 islands.",
    "Festivals like Sinulog celebrate religion and culture.",
    "Filipino culture blends indigenous, Spanish, American, and Asian influences."
  ],
  "population": 116000000,
  "continent": "Asia",
  "id": "1vzHSts3GX",
  "capital": "Manila"
}, {
  "name": "Poland",
  "info": "Poland, in Central Europe, features diverse landscapes including mountains, forests, and Baltic coastlines. Warsaw, the capital, blends modern architecture with historical sites rebuilt after World War II. Poland’s culture is shaped by Slavic heritage, Catholicism, and European history, visible in music, literature, festivals, and cuisine. Cities like Kraków and Gdańsk are rich in medieval and Renaissance architecture. The economy is diverse, including manufacturing, agriculture, and technology. Poland celebrates traditional holidays and folk festivals, and classical music, particularly Chopin’s works, plays a central role in cultural life. The country values education, history, and national identity, maintaining vibrant cultural expressions alongside modern development.",
  "domain": ".pl",
  "phoneCode": "+48",
  "flagUrl": "https://flagcdn.com/w320/pl.png",
  "facts": [
    "Poland has a rich medieval and Renaissance architectural heritage.",
    "Famous composer Frédéric Chopin was Polish.",
    "The country has diverse landscapes from mountains to Baltic coastlines."
  ],
  "population": 38500000,
  "continent": "Europe",
  "id": "Y71sLYwhyY",
  "capital": "Warsaw"
}, {
  "name": "Portugal",
  "info": "Portugal, located on the Iberian Peninsula in southwestern Europe, is known for its Atlantic coastline, historic cities, and maritime heritage. Lisbon, the capital, features historic neighborhoods, monuments, and vibrant culture. Porto, known for wine production, is famous for its riverside architecture. Portuguese culture includes Fado music, traditional cuisine such as bacalhau, and festivals celebrating religion and local traditions. Portugal has a Mediterranean climate, picturesque landscapes, and islands such as Madeira and the Azores. The economy relies on tourism, agriculture, and services. Portugal’s explorers played a significant role in global maritime history, and the nation preserves a rich cultural and historical legacy.",
  "domain": ".pt",
  "phoneCode": "+351",
  "flagUrl": "https://flagcdn.com/w320/pt.png",
  "facts": [
    "Portugal has a long Atlantic coastline and historic maritime heritage.",
    "Fado is a traditional Portuguese music genre.",
    "Lisbon and Porto are cultural and historical hubs."
  ],
  "population": 10300000,
  "continent": "Europe",
  "id": "7Sk3QTInZw",
  "capital": "Lisbon"
}, {
  "name": "Qatar",
  "info": "Qatar, a small country on the northeastern coast of the Arabian Peninsula, is known for its wealth, modern skyline, and natural gas reserves. Doha, the capital, features futuristic architecture, cultural institutions, and museums like the Museum of Islamic Art. Qatari culture blends Bedouin traditions with Islamic heritage, emphasizing hospitality, music, and festivals. The economy is dominated by oil and natural gas, with significant investment in education, tourism, and sports, including hosting global events like the FIFA World Cup. The desert landscape, coastal beaches, and cultural festivals make Qatar a unique blend of tradition and modernity. Traditional crafts, falconry, and camel racing remain important cultural practices.",
  "domain": ".qa",
  "phoneCode": "+974",
  "flagUrl": "https://flagcdn.com/w320/qa.png",
  "facts": [
    "Qatar has one of the highest per capita incomes in the world.",
    "Doha is known for futuristic architecture and museums.",
    "The country hosted the FIFA World Cup in 2022."
  ],
  "population": 3000000,
  "continent": "Asia",
  "id": "A5Yq6yL7KF",
  "capital": "Doha"
}, {
  "name": "Romania",
  "info": "Romania, in Eastern Europe, features scenic landscapes including the Carpathian Mountains, Black Sea coast, and rolling plains. Bucharest, the capital, is known for its mix of historical and modern architecture. Romania’s culture combines Latin heritage, Orthodox Christianity, and influences from neighboring countries, reflected in music, dance, and festivals. The country is famous for medieval castles, including Bran Castle, often associated with Dracula legends. Romania’s economy includes agriculture, industry, and services, with growing technology and tourism sectors. Folk traditions, crafts, and gastronomy are celebrated, and natural parks offer rich biodiversity. Romania maintains a strong national identity while embracing European integration and cultural preservation.",
  "domain": ".ro",
  "phoneCode": "+40",
  "flagUrl": "https://flagcdn.com/w320/ro.png",
  "facts": [
    "Bran Castle is often linked to the Dracula legend.",
    "Romania has the Carpathian Mountains and Black Sea coast.",
    "Traditional folk music and dance remain popular."
  ],
  "population": 19400000,
  "continent": "Europe",
  "id": "ygbEILBJcn",
  "capital": "Bucharest"
}, {
  "name": "Russia",
  "info": "Russia, the world’s largest country by area, spans Eastern Europe and northern Asia, with diverse landscapes including tundra, taiga, mountains, and steppes. Moscow, the capital, is a political, cultural, and economic center, while St. Petersburg is famous for historic architecture and art. Russia has a rich cultural heritage, including literature, music, ballet, and visual arts, influenced by centuries of history and multiple ethnic groups. The economy relies on natural resources, industry, and technology. Russian culture is reflected in festivals, Orthodox Christianity traditions, and culinary specialties. Despite its vast size, Russia maintains a cohesive national identity, with deep connections to history, arts, and natural beauty.",
  "domain": ".ru",
  "phoneCode": "+7",
  "flagUrl": "https://flagcdn.com/w320/ru.png",
  "facts": [
    "Russia is the largest country in the world by land area.",
    "It has diverse landscapes from tundra to mountains and forests.",
    "Russian literature, ballet, and music are internationally renowned."
  ],
  "population": 146000000,
  "continent": "Europe/Asia",
  "id": "aErYjYXk8N",
  "capital": "Moscow"
}, {
  "name": "Rwanda",
  "info": "Rwanda, in East Africa, is known as the 'Land of a Thousand Hills' due to its mountainous terrain and scenic landscapes. Kigali, the capital, is modern and clean, with memorials commemorating the 1994 genocide. Rwanda has a strong focus on conservation, particularly for mountain gorillas in Volcanoes National Park. The population is predominantly Hutu, Tutsi, and Twa, with cultural traditions including music, dance, and storytelling. Agriculture, including coffee and tea, is central to the economy, alongside growing tourism. Festivals, community events, and traditional crafts are important aspects of Rwandan culture. Despite past challenges, Rwanda has made significant social and economic progress while preserving its rich heritage and natural environment.",
  "domain": ".rw",
  "phoneCode": "+250",
  "flagUrl": "https://flagcdn.com/w320/rw.png",
  "facts": [
    "Rwanda is called the 'Land of a Thousand Hills'.",
    "Mountain gorilla conservation is a key focus.",
    "Kigali is noted for cleanliness and modern development."
  ],
  "population": 13300000,
  "continent": "Africa",
  "id": "XqlOzlRJ8X",
  "capital": "Kigali"
}, {
  "name": "Saint Kitts and Nevis",
  "info": "Saint Kitts and Nevis, a twin-island nation in the Caribbean, is known for its volcanic landscapes, beaches, and tropical climate. Basseterre, the capital of Saint Kitts, features colonial architecture and vibrant local markets. The islands have a rich Afro-Caribbean culture, with music, dance, and festivals such as Carnival celebrated annually. The economy relies on tourism, agriculture, and offshore finance. Traditional crafts, local cuisine, and community events highlight the islands’ cultural heritage. Scenic mountains, rainforests, and coral reefs make Saint Kitts and Nevis a popular destination for eco-tourism and beach vacations, offering a blend of natural beauty and cultural richness.",
  "domain": ".kn",
  "phoneCode": "+1-869",
  "flagUrl": "https://flagcdn.com/w320/kn.png",
  "facts": [
    "Saint Kitts and Nevis are the smallest sovereign state in the Western Hemisphere by population.",
    "The islands have volcanic landscapes and tropical beaches.",
    "Carnival is a major cultural festival."
  ],
  "population": 52000,
  "continent": "North America",
  "id": "q39rs4YPfW",
  "capital": "Basseterre"
}, {
  "name": "Saint Lucia",
  "info": "Saint Lucia, in the Caribbean, is famed for its volcanic beaches, rainforests, and iconic Pitons mountains. Castries, the capital, is a hub for commerce and culture, while the island maintains a vibrant Afro-Caribbean heritage expressed through music, dance, and festivals. Tourism is the main economic driver, with eco-tourism, sailing, and cultural tours attracting visitors. Traditional cuisine, crafts, and Creole culture are central to daily life. The island celebrates festivals such as the Saint Lucia Jazz & Arts Festival, blending local music with international performances. Saint Lucia balances natural beauty with cultural expression, offering a unique Caribbean experience.",
  "domain": ".lc",
  "phoneCode": "+1-758",
  "flagUrl": "https://flagcdn.com/w320/lc.png",
  "facts": [
    "Saint Lucia is known for the Pitons, volcanic mountains.",
    "The island has lush rainforests and beautiful beaches.",
    "Saint Lucia Jazz & Arts Festival is a major cultural event."
  ],
  "population": 183000,
  "continent": "North America",
  "id": "SEx3zatMii",
  "capital": "Castries"
}, {
  "name": "Saint Vincent and the Grenadines",
  "info": "Saint Vincent and the Grenadines, in the Caribbean, consists of the main island Saint Vincent and a chain of smaller islands. Kingstown, the capital, features colonial architecture and local markets. The islands are known for beaches, coral reefs, and volcanic landscapes. The culture blends African, Carib, and European influences, expressed in music, festivals, and cuisine. Agriculture, particularly banana farming, and tourism are central to the economy. Traditional ceremonies, storytelling, and local crafts maintain cultural heritage. The islands attract visitors for sailing, diving, and eco-tourism, highlighting their natural beauty and vibrant cultural identity.",
  "domain": ".vc",
  "phoneCode": "+1-784",
  "flagUrl": "https://flagcdn.com/w320/vc.png",
  "facts": [
    "Saint Vincent and the Grenadines are known for sailing and diving tourism.",
    "The islands have volcanic landscapes and coral reefs.",
    "Agriculture, especially bananas, is important to the economy."
  ],
  "population": 110000,
  "continent": "North America",
  "id": "nE4fZiZPwo",
  "capital": "Kingstown"
}, {
  "name": "Samoa",
  "info": "Samoa, an island nation in the South Pacific, consists of two main islands and several smaller ones, known for lush landscapes, volcanic mountains, and beaches. Apia, the capital, blends colonial architecture with local markets. Samoan culture emphasizes community, traditional ceremonies, dance, and music, with the 'fa’a Samoa' way of life guiding daily interactions. Agriculture, fishing, and remittances are key economic activities. Festivals and traditional tattooing practices preserve heritage. Samoa attracts tourists for its natural beauty, waterfalls, and cultural experiences. Despite its small size, the country maintains a strong sense of identity and connection to traditions and the environment.",
  "domain": ".ws",
  "phoneCode": "+685",
  "flagUrl": "https://flagcdn.com/w320/ws.png",
  "facts": [
    "Samoa practices the 'fa’a Samoa' traditional way of life.",
    "The islands feature volcanic landscapes and lush forests.",
    "Traditional dance and tattooing are important cultural practices."
  ],
  "population": 200000,
  "continent": "Oceania",
  "id": "LxCQhJf5nt",
  "capital": "Apia"
}, {
  "name": "San Marino",
  "info": "San Marino, a microstate in Southern Europe, is completely surrounded by Italy and is one of the world’s oldest republics. The capital, also called San Marino, is situated on Mount Titano, featuring medieval architecture, fortresses, and cobblestone streets. San Marino maintains a strong cultural heritage with traditions, festivals, and historical ceremonies. The economy relies on tourism, banking, and small-scale manufacturing. Despite its small size, San Marino preserves independence, culture, and identity. The country celebrates national festivals, medieval re-enactments, and religious events, attracting visitors interested in history and heritage. Its location offers panoramic views of the surrounding Italian countryside.",
  "domain": ".sm",
  "phoneCode": "+378",
  "flagUrl": "https://flagcdn.com/w320/sm.png",
  "facts": [
    "San Marino is one of the world’s oldest republics.",
    "The capital is located on Mount Titano.",
    "Tourism and banking are central to the economy."
  ],
  "population": 34000,
  "continent": "Europe",
  "id": "pPu7zpR7H3",
  "capital": "San Marino"
}, {
  "name": "São Tomé and Príncipe",
  "info": "São Tomé and Príncipe, an island nation in the Gulf of Guinea, consists of two main islands with volcanic origins, tropical forests, and beautiful coastlines. São Tomé, the capital, features colonial architecture and local markets. The culture blends African and Portuguese influences, evident in music, dance, festivals, and cuisine. The economy relies on cocoa production, fishing, and tourism. Traditional crafts and community events play important roles in preserving cultural identity. The islands are recognized for biodiversity, with unique plant and animal species, attracting eco-tourists and researchers. Despite limited resources, São Tomé and Príncipe maintains a peaceful and culturally rich environment.",
  "domain": ".st",
  "phoneCode": "+239",
  "flagUrl": "https://flagcdn.com/w320/st.png",
  "facts": [
    "São Tomé and Príncipe is Africa’s smallest Portuguese-speaking country.",
    "The islands are volcanic with tropical forests and unique biodiversity.",
    "Cocoa production is a major economic activity."
  ],
  "population": 220000,
  "continent": "Africa",
  "id": "ektubGxy16",
  "capital": "São Tomé"
}, {
  "name": "Saudi Arabia",
  "info": "Saudi Arabia, located on the Arabian Peninsula, is known for its vast deserts, oil wealth, and Islamic heritage. Riyadh, the capital, is a modern city with skyscrapers and cultural institutions. The country is home to the holy cities of Mecca and Medina, attracting millions of pilgrims annually. Saudi culture emphasizes Islamic traditions, hospitality, and tribal heritage. The economy relies heavily on oil exports, but diversification efforts include tourism, technology, and entertainment. Traditional music, cuisine, and festivals reflect Bedouin roots and regional history. Despite rapid modernization, Saudi Arabia preserves religious and cultural identity, balancing tradition with contemporary development.",
  "domain": ".sa",
  "phoneCode": "+966",
  "flagUrl": "https://flagcdn.com/w320/sa.png",
  "facts": [
    "Saudi Arabia is home to Mecca and Medina, Islam's holiest cities.",
    "Oil is the main driver of the economy.",
    "Traditional Bedouin culture influences daily life."
  ],
  "population": 35500000,
  "continent": "Asia",
  "id": "pHOlMfYUUc",
  "capital": "Riyadh"
}, {
  "name": "Senegal",
  "info": "Senegal, in West Africa, features diverse landscapes including savannas, beaches, and the Sahel region. Dakar, the capital, is a vibrant cultural and economic center. Senegalese culture blends African traditions with French colonial influence, reflected in music, dance, and festivals like the Dakar Biennale. Islam is predominant, shaping social and cultural life. Agriculture, fishing, and tourism are key economic sectors. Traditional crafts, storytelling, and cuisine are important cultural aspects. Senegal is known for its hospitality, music styles like Mbalax, and community cohesion. The country emphasizes environmental conservation and preserving its rich cultural heritage.",
  "domain": ".sn",
  "phoneCode": "+221",
  "flagUrl": "https://flagcdn.com/w320/sn.png",
  "facts": [
    "Dakar is a major cultural and economic hub in West Africa.",
    "Mbalax music is a popular Senegalese genre.",
    "Senegal has savannas, beaches, and Sahel landscapes."
  ],
  "population": 16800000,
  "continent": "Africa",
  "id": "H9Ze7O4tjc",
  "capital": "Dakar"
}, {
  "name": "Serbia",
  "info": "Serbia, in Southeast Europe, is characterized by its rolling plains, rivers, and mountainous regions. Belgrade, the capital, is a historic and cultural hub with a mix of architecture from Ottoman, Austro-Hungarian, and modern influences. Serbian culture includes Orthodox Christian traditions, music, dance, and cuisine. Festivals celebrate folk heritage and contemporary arts. The economy is diverse, including agriculture, industry, and services. Historical sites, monasteries, and cultural institutions reflect a rich past. Serbia balances traditional customs with modern development, maintaining a strong sense of national identity and community life.",
  "domain": ".rs",
  "phoneCode": "+381",
  "flagUrl": "https://flagcdn.com/w320/rs.png",
  "facts": [
    "Belgrade is known for its historic architecture and cultural life.",
    "Serbia has rich Orthodox Christian traditions.",
    "The country features plains, rivers, and mountains."
  ],
  "population": 7000000,
  "continent": "Europe",
  "id": "z9Y5tKZmZ4",
  "capital": "Belgrade"
}, {
  "name": "Seychelles",
  "info": "Seychelles, an archipelago in the Indian Ocean, is famous for its pristine beaches, coral reefs, and biodiversity. Victoria, the capital, is a small city with colonial charm. The culture blends African, French, and British influences, reflected in Creole cuisine, music, and festivals. Tourism and fishing are the main economic activities. The islands are renowned for endemic species of flora and fauna, nature reserves, and marine conservation. Cultural traditions, including dance and storytelling, preserve the heritage of the islands. Seychelles attracts travelers seeking natural beauty, eco-tourism, and a tranquil tropical environment.",
  "domain": ".sc",
  "phoneCode": "+248",
  "flagUrl": "https://flagcdn.com/w320/sc.png",
  "facts": [
    "Seychelles is known for pristine beaches and coral reefs.",
    "The culture is a mix of African, French, and British influences.",
    "Tourism and fishing drive the economy."
  ],
  "population": 98000,
  "continent": "Africa",
  "id": "HJQ5a443uW",
  "capital": "Victoria"
}, {
  "name": "Sierra Leone",
  "info": "Sierra Leone, in West Africa, features coastal plains, mountains, and tropical rainforests. Freetown, the capital, is a historic port city with colonial architecture and vibrant markets. Sierra Leonean culture is rich in music, dance, storytelling, and traditions of ethnic groups such as the Mende and Temne. Agriculture, mining (especially diamonds), and fishing are central to the economy. Festivals celebrate religious and cultural heritage. Despite historical challenges including civil conflict, Sierra Leone maintains resilient communities and cultural continuity, emphasizing hospitality and local customs.",
  "domain": ".sl",
  "phoneCode": "+232",
  "flagUrl": "https://flagcdn.com/w320/sl.png",
  "facts": [
    "Freetown was founded as a settlement for freed slaves.",
    "Sierra Leone is rich in diamonds and mineral resources.",
    "Music and dance are central to cultural traditions."
  ],
  "population": 8200000,
  "continent": "Africa",
  "id": "QuV5Ff2klF",
  "capital": "Freetown"
}, {
  "name": "Singapore",
  "info": "Singapore, a city-state in Southeast Asia, is a global financial hub known for its modern skyline, efficient infrastructure, and multicultural society. The population is a mix of Chinese, Malay, Indian, and other communities, reflected in cuisine, festivals, and cultural institutions. The economy is driven by finance, trade, technology, and tourism. Singapore maintains a clean, green urban environment with gardens, parks, and sustainable initiatives. Cultural festivals, museums, and performing arts showcase the city-state's rich heritage. The government emphasizes education, innovation, and economic growth, balancing modernity with respect for tradition and diversity.",
  "domain": ".sg",
  "phoneCode": "+65",
  "flagUrl": "https://flagcdn.com/w320/sg.png",
  "facts": [
    "Singapore is a major financial and trade hub in Asia.",
    "The population is ethnically diverse, including Chinese, Malay, and Indian communities.",
    "The city-state is renowned for cleanliness and green urban planning."
  ],
  "population": 5700000,
  "continent": "Asia",
  "id": "IJNKSQauEN",
  "capital": "Singapore"
}, {
  "name": "Slovakia",
  "info": "Slovakia, in Central Europe, is known for its mountainous terrain, castles, and historic towns. Bratislava, the capital, is a cultural and economic center with medieval and modern architecture. Slovak culture emphasizes folk traditions, music, dance, and crafts. Festivals celebrate national history and regional customs. The economy includes industry, services, and tourism. The High Tatras mountains offer outdoor recreation, while historical sites reflect centuries of Central European heritage. Slovakia balances tradition with modern development, maintaining a strong cultural identity.",
  "domain": ".sk",
  "phoneCode": "+421",
  "flagUrl": "https://flagcdn.com/w320/sk.png",
  "facts": [
    "Slovakia is known for the High Tatras mountains and castles.",
    "Bratislava has medieval and modern architecture.",
    "Folk music and crafts are important cultural elements."
  ],
  "population": 5450000,
  "continent": "Europe",
  "id": "TBBtmuKNu7",
  "capital": "Bratislava"
}, {
  "name": "Slovenia",
  "info": "Slovenia, in Central Europe, features mountains, lakes, forests, and a small Adriatic coastline. Ljubljana, the capital, combines historical architecture with modern urban development. Slovenian culture blends Slavic heritage with Central European influences, visible in music, literature, festivals, and cuisine. Outdoor activities like skiing, hiking, and water sports are popular due to the country’s diverse terrain. Tourism, industry, and services support the economy. Slovenia emphasizes environmental protection and cultural preservation. Festivals, folk traditions, and crafts are important to national identity.",
  "domain": ".si",
  "phoneCode": "+386",
  "flagUrl": "https://flagcdn.com/w320/si.png",
  "facts": [
    "Slovenia has mountains, lakes, and a small Adriatic coastline.",
    "Ljubljana is a blend of historical and modern architecture.",
    "Outdoor activities like hiking and skiing are popular."
  ],
  "population": 2100000,
  "continent": "Europe",
  "id": "i1xT25Xbu4",
  "capital": "Ljubljana"
}, {
  "name": "Solomon Islands",
  "info": "The Solomon Islands, in Oceania, consist of nearly 1,000 islands with tropical forests, coral reefs, and diverse marine life. Honiara, the capital, is a port city on Guadalcanal. Solomon Islands culture emphasizes Melanesian traditions, including music, dance, and community ceremonies. Subsistence agriculture, fishing, and tourism are central to the economy. The islands have rich biodiversity and are known for World War II historical sites. Traditional crafts, storytelling, and cultural festivals preserve heritage. The nation’s natural beauty attracts ecotourists seeking adventure and marine experiences.",
  "domain": ".sb",
  "phoneCode": "+677",
  "flagUrl": "https://flagcdn.com/w320/sb.png",
  "facts": [
    "The Solomon Islands have nearly 1,000 islands with tropical landscapes.",
    "Melanesian traditions influence culture and community life.",
    "World War II sites are significant historical attractions."
  ],
  "population": 700000,
  "continent": "Oceania",
  "id": "a5126lNo3G",
  "capital": "Honiara"
}, {
  "name": "Somalia",
  "info": "Somalia, in the Horn of Africa, features arid landscapes, plateaus, and a long coastline along the Indian Ocean. Mogadishu, the capital, is a historic port city. Somali culture emphasizes clan traditions, poetry, music, and Islamic heritage. Livestock, agriculture, and trade are central to the economy. Despite political challenges, the Somali people maintain strong social bonds and cultural identity. Traditional crafts, oral storytelling, and festivals are integral. Coastal areas and natural landscapes provide unique ecological and economic resources. Somalia’s culture reflects resilience, hospitality, and the preservation of centuries-old traditions.",
  "domain": ".so",
  "phoneCode": "+252",
  "flagUrl": "https://flagcdn.com/w320/so.png",
  "facts": [
    "Somalia has a long coastline along the Indian Ocean.",
    "Poetry and oral storytelling are central to Somali culture.",
    "Livestock and trade are major economic activities."
  ],
  "population": 17000000,
  "continent": "Africa",
  "id": "la2ZlaFYGg",
  "capital": "Mogadishu"
}, {
  "name": "South Africa",
  "info": "South Africa, at the southern tip of Africa, has diverse landscapes including mountains, savannas, deserts, and coastlines. Pretoria, the administrative capital, and Cape Town, known for Table Mountain, are key cities. South Africa is culturally diverse, with 11 official languages and multiple ethnic groups. Music, dance, art, and festivals celebrate heritage. The economy is diverse, including mining, agriculture, manufacturing, and tourism. Wildlife and national parks attract tourists globally. South Africa has a history of apartheid and struggle for equality, influencing its modern social and political landscape. Traditional and modern cultures coexist, creating a vibrant and multifaceted society.",
  "domain": ".za",
  "phoneCode": "+27",
  "flagUrl": "https://flagcdn.com/w320/za.png",
  "facts": [
    "South Africa has 11 official languages and diverse cultures.",
    "Table Mountain and national parks are major tourist attractions.",
    "The country has a history of apartheid and social transformation."
  ],
  "population": 60000000,
  "continent": "Africa",
  "id": "WSTJL2Hnvz",
  "capital": "Pretoria"
}, {
  "name": "South Sudan",
  "info": "South Sudan, in East-Central Africa, is the world’s youngest country, gaining independence in 2011. Juba, the capital, is developing as an administrative and cultural center. The country features tropical forests, savannas, and the White Nile. South Sudanese culture is diverse, with multiple ethnic groups, traditional music, dance, and community rituals. Agriculture, livestock, and oil production are central to the economy. Despite conflicts and developmental challenges, the people maintain strong cultural traditions and community resilience. Festivals, storytelling, and local crafts preserve heritage and identity. The country’s natural environment provides potential for biodiversity and agriculture.",
  "domain": ".ss",
  "phoneCode": "+211",
  "flagUrl": "https://flagcdn.com/w320/ss.png",
  "facts": [
    "South Sudan became independent in 2011, the world’s youngest country.",
    "The White Nile flows through South Sudan.",
    "Multiple ethnic groups maintain diverse cultural traditions."
  ],
  "population": 12000000,
  "continent": "Africa",
  "id": "JpTgFFlZTj",
  "capital": "Juba"
}, {
  "name": "Spain",
  "info": "Spain, located in Southwestern Europe, features diverse landscapes including beaches, mountains, and plains. Madrid, the capital, is a vibrant cultural and political center, while Barcelona is known for its architecture and art. Spanish culture blends historical influences from Romans, Moors, and Christians, reflected in music, dance, cuisine, and festivals such as flamenco and La Tomatina. Tourism, agriculture, and industry drive the economy. Spain has a Mediterranean climate in much of the country, with rich traditions in art, literature, and gastronomy. Regional identities, such as Catalonia and Andalusia, contribute to the country’s cultural diversity, preserving local languages, customs, and folklore.",
  "domain": ".es",
  "phoneCode": "+34",
  "flagUrl": "https://flagcdn.com/w320/es.png",
  "facts": [
    "Spain is famous for flamenco music and dance.",
    "The country has diverse landscapes from beaches to mountains.",
    "Barcelona is known for its unique architecture by Antoni Gaudí."
  ],
  "population": 47000000,
  "continent": "Europe",
  "id": "NmSawiyzEn",
  "capital": "Madrid"
}, {
  "name": "Sri Lanka",
  "info": "Sri Lanka, an island nation in South Asia, is known for its tropical beaches, lush highlands, and ancient Buddhist heritage. Colombo is the commercial capital, while Kandy and Anuradhapura are historic cities. Sri Lankan culture blends Sinhalese, Tamil, and colonial influences, expressed in music, dance, festivals, and cuisine such as rice and curry. Tea production, tourism, and agriculture are important economic sectors. Natural landscapes include rainforests, mountains, and national parks with diverse wildlife. Cultural festivals, religious ceremonies, and traditional crafts preserve the rich heritage of the island, offering a vibrant blend of nature and culture.",
  "domain": ".lk",
  "phoneCode": "+94",
  "flagUrl": "https://flagcdn.com/w320/lk.png",
  "facts": [
    "Sri Lanka is famous for tea plantations and tropical landscapes.",
    "Ancient Buddhist heritage sites include Anuradhapura and Kandy.",
    "The culture blends Sinhalese, Tamil, and colonial influences."
  ],
  "population": 22000000,
  "continent": "Asia",
  "id": "STPWQTsmZY",
  "capital": "Colombo"
}, {
  "name": "Sudan",
  "info": "Sudan, in northeastern Africa, features deserts, the Nile River, and fertile plains. Khartoum, the capital, lies at the confluence of the Blue and White Nile. Sudanese culture is influenced by Arab, African, and Islamic traditions, reflected in music, art, clothing, and cuisine. Agriculture, livestock, and oil production are central to the economy. Sudan has a rich archaeological heritage, including Nubian pyramids and ancient trading centers. Festivals, traditional music, and community life are important cultural aspects. Despite political and economic challenges, Sudan maintains strong social bonds and cultural identity.",
  "domain": ".sd",
  "phoneCode": "+249",
  "flagUrl": "https://flagcdn.com/w320/sd.png",
  "facts": [
    "Sudan lies at the confluence of the Blue and White Nile.",
    "It has Nubian pyramids and ancient archaeological sites.",
    "Agriculture and livestock are central to the economy."
  ],
  "population": 45000000,
  "continent": "Africa",
  "id": "3d1iVZCiMJ",
  "capital": "Khartoum"
}, {
  "name": "Suriname",
  "info": "Suriname, in South America, is known for its tropical rainforests, rivers, and cultural diversity. Paramaribo, the capital, has colonial Dutch architecture and vibrant local markets. Surinamese culture reflects African, Asian, and European influences, expressed in language, religion, cuisine, and festivals. Mining, agriculture, and services are key economic sectors. The country maintains rich biodiversity with national parks and protected areas. Traditional crafts, music, and community celebrations preserve cultural heritage. Suriname’s blend of natural beauty and multicultural society makes it unique in the South American context.",
  "domain": ".sr",
  "phoneCode": "+597",
  "flagUrl": "https://flagcdn.com/w320/sr.png",
  "facts": [
    "Suriname has tropical rainforests and rich biodiversity.",
    "Paramaribo features colonial Dutch architecture.",
    "The culture is influenced by African, Asian, and European traditions."
  ],
  "population": 600000,
  "continent": "South America",
  "id": "U6TtxuDVox",
  "capital": "Paramaribo"
}, {
  "name": "Sweden",
  "info": "Sweden, in Northern Europe, is known for its forests, lakes, and archipelagos. Stockholm, the capital, combines modernity with historical architecture. Swedish culture emphasizes equality, innovation, and outdoor activities. Traditional music, festivals, and cuisine reflect a rich heritage, while design and technology are globally recognized. The economy is diversified, with manufacturing, technology, and services contributing significantly. Sweden values sustainability and environmental conservation. Midsummer celebrations, folk traditions, and cultural institutions preserve Swedish identity, balancing modernity with a strong connection to nature and heritage.",
  "domain": ".se",
  "phoneCode": "+46",
  "flagUrl": "https://flagcdn.com/w320/se.png",
  "facts": [
    "Sweden has extensive forests, lakes, and islands.",
    "Stockholm blends historical and modern architecture.",
    "Midsummer is an important cultural festival."
  ],
  "population": 10500000,
  "continent": "Europe",
  "id": "AQMk30jiDx",
  "capital": "Stockholm"
}, {
  "name": "Switzerland",
  "info": "Switzerland, in Central Europe, is renowned for the Alps, lakes, and efficient infrastructure. Bern is the de facto capital, while Zurich and Geneva are major financial centers. Swiss culture emphasizes neutrality, precision, and multilingualism, with German, French, Italian, and Romansh spoken. The country celebrates traditional festivals, music, and culinary specialties such as cheese and chocolate. Tourism, finance, and manufacturing are key economic sectors. Switzerland maintains high standards of living, environmental conservation, and cultural preservation. Historical towns, ski resorts, and scenic landscapes make it a popular tourist destination.",
  "domain": ".ch",
  "phoneCode": "+41",
  "flagUrl": "https://flagcdn.com/w320/ch.png",
  "facts": [
    "Switzerland is known for the Alps and ski resorts.",
    "It has four official languages and diverse culture.",
    "Swiss cheese and chocolate are world-renowned."
  ],
  "population": 8700000,
  "continent": "Europe",
  "id": "CKhh6pKO2n",
  "capital": "Bern"
}, {
  "name": "Syria",
  "info": "Syria, in Western Asia, has a rich historical heritage with ancient cities such as Damascus and Aleppo. The culture is influenced by Arab, Islamic, and Mediterranean traditions, reflected in music, cuisine, literature, and architecture. Agriculture, industry, and oil production are important economic sectors. Despite conflicts and political challenges, Syrian cultural identity is preserved through crafts, storytelling, and traditional festivals. Historical landmarks, mosques, churches, and archaeological sites demonstrate Syria’s long and diverse history. The country’s geography includes mountains, deserts, and fertile plains along the Euphrates River.",
  "domain": ".sy",
  "phoneCode": "+963",
  "flagUrl": "https://flagcdn.com/w320/sy.png",
  "facts": [
    "Damascus is one of the oldest continuously inhabited cities in the world.",
    "Syria has rich Arab, Islamic, and Mediterranean cultural heritage.",
    "The Euphrates River runs through fertile plains in Syria."
  ],
  "population": 17500000,
  "continent": "Asia",
  "id": "irqDW0yoSi",
  "capital": "Damascus"
}, {
  "name": "Taiwan",
  "info": "Taiwan, an island nation in East Asia, is known for its mountainous terrain, bustling cities, and vibrant cultural scene. Taipei, the capital, features modern skyscrapers alongside temples and night markets. Taiwanese culture blends Chinese heritage, indigenous traditions, and Japanese influences. Technology, manufacturing, and services drive the economy. Festivals, tea culture, cuisine, and traditional arts preserve heritage. Taiwan has a subtropical climate, with scenic coastlines, mountains, and hot springs attracting tourists. Cultural identity is expressed through music, performing arts, and community celebrations, balancing modernization with tradition.",
  "domain": ".tw",
  "phoneCode": "+886",
  "flagUrl": "https://flagcdn.com/w320/tw.png",
  "facts": [
    "Taipei 101 was once the tallest building in the world.",
    "Taiwan blends Chinese, indigenous, and Japanese cultural influences.",
    "The country has mountainous terrain and scenic coastlines."
  ],
  "population": 23500000,
  "continent": "Asia",
  "id": "G2IfNNBxMd",
  "capital": "Taipei"
}, {
  "name": "Tajikistan",
  "info": "Tajikistan, in Central Asia, is a mountainous country dominated by the Pamir range. Dushanbe, the capital, blends Soviet-era architecture with local traditions. Tajik culture is influenced by Persian heritage and Islamic practices, reflected in music, poetry, and crafts. Agriculture, mining, and remittances contribute to the economy. The country has diverse landscapes including valleys, rivers, and high-altitude mountains. Festivals, traditional ceremonies, and folk arts preserve cultural identity. Tajikistan attracts mountaineers and adventure tourists seeking natural beauty and rich heritage.",
  "domain": ".tj",
  "phoneCode": "+992",
  "flagUrl": "https://flagcdn.com/w320/tj.png",
  "facts": [
    "Tajikistan is dominated by the Pamir Mountains.",
    "Persian heritage influences culture, language, and poetry.",
    "Dushanbe is the capital with Soviet and local architecture."
  ],
  "population": 9600000,
  "continent": "Asia",
  "id": "f7qQdHpax8",
  "capital": "Dushanbe"
}, {
  "name": "Tanzania",
  "info": "Tanzania, in East Africa, features savannas, mountains, and the Indian Ocean coastline. Dodoma is the official capital, while Dar es Salaam is the largest city. Tanzania is home to Mount Kilimanjaro, Serengeti National Park, and Zanzibar islands. The culture blends over 120 ethnic groups with Swahili, Arab, and European influences, reflected in music, dance, and festivals. Agriculture, tourism, and mining are central to the economy. Traditional crafts, storytelling, and community practices preserve heritage. Tanzania’s biodiversity and landscapes make it a top destination for eco-tourism and wildlife experiences.",
  "domain": ".tz",
  "phoneCode": "+255",
  "flagUrl": "https://flagcdn.com/w320/tz.png",
  "facts": [
    "Mount Kilimanjaro is the highest peak in Africa.",
    "The Serengeti is famous for wildlife and migration.",
    "Zanzibar has a rich cultural history influenced by Arab and Swahili traditions."
  ],
  "population": 64000000,
  "continent": "Africa",
  "id": "AhnBs8BjGS",
  "capital": "Dodoma"
}, {
  "name": "Thailand",
  "info": "Thailand, in Southeast Asia, is known for its tropical beaches, ornate temples, and rich cultural heritage. Bangkok, the capital, is a bustling city with vibrant markets, modern skyscrapers, and historic landmarks. Thai culture blends Buddhist traditions, regional influences, and royal heritage, reflected in festivals, cuisine, music, and dance. Tourism, agriculture, and manufacturing are central to the economy. Natural landscapes include mountains, rivers, and islands. Festivals such as Songkran and Loy Krathong celebrate traditions. Thailand is famous for its hospitality, street food, and preservation of cultural and natural beauty.",
  "domain": ".th",
  "phoneCode": "+66",
  "flagUrl": "https://flagcdn.com/w320/th.png",
  "facts": [
    "Thailand is famous for tropical beaches and ornate temples.",
    "Bangkok is a major city blending tradition and modernity.",
    "Festivals like Songkran and Loy Krathong celebrate Thai culture."
  ],
  "population": 70000000,
  "continent": "Asia",
  "id": "Fe9lKTVbd2",
  "capital": "Bangkok"
}, {
  "name": "Timor-Leste",
  "info": "Timor-Leste, also known as East Timor, is a Southeast Asian nation on the eastern half of Timor island. Dili, the capital, is the political and cultural center. Timor-Leste has mountainous terrain, tropical forests, and beautiful coastline. The culture blends Austronesian, Portuguese, and indigenous traditions, reflected in language, dance, music, and Catholic festivals. Agriculture, particularly coffee production, and tourism are key economic activities. The country preserves traditional arts, weaving, and community ceremonies. Timor-Leste has a young population and is focused on nation-building, environmental conservation, and cultural preservation.",
  "domain": ".tl",
  "phoneCode": "+670",
  "flagUrl": "https://flagcdn.com/w320/tl.png",
  "facts": [
    "Timor-Leste became independent in 2002.",
    "The country is known for coffee production and tropical landscapes.",
    "Portuguese and indigenous cultural influences are prominent."
  ],
  "population": 1350000,
  "continent": "Asia",
  "id": "7TwCjpBzsS",
  "capital": "Dili"
}, {
  "name": "Togo",
  "info": "Togo, in West Africa, is a narrow country stretching from the Gulf of Guinea to the north savannas. Lomé, the capital, is a coastal city with markets and colonial architecture. Togolese culture is diverse, with Ewe, Kabye, and other ethnic groups influencing music, dance, festivals, and crafts. Agriculture, trade, and phosphate mining drive the economy. Traditional storytelling, ceremonies, and community practices preserve cultural heritage. Togo has tropical forests, savannas, and coastal beaches, attracting eco-tourism and cultural exploration. Despite economic challenges, local traditions and social cohesion remain strong.",
  "domain": ".tg",
  "phoneCode": "+228",
  "flagUrl": "https://flagcdn.com/w320/tg.png",
  "facts": [
    "Togo has diverse landscapes from savannas to coastal beaches.",
    "Markets and cultural festivals are central to local life.",
    "Phosphate mining and agriculture are key economic sectors."
  ],
  "population": 8200000,
  "continent": "Africa",
  "id": "GCDQUQY4BB",
  "capital": "Lomé"
}, {
  "name": "Tonga",
  "info": "Tonga, in Oceania, is an archipelago of over 170 islands in the South Pacific. Nuku'alofa, the capital, is the cultural and administrative center. Tongan culture emphasizes Polynesian traditions, including dance, music, tattooing, and the monarchy. Agriculture, fishing, and remittances are central to the economy. The islands have tropical forests, volcanic landscapes, and coral reefs. Festivals and ceremonies preserve cultural identity, and communal life is highly valued. Tonga attracts visitors for cultural experiences, diving, and natural beauty, maintaining a balance between tradition and modern development.",
  "domain": ".to",
  "phoneCode": "+676",
  "flagUrl": "https://flagcdn.com/w320/to.png",
  "facts": [
    "Tonga is an archipelago of over 170 islands in the South Pacific.",
    "Polynesian traditions, music, and dance are central to culture.",
    "Fishing and agriculture are major economic activities."
  ],
  "population": 106000,
  "continent": "Oceania",
  "id": "3ofvWhfKvc",
  "capital": "Nukuʻalofa"
}, {
  "name": "Trinidad and Tobago",
  "info": "Trinidad and Tobago, in the Caribbean, consists of two main islands known for vibrant culture, music, and festivals. Port of Spain, the capital, hosts the famous Carnival celebration. The culture blends African, Indian, European, and indigenous influences, visible in music genres like calypso and soca, cuisine, and religious festivals. Oil and gas, tourism, and manufacturing are central to the economy. Tropical beaches, rainforests, and coral reefs highlight natural beauty. Traditional crafts, storytelling, and community events preserve cultural heritage. The nation is renowned for its cultural diversity, festive spirit, and natural attractions.",
  "domain": ".tt",
  "phoneCode": "+1-868",
  "flagUrl": "https://flagcdn.com/w320/tt.png",
  "facts": [
    "Carnival in Port of Spain is a world-famous festival.",
    "Calypso and soca music originate from Trinidad and Tobago.",
    "Oil, gas, and tourism are important economic sectors."
  ],
  "population": 1400000,
  "continent": "North America",
  "id": "E9h9EKFjhQ",
  "capital": "Port of Spain"
}, {
  "name": "Tunisia",
  "info": "Tunisia, in North Africa, features Mediterranean coastlines, the Sahara Desert, and fertile plains. Tunis, the capital, has historical medinas and modern districts. Tunisian culture blends Arab, Berber, and Mediterranean influences, reflected in music, cuisine, art, and festivals. Agriculture, tourism, and manufacturing drive the economy. Historical sites include Roman ruins, Islamic architecture, and ancient medinas. Traditional crafts, music, and culinary traditions preserve heritage. Tunisia is known for hospitality, Mediterranean lifestyle, and rich cultural history. The country balances modern development with preservation of historical and cultural identity.",
  "domain": ".tn",
  "phoneCode": "+216",
  "flagUrl": "https://flagcdn.com/w320/tn.png",
  "facts": [
    "Tunisia has Mediterranean coastlines and Sahara Desert landscapes.",
    "Roman ruins and historical medinas are key attractions.",
    "Tunisian culture blends Arab, Berber, and Mediterranean influences."
  ],
  "population": 12000000,
  "continent": "Africa",
  "id": "d7L2qsnDOc",
  "capital": "Tunis"
}, {
  "name": "Turkey",
  "info": "Turkey, straddling Europe and Asia, features diverse landscapes from mountains to beaches. Ankara is the capital, while Istanbul is a cultural and economic hub with historic sites like Hagia Sophia and Topkapi Palace. Turkish culture blends Byzantine, Ottoman, and modern influences, reflected in cuisine, music, art, and festivals. The economy includes industry, tourism, agriculture, and trade. Historical heritage, bazaars, and architectural landmarks showcase the country’s rich past. Festivals, traditional crafts, and performing arts preserve cultural identity. Turkey serves as a bridge between continents, combining tradition with modern development.",
  "domain": ".tr",
  "phoneCode": "+90",
  "flagUrl": "https://flagcdn.com/w320/tr.png",
  "facts": [
    "Istanbul spans Europe and Asia across the Bosphorus Strait.",
    "Turkey has a rich Ottoman and Byzantine heritage.",
    "Turkish cuisine and bazaars are internationally renowned."
  ],
  "population": 84000000,
  "continent": "Europe/Asia",
  "id": "gpaFcsHH1Q",
  "capital": "Ankara"
}, {
  "name": "Turkmenistan",
  "info": "Turkmenistan, in Central Asia, is dominated by deserts, especially the Karakum Desert, and features oases and ancient Silk Road cities. Ashgabat, the capital, is known for grand architecture and monuments. Turkmen culture emphasizes nomadic heritage, Islamic traditions, carpet weaving, and horse breeding. Natural gas and cotton are central to the economy. Festivals, traditional music, and crafts preserve cultural identity. Despite geographic isolation, Turkmenistan maintains historical sites, desert landscapes, and a distinct national culture, reflecting centuries of Central Asian heritage.",
  "domain": ".tm",
  "phoneCode": "+993",
  "flagUrl": "https://flagcdn.com/w320/tm.png",
  "facts": [
    "Turkmenistan is largely desert, dominated by the Karakum Desert.",
    "Ashgabat is known for its monumental architecture.",
    "Carpet weaving and horse breeding are important cultural traditions."
  ],
  "population": 6100000,
  "continent": "Asia",
  "id": "M8ENTZBHwO",
  "capital": "Ashgabat"
}, {
  "name": "Tuvalu",
  "info": "Tuvalu, a small island nation in Oceania, consists of nine low-lying atolls and reef islands. Funafuti, the capital, is a small town with administrative functions. Tuvaluan culture emphasizes Polynesian traditions, community, and customary ceremonies. Fishing, copra production, and remittances drive the economy. The islands face challenges due to climate change and rising sea levels. Festivals, dance, music, and crafts preserve cultural identity. Tuvalu is known for its tranquil environment, coral reefs, and commitment to preserving traditional lifestyle despite modern pressures.",
  "domain": ".tv",
  "phoneCode": "+688",
  "flagUrl": "https://flagcdn.com/w320/tv.png",
  "facts": [
    "Tuvalu consists of nine low-lying atolls and reef islands.",
    "Polynesian traditions and community life are central to culture.",
    "The country is threatened by rising sea levels due to climate change."
  ],
  "population": 12000,
  "continent": "Oceania",
  "id": "PsMxNqzgCU",
  "capital": "Funafuti"
}, {
  "name": "Uganda",
  "info": "Uganda, in East Africa, features diverse landscapes including mountains, lakes, and savannas. Kampala, the capital, is a cultural and economic center. Ugandan culture is rich with over 50 ethnic groups, reflected in music, dance, festivals, and crafts. Agriculture, particularly coffee and tea, is central to the economy, alongside services and industry. Uganda is known for wildlife, including gorillas in Bwindi Impenetrable National Park. Traditional ceremonies, storytelling, and community festivals preserve heritage. The country values cultural diversity and natural conservation while pursuing economic development.",
  "domain": ".ug",
  "phoneCode": "+256",
  "flagUrl": "https://flagcdn.com/w320/ug.png",
  "facts": [
    "Uganda is home to mountain gorillas in Bwindi Impenetrable National Park.",
    "Coffee and tea are key agricultural products.",
    "Over 50 ethnic groups contribute to cultural diversity."
  ],
  "population": 48000000,
  "continent": "Africa",
  "id": "2KHzttdmOz",
  "capital": "Kampala"
}, {
  "name": "Ukraine",
  "info": "Ukraine, in Eastern Europe, features vast plains, mountains, and the Black Sea coastline. Kyiv, the capital, is a historic city with cultural and political significance. Ukrainian culture blends Slavic heritage, Orthodox Christianity, folk music, dance, and cuisine. Agriculture, industry, and services drive the economy. Historical sites, churches, and traditional festivals showcase rich heritage. Despite challenges from conflicts, Ukraine maintains strong national identity, traditional crafts, and community life. Cultural expressions, music, and celebrations reflect resilience and pride in heritage.",
  "domain": ".ua",
  "phoneCode": "+380",
  "flagUrl": "https://flagcdn.com/w320/ua.png",
  "facts": [
    "Ukraine is known for its vast plains and fertile agricultural land.",
    "Kyiv has historical and cultural significance.",
    "Folk music, dance, and crafts are important cultural traditions."
  ],
  "population": 41000000,
  "continent": "Europe",
  "id": "YHBFU25HIy",
  "capital": "Kyiv"
}, {
  "name": "United Arab Emirates",
  "info": "The United Arab Emirates (UAE), in the Arabian Peninsula, is known for its modern cities, skyscrapers, and desert landscapes. Abu Dhabi is the capital, while Dubai is a global hub for tourism, finance, and trade. UAE culture blends traditional Arab and Islamic heritage with cosmopolitan influences. Festivals, music, cuisine, and art reflect local and international traditions. The economy is driven by oil, real estate, tourism, and technology. UAE emphasizes architectural innovation, luxury tourism, and cultural preservation. Despite rapid modernization, traditional practices, hospitality, and Islamic customs remain important.",
  "domain": ".ae",
  "phoneCode": "+971",
  "flagUrl": "https://flagcdn.com/w320/ae.png",
  "facts": [
    "Dubai is a major global business and tourism hub.",
    "The UAE has desert landscapes and modern architectural marvels.",
    "Islamic culture and hospitality remain central to society."
  ],
  "population": 9800000,
  "continent": "Asia",
  "id": "dF5p3ZCTBZ",
  "capital": "Abu Dhabi"
}, {
  "name": "United Kingdom",
  "info": "The United Kingdom (UK), comprising England, Scotland, Wales, and Northern Ireland, is located in northwestern Europe. London, the capital, is a global financial and cultural center. UK culture reflects a blend of historical heritage, monarchy, literature, music, and art. The economy is diverse, with finance, manufacturing, and services. Landscapes range from rolling hills and lakes to coastlines and highlands. Festivals, theatre, music, and traditional customs preserve cultural identity. The UK has influenced global politics, law, and culture for centuries, balancing tradition with modern innovation.",
  "domain": ".uk",
  "phoneCode": "+44",
  "flagUrl": "https://flagcdn.com/w320/gb.png",
  "facts": [
    "London is a major cultural and financial hub.",
    "The UK has diverse landscapes, including highlands and coastlines.",
    "British literature, music, and theatre have global influence."
  ],
  "population": 68000000,
  "continent": "Europe",
  "id": "LUMGgkZCnc",
  "capital": "London"
}, {
  "name": "United States of America",
  "info": "The United States of America (USA), in North America, features diverse geography including mountains, plains, deserts, and coastlines. Washington, D.C. is the capital, and cities like New York and Los Angeles are cultural and economic centers. American culture is diverse, shaped by immigration, indigenous heritage, and global influences, visible in music, film, art, and cuisine. The economy is highly developed, with industries including technology, finance, manufacturing, and agriculture. National parks, historical landmarks, and cultural institutions preserve heritage. The USA emphasizes innovation, freedom, and cultural diversity.",
  "domain": ".us",
  "phoneCode": "+1",
  "flagUrl": "https://flagcdn.com/w320/us.png",
  "facts": [
    "The USA has diverse geography from deserts to mountains and coastlines.",
    "New York and Los Angeles are major cultural and economic hubs.",
    "American culture is shaped by immigration and global influences."
  ],
  "population": 331000000,
  "continent": "North America",
  "id": "WuRzKQtyFH",
  "capital": "Washington, D.C."
}, {
  "name": "Uruguay",
  "info": "Uruguay, in South America, features coastal beaches, rolling plains, and a temperate climate. Montevideo, the capital, is a cultural and economic hub. Uruguayan culture emphasizes music, dance, literature, and cuisine, reflecting European influences and local traditions. Agriculture, particularly livestock and soy, and services are central to the economy. Festivals, folk music, and tango preserve heritage. Uruguay is known for progressive social policies, high literacy, and quality of life. The nation values cultural identity, social cohesion, and environmental preservation.",
  "domain": ".uy",
  "phoneCode": "+598",
  "flagUrl": "https://flagcdn.com/w320/uy.png",
  "facts": [
    "Uruguay has coastal beaches and rolling plains.",
    "Montevideo is the cultural and economic capital.",
    "The country is known for high literacy and progressive policies."
  ],
  "population": 3500000,
  "continent": "South America",
  "id": "A1s9zVgMXH",
  "capital": "Montevideo"
}, {
  "name": "Uzbekistan",
  "info": "Uzbekistan, in Central Asia, features deserts, mountains, and historical Silk Road cities like Samarkand and Bukhara. Tashkent is the capital and a cultural center. Uzbek culture blends Persian, Turkic, and Islamic traditions, reflected in architecture, music, cuisine, and crafts. Agriculture, particularly cotton, and natural resources drive the economy. Festivals, traditional crafts, and music preserve cultural identity. Uzbekistan is known for its ancient madrasahs, mosques, and historical trade routes. The country balances heritage preservation with economic modernization.",
  "domain": ".uz",
  "phoneCode": "+998",
  "flagUrl": "https://flagcdn.com/w320/uz.png",
  "facts": [
    "Uzbekistan was a central region of the Silk Road.",
    "Samarkand and Bukhara are famous historical cities.",
    "Cotton production is important to the economy."
  ],
  "population": 35000000,
  "continent": "Asia",
  "id": "FuphgtcXST",
  "capital": "Tashkent"
}, {
  "name": "Vanuatu",
  "info": "Vanuatu, an island nation in Oceania, consists of over 80 islands with tropical forests, volcanoes, and coral reefs. Port Vila, the capital, is a cultural and administrative center. Vanuatuan culture emphasizes Melanesian traditions, community, and customary ceremonies. Agriculture, fishing, and tourism are central to the economy. Festivals, music, and dance preserve heritage, while natural landscapes attract adventure and eco-tourism. The islands are known for their traditional rituals, kastom villages, and volcanic landscapes. Vanuatu balances cultural preservation with sustainable tourism development.",
  "domain": ".vu",
  "phoneCode": "+678",
  "flagUrl": "https://flagcdn.com/w320/vu.png",
  "facts": [
    "Vanuatu has over 80 tropical islands with volcanoes and coral reefs.",
    "Melanesian traditions and customary ceremonies are central to culture.",
    "Tourism, agriculture, and fishing drive the economy."
  ],
  "population": 310000,
  "continent": "Oceania",
  "id": "oyWOZNq12c",
  "capital": "Port Vila"
}, {
  "name": "Vatican City",
  "info": "Vatican City, a city-state in Europe, is the smallest independent country in the world and the spiritual center of the Roman Catholic Church. Located within Rome, Italy, it serves as the residence of the Pope and hosts religious and cultural landmarks like St. Peter’s Basilica and the Sistine Chapel. Vatican culture is centered on Catholicism, art, history, and diplomacy. Tourism and religious pilgrimage are primary activities. Despite its small size, Vatican City has immense cultural and spiritual significance, preserving centuries of religious art, architecture, and traditions.",
  "domain": ".va",
  "phoneCode": "+379",
  "flagUrl": "https://flagcdn.com/w320/va.png",
  "facts": [
    "Vatican City is the smallest independent country in the world.",
    "St. Peter's Basilica and the Sistine Chapel are located here.",
    "It is the spiritual center of the Roman Catholic Church."
  ],
  "population": 800,
  "continent": "Europe",
  "id": "3Mb3kTgy0o",
  "capital": "Vatican City"
}, {
  "name": "Venezuela",
  "info": "Venezuela, in South America, features the Andes mountains, Amazon rainforest, and Caribbean coastlines. Caracas, the capital, is the economic and cultural hub. Venezuelan culture blends indigenous, African, and Spanish influences, reflected in music, dance, festivals, and cuisine. Oil is central to the economy, alongside agriculture and services. National parks, Angel Falls, and natural landscapes highlight ecological diversity. Traditional crafts, music genres like joropo, and community celebrations preserve cultural identity. Despite economic and political challenges, Venezuelans maintain vibrant cultural traditions and social cohesion.",
  "domain": ".ve",
  "phoneCode": "+58",
  "flagUrl": "https://flagcdn.com/w320/ve.png",
  "facts": [
    "Angel Falls in Venezuela is the tallest waterfall in the world.",
    "Venezuelan culture blends indigenous, African, and Spanish influences.",
    "Oil is the main driver of the economy."
  ],
  "population": 28500000,
  "continent": "South America",
  "id": "WXvgK7iKJq",
  "capital": "Caracas"
}, {
  "name": "Vietnam",
  "info": "Vietnam, in Southeast Asia, is characterized by mountains, rivers, and a long coastline along the South China Sea. Hanoi is the capital, and Ho Chi Minh City is the economic hub. Vietnamese culture reflects influences from Chinese, French, and indigenous traditions, visible in cuisine, festivals, music, and art. Agriculture, manufacturing, and services drive the economy. Natural landscapes, including Ha Long Bay and terraced rice fields, attract tourists. Traditional crafts, festivals, and community rituals preserve cultural heritage. Vietnam balances rapid modernization with preservation of history, culture, and natural beauty.",
  "domain": ".vn",
  "phoneCode": "+84",
  "flagUrl": "https://flagcdn.com/w320/vn.png",
  "facts": [
    "Ha Long Bay is a UNESCO World Heritage site.",
    "Vietnamese culture blends Chinese, French, and indigenous influences.",
    "Rice cultivation and agriculture are central to the economy."
  ],
  "population": 97000000,
  "continent": "Asia",
  "id": "15Jl1YsnTS",
  "capital": "Hanoi"
}, {
  "name": "Yemen",
  "info": "Yemen, located on the southern tip of the Arabian Peninsula, features mountains, deserts, and a long Red Sea coastline. Sana'a, the capital, is one of the oldest continuously inhabited cities in the world, known for its distinctive architecture. Yemeni culture reflects Arab, Islamic, and historical influences, visible in music, poetry, cuisine, and traditional crafts. Agriculture, including coffee and qat cultivation, and trade contribute to the economy. Despite ongoing conflict, Yemen preserves rich cultural heritage, traditional markets, and social customs. Festivals, storytelling, and community gatherings remain central to Yemeni life.",
  "domain": ".ye",
  "phoneCode": "+967",
  "flagUrl": "https://flagcdn.com/w320/ye.png",
  "facts": [
    "Sana'a is one of the world's oldest inhabited cities.",
    "Yemeni architecture is renowned for its unique tower houses.",
    "Coffee cultivation originated in Yemen."
  ],
  "population": 30000000,
  "continent": "Asia",
  "id": "gTcM1nYlsN",
  "capital": "El Aaiún"
}, {
  "name": "Zambia",
  "info": "Zambia, in southern Africa, features plateaus, rivers, and the famous Victoria Falls along the Zambezi River. Lusaka, the capital, is the political and cultural center. Zambian culture includes over 70 ethnic groups, expressed in music, dance, festivals, and crafts. Agriculture, mining (copper), and tourism are central to the economy. National parks and wildlife reserves protect biodiversity, attracting eco-tourism. Traditional ceremonies, storytelling, and folk arts preserve cultural heritage. Zambia balances modern development with environmental conservation and cultural preservation, emphasizing community and hospitality.",
  "domain": ".zm",
  "phoneCode": "+260",
  "flagUrl": "https://flagcdn.com/w320/zm.png",
  "facts": [
    "Victoria Falls is one of the largest waterfalls in the world.",
    "Copper mining is a key economic sector.",
    "Zambia has over 70 ethnic groups with diverse cultural traditions."
  ],
  "population": 19000000,
  "continent": "Africa",
  "id": "83Ig3XdBeX",
  "capital": "Sana'a"
}, {
  "name": "Zimbabwe",
  "info": "Zimbabwe, in southern Africa, features savannas, mountains, and the Zambezi River. Harare, the capital, is the political and economic hub. Zimbabwean culture blends Shona, Ndebele, and other ethnic influences, reflected in music, dance, crafts, and oral traditions. Agriculture, mining, and tourism are central to the economy. Victoria Falls, wildlife reserves, and national parks are major attractions. Traditional ceremonies and community life preserve cultural heritage. Zimbabwe has a rich history, including Great Zimbabwe ruins, and emphasizes cultural identity, natural beauty, and resilience despite economic challenges.",
  "domain": ".zw",
  "phoneCode": "+263",
  "flagUrl": "https://flagcdn.com/w320/zw.png",
  "facts": [
    "Victoria Falls is shared with Zambia and is a major tourist attraction.",
    "Great Zimbabwe ruins reflect historical civilization.",
    "Shona and Ndebele cultures influence music, art, and traditions."
  ],
  "population": 16000000,
  "continent": "Africa",
  "id": "fcMJwZCBiI",
  "capital": "Lusaka"
}];