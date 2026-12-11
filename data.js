// Alle inhoud van de site staat in dit bestand. Pas hier iets aan en de site volgt vanzelf.
window.ZOA = {

countries: [
  {id:'th', name:'Thailand',  color:'#e09a00', when:'16 feb – 4 mrt'},
  {id:'kh', name:'Cambodja',  color:'#c9472b', when:'4 – 15 mrt'},
  {id:'vn', name:'Vietnam',   color:'#d22b3f', when:'15 mrt – 3 apr'},
  {id:'id', name:'Indonesië', color:'#0e8a69', when:'3 – 26 apr'}
],

// Stops in volgorde. hop: true = je vliegt naar deze stop (stippellijn op de kaart).
stops: [
  {c:'th', name:'Bangkok',            dates:'16–19 feb',      n:3, lat:13.75, lng:100.50, hop:true, desc:'Landen rond zes uur \'s avonds. Tempels, streetfood en een avond Muay Thai.'},
  {c:'th', name:'Koh Tao',            dates:'19–24 feb',      n:5, lat:10.10, lng:99.84,  desc:'Open Water-duikbrevet halen en wennen aan het eilandleven rond Sairee Beach.'},
  {c:'th', name:'Koh Phangan',        dates:'24–27 feb',      n:3, lat:9.73,  lng:100.01, desc:'Junglefeesten en rustige baaien in het noorden van het eiland.'},
  {c:'th', name:'Khao Sok',           dates:'27 feb – 1 mrt', n:2, lat:8.91,  lng:98.53,  desc:'Regenwoud en drijvende huisjes op het Cheow Lan-meer.'},
  {c:'th', name:'Krabi · Ao Nang',    dates:'1–4 mrt',        n:3, lat:8.03,  lng:98.82,  desc:'Uitvalsbasis voor Railay Beach, eilandhoppen en klimmen.'},
  {c:'kh', name:'Siem Reap',          dates:'4–7 mrt',        n:3, lat:13.36, lng:103.86, hop:true, desc:'Angkor Wat bij zonsopgang, Ta Prohm en Angkor Thom.'},
  {c:'kh', name:'Kampot',             dates:'7–9 mrt',        n:2, lat:10.61, lng:104.18, desc:'Relaxt riviersteedje met peperplantages en het Bokor-gebergte. Lange reisdag erheen.'},
  {c:'kh', name:'Koh Rong',           dates:'9–13 mrt',       n:4, lat:10.72, lng:103.24, desc:'Witte stranden en \'s nachts zwemmen tussen lichtgevend plankton.'},
  {c:'kh', name:'Phnom Penh',         dates:'13–15 mrt',      n:2, lat:11.56, lng:104.92, desc:'Het Tuol Sleng-museum en de Killing Fields.'},
  {c:'vn', name:'Hoi An',             dates:'15–19 mrt',      n:4, lat:15.88, lng:108.33, hop:true, desc:'Lantaarnstad, kleermakers en fietsen naar het strand.'},
  {c:'vn', name:'Hue',                dates:'19–21 mrt',      n:2, lat:16.46, lng:107.59, desc:'De keizerlijke citadel en de tombes langs de Parfumrivier.'},
  {c:'vn', name:'Phong Nha',          dates:'21–23 mrt',      n:2, lat:17.59, lng:106.28, desc:'Enorme grotten in nationaal park Phong Nha-Ke Bang.'},
  {c:'vn', name:'Ninh Binh',          dates:'23–25 mrt',      n:2, lat:20.25, lng:105.97, desc:'Per roeibootje tussen de kalksteenrotsen van Tam Coc en Trang An.'},
  {c:'vn', name:'Cat Ba · Lan Ha Bay',dates:'25–27 mrt',      n:2, lat:20.73, lng:107.05, opt:true, desc:'Kajakken tussen de karsteilanden, rustiger dan Ha Long Bay.'},
  {c:'vn', name:'Ha Giang-loop',      dates:'27–31 mrt',      n:4, lat:22.82, lng:104.98, desc:'Vier dagen door de bergen achterop bij een easy rider, slapen in homestays.'},
  {c:'vn', name:'Hanoi',              dates:'31 mrt – 3 apr', n:3, lat:21.03, lng:105.85, desc:'Oude wijk, egg coffee en Ta Hien-bierstraat.'},
  {c:'id', name:'Yogyakarta',         dates:'3–7 apr',        n:4, lat:-7.80, lng:110.36, hop:true, desc:'Borobudur bij zonsopgang en Prambanan.'},
  {c:'id', name:'Bromo & Ijen',       dates:'7–10 apr',       n:3, lat:-7.94, lng:112.95, desc:'Zonsopgang boven de Bromo en het blauwe vuur in de Ijen-krater.'},
  {c:'id', name:'Lombok · Gili\'s',   dates:'10–14 apr',      n:4, lat:-8.35, lng:116.04, desc:'Met de ferry via Bali. Snorkelen en strandleven op de Gili-eilanden.'},
  {c:'id', name:'Rinjani',            dates:'14–17 apr',      n:3, lat:-8.41, lng:116.46, desc:'Meerdaagse trektocht naar de kraterrand.'},
  {c:'id', name:'Zuid-Lombok · Kuta',  dates:'17–20 apr',      n:3, lat:-8.89, lng:116.28, desc:'Scooter huren en rondrijden langs rustige baaien als Selong Belanak en Tanjung Aan, dorpjes en rijstvelden. Eventueel een surfles.'},
  {c:'id', name:'Komodo · Labuan Bajo',dates:'20–26 apr',     n:6, lat:-8.49, lng:119.89, opt:true, desc:'Komodovaranen, Pink Beach en manta\'s. Boottocht vanaf Lombok, of vliegen vanaf het vliegveld vlak bij Kuta.'}
],

// Steden: uitgelicht op het tabblad Steden.
cities: [
  {c:'th', name:'Bangkok', when:'16–19 feb', n:3, img:'https://images.unsplash.com/photo-1762950297550-1d8d7cce12ae?w=1200&q=75&auto=format&fit=crop', by:'Haley Hong', byLink:'https://unsplash.com/s/photos/bangkok', wiki:['Bangkok'], text:'Chaotisch, heet en heerlijk. Tempels als Wat Arun en Wat Pho, het Grand Palace, streetfood in Chinatown en rooftopbars met uitzicht over de stad.', tip:'Neem de boot over de Chao Phraya: goedkoop en vaak sneller dan een taxi.'},
  {c:'th', name:'Ao Nang', when:'1–4 mrt', n:3, img:'https://images.unsplash.com/photo-1688625548814-d7bb114d344e?w=1200&q=75&auto=format&fit=crop', by:'Myra Pro', byLink:'https://unsplash.com/s/photos/ao-nang', wiki:['Ao_Nang'], text:'Gezellig kustplaatsje en uitvalsbasis voor Krabi. Van hieruit pak je de longtailboot naar Railay en ga je eilandhoppen.', tip:'Ga vroeg naar Railay, voor de dagjesmensen er zijn.'},
  {c:'kh', name:'Siem Reap', when:'4–7 mrt', n:3, img:'https://images.unsplash.com/photo-1568715281772-74fa7a5e6e72?w=1200&q=75&auto=format&fit=crop', by:'Theang Rathana', byLink:'https://unsplash.com/s/photos/siem-reap', wiki:['Siem_Reap'], text:'Relaxt stadje naast de tempels van Angkor, met markten, cafés en \'s avonds Pub Street. Ook de thuisbasis van Phare, het Cambodjaanse circus.', tip:'Spreek met een tuktuk-chauffeur vooraf een dagprijs af voor de tempels.'},
  {c:'kh', name:'Kampot', when:'7–9 mrt', n:2, img:'https://images.unsplash.com/photo-1661487906939-aea1f059b84f?w=1200&q=75&auto=format&fit=crop', by:'Seanghay Yath', byLink:'https://unsplash.com/s/photos/kampot', wiki:['Kampot_(city)'], text:'Riviersteedje met oude Franse koloniale huizen. Kajakken of suppen op de rivier bij zonsondergang, peperplantages en met de scooter naar Bokor of Kep.', tip:'Kampot-peper is beroemd en een goed souvenir.'},
  {c:'kh', name:'Phnom Penh', when:'13–15 mrt', n:2, img:'https://images.unsplash.com/photo-1774486053855-c3871000b91d?w=1200&q=75&auto=format&fit=crop', by:'an thet', byLink:'https://unsplash.com/s/photos/phnom-penh', wiki:['Phnom_Penh'], text:'Hoofdstad aan de Mekong. Het Koninklijk Paleis en de Zilveren Pagode, de Centrale Markt, en het Tuol Sleng-museum en de Killing Fields over de Rode Khmer.', tip:'Doe Tuol Sleng en de Killing Fields op één dag en houd de rest van die dag rustig.'},
  {c:'vn', name:'Hoi An', when:'15–19 mrt', n:4, img:'https://images.unsplash.com/photo-1563354860-799d15199ac3?w=1200&q=75&auto=format&fit=crop', by:'Thanh Soledas', byLink:'https://unsplash.com/s/photos/hoi-an', wiki:['Hội_An'], text:'Sfeervol oud centrum vol lantaarns, op de werelderfgoedlijst. Kleermakers maken in een dag iets op maat, en het strand van An Bang is een kwartier fietsen.', tip:'Ga \'s avonds terug naar de oude stad als de lantaarns aangaan.'},
  {c:'vn', name:'Hue', when:'19–21 mrt', n:2, img:'https://images.unsplash.com/photo-1664333039578-28ad613ee536?w=1200&q=75&auto=format&fit=crop', by:'Phương Anh Nguyễn', byLink:'https://unsplash.com/s/photos/hue-vietnam', wiki:['Huế'], text:'De oude keizerlijke hoofdstad, met de citadel en de Verboden Purperen Stad, en de tombes van keizers langs de Parfumrivier.', tip:'Rijd van Hoi An naar Hue over de Hai Van-pas, achterop bij een easy rider.'},
  {c:'vn', name:'Hanoi', when:'31 mrt – 3 apr', n:3, img:'https://images.unsplash.com/photo-1555921015-5532091f6026?w=1200&q=75&auto=format&fit=crop', by:'Silver Ringvee', byLink:'https://unsplash.com/s/photos/hanoi', wiki:['Hanoi'], text:'Drukke, sfeervolle hoofdstad. De oude wijk, het Hoan Kiem-meer, egg coffee, bun cha en Train Street, waar de trein rakelings langs de cafés rijdt.', tip:'Train Street gaat soms dicht voor toeristen; check het ter plekke.'},
  {c:'id', name:'Yogyakarta', when:'3–7 apr', n:4, img:'https://images.unsplash.com/photo-1578469550956-0e16b69c6a3d?w=1200&q=75&auto=format&fit=crop', by:'Eugenia Clara', byLink:'https://unsplash.com/s/photos/yogyakarta', wiki:['Yogyakarta'], text:'Cultureel hart van Java: batik, het sultanspaleis Kraton, de Malioboro-straat en streetfood. Uitvalsbasis voor Borobudur en Prambanan (op de foto).', tip:'Kijk \'s avonds naar de Ramayana-dansvoorstelling bij Prambanan.'}
],

// img = foto (Unsplash, vrij te gebruiken), by = fotograaf. Laadt die niet, dan valt de site terug op Wikipedia (wiki).
// Eigen foto? Zet hem in de map img/ en vervang img door 'img/naam.jpg'.
activities: [
  {c:'vn', name:'Ha Giang-loop', img:'https://images.unsplash.com/photo-1536511671359-849531c0a576?w=1200&q=75&auto=format&fit=crop', by:'Quang Anh Vũ', byLink:'https://unsplash.com/s/photos/ha-giang', where:'Noord-Vietnam', when:'27–31 mrt', wiki:['Mã_Pí_Lèng_Pass','Đồng_Văn_Karst_Plateau_Geopark','Ha_Giang_province'], text:'Een rondrit van drie à vier dagen langs de Ma Pi Leng-pas, rijstterrassen en kalksteenbergen tegen de Chinese grens. Je zit achterop bij een easy rider, een lokale chauffeur, en slaapt in homestays.', tip:'Warme laag mee: de ochtenden in de bergen zijn fris.'},
  {c:'th', name:'Duiken op Koh Tao', img:'https://images.unsplash.com/photo-1537956965359-7573183d1f57?w=1200&q=75&auto=format&fit=crop', by:'Max Böttinger', byLink:'https://unsplash.com/photos/UxzDksvcWcY', where:'Koh Tao', when:'19–24 feb', wiki:['Ko_Tao'], text:'Koh Tao is een van de goedkoopste plekken ter wereld om je Open Water-brevet te halen. De cursus duurt drie à vier dagen; daarna kun je fun dives doen bij Chumphon Pinnacle of Sail Rock.', tip:'Boek de cursus ter plekke en vergelijk een paar duikscholen.'},
  {c:'th', name:'Cheow Lan-meer', img:'https://images.unsplash.com/photo-1520961810802-7f0a32de665a?w=1200&q=75&auto=format&fit=crop', by:'Colton Duke', byLink:'https://unsplash.com/photos/pit2V7NJ_e4', where:'Khao Sok', when:'27 feb – 1 mrt', wiki:['Khao_Sok_National_Park','Ratchaprapha_Dam'], text:'Een stuwmeer midden in een van de oudste regenwouden ter wereld, met kalksteenrotsen die uit het water steken. Slapen in drijvende huisjes, kajakken en \'s ochtends gibbons horen.', tip:''},
  {c:'th', name:'Railay', img:'https://images.unsplash.com/photo-1664542777435-be75eb20ecd5?w=1200&q=75&auto=format&fit=crop', by:'Steven Watson', byLink:'https://unsplash.com/s/photos/railay', where:'Krabi', when:'1–4 mrt', wiki:['Railay_Beach','Railay'], text:'Schiereiland dat alleen per longtailboot bereikbaar is, omringd door kliffen. Wereldberoemd om rotsklimmen boven het water, ook voor beginners met een gids.', tip:''},
  {c:'kh', name:'Angkor', img:'https://images.unsplash.com/photo-1779419183221-df0bb6fdad1d?w=1200&q=75&auto=format&fit=crop', by:'Ahmet Yüksek', byLink:'https://unsplash.com/photos/jD2Ft6hqj6s', where:'Siem Reap', when:'4–7 mrt', wiki:['Angkor_Wat'], text:'Het grootste religieuze complex ter wereld. Zonsopgang bij Angkor Wat, de gezichten van de Bayon en de wortels die Ta Prohm overwoekeren. Huur een tuktuk of fiets voor een dag of drie.', tip:'Koop de pas alleen bij het officiële ticketkantoor.'},
  {c:'kh', name:'Lichtgevend plankton', img:'https://images.unsplash.com/photo-1676196919586-32234be2a211?w=1200&q=75&auto=format&fit=crop', by:'Ahmed Nishaath', byLink:'https://unsplash.com/photos/Ob_fML_x3F0', where:'Koh Rong', when:'9–13 mrt', wiki:['Koh_Rong','Koh_Rong_Sanloem'], text:'Op donkere avonden licht het water op als je erin beweegt. Het mooist bij weinig maan, met een boottocht of gewoon vanaf een rustig strand.', tip:''},
  {c:'vn', name:'Grotten van Phong Nha', img:'https://images.unsplash.com/photo-1719461208300-e9d199bc59f7?w=1200&q=75&auto=format&fit=crop', by:'Phạm Mạnh', byLink:'https://unsplash.com/photos/GPYwAQnE2ZU', where:'Phong Nha', when:'21–23 mrt', wiki:['Phong_Nha-Kẻ_Bàng_National_Park'], text:'Paradise Cave is kilometers lang en enorm hoog. In Dark Cave zwem en zip-line je, en er zijn meerdaagse grottochten voor wie meer wil.', tip:''},
  {c:'vn', name:'Trang An & Tam Coc', img:'https://images.unsplash.com/photo-1740232187966-a42e7e4d1e76?w=1200&q=75&auto=format&fit=crop', by:'Jamison Cameron', byLink:'https://unsplash.com/photos/03RALk-vGHw', where:'Ninh Binh', when:'23–25 mrt', wiki:['Tràng_An_Scenic_Landscape_Complex','Tam_Cốc-Bích_Động'], text:'Met een roeibootje door grotten en langs rijstvelden tussen steile kalksteenrotsen. Ook wel Ha Long Bay op land genoemd.', tip:'Huur een fiets en klim naar Hang Mua voor het uitzicht.'},
  {c:'vn', name:'Kajakken in Lan Ha Bay', img:'https://images.unsplash.com/photo-1741319717012-7d602831a252?w=1200&q=75&auto=format&fit=crop', by:'Daniele Franchi', byLink:'https://unsplash.com/photos/-vDopXfr2AE', where:'Cat Ba', when:'25–27 mrt', opt:true, wiki:['Lan_Ha_Bay','Cat_Ba_Island'], text:'Hetzelfde karstlandschap als Ha Long Bay, maar met veel minder boten. Vanaf Cat Ba een dagtocht met kajakken en zwemmen.', tip:'In maart kan het heiig zijn.'},
  {c:'id', name:'Borobudur bij zonsopgang', img:'https://images.unsplash.com/photo-1780748711983-75cb96f1bf76?w=1200&q=75&auto=format&fit=crop', by:'Rowan Heuvel', byLink:'https://unsplash.com/photos/lKWq6lKSWCs', where:'Yogyakarta', when:'3–7 apr', wiki:['Borobudur'], text:'De grootste boeddhistische tempel ter wereld, met vulkanen op de achtergrond. Combineer met de hindoeïstische tempels van Prambanan.', tip:''},
  {c:'id', name:'Zonsopgang bij de Bromo', img:'https://images.unsplash.com/photo-1749731630653-d9b3f00573ed?w=1200&q=75&auto=format&fit=crop', by:'Sébastien Lavalaye', byLink:'https://unsplash.com/photos/RuA4YqFQOc4', where:'Oost-Java', when:'7–10 apr', wiki:['Mount_Bromo'], text:'Midden in de nacht op pad naar een uitkijkpunt boven een zee van zand en rokende kraters. Daarna loop je zelf naar de kraterrand.', tip:'Bij zonsopgang is het koud: jas en muts mee.'},
  {c:'id', name:'Blauw vuur van Ijen', img:'https://images.unsplash.com/photo-1786288042250-1258f5839eaf?w=1200&q=75&auto=format&fit=crop', by:'Rowan Heuvel', byLink:'https://unsplash.com/photos/CpVwilODVaI', where:'Oost-Java', when:'7–10 apr', wiki:['Ijen'], text:'Nachtelijke klim naar een krater met brandend zwavelgas en een turquoise zuurmeer. Een gasmasker krijg je van de gids.', tip:''},
  {c:'id', name:'Rinjani-trek', img:'https://images.unsplash.com/photo-1698267703889-06c41f9acba5?w=1200&q=75&auto=format&fit=crop', by:'Joshua Kettle', byLink:'https://unsplash.com/photos/igX4iPNC4_A', where:'Lombok', when:'14–17 apr', wiki:['Mount_Rinjani'], text:'Twee of drie dagen klimmen naar de kraterrand met uitzicht op het kratermeer Segara Anak, en eventueel door naar de top op 3.726 meter.', tip:'Het park is van januari tot eind maart dicht; boeken via de eRinjani-app.'},
  {c:'id', name:'Gili-eilanden', img:'https://images.unsplash.com/photo-1598580474938-987a2c500d1d?w=1200&q=75&auto=format&fit=crop', by:'Jesse Hammer', byLink:'https://unsplash.com/photos/h1g4Pdowbbw', where:'Gili-eilanden', when:'10–14 apr', wiki:['Gili_Islands'], text:'Drie autovrije eilandjes. Gili T is het sociaalst, Gili Air en Meno rustiger. Snorkelen met schildpadden vlak voor de kust.', tip:''},
  {c:'id', name:'Stranden van Zuid-Lombok', img:'https://images.unsplash.com/photo-1654045738539-e68efae85505?w=1200&q=75&auto=format&fit=crop', by:'Fahrul Razi', byLink:'https://unsplash.com/photos/ThCKp9NpwY0', where:'Kuta, Lombok', when:'17–20 apr', wiki:['Kuta,_Lombok'], text:'Veel rustiger dan Bali: lege baaien als Selong Belanak, Tanjung Aan en Mawun, en uitzicht vanaf de heuvel Bukit Merese. Goede plek voor een eerste surfles.', tip:'Huur een scooter om de baaien af te gaan.'},
  {c:'id', name:'Komodo', img:'https://images.unsplash.com/photo-1724127544059-ad7bae7c66b4?w=1200&q=75&auto=format&fit=crop', by:'Takashi Miyazaki', byLink:'https://unsplash.com/photos/4pfDusF5_vQ', where:'Labuan Bajo', when:'20–26 apr', opt:true, wiki:['Komodo_National_Park'], text:'Komodovaranen in het wild, het roze strand van Pink Beach en duiken of snorkelen met manta\'s. Te bereiken met een meerdaagse boottocht vanaf Lombok.', tip:''}
],

parties: [
  {c:'th', name:'Full Moon Party', where:'Haad Rin, Koh Phangan', when:'22 februari 2027', type:'Festival', text:'Het origineel: duizenden mensen op één strand, een dozijn geluidsinstallaties, vuurshows en UV-verf tot zonsopgang.', fit:'Valt in de Koh Tao-dagen. Met de ferry is het ongeveer een uur naar Koh Phangan. Check de datum vlak van tevoren.', safety:'Neem weinig cash en je telefoon liever niet mee, en ga niet dronken zwemmen.', link:'https://www.fullmoonpartythailand.com/dates'},
  {c:'th', name:'Half Moon & junglefeesten', where:'Koh Phangan', when:'Tussen de volle manen door', type:'Junglefeest', text:'Feesten in de jungle tussen de volle manen door, dus er is meestal wel iets te doen.', fit:'Past bij jullie dagen op Koh Phangan.', safety:'', link:''},
  {c:'th', name:'Strandbars van Sairee', where:'Koh Tao', when:'Elke avond', type:'Strandbars', text:'Strandbars met vuurshows en sunset-dj\'s, een vaste kroegentocht en junglefeesten met gratis taxi\'s vanaf de hostels.', fit:'Vijf avonden Koh Tao.', safety:'', link:''},
  {c:'th', name:'Khao San Road', where:'Bangkok', when:'Elke avond', type:'Uitgaansstraat', text:'Backpackersstraat vol bars, buckets en streetfood. Toeristisch, maar de makkelijkste plek om de eerste avonden mensen te leren kennen.', fit:'Eerste dagen van de reis.', safety:'', link:''},
  {c:'kh', name:'Pub Street', where:'Siem Reap', when:'Elke avond', type:'Uitgaansstraat', text:'Bars en goedkope cocktails na een dag tempels.', fit:'Op de route.', safety:'', link:''},
  {c:'kh', name:'Police Beach', where:'Koh Touch, Koh Rong', when:'Woensdag en zaterdag', type:'Strandfeest', text:'Strandfeesten tot de ochtend, het dichtst bij een Full Moon Party in Cambodja.', fit:'Vier nachten Koh Rong, dus minstens één feestavond.', safety:'', link:''},
  {c:'vn', name:'Ta Hien-bierstraat', where:'Hanoi', when:'Elke avond', type:'Uitgaansstraat', text:'Plastic krukjes, goedkoop bier en een propvolle straat die \'s avonds een feestzone wordt.', fit:'Rond de Ha Giang-loop.', safety:'', link:''},
  {c:'vn', name:'Homestay-avonden', where:'Ha Giang-loop', when:'Elke avond van de tour', type:'Groepsavond', text:'Groepsdiners, karaoke en rijstwijn (happy water) met je tourgroep en de rijders. Vaak de gezelligste avonden van de reis.', fit:'Zit bij de tour in.', safety:'Rijstwijn en bergwegen gaan niet samen: nog een reden voor easy riders.', link:''},
  {c:'id', name:'Feestrotatie op Gili T', where:'Gili Trawangan', when:'Elke avond, steeds een andere bar', type:'Strandbars', text:'Klein eiland waar elke avond één zaak het late feest heeft, dus iedereen komt op dezelfde plek uit.', fit:'Vier nachten Lombok en Gili\'s.', safety:'De drugswetten in Indonesië zijn extreem streng: neem niets aan.', link:''}
],

// Vervoer naar de volgende stop. Richtprijzen per persoon (ca.), check 12Go voor de actuele prijs.
// to = naam van de stop waar je heen gaat; flight: true = staat bij Vluchten.
legs: [
  {to:'Koh Tao',              how:'Nachttrein of nachtbus naar Chumphon, dan de boot', time:'10–12 uur', cost:'€30–45', go:'bangkok/koh-tao', tip:'Alternatief: vlieg van Don Mueang naar Chumphon en neem de boot.'},
  {to:'Koh Phangan',          how:'Boot (Lomprayah of Seatran)', time:'1–1,5 uur', cost:'€15–20', go:'koh-tao/koh-phangan'},
  {to:'Khao Sok',             how:'Boot naar Donsak/Surat Thani en minibus', time:'5–6 uur', cost:'€20–30', go:'koh-phangan/khao-sok', tip:'Vaak als combiticket te koop.'},
  {to:'Krabi · Ao Nang',      how:'Minibus', time:'2,5–3 uur', cost:'€10–15', go:'khao-sok/ao-nang'},
  {to:'Siem Reap',            how:'Minibus naar het vliegveld van Phuket, dan vliegen', time:'2,5 uur + vlucht', cost:'zie Vluchten', flight:true, go:'ao-nang/phuket-airport'},
  {to:'Kampot',               how:'Bus via Phnom Penh, of de nachtbus', time:'9–11 uur', cost:'€15–20', go:'siem-reap/kampot'},
  {to:'Koh Rong',             how:'Minibus naar Sihanoukville, dan de speedboot', time:'3 uur', cost:'€15–25', go:'kampot/koh-rong'},
  {to:'Phnom Penh',           how:'Speedboot naar Sihanoukville, dan de bus over de snelweg', time:'5–6 uur', cost:'€20–25', go:'koh-rong/phnom-penh'},
  {to:'Hoi An',               how:'Vlucht naar Da Nang, dan Grab of taxi', time:'vlucht + 45 min', cost:'zie Vluchten', flight:true},
  {to:'Hue',                  how:'Easy rider over de Hai Van-pas, of de bus', time:'hele dag / 4 uur', cost:'€45–65 / €8–10', go:'hoi-an/hue', tip:'De Hai Van-pas achterop is een dagtrip op zich.'},
  {to:'Phong Nha',            how:'Bus', time:'4 uur', cost:'€8–12', go:'hue/phong-nha'},
  {to:'Ninh Binh',            how:'Nachtbus met ligstoelen', time:'8–9 uur', cost:'€15–20', go:'phong-nha/ninh-binh'},
  {to:'Cat Ba · Lan Ha Bay',  how:'Combiticket bus en boot', time:'3–4 uur', cost:'€15–20', go:'ninh-binh/cat-ba'},
  {to:'Ha Giang-loop',        how:'Boot en bus naar Hanoi, dan de nachtbus naar Ha Giang', time:'10–12 uur', cost:'€25–35', go:'hanoi/ha-giang', tip:'Sla je Cat Ba over, dan gaat de nachtbus vanuit Hanoi.'},
  {to:'Hanoi',                how:'Bus of limousinebus', time:'6–7 uur', cost:'€12–18', go:'ha-giang/hanoi', tip:'Vaak inbegrepen bij de loop-tour.'},
  {to:'Yogyakarta',           how:'Vlucht (of via Jakarta met de trein)', time:'vlucht', cost:'zie Vluchten', flight:true},
  {to:'Bromo & Ijen',         how:'Meestal een 3-daagse tour vanaf Yogyakarta: vervoer, hotels en entree', time:'3 dagen', cost:'€120–180', go:'yogyakarta/probolinggo', tip:'De tour eindigt bij de ferry naar Bali. Zelf regelen kan ook met trein en jeep.'},
  {to:'Lombok · Gili\'s',     how:'Ferry naar Bali, bus naar Padangbai, snelle boot naar de Gili\'s', time:'hele dag', cost:'€35–50', go:'padangbai/gili-trawangan'},
  {to:'Rinjani',              how:'Boot naar Bangsal en transfer naar Senaru of Sembalun', time:'2–3 uur', cost:'vaak bij de trek inbegrepen', go:'gili-trawangan/senaru'},
  {to:'Zuid-Lombok · Kuta',   how:'Auto met chauffeur of shuttle', time:'3 uur', cost:'€15–30', go:'senaru/kuta-lombok'},
  {to:'Komodo · Labuan Bajo', how:'Vlucht vanaf Lombok, of een boottocht van 4 dagen', time:'1 uur / 4 dagen', cost:'€60–90 / €150–250', go:'lombok/labuan-bajo', tip:'De boottocht stopt onderweg bij eilanden en snorkelplekken.'}
],

// Praktische info per land.
infos: [
  {c:'th', currency:'Thaise baht (THB)', money:'Thaise pinautomaten rekenen meestal ~220 THB per opname, dus liever minder vaak grotere bedragen. Een kaart zonder buitenlandse kosten (zoals Wise of Revolut) scheelt. Op markten en bij streetfood betaal je cash.', sim:'Tourist-SIM van AIS, TrueMove of dtac op het vliegveld, of vooraf een eSIM (bijvoorbeeld Airalo).', apps:'Grab en Bolt (taxi, eten), 12Go (bus, trein, boot), Google Maps, Google Translate met Thai offline.', emergency:['Toeristenpolitie: 1155','Ambulance: 1669','Politie: 191'], phrases:['Hallo – sawasdee khrap','Dank je – khop khun khrap','Hoeveel? – tao rai?','Niet pittig – mai phet'], tips:'Knieën en schouders bedekt in tempels. Kritiek op de koninklijke familie is strafbaar. Afdingen op markten is normaal, in winkels niet.'},
  {c:'kh', currency:'Riel (KHR) én Amerikaanse dollar', money:'Prijzen staan vaak in dollars, wisselgeld krijg je in riel (ongeveer 4.000 riel per dollar). Pinautomaten geven dollars en rekenen vaak een paar dollar per opname. Neem schone, onbeschadigde biljetten mee.', sim:'SIM van Smart of Cellcard op het vliegveld, of een eSIM.', apps:'Grab en PassApp (tuktuks), 12Go (bussen en boten), Google Maps.', emergency:['Politie: 117','Brandweer: 118','Ambulance: 119'], phrases:['Hallo – suosdey','Dank je – akun','Hoeveel? – t\'lay ponmaan?'], tips:'Koop de Angkor-pas alleen bij het officiële ticketkantoor. Bedekte knieën en schouders voor de tempels. Plan bij de Killing Fields en Tuol Sleng een rustige dag.'},
  {c:'vn', currency:'Vietnamese dong (VND)', money:'Veel nullen: 100.000 VND is ongeveer €3,50. Sommige banken rekenen geen pinkosten, andere wel; check het scherm. Cash voor streetfood en markten, kaart in cafés en hotels.', sim:'Tourist-SIM van Viettel of Vinaphone op het vliegveld, of een eSIM. Viettel heeft het beste bereik in de bergen.', apps:'Grab (taxi, scooter, eten), Xanh SM (elektrische taxi\'s), 12Go of Vexere (bussen), Google Maps.', emergency:['Politie: 113','Brandweer: 114','Ambulance: 115'], phrases:['Hallo – xin chào','Dank je – cảm ơn','Hoeveel? – bao nhiêu?','Niet pittig – không cay'], tips:'Zelf scooter rijden zonder geldig rijbewijs is vaak niet verzekerd; daarom easy riders op de Ha Giang-loop. Vraag altijd vooraf de prijs.'},
  {c:'id', currency:'Indonesische roepia (IDR)', money:'100.000 IDR is ongeveer €5,50. Pin bij automaten van grote banken (Mandiri, BNI, BCA), liefst in of bij een bank. Op de Gili\'s en rond Komodo zijn weinig automaten: neem genoeg cash mee.', sim:'Telkomsel heeft het beste bereik op de eilanden; tourist-SIM op het vliegveld of een eSIM.', apps:'Gojek en Grab (taxi, scooter, eten), Traveloka (binnenlandse vluchten, hotels), 12Go (boten en bussen).', emergency:['Algemeen: 112','Politie: 110','Ambulance: 118 / 119'], phrases:['Goedemorgen – selamat pagi','Dank je – terima kasih','Hoeveel? – berapa?','Niet pittig – tidak pedas'], tips:'De drugswetten zijn extreem streng. Gebruik je rechterhand bij geven en eten. Bij moskeeën bedekte kleding.'}
],

// Vertrek en terugkomst, voor de aftelklok.
trip: {depart:'2027-02-15T20:35:00+01:00', start:'2027-02-16', end:'2027-05-03'},

// status: 'Geboekt' of 'Nog boeken'. Nieuwe vlucht? Kopieer een regel en vul in.
flights: [
  {status:'Geboekt',    date:'15 feb', from:'Amsterdam', fromCode:'AMS', to:'Bangkok',    toCode:'BKK', dep:'20:35', arr:'18:25 (+1)', airline:'Air India', number:'AI156', duration:'15u 50m', baggage:'23 kg ruim + handbagage', note:''},
  {status:'Nog boeken', date:'4 mrt',  from:'Phuket',    fromCode:'HKT', to:'Siem Reap',  toCode:'SAI', dep:'', arr:'', airline:'Thai AirAsia', number:'', duration:'', baggage:'', note:'Eén vlucht per dag, vroeg boeken. De landgrens is dicht.'},
  {status:'Nog boeken', date:'15 mrt', from:'Phnom Penh',fromCode:'PNH', to:'Da Nang',    toCode:'DAD', dep:'', arr:'', airline:'', number:'', duration:'', baggage:'', note:'Direct met Air Cambodia, of goedkoper via Ho Chi Minh City.'},
  {status:'Nog boeken', date:'3 apr',  from:'Hanoi',     fromCode:'HAN', to:'Yogyakarta', toCode:'YIA', dep:'', arr:'', airline:'', number:'', duration:'', baggage:'', note:'Met overstap, bijvoorbeeld in Kuala Lumpur.'},
  {status:'Nog boeken', date:'begin mei', from:'Bali',   fromCode:'DPS', to:'Amsterdam',  toCode:'AMS', dep:'', arr:'', airline:'', number:'', duration:'', baggage:'', note:'Datum volgt.'}
],

visas: [
  {c:'th', type:'Visumvrij', stay:'30 dagen', cost:'Gratis', how:'Stempel bij aankomst. Vul binnen 3 dagen voor aankomst de Thailand Digital Arrival Card (TDAC) online in.', note:'Sinds 15 september 2026 is visumvrij 30 dagen. Gepland is ruim twee weken.', link:'https://www.tatnews.org/2026/09/thailand-introduces-new-30-day-and-15-day-visa-exemption-rules-from-15-september/'},
  {c:'kh', type:'E-visum', stay:'30 dagen', cost:'$30', how:'E-visum via evisa.gov.kh. Daarnaast binnen 7 dagen voor aankomst de Cambodia e-Arrival Card invullen (arrival.gov.kh).', note:'', link:'https://www.evisa.gov.kh'},
  {c:'vn', type:'Visumvrij', stay:'45 dagen', cost:'Gratis', how:'Stempel bij aankomst. Paspoort minimaal 6 maanden geldig; houd een vervolgticket bij de hand.', note:'Regeling geldt tot 14 augustus 2028. Gepland is bijna drie weken.', link:'https://vnembassy-jp.org/en/node/3418'},
  {c:'id', type:'e-VOA', stay:'30 dagen', cost:'IDR 500.000 (ca. €28)', how:'Online via evisa.imigrasi.go.id, tot 90 dagen vooraf. Daarnaast de All Indonesia-aankomstkaart invullen.', note:'Er is een prijsverhoging voorgesteld; check vlak voor vertrek.', link:'https://evisa.imigrasi.go.id'}
],

// Klimaatgemiddelden voor de periode dat jullie er zijn (ca.), geen voorspelling.
weather: [
  ['Bangkok','feb',33,24,'Droog','Heet en zonnig.','th'],
  ['Koh Tao','feb',30,25,'Droog','Beste tijd aan de Golf, rustige zee.','th'],
  ['Koh Phangan','feb',30,25,'Droog','','th'],
  ['Khao Sok','mrt',33,22,'Soms een bui','Benauwd in het regenwoud.','th'],
  ['Krabi','mrt',33,24,'Droog','','th'],
  ['Siem Reap','mrt',35,23,'Droog','Begin vroeg, rond het middaguur is het heet.','kh'],
  ['Kampot','mrt',33,24,'Droog','','kh'],
  ['Koh Rong','mrt',32,25,'Droog','','kh'],
  ['Phnom Penh','mrt',35,25,'Droog','','kh'],
  ['Hoi An','mrt',27,21,'Droog','Aangenaam, de zee is nog fris.','vn'],
  ['Hue','mrt',26,20,'Soms motregen','','vn'],
  ['Phong Nha','mrt',26,19,'Soms motregen','','vn'],
  ['Ninh Binh','mrt',23,18,'Grijs, motregen','Trui mee voor de avond.','vn'],
  ['Cat Ba','mrt',22,18,'Vaak heiig','Uitzicht kan tegenvallen.','vn'],
  ['Ha Giang','apr',27,18,'Wisselvallig','In de bergen \'s nachts rond 12 °C.','vn'],
  ['Hanoi','apr',28,21,'Wisselvallig','Warmt op richting de zomer.','vn'],
  ['Yogyakarta','apr',31,23,'Middagbuien','Eind van het regenseizoen.','id'],
  ['Bromo','apr',18,6,'Droog in de ochtend','Op het uitkijkpunt bij zonsopgang rond 5 °C.','id'],
  ['Lombok · Gili\'s','apr',31,24,'Laatste buien','','id'],
  ['Zuid-Lombok · Kuta','apr',31,24,'Laatste buien','Zee is warm, goede surfgolven.','id'],
  ['Rinjani','apr',22,5,'Kans op bewolking','Op de kraterrand \'s nachts rond 0–5 °C.','id'],
  ['Labuan Bajo','apr',32,24,'Droog','Begin van het droge seizoen.','id']
],

packing: {
  'Documenten':['Paspoort (nog 6+ maanden geldig)','Kopieën paspoort (papier + cloud)','Gegevens reisverzekering','Betaalpas + reserve-creditcard','Rijbewijs + internationaal rijbewijs','Vaccinatieboekje','Pasfoto\'s (voor visa)','Een paar schone dollarbiljetten'],
  'Kleding':['T-shirts','Korte broeken','Dunne lange broek','Zwembroek','Ondergoed','Sokken','Warme laag voor Ha Giang, Bromo & Rinjani','Regenjas','Wandelschoenen','Sandalen / slippers','Pet','Tempeloutfit (knieën & schouders bedekt)'],
  'Toiletspullen':['Tandenborstel & tandpasta','Deodorant','Rifveilige zonnebrand','Muggenspray (DEET)','Sneldrogende handdoek','Shampoo bar','Scheermes'],
  'Gezondheid':['EHBO-set','Medicijnen (volgens advies reiskliniek)','ORS (rehydratiezouten)','Blarenpleisters','Handgel'],
  'Tech':['Telefoon + oplader','Powerbank','Wereldstekker','Oordopjes / koptelefoon','Waterdicht telefoonhoesje','Camera / GoPro'],
  'Uitrusting':['Backpack (40–50 L)','Dagrugzak','Packing cubes','Dry bag','Hangslot','Hoofdlamp (Bromo, Ijen & Rinjani)','Slaapmasker & oordoppen','Herbruikbare waterfles','Zonnebril']
}
};
