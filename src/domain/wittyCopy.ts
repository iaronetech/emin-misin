import type { ChecklistItem, Language } from '../types/models';

interface BilingualJokePool {
  tr: string[];
  en: string[];
}

/**
 * Item-specific rotating witty subtitle pools (TR + EN).
 * Every built-in checklist item, optional catalog item, weather card,
 * and custom item gets multiple distinct everyday-life jokes so each
 * launch, scenario switch, or departure feels fresh and playful.
 */
const ITEM_JOKE_POOLS: Record<string, BilingualJokePool> = {
  // === DAILY DEPARTURE & DOOR ===
  'door-lock': {
    tr: [
      'Asansörden geri dönmek kardiyo sayılmaz.',
      'Kapı kolunu üç kere daha yoklamamak için tikle.',
      'Sonra iki durak öteden “acaba kilitledim mi?” krizi gelmesin.',
      'Hırsız değil, kendi beynin 10 dakika sonra seni sorgulayacak.',
      'Çift tur döndü mü? Dönmediyse ev açık davetiye demektir.',
      'Bunu işaretle de sokakta durup boşluğa dalma.',
    ],
    en: [
      'Walking back from the elevator does not count as cardio.',
      'Tap it now so you do not test the handle three more times.',
      'Save yourself from the two-blocks-away panic spiral.',
      'Your own brain will interrogate you in 10 minutes otherwise.',
      'Double-locked, or is your apartment hosting an open house?',
      'Check it off so you do not stare blankly at the sidewalk later.',
    ],
  },
  'ac-off': {
    tr: [
      'Boş odaya 22°C konfor sunmaya gerek yok.',
      'Evdeki koltuklar sıcaklamıyor, kapatabilirsin.',
      'Klima evde tek başına oturup faturanı şişirmesin.',
      'Ay sonu faturaya bakıp “fabrika mı işlettik?” deme.',
      'Elektrik sayacı sen yokken maraton koşmasın.',
    ],
    en: [
      'Your empty living room does not need 72°F VIP comfort.',
      'The couch does not get hot — you can turn it off.',
      'Do not let the AC throw a solo party on your power bill.',
      'Avoid the end-of-month “did I run a factory?” bill shock.',
      'Give the electric meter a break while you are out.',
    ],
  },
  'stove-off': {
    tr: [
      'İtfaiyeyi sadece belgesellerde görelim.',
      'Çaydanlığın altı kısık kalmasın, mahallece çay içmeyelim.',
      'Ocak düğmelerine gözünle bak — beynin ancak öyle ikna olur.',
      'Akşam eve sürpriz “tütsülenmiş tencere” kokusuyla dönme.',
      'Fotoğrafını da çek ki 15 dakika sonra kendinle tartışma.',
      'Evde kendi kendine yemek pişmiyor, düğmeler sıfırda olsun.',
    ],
    en: [
      'Let us keep firefighters strictly on TV documentaries.',
      'Make sure the kettle is off before the whole block gets tea.',
      'Look at the knobs with your eyes — your brain needs proof.',
      'Skip the surprise “smoked saucepan” aroma tonight.',
      'Snap a quick proof photo so future-you cannot argue.',
      'Dinner is not cooking itself while you are gone.',
    ],
  },
  'keys-taken': {
    tr: [
      'Çilingirin numarasını ezberlemek istemiyorsan tikle.',
      'Akşam kapı önünde komşularla mahcup göz teması olmasın.',
      'Anahtar içeride kalınca kapı aniden çok kalın görünüyor.',
      'Cebinde şıngırdamıyorsa geri dönme vakti.',
      'Çilingire vereceğin parayla dört kahve içersin.',
    ],
    en: [
      'Check this unless you want the locksmith on speed dial.',
      'Avoid awkward hallway small talk while locked outside tonight.',
      'Funny how doors look ten times thicker once keys are inside.',
      'No jingle in your pocket? Turn right around.',
      'Locksmith fees could buy you four really good coffees.',
    ],
  },
  'wallet-taken': {
    tr: [
      'Kasada o gergin “kartı unutmuşum” sessizliği yaşanmasın.',
      'Bulaşık yıkayarak hesap ödemek artık kalktı.',
      'Kafede “IBAN atayım mı?” bakışı atmamak için.',
      'Kimlik, kart, nakit — en az biri yanında olsun şampiyon.',
      'Cüzdan evde kalınca bütün gün herkesin gözüne masum bakarsın.',
    ],
    en: [
      'Avoid the tense “I left my card at home” silence at checkout.',
      'Washing dishes to pay the tab is sadly no longer accepted.',
      'Save yourself from the awkward “can I Venmo you?” face.',
      'ID, card, or cash — please bring at least one, champ.',
      'Nothing humbles you faster than realizing your wallet stayed home.',
    ],
  },
  'phone-taken': {
    tr: [
      'Bunu şu an elindeki telefondan okuyorsun ama yine de tikle.',
      'Telefon elinde — bunu da unutursan gerçekten alkışlarız.',
      'Bedava yeşil tik, bari bunu kaçırma.',
      'Elindeki telefona bakıp “telefonum nerede?” diyenlere özel.',
      'Telefon tamam da şarjı %11 değildir umarım.',
    ],
    en: [
      'You are literally reading this on your phone, tap it anyway.',
      'It is in your hand — forgetting this would be historic.',
      'Free green checkmark, might as well take the win.',
      'Dedicated to everyone who looks for their phone while holding it.',
      'Phone is here — just hoping the battery is above 11%.',
    ],
  },

  // === WORK / SCHOOL ===
  'work-door': {
    tr: [
      'Toplantının ortasında “kapıyı kilitledim mi?” diye donup kalma.',
      'Asansörde geri dönüp mesaiye geç kalmayalım.',
      'Kilit tamamsa bugünkü stres kotandan bir kalem düştü.',
      'Sen ofisteyken ev de güvenle mesaisini yapsın.',
    ],
    en: [
      'Do not freeze mid-meeting wondering if you locked up.',
      'No elevator U-turns making you late today.',
      'One less worry eating your focus during work.',
      'Lock it down so home stays chill while you grind.',
    ],
  },
  'work-laptop': {
    tr: [
      'Ofise gidip boş çantayla bilgisayar aramaya çıkma.',
      'Şarj aleti evde kalınca %7 pil dünyanın en uzun gerilim filmidir.',
      'Toplantıya “şarjım bitti” diye veda etmek istemiyorsan.',
      'Laptop tamam da şarj kablosu? İkisi genelde ayrı takılır.',
    ],
    en: [
      'Do not arrive with an empty backpack and big regrets.',
      'Leaving the charger home turns 7% battery into a thriller movie.',
      'Avoid the sudden “my laptop died” exit mid-call.',
      'Laptop is packed — did the charger actually come too?',
    ],
  },
  'work-badge': {
    tr: [
      'Turnikede güvenlikle 5 dakika bakışmamak için.',
      '“Ben burada çalışıyorum vallahi” konuşmasına gerek kalmasın.',
      'Ziyaretçi kartıyla gezince kendini ilk gün stajyeri gibi hissedersin.',
      'Girişte çantayı ters çevirip silkmemek için şimdi bak.',
    ],
    en: [
      'Skip the five-minute staring contest at the security gate.',
      'No need for the “I promise I work here” speech today.',
      'Wearing a visitor sticker makes you feel like day-one intern.',
      'Check now so you do not dump your whole bag at the lobby.',
    ],
  },
  'work-headphones': {
    tr: [
      'Toplu taşımada başkasının telefon konuşmasını dinlemek zorunda kalma.',
      'Kulaklıksız yolculuk sessiz sinema gibi geçer.',
      'Kutusu yanında — peki içindeki kulaklıklar gerçekten orada mı?',
      'Dünyanın sesini kısmadan sokağa çıkılmaz.',
    ],
    en: [
      'Spare yourself from everyone else’s loudspeaker phone calls.',
      'A commute without headphones feels twice as long.',
      'The case is there — are the earbuds actually inside it?',
      'Never step outside without your mute button for the world.',
    ],
  },

  // === VACATION ===
  'trip-stove-plugs': {
    tr: [
      'Tatil fotoğraflarında aklın ütü prizinde kalmasın.',
      'Plajda uzanırken “ocağı kapattım mı?” diye panikleme.',
      'Evde gereksiz tek bir priz bile çalışmasın, sen tatile odaklan.',
      'Ütü, tost makinesi, ocak — hepsi seninle birlikte tatile çıksın.',
    ],
    en: [
      'Do not spend beach time haunted by an unplugged-iron mystery.',
      'Zero mid-flight “did I turn off the stove?” panic attacks.',
      'Let every appliance take a vacation right alongside you.',
      'Unplug now, relax completely later.',
    ],
  },
  'trip-water': {
    tr: [
      'Tatil dönüşü salonda kapalı yüzme havuzu sürprizi olmasın.',
      'Komşunun tavanı şelaleye dönmesin diye 5 saniyelik kontrol.',
      'Pencere açık kalınca perdeler evde kendi partisini veriyor.',
      'Vana kapalı, pencereler kilitli — ev tamamen bekleme modunda.',
    ],
    en: [
      'Come home to a living room, not an indoor swimming pool.',
      'Five seconds now saves your downstairs neighbor from a waterfall.',
      'Open windows mean your curtains throw a wild wind party.',
      'Valve shut, windows latched — house officially on standby.',
    ],
  },
  'trip-passport': {
    tr: [
      'Havalimanı kapısında “pasaport masadaydı” draması yaşanmasın.',
      'Uçağa camdan el sallamak istemiyorsan şimdi bak.',
      'Bilet telefonda olsa da kimlik hâlâ fiziksel lazım şampiyon.',
      'Kontuarda kalp atışın 180’e fırlamasın diye son kontrol.',
    ],
    en: [
      'Avoid the airport-curb “my passport is on the table” tragedy.',
      'Check now unless you enjoy waving goodbye to your plane.',
      'Boarding pass is digital, ID is still stubbornly physical.',
      'Keep your heart rate calm at the check-in desk.',
    ],
  },
  'trip-door': {
    tr: [
      'Tatil boyunca kafanda kapı kolu dönüp durmasın.',
      'Çift kilit + fotoğraf kanıtı = %100 huzurlu tatil.',
      'Kapıyı kilitlediğine ikna ol, valizi gönül rahatlığıyla sürükle.',
      'Havalimanına giderken taksiden geri dönmeyelim.',
    ],
    en: [
      'No imaginary unlocked door haunting your entire getaway.',
      'Double-lock + proof photo = certified vacation peace.',
      'Confirm it once so you can roll your suitcase guilt-free.',
      'Nobody wants to tell the cab driver to turn around.',
    ],
  },

  // === NIGHT ===
  'bed-door': {
    tr: [
      'Yorganın altına girip “kapıyı kilitledim mi?” diye kalkma.',
      'Yatağa girdikten sonra koridora yürümek dünyanın en zor sporu.',
      'Gece 02:00’de kafanda kapı kilidi senaryosu yazma.',
      'Kilitle de uykun bölünmeden sabaha kadar deliksiz geçsin.',
    ],
    en: [
      'Do not get cozy under the blanket only to wonder about the lock.',
      'Getting back out of bed is the hardest sport on Earth.',
      'No 2 AM hallway mystery plots tonight.',
      'Lock it now for uninterrupted sleep.',
    ],
  },
  'bed-stove': {
    tr: [
      'Gece yarısı mutfakta kendi kendine fokurdayan bir şey olmasın.',
      'Mutfak mesaiyi kapattıysa uyku vakti gelmiştir.',
      'Ocak ve fırın kapalı — gönül rahatlığıyla rüyaya geç.',
      'Gece atıştırmasından sonra düğmeler sıfırda kaldı mı?',
    ],
    en: [
      'Make sure nothing is secretly simmering after midnight.',
      'Kitchen shift is officially over — time to sleep.',
      'Stove and oven off, straight to dreamland.',
      'Double-check the knobs after that late-night snack.',
    ],
  },
  'bed-lights': {
    tr: [
      'Salondaki lamba sabaha kadar boş koltuğu aydınlatmasın.',
      'Yorgan sıcakken ışık söndürmeye kalkmak büyük zulümdür.',
      'Pencereler kapalı, ışıklar sönük — gece modu tamam.',
      'Gece elektrik faturasına gizli zam yaptırmayalım.',
    ],
    en: [
      'The living room lamp does not need to guard an empty sofa all night.',
      'Leaving a warm bed to flip one switch is pure pain.',
      'Windows shut, lights out — night mode engaged.',
      'No silent overnight power-bill plot twists.',
    ],
  },

  // === OPTIONAL CATALOG ITEMS ===
  'opt-brush-teeth': {
    tr: [
      'Konuşurken karşındakinin bir adım geri gitmemesi için.',
      'Sabah kahvesi nefesi bir yere kadar gizler.',
      'İki dakikalık özgüven güncellemesi.',
    ],
    en: [
      'Keep people from subtly stepping back mid-conversation.',
      'Morning coffee only hides so much.',
      'A quick two-minute confidence upgrade.',
    ],
  },
  'opt-drink-water': {
    tr: [
      'Kahve ve çay su sayılmıyor, üzgünüz.',
      'İnsan vücudunun %60’ı su, %40’ı espresso değil.',
      'Bir bardak su iç de beynin açılış müziğini çalsın.',
    ],
    en: [
      'Coffee does not count as water, sorry to break the news.',
      'Humans are 60% water, not 60% iced latte.',
      'Drink a glass so your brain finishes booting up.',
    ],
  },
  'opt-medications': {
    tr: [
      '“İçtim mi yoksa dün mü içmiştim?” bilmecesine son.',
      'İlaçlar kutunun içinde durarak iyileştirmiyor, bir yudum suyla yut.',
      'Saat damgasıyla kaydet, öğlen şüpheye düşme.',
      'İstersen her X saatte bir ya da seçtiğin saatte seni dürteyim.',
    ],
    en: [
      'End the daily “was that today or yesterday?” guessing game.',
      'Pills do not work by sitting nicely inside the bottle.',
      'Timestamp it now so you do not wonder at lunch.',
      'Set an hourly or daily dose ping and let me keep track.',
    ],
  },
  'opt-skincare-spf': {
    tr: [
      'Güneş bulutlu günde bile mesai yapıyor.',
      'Gelecekteki cildin sana teşekkür mektubu yazacak.',
      '30 saniyelik bakım, bütün gün ferahlık.',
    ],
    en: [
      'UV rays still clock in on cloudy days.',
      'Future-you is already writing a thank-you note.',
      'Thirty seconds of care, all-day glow.',
    ],
  },
  'opt-breakfast-snack': {
    tr: [
      'Aç karnına verilen kararlar genelde pişmanlıkla biter.',
      'Öğlene kadar sinir harbi yaşamamak için bir şeyler atıştır.',
      'Yakıt deposu boşken güne başlamayalım.',
    ],
    en: [
      'Hangry decisions rarely end well.',
      'Pack a snack so you do not fight everyone before noon.',
      'Do not start the day on an empty tank.',
    ],
  },
  'opt-feed-pets': {
    tr: [
      'Minik dostun şu an boş mama kabına bakıp seni yargılıyor.',
      'Akşam döndüğünde koltuğun sağlam kalması için kritik.',
      'Evin asıl patronunun maması tamsa çıkabilirsin.',
    ],
    en: [
      'Your pet is currently staring at the bowl and judging you.',
      'Crucial if you want your couch intact when you get back.',
      'Once the real boss of the house is fed, you may leave.',
    ],
  },
  'opt-water-plants': {
    tr: [
      'Evdeki kaktüs bile “bir damla yok mu?” bakışı atıyor.',
      'Salonun yeşilleri hayatta kalma mücadelesinde.',
      'İki yudum suyla tüm hafta mutlu oluyorlar.',
    ],
    en: [
      'Even the cactus is giving you a thirsty side-eye.',
      'Your houseplants are fighting for their lives.',
      'Two splashes of water and they forgive everything.',
    ],
  },
  'opt-pet-safety': {
    tr: [
      'Meraklı patiler için balkon ve pencere güvenliği tam olsun.',
      'Sen yokken evde akrobasi gösterisi başlamasın.',
      'Minik dostun güvende, senin için rahat.',
    ],
    en: [
      'Keep curious paws safe from open windows and balconies.',
      'No unsupervised gymnastics routines while you are out.',
      'Pet safe indoors, peace of mind outdoors.',
    ],
  },
  'opt-take-trash': {
    tr: [
      'Akşam eve dönünce mutfaktan gizemli bir koku karşılamasın.',
      'Çöp poşeti kapının arkasında seninle göz göze bekliyor.',
      'Bugün bırakırsan yarın kendi başına yürümeye başlar.',
    ],
    en: [
      'Do not let a mystery kitchen scent greet you tonight.',
      'The trash bag is already waiting by the door like a roommate.',
      'Leave it one more day and it might start paying rent.',
    ],
  },
  'opt-unplug-iron': {
    tr: [
      '“Ütüyü prizde mi bıraktım?” insanlık tarihinin en eski korkusu.',
      'Saç düzleştirici masayı yakmadan son bir bakış.',
      'Kahve makinesi sabaha kadar fazla mesai yapmasın.',
    ],
    en: [
      '“Did I unplug the iron?” is humanity’s oldest horror story.',
      'One glance now so your straightener stays harmless.',
      'No overtime shift for the coffee maker today.',
    ],
  },
  'opt-windows-balcony': {
    tr: [
      'Ani yağmurda salonda gölet oluşmasın.',
      'Rüzgâr çıkınca evin içi rüzgâr tüneline dönmesin.',
      'Pencereler kilitli, balkon kapalı — hava ne yaparsa yapsın.',
    ],
    en: [
      'No surprise indoor puddle if a storm rolls in.',
      'Keep your living room from becoming a wind tunnel.',
      'All latched up — bring on whatever weather wants.',
    ],
  },
  'opt-appliances-off': {
    tr: [
      'Çamaşır makinesi sen yokken banyoda tek başına dans etmesin.',
      'Bulaşık makinesi bitti mi, kapalı mı — bir göz at.',
      'Su ve elektrik sürprizlerini baştan sıfırla.',
    ],
    en: [
      'Make sure the washer is not breakdancing across the bathroom.',
      'Quick peek at the dishwasher before heading out.',
      'Zero water or power plot twists today.',
    ],
  },
  'opt-powerbank-cable': {
    tr: [
      'Dışarıda %3 şarjda ekran parlaklığını sıfırlama draması bitiyor.',
      'Kafede prizli masa arayan göçebeye dönme.',
      'Powerbank’in kendisi de şarjlıysa gerçekten efsanesin.',
    ],
    en: [
      'No 3%-battery screen-dimming survival mode today.',
      'Stop wandering cafés hunting for an outlet table.',
      'Bonus points if the powerbank itself is actually charged.',
    ],
  },
  'opt-headphones': {
    tr: [
      'Toplu taşımada başkasının reels sesini dinlemek zorunda kalma.',
      'Kulaklık evde kalınca yollar iki kat uzuyor.',
      'Müziğin yanında, gürültü dışarıda.',
    ],
    en: [
      'Avoid listening to strangers’ full-volume reels on transit.',
      'Every commute magically doubles in length without earbuds.',
      'Music in, outside noise officially muted.',
    ],
  },
  'opt-glasses-lens': {
    tr: [
      'Gözlük evde kalınca tüm tabelalar modern sanat tablosuna döner.',
      'Güneşte her fotoğrafta gözlerini kısmamak için.',
      'Dünyayı 144p değil 4K görmek için tikle.',
    ],
    en: [
      'Without glasses, street signs turn into abstract art.',
      'No squinting through every outdoor photo today.',
      'Check it off to see the world in 4K instead of 144p.',
    ],
  },
  'opt-bottle-tote': {
    tr: [
      'Dışarıda suya servet ödememek ve plastiği azaltmak için.',
      'Market poşetine her seferinde şaşırmamak için bez çantanı kap.',
      'Hem cebin hem gezegen bugün seni tutuyor.',
    ],
    en: [
      'Save your wallet from overpriced bottled water.',
      'Grab the tote so you do not collect bag #47 at checkout.',
      'Both your budget and the planet approve.',
    ],
  },
  'opt-package-return': {
    tr: [
      'Kapının önünde üç gündür seninle göz göze bekleyen o paket.',
      'İade süresi dolmadan o kutuyu bugün gerçekten çıkar.',
      'Emanet eşyayı vermezsen artık resmi olarak senin sayılır.',
    ],
    en: [
      'That return box has been staring at you by the door all week.',
      'Drop it off before the return window closes forever.',
      'Keep a borrowed item any longer and it legally becomes yours.',
    ],
  },
  'opt-lunchbox-thermos': {
    tr: [
      'Tezgâhta kalan öğle yemeği akşam eve dönünce sana küser.',
      'Dışarıda pahalı kahveye gitmeden önce termosunu unutma.',
      'Hazırlayıp buzdolabında bırakmak en acı spordur.',
    ],
    en: [
      'Lunch left on the kitchen counter never truly forgives you.',
      'Grab the thermos before paying $7 for lukewarm coffee.',
      'Prepping lunch only to leave it in the fridge is peak pain.',
    ],
  },
  'opt-tissues-wipes': {
    tr: [
      'İhtiyaç yokken her yerde, lazım olunca asla bulunmayan ikili.',
      'Kahve döküldüğü saniye çantanda olmasını dileyeceksin.',
      'Küçük paket, büyük kurtarıcı.',
    ],
    en: [
      'Everywhere until the exact second you actually need one.',
      'You will pray for these the moment coffee spills.',
      'Tiny packet, massive emergency hero.',
    ],
  },
  'opt-watch-earbuds-charge': {
    tr: [
      'Şarjı biten akıllı saat bilekte sadece pahalı bileklik olur.',
      'Yolun yarısında “battery low” sesi duymamak için.',
      'İkisi de doluysa gün boyu kafan rahat.',
    ],
    en: [
      'A dead smartwatch is just an expensive wrist weight.',
      'Avoid the dreaded “battery low” chime mid-commute.',
      'Both topped up means zero tech drama today.',
    ],
  },
  'opt-perfume-deo': {
    tr: [
      'Asansördeki herkes adına şimdiden teşekkürler.',
      'İki fıs özgüven, gün boyu ferahlık.',
      'Aceleyle çıkarken en çok unutulan son dokunuş.',
    ],
    en: [
      'Everyone sharing an elevator with you says thank you.',
      'Two quick spritzes of instant confidence.',
      'The easiest finishing touch to forget in a rush.',
    ],
  },
  'opt-mirror-check': {
    tr: [
      'Yaka düzgün, saç yerinde — sokağa hazırsın.',
      'Bütün gün ters duran yaka akşam aynada fark edilmesin.',
      'Üç saniyelik ayna kontrolü, sıfır sürpriz.',
    ],
    en: [
      'Collar straight, hair behaving — ready for the street.',
      'Avoid noticing a wild cowlick six hours later.',
      'Three seconds in front of the mirror, zero surprises.',
    ],
  },
  'opt-contacts-drops': {
    tr: [
      'Akşam gözler kuruyunca bu küçük şişe altın değerinde olur.',
      'Göz kırparken çöl rüzgârı hissetmemek için.',
      'Çantada yer kaplamaz, akşam hayat kurtarır.',
    ],
    en: [
      'That tiny bottle turns into liquid gold by 6 PM.',
      'Keep your eyes happy instead of blinking through a desert.',
      'Takes zero bag space, saves your whole evening.',
    ],
  },
  'opt-lights-tv': {
    tr: [
      'Boş koltuk dizi izlemiyor, televizyonu kapatabilirsin.',
      'Koridordaki lamba akşama kadar kendi başına mesai yapmasın.',
      'Işıklar sönük, elektrik faturası mutlu.',
    ],
    en: [
      'Your empty couch is not watching that episode.',
      'The hallway light does not need an all-day shift.',
      'Lights off, power bill breathing easy.',
    ],
  },
  'opt-heater-combi': {
    tr: [
      'Boş evi sauna yapıp doğalgaz faturasına sponsor olma.',
      'Kombi ekonomik moddaysa hem ev ılık hem bütçe rahat.',
      'Isıtıcıyı açık bırakıp sokakta ter basmasın.',
    ],
    en: [
      'No need to turn an empty apartment into a pricey sauna.',
      'Set it to eco so home stays cozy and bills stay sane.',
      'Confirm the heater is off so you do not sweat outside.',
    ],
  },
  'opt-fridge-door': {
    tr: [
      'Akşam eve dönünce süt yoğurda terfi etmesin.',
      'Buzdolabı hafif aralık kalınca mutfağı soğutmaya çalışıyor.',
      'Tam kapandığına emin ol, dondurmalar erimesin.',
    ],
    en: [
      'Keep tonight’s milk from quietly evolving into yogurt.',
      'A cracked fridge door tries to air-condition the whole kitchen.',
      'Push it shut tight so the ice cream survives.',
    ],
  },
  'opt-balcony-laundry': {
    tr: [
      'Alt komşunun balkonundan tişört toplamak istemiyorsan.',
      'Hava dönerse çamaşırlar ikinci kez durulanmasın.',
      'Rüzgâr çıkmadan balkona 3 saniyelik bakış.',
    ],
    en: [
      'Skip the awkward trip downstairs to rescue a flying shirt.',
      'Do not let sudden rain give your laundry a bonus rinse.',
      'Three-second balcony glance before the wind gets ideas.',
    ],
  },
  'opt-gas-valve': {
    tr: [
      'Uzun çıkışta bunu tikle, tatilde aklın mutfakta kalmasın.',
      'Vana kapalıysa ev tamamen güvenli uykuda.',
      'Bir saniyelik bakış, günler sürecek iç huzuru.',
    ],
    en: [
      'Check it once so your mind never wanders back to the kitchen.',
      'Valve shut means the house is safely on standby.',
      'One second now for days of total calm.',
    ],
  },
  'opt-home-alarm': {
    tr: [
      'Sen çıkınca evin güvenlik müdürü mesaiye başlasın.',
      'Alarmı kurmadan çıkarsan boşuna aylık abone oluyorsun.',
      'Kamera ve alarm aktif — ev emin ellerde.',
    ],
    en: [
      'Clock out so your home security chief can clock in.',
      'No point having an alarm if it takes the day off too.',
      'Armed and watching — home is in safe hands.',
    ],
  },
  'opt-car-parked-location': {
    tr: [
      'AVM otoparkında “B3 turuncu mu, B2 mavi mi?” dramasına son — tikle, konumu otomatik kaydedeyim.',
      'Anahtarın açma tuşuna basıp yankı dinleme devri bitti; tikleyince GPS konumunu mühürlerim.',
      'İşaretlediğin an park konumunu otomatik kaydediyorum; dönüşte tek tıkla haritada aç.',
      'Arabayı bulamayıp otoparkta 4.000 adım atmamak için tikle, konumu ben tutayım.',
    ],
    en: [
      'End the “Level B3 orange or B2 blue?” parking-garage saga — tap to auto-save GPS.',
      'No more pressing the key fob listening for a distant honk; tap and I will pin your spot.',
      'Checking this automatically logs your parking coordinates for 1-tap maps navigation.',
      'Save yourself 4,000 confused parking-lot steps — check it to pin your car.',
    ],
  },
  'opt-transit-card': {
    tr: [
      'Turnikede kırmızı ışık ve arkadaki kuyruğun bakışı olmasın.',
      'Kart evde kalınca otobüs tam gözünün önünden geçer.',
      'Kart yanında, bakiye de varsa bugün akıyorsun.',
    ],
    en: [
      'Skip the red beep and the impatient stare from the line behind you.',
      'Leave your transit card home and your bus arrives early on cue.',
      'Card ready, balance loaded — smooth commute unlocked.',
    ],
  },
  'opt-car-keys-docs': {
    tr: [
      'Otoparka inip arabaya boş ellerle bakış atma.',
      'Ehliyet ve ruhsat yanında olsun, çevirmede soğuk ter dökme.',
      'Anahtar cebindeyse marşa basmaya hazırsın.',
    ],
    en: [
      'Avoid walking to the garage only to stare at a locked car.',
      'License and registration aboard means zero roadside sweat.',
      'Keys in hand, ready to roll.',
    ],
  },
  'opt-car-lights-park': {
    tr: [
      'Sabah akü bitmiş sürpriziyle güne başlama.',
      'Camlar kapalı, el freni çekili — araba sabaha kadar güvende.',
      'Farlar açık kalınca akü sessizce istifa ediyor.',
    ],
    en: [
      'Skip tomorrow morning’s dead-battery plot twist.',
      'Windows up, lights off, handbrake set — car is tucked in.',
      'Leave headlights on and your battery quietly resigns.',
    ],
  },
  'opt-car-fuel-charge': {
    tr: [
      'Yolda “bir sonraki istasyona yeter” kumarı oynama.',
      'Sarı ışık yanınca müzik sesi otomatik kısılıyor sanki.',
      'Depo / batarya tamamsa yol stresini sıfırladın.',
    ],
    en: [
      'Do not play “I can make it to the next station” roulette.',
      'Why does the low-fuel light make everyone turn down the radio?',
      'Tank or battery ready means zero range anxiety.',
    ],
  },
  'opt-morning-alarm': {
    tr: [
      'Sabah 09:47’de uyanıp 5 saniye tavana bakmamak için.',
      'Alarm kurulu — peki telefonun sesi gerçekten açık mı?',
      '“Ben kendim uyanırım” dünyanın en tehlikeli cümlesidir.',
    ],
    en: [
      'Avoid waking up at 9:47 AM staring blankly at the ceiling.',
      'Alarm is set — did you check that volume is actually up?',
      '“I will wake up naturally” are famous last words.',
    ],
  },
  'opt-phone-charging': {
    tr: [
      'Sabah %4 şarjla güne başlamak ağır spordur.',
      'Kablo telefonda, peki fiş gerçekten prizde mi?',
      'Gece dolsun ki sabah priz başında nöbet tutma.',
    ],
    en: [
      'Starting the morning at 4% battery is an extreme sport.',
      'Cable is in the phone — is the brick actually in the wall?',
      'Charge overnight so you do not guard an outlet at breakfast.',
    ],
  },
  'opt-gym-bag': {
    tr: [
      'Salona gidip spor ayakkabısız kalmak büyük dram.',
      'Havlu ve yedek tişört tamamsa bahane kalmadı şampiyon.',
      'Çanta hazır, bugün antrenman kaçmıyor.',
    ],
    en: [
      'Arriving at the gym without sneakers is a Greek tragedy.',
      'Towel and spare shirt packed — zero excuses left, champ.',
      'Bag is dialed in, workout locked.',
    ],
  },
  'opt-pet-walk-kit': {
    tr: [
      'Parkta poşetsiz yakalanmak dünyanın en gergin anıdır.',
      'Tasma, poşet ve kedi kumu kontrolü tamamsa dostun mutlu.',
      'Yürüyüş ekibi tam teçhizat hazır.',
    ],
    en: [
      'Getting caught bagless at the park is peak panic.',
      'Leash, bags, and litter checked — happy pet guaranteed.',
      'Walk kit packed, paws ready to roll.',
    ],
  },
  'opt-kids-baby-bag': {
    tr: [
      'Eksik tek parça, Murphy Kanunu gereği ilk 5 dakikada lazım olur.',
      'Bez, yedek kıyafet, ıslak mendil, suluk — tam kadro hazır.',
      'Çanta eksiksizse dışarıda kriz ihtimali %90 düşer.',
    ],
    en: [
      'Murphy’s Law says the one thing you forget is needed in 5 minutes.',
      'Diapers, spare outfit, wipes, bottle — full tactical kit ready.',
      'A stocked kid bag prevents 90% of outdoor plot twists.',
    ],
  },

  // === CROSS-CULTURAL OPTIONAL ITEMS (22) ===
  'opt-clean-socks': {
    tr: [
      'Misafirlikte ayakkabı çıkarınca gelen o soğuk ter olmasın.',
      'Başparmak dışarıdan “merhaba” demiyorsa gönül rahatlığıyla çık.',
      'Japonya ve Türkiye’nin ortak kâbusunu 2 saniyede bitir.',
    ],
    en: [
      'Zero cold sweats if someone says “shoes off inside please.”',
      'If your big toe is not waving hello, you are cleared.',
      'Japan and Turkey’s shared indoor anxiety, solved in 2 seconds.',
    ],
  },
  'opt-check-in-message': {
    tr: [
      '“Varınca yaz” diyenlere 10 saniyede iç rahatlığı gönder.',
      'Mesaj atmazsan 15 dakika sonra arama operasyonu başlar.',
      'Tek tıkla hazır “çıktım / vardım” mesajı gönder, herkes rahat etsin.',
    ],
    en: [
      'Send peace of mind to everyone who said “text me when you make it.”',
      'Skip the text and the search party launches in 15 minutes.',
      'One tap sends a ready WhatsApp or SMS check-in.',
    ],
  },
  'opt-handkerchief-towel': {
    tr: [
      'Kurutma makinesi olmayan lavaboda ellerini pantolona silme.',
      'Japonya’da anahtar kadar zorunlu — çantada yer bile kaplamaz.',
      'Küçük el mendili, büyük medeniyet.',
    ],
    en: [
      'No more wiping wet hands on your jeans when the dryer is broken.',
      'An everyday Japanese staple that takes zero bag space.',
      'Tiny pocket towel, huge upgrade in daily comfort.',
    ],
  },
  'opt-clothes-zipper-lint': {
    tr: [
      'Bütün gün açık gezen fermuarı kimse söylemeye cesaret edemez.',
      'Kedi tüyü ve kahve lekesi — kapıdan çıkmadan son radar taraması.',
      'Üst baş jilet gibiyse bugün kimse tutamaz.',
    ],
    en: [
      'Nobody ever has the courage to tell you your fly is down.',
      'Quick doorway lint, stain, and zipper radar scan.',
      'Sharp from collar to sneakers — cleared for takeoff.',
    ],
  },
  'opt-mask-sanitizer': {
    tr: [
      'Kalabalık metroda “keşke yanımda olsaydı” dememek için.',
      'Dışarıda kapı kollarından sonra ellerin sana teşekkür eder.',
      'Çantanın ön cebinde sessizce nöbet tutan hijyen ikilisi.',
    ],
    en: [
      'For crowded rush-hour trains when someone starts coughing.',
      'Your hands will thank you after ten public door handles.',
      'The quiet hygiene duo guarding your front bag pocket.',
    ],
  },
  'opt-bag-zippers-closed': {
    tr: [
      'Sırt çantan açık kalınca arkanın tamamı özel hayatını izliyor.',
      'Kalabalık caddede çantan açık davetiye dağıtmasın.',
      'İki fermuar çek, aklın sırtında kalmasın.',
    ],
    en: [
      'An unzipped backpack turns your commute into a public exhibit.',
      'Keep city crowds out of your pockets with one quick tug.',
      'Zip it shut so your mind stays off your shoulders.',
    ],
  },
  'opt-lucky-charm-accessories': {
    tr: [
      'Lavabo kenarında bırakılan yüzük draması yaşanmasın.',
      'Saat, bileklik, nazar boncuğu — favori parçan yanında mı?',
      'Uğurlu eşyan yanındaysa günün şansı +10.',
    ],
    en: [
      'Avoid the “I left my ring by the bathroom sink” heartbreak.',
      'Watch, ring, or lucky charm — double-check your favorites.',
      'Bring your lucky charm for +10 daily morale.',
    ],
  },
  'opt-morning-prayer-intention': {
    tr: [
      'Güne derin bir nefes ve güzel bir niyetle başlamak iyi gelir.',
      'Telaşı kapıda bırak, iç huzurunla adım at.',
      'Küçük bir manevi durak, gün boyu hafiflik.',
    ],
    en: [
      'Start the day with one calm breath and a good intention.',
      'Leave the rush at the threshold and step out grounded.',
      'A tiny mindful pause makes the whole day lighter.',
    ],
  },
  'opt-kettle-teapot': {
    tr: [
      'Çaydanlık susuz kalıp mutfakta duman şovu yapmasın.',
      'Kettle otomatik kapandı mı — gözünle bakmadan inanma.',
      'Sabah çayı güzeldi, şimdi mesaiyi kapatsın.',
    ],
    en: [
      'Do not let a dry kettle turn your kitchen into a sauna.',
      'Even auto-shutoff kettles deserve a two-second glance.',
      'Morning tea was lovely — clock it out now.',
    ],
  },
  'opt-airfryer-toaster': {
    tr: [
      'Tost makinesi fişte kalınca tezgâh gizlice ısınıyor.',
      'Airfryer ve pirinç pişirici de seninle birlikte mola versin.',
      'Prizden çektiysen mutfak %100 güvende.',
    ],
    en: [
      'Countertop toasters love staying secretly hot all morning.',
      'Let the airfryer and rice cooker take the day off too.',
      'Unplugged and cool — kitchen officially safe.',
    ],
  },
  'opt-recycling-day': {
    tr: [
      'Toplama gününü kaçırınca karton kutular evde kiracı oluyor.',
      'Cam, plastik, kâğıt — bugün hangisinin günü bir bak.',
      'Japonya ve Almanya usulü düzenli çıkış!',
    ],
    en: [
      'Miss recycling morning and cardboard boxes become permanent roommates.',
      'Glass, plastic, or paper — check today’s bin before heading out.',
      'Peak Japan-and-Germany level household discipline.',
    ],
  },
  'opt-stosslueften-window': {
    tr: [
      'Beş dakika havalandıralım deyip akşama kadar açık unutma.',
      'Almanya’nın meşhur Stoßlüften tuzağına bugün düşmüyoruz.',
      'Temiz hava içeri girdi, şimdi pencereyi kapatma vakti.',
    ],
    en: [
      '“Just five minutes of fresh air” famous last words.',
      'Do not fall into Germany’s classic Stoßlüften trap today.',
      'Fresh air is in — latch that window before leaving.',
    ],
  },
  'opt-garage-garden-gate': {
    tr: [
      'İki sokak öteden “garaj kapısını kapattım mı?” diye geri dönme.',
      'Bahçe kapısı açık kalınca mahallenin kedileri toplantı yapıyor.',
      'Kapandığını gözünle gör, tikle ve gazla.',
    ],
    en: [
      'Avoid the two-blocks-away “did I hit the garage button?” U-turn.',
      'An open garden gate is an open invitation for neighborhood cats.',
      'Watch it shut all the way, tap it, and roll.',
    ],
  },
  'opt-garden-faucet': {
    tr: [
      'Hortum sızdırıp akşama kadar bahçede gölet kurmasın.',
      'Yazlıkta en çok unutulan o musluğa 2 saniyelik bakış.',
      'Su faturasında sürpriz rekor kırmayalım.',
    ],
    en: [
      'Keep a dripping hose from building a backyard pond.',
      'Two-second check on the most-forgotten tap in the house.',
      'Skip the record-breaking water bill this month.',
    ],
  },
  'opt-courier-neighbor-code': {
    tr: [
      'Kurye kapıyı çalıp “evde yoktunuz” mesajı atıp kaçmasın.',
      'Komşuya haber veya kapı kodu tamamsa kargon güvende.',
      'Şubeden paket kovalama sporunu bugün iptal edelim.',
    ],
    en: [
      'Beat the ninja courier before the “sorry we missed you” slip hits.',
      'Delivery code or neighbor heads-up set — parcel rescued.',
      'No driving to the depot tomorrow.',
    ],
  },
  'opt-spare-key-safe': {
    tr: [
      'Paspas altı artık tüm aksiyon filmlerinde ilk bakılan yer.',
      'Yedek anahtarın gerçekten güvenilir bir elde veya yerde olsun.',
      'Acil durumda nerede olduğunu hatırla, kafan rahat olsun.',
    ],
    en: [
      'Under the doormat has been compromised since 1994.',
      'Make sure your spare key lives somewhere truly safe.',
      'Know where the backup is so lockouts stay harmless.',
    ],
  },
  'opt-cash-pocket': {
    tr: [
      '“POS cihazı çekmiyor” cümlesine karşı cebindeki gizli kahraman.',
      'Almanya’da “Nur Bargeld”, bizde dolmuş — biraz nakit hayat kurtarır.',
      'Küçük bir banknot, büyük rezillikleri önler.',
    ],
    en: [
      'Your secret weapon against every “Card machine is down” sign.',
      'From Germany’s “Nur Bargeld” cafés to corner bakeries — cash saves the day.',
      'One folded bill prevents ten awkward moments.',
    ],
  },
  'opt-mailbox-entry-card': {
    tr: [
      'Bina kapısında başka bir komşu gelsin diye nöbet tutma.',
      'Posta kutusu anahtarı ve apartman kartı cüzdanda mı?',
      'Zile basıp “açabilir misiniz?” demeden eve gir.',
    ],
    en: [
      'Do not camp outside your lobby waiting for a neighbor to arrive.',
      'Building fob and mailbox key tucked safely inside?',
      'Breeze through the front gate without buzzing random apartments.',
    ],
  },
  'opt-bike-lock-helmet': {
    tr: [
      'Kilitsiz bisiklet 4 dakikada yeni sahibine kavuşur.',
      'Kask kafada, ışıklar şarjlı — trafikte görünür ol.',
      'Hollanda usulü eksiksiz bisiklet çıkışı.',
    ],
    en: [
      'An unlocked bike finds a new owner in roughly four minutes.',
      'Helmet on, lights charged — stay safe and visible.',
      'Certified Dutch-level cycling prep.',
    ],
  },
  'opt-winter-gloves-reflector': {
    tr: [
      'Kışın eldivensiz telefon tutmak parmakları buz küpüne çevirir.',
      'İskandinav kuralı: karanlıkta reflektör takan hep kazanır.',
      'Bere ve eldiven cepteyse akşam ayazı sana işlemez.',
    ],
    en: [
      'Texting in winter without gloves turns fingers into icicles.',
      'Nordic winter rule: warm hands and high visibility win.',
      'Beanie and gloves packed — bring on the evening chill.',
    ],
  },
  'opt-mosquito-fan-hat': {
    tr: [
      'Yaz akşamı sivrisineklere açık büfe olmaya gerek yok.',
      'Şapka ve yelpaze yanındaysa güneşle barış imzaladın.',
      'Sıcak akşamların gizli konfor paketi.',
    ],
    en: [
      'Do not volunteer as an all-you-can-eat mosquito buffet tonight.',
      'Hat and pocket fan ready means summer heat cannot break you.',
      'Your stealth comfort kit for warm evenings.',
    ],
  },
  'opt-rain-boots-socks': {
    tr: [
      'Islak çorapla geçen bir gün sekiz yıl gibi hissedilir.',
      'Su birikintisi tuzağına yakalanmadan ayakkabına bir bak.',
      'Yedek çorap çantadaysa yağmur sana hiç dokunmaz.',
    ],
    en: [
      'A day spent in wet socks lasts approximately eight years.',
      'Check your footwear before stepping into the first surprise puddle.',
      'Spare socks in the bag = invincible in any downpour.',
    ],
  },
  'opt-bag-swap-transfer': {
    tr: [
      'Dünkü çantanın gizli cebinde hâlâ bir kart, üç toka ve kulaklık yaşıyor olabilir.',
      'Çanta değiştirip anahtarı eski çantada bırakmak klasik bir dramdır.',
      'İki saniyelik cep taraması, bütün gün “nerede bu?” krizini önler.',
    ],
    en: [
      'Yesterday’s handbag pocket is probably still holding a card, three hair ties, and your earbuds.',
      'Switching bags only to leave your keys behind is a timeless tragedy.',
      'Two-second pocket sweep saves an entire day of rummaging.',
    ],
  },
  'opt-period-essentials': {
    tr: [
      'İhtiyaç yokken her yerde, lazım olunca bulunmayan en kritik kurtarıcı.',
      'Çantada yedek durunca hem kendini hem bir arkadaşını kurtarırsın.',
      'Küçük bir kontrol, gün boyu büyük rahatlık.',
    ],
    en: [
      'Never around when you actually need one — unless you check now.',
      'Always saves either you or a friend in a pinch.',
      'Tiny check now, huge peace of mind all day.',
    ],
  },
  'opt-hair-tie-comb': {
    tr: [
      'Rüzgâr çıkınca veya sıcak basınca tek bir toka altın değerinde olur.',
      'Bilekteki toka tam lazım olduğunda gizemli şekilde kaybolur.',
      'Çantada yedek toka varsa her havaya hazırsın.',
    ],
    en: [
      'The second wind or heat hits, one hair tie becomes priceless.',
      'Wrist hair ties mysteriously vanish into another dimension.',
      'Spare tie in the bag = ready for anything.',
    ],
  },
  'opt-lipbalm-handcream': {
    tr: [
      'Çanta değiştirince ilk geride kalan o küçük ikili.',
      'Dudak balmı olmadan geçen rüzgârlı gün biraz zorlayıcı olur.',
      'Mini bakım çantası tamamsa gün boyu ferahsın.',
    ],
    en: [
      'Always the very first tiny duo forgotten during a bag swap.',
      'A windy day without lip balm feels way too long.',
      'Touch-up pouch packed — fresh all day.',
    ],
  },
  'opt-shoe-bandaid-tights': {
    tr: [
      'Yeni ayakkabıyla 500 metre yürüyüp pişman olmamak için.',
      'İki yara bandı çantada sıfır yer tutar, akşam yürüyüşünü kurtarır.',
      'Kaçan çorap veya vuran topuk bugün planını bozamaz.',
    ],
    en: [
      'Do not walk 500 meters in new shoes and regret everything.',
      'Two band-aids weigh nothing and save your whole evening.',
      'Zero blister or snagged-tights plot twists today.',
    ],
  },
  'opt-hair-styler-unplugged': {
    tr: [
      '“Düzleştiriciyi prizde mi bıraktım?” insanlık tarihinin en uzun gerilim filmi.',
      'Maşa ve fön prizden çekiliyse fotoğrafını da çek, yolda hiç gerilme.',
      'Fişi çektiğini gözünle gör, gönül rahatlığıyla çık.',
    ],
    en: [
      '“Did I unplug the straightener?” is cinema’s longest thriller.',
      'Unplug it, snap a quick proof photo, and walk out stress-free.',
      'Look at the empty outlet once so your brain stays quiet.',
    ],
  },
  'opt-night-safe-return': {
    tr: [
      'Güvendiğin kişiye tek tıkla haber ver, akşamın tadını rahat çıkar.',
      'Dönüş planı ve telefon şarjı tamamsa kafan tamamen rahat.',
      '“Vardım” mesajı için tek dokunuşluk kısayol hemen altta.',
    ],
    en: [
      'Send a 1-tap check-in to someone you trust and enjoy your night.',
      'Return ride planned and phone charged = pure peace of mind.',
      'Your 1-tap “made it home” text button is right below.',
    ],
  },

  // === 4 NEW BUILT-IN SCENARIO ITEMS ===
  'flt-passport-visa': {
    tr: [
      'Havalimanı kontuarında kalp atışın 180’e çıkmasın.',
      'Pasaport evde kalınca uçak gerçekten beklemiyor.',
      'Pasaport, vize, biniş kartı — üçlü tamsa uçuş senin.',
    ],
    en: [
      'Keep your heart rate normal at airport check-in.',
      'Planes genuinely refuse to wait while you grab your passport.',
      'Passport, visa, boarding pass — cleared for boarding.',
    ],
  },
  'flt-adapter-powerbank': {
    tr: [
      'Powerbank valizde kalırsa havalimanında anonsla çağrılırsın.',
      'Başka ülkede priz girişine bakıp çaresiz kalma.',
      'El bagajında priz dönüştürücü + powerbank = sorunsuz yolculuk.',
    ],
    en: [
      'Put a powerbank in checked luggage and hear your name over airport PA.',
      'Do not stare helplessly at foreign wall sockets at midnight.',
      'Adapter and powerbank in carry-on = smooth landing.',
    ],
  },
  'flt-currency-cards': {
    tr: [
      'Yurt dışı kullanım açık mı? Kasada “declined” yazısı görme.',
      'İnişte takside nakit isterlerse cebindeki döviz kahraman olur.',
      'Kartlar ve küçük nakit hazırsa seyahat keyifli başlar.',
    ],
    en: [
      'Avoid the awkward “card declined” beep abroad.',
      'A little local cash turns airport taxi rides drama-free.',
      'Travel cards and backup currency locked in.',
    ],
  },
  'flt-headphones': {
    tr: [
      'Uçakta 4 saat motor uğultusu dinlemek istemiyorsan.',
      'Kulaklık şarjlıysa uzun uçuş sinema salonuna döner.',
      'Kablosu, kutusu, yastığı — uçuş konfor paketi hazır.',
    ],
    en: [
      'Spare your ears from four hours of cabin engine hum.',
      'Charged headphones turn seat 27B into a private cinema.',
      'Audio and comfort gear packed for cruising altitude.',
    ],
  },
  'flt-home-lock': {
    tr: [
      'Uçak havalandıktan sonra “ütü prizde miydi?” demek çok geç.',
      'Vana kapalı, prizler çekili, kapı çift kilit — şimdi tatile odaklan.',
      'Fotoğraf kanıtını da çek ki 3.000 km öteden için rahat olsun.',
    ],
    en: [
      'Mid-air is a terrible time to wonder about the kitchen stove.',
      'Plugs out, water off, double-locked — enjoy the trip.',
      'Snap a quick proof photo for 3,000-mile peace of mind.',
    ],
  },
  'visit-socks': {
    tr: [
      'Misafirlikte ayakkabı çıkarınca gelen o efsane tedirginliğe son.',
      'İki çorap da aynı eşten ve deliksizse geçer not aldın.',
      'Ayakkabı çıkarma testinden %100 puan.',
    ],
    en: [
      'End the classic “hope my socks match” doorway panic.',
      'Clean, matching, hole-free — 10/10 guest readiness.',
      'Passed the shoes-off inspection with flying colors.',
    ],
  },
  'visit-perfume': {
    tr: [
      'Asansörde güzel koku bırak, aynada son bakışı unutma.',
      'Yaka düzgün, saç yerinde, parfüm tamam — sahne senin.',
      'İki fıs ferahlık, sıfır telaş.',
    ],
    en: [
      'Smelling fresh and looking sharp — ready to head out.',
      'Collar neat, hair cooperating, spritz applied.',
      'Two quick spritzes of evening confidence.',
    ],
  },
  'visit-gift-keys': {
    tr: [
      'Tatlı paketi tezgâhta kalmasın, gece dönünce de kapıda kalma.',
      'Eli boş gitme, anahtarsız da dönme şampiyon.',
      'Hem ev sahibini hem gece yarısı kendini mutlu et.',
    ],
    en: [
      'Do not leave the dessert box on your counter or lock yourself out tonight.',
      'Arrive with the gift, return with your keys.',
      'Keeping both your host and midnight-you happy.',
    ],
  },
  'visit-message': {
    tr: [
      '“Çıktım / vardım” mesajını tek tıkla at, kimsenin aklı kalmasın.',
      'Merak edenlere 3 saniyede huzur gönder.',
      'Mesajını at, akşamın keyfine bak.',
    ],
    en: [
      'Send a 1-tap check-in so nobody starts worrying.',
      'Three seconds for instant family peace of mind.',
      'Text sent — go enjoy your evening.',
    ],
  },
  'bike-gear': {
    tr: [
      'Kask kafada, kilit çantada, ışıklar şarjlı — yola hazırsın.',
      'Kilitsiz bisikleti iki dakika yalnız bırakmak bile riskli.',
      'Güvenli pedal, huzurlu mola.',
    ],
    en: [
      'Helmet buckled, lock packed, lights glowing — ready to roll.',
      'Never leave a bike unlocked even for a quick coffee.',
      'Safe ride out, relaxed pit stop.',
    ],
  },
  'bike-water': {
    tr: [
      'Yokuşun ortasında suyun bitmesi en zor seviye.',
      'Matara dolu, güneş kremi sürülü — doğa seni bekliyor.',
      'Yedek tişört mola anında altın değerinde olur.',
    ],
    en: [
      'Running out of water halfway up a hill is brutal.',
      'Bottle full, SPF on — trail ready.',
      'A dry spare shirt feels like pure luxury after a climb.',
    ],
  },
  'bike-firstaid': {
    tr: [
      'İki yara bandı çantada yer tutmaz ama lazım olunca kahraman olur.',
      'Telefon şarjı doluysa harita yarı yolda bırakmaz.',
      'Küçük hazırlık, sıfır macera aksiliği.',
    ],
    en: [
      'Two band-aids weigh nothing until the trail gets spicy.',
      'Full phone battery keeps your map alive all route long.',
      'Tiny prep, smooth outdoor adventure.',
    ],
  },
  'bike-door': {
    tr: [
      'Antrenmandan terli terli dönüp kapıda anahtar aramak zulümdür.',
      'Anahtar fermuarlı cepteyse pedal çevirirken düşmez.',
      'Ev kilitli, şimdi sadece rüzgâra odaklan.',
    ],
    en: [
      'Getting locked out sweaty after a ride is pure torture.',
      'Zip your keys in so they do not bounce out mid-ride.',
      'Door locked — enjoy the wind.',
    ],
  },
  'beach-towel-swim': {
    tr: [
      'Denize gelip havluyu evde unutmak yaz klasiği olmasın.',
      'Terliksiz sıcak kumda koşmak olimpik spor sayılmıyor.',
      'Havlu, mayo, terlik — plaj üçlüsü eksiksiz.',
    ],
    en: [
      'Arriving at the beach with zero towel is a rough summer plot twist.',
      'Sprinting barefoot across scorching sand is not an Olympic sport.',
      'Towel, swimwear, flip-flops — beach triad complete.',
    ],
  },
  'beach-spf-hat': {
    tr: [
      'Akşama haşlanmış ıstakoz gibi dönmemek için güneş kremini al.',
      'Gözlük ve şapka tamamsa güneşle aran çok iyi.',
      'Yarın omzuna dokununca “ah!” dememek için şimdi tikle.',
    ],
    en: [
      'Pack sunscreen unless you are going for the boiled-lobster aesthetic.',
      'Shades and sun hat packed = peak beach energy.',
      'Future-you wants zero sunburn tomorrow.',
    ],
  },
  'beach-bug-pouch': {
    tr: [
      'Telefonun içine kum dolmadan kılıfını yanına al.',
      'Akşam sahilde sivrisineklere sponsor olmayalım.',
      'Hem telefon hem bileklerin bugün koruma altında.',
    ],
    en: [
      'Keep beach sand far away from your charging port.',
      'No sponsoring local mosquitoes at sunset.',
      'Phone sealed, skin bite-free.',
    ],
  },
  'beach-faucet-door': {
    tr: [
      'Denizde yüzerken “klima açık mı kaldı?” diye düşünme.',
      'Bahçe musluğu kapalı, kapı kilitli — yazlık emin ellerde.',
      'Ev güvenli, şimdi kendini serin sulara bırak.',
    ],
    en: [
      'Do not float in the ocean wondering if the AC is still blasting.',
      'Garden tap shut, door locked — house is safe.',
      'All sealed up, straight to the water.',
    ],
  },

  // === 5 NEW LIFE & SPECIAL-DAY SCENARIOS (25 items) ===
  'evt-gift-envelope': {
    tr: [
      'Düğün kapısında “eyvah zarf evde kaldı” demek en soğuk terdir.',
      'Takı tamam, çengelli iğne hazır — şimdi halaya odaklan.',
      'Hediye güvende, sahne senin.',
    ],
    en: [
      'Realizing the gift envelope is at home at the venue door is pure panic.',
      'Gift secured, safety pin ready — time to celebrate.',
      'Envelope tucked in safe, zero awkward moments.',
    ],
  },
  'evt-gift-tag': {
    tr: [
      'Fiyat etiketiyle verilen hediye yıllarca grupta konuşulur.',
      'Etiketi sök, kartı imzala — kusursuz teslimat.',
      'İki saniyelik kontrol, ömürlük karizma.',
    ],
    en: [
      'Leaving the price tag on turns a sweet gift into group-chat lore.',
      'Tag peeled, card signed — smooth delivery.',
      'Two-second check, lifetime style points.',
    ],
  },
  'evt-ticket-qr': {
    tr: [
      'Kapı önünde şebeke sıfıra düşer — QR ekran görüntüsü altın değerinde.',
      'Bilet hazır, şarj dolu — turnikeden tek geçişte gir.',
      'Sırada telefona bakıp panik yapmak bugün iptal.',
    ],
    en: [
      'Signal always drops at the venue door — screenshot that QR now.',
      'Ticket saved, battery full — breeze past the gate.',
      'Zero ticket-scrolling panic in the entrance queue.',
    ],
  },
  'evt-spare-shoes': {
    tr: [
      'Gecenin ikinci saatinde yedek ayakkabını bagajda bulmak ödül gibidir.',
      'Topuklu veya yeni ayakkabı 10. şarkıda pes ederse B planı hazır.',
      'Gelecekteki ayakların şimdiden sana teşekkür ediyor.',
    ],
    en: [
      'Finding comfy backup shoes in the trunk at hour two feels like winning.',
      'Plan B ready the second fancy shoes start negotiating.',
      'Your feet at midnight are already thanking you.',
    ],
  },
  'evt-stain-kit': {
    tr: [
      'Beyaz kıyafet sos ve kahveyi mıknatıs gibi çeker — tedbir candır.',
      'Bir çengelli iğne ve leke mendili tüm geceyi kurtarır.',
      'Küçük cep kiti, büyük gönül rahatlığı.',
    ],
    en: [
      'Light outfits attract sauce like a magnet — stay prepared.',
      'One stain wipe and safety pin can save the whole night.',
      'Tiny backup kit, zero wardrobe drama.',
    ],
  },
  'evt-outfit-ironed': {
    tr: [
      'Son dakika kırışık yaka ve eksik düğme sürprizi bugün yok.',
      'Kıyafet jilet gibi, aksesuarlar yerinde — fotoğraf hazır.',
      'Aynadan onay alındıysa çıkış vakti.',
    ],
    en: [
      'No last-minute wrinkled collar or missing button plot twists.',
      'Steamed, zipped, and accessorized — photo ready.',
      'Mirror approved, time to shine.',
    ],
  },
  'exm-entry-id': {
    tr: [
      'Sınav kapısında kimliği evde unuttuğunu fark etmek kâbusların kralı.',
      'Belge dosyada, kimlik elde — içeri kafan rahat gir.',
      'Kapıdan dönmek yok, doğrudan salona.',
    ],
    en: [
      'Forgetting your photo ID at an exam hall is peak nightmare fuel.',
      'Slip packed, photo ID in hand — smooth entry guaranteed.',
      'No U-turns at security today.',
    ],
  },
  'exm-docs-photo': {
    tr: [
      'Gişede “bir fotokopi eksik, karşıda çektir gel” cümlesini tarihe göm.',
      'Biyometrik fotoğraf, fotokopi ve imzalar tek dosyada tam.',
      'Resmi işler tam evrakla 5 dakikada biter.',
    ],
    en: [
      'Beat the dreaded “missing one photocopy” counter rejection.',
      'Photos, copies, and signed forms neatly tucked in one folder.',
      'Paperwork complete — breeze through the desk.',
    ],
  },
  'exm-pens': {
    tr: [
      'Sınavda ya da noterde kimseden kalem dilenmek yok.',
      'Yedek kalem ve silgi hazırsa elin hiç durmaz.',
      'Küçük kırtasiye, büyük özgüven.',
    ],
    en: [
      'Never ask a stranger to borrow a pen at the desk again.',
      'Spare pen and eraser ready — zero interruptions.',
      'Tiny stationery check, huge peace of mind.',
    ],
  },
  'exm-no-metal': {
    tr: [
      'Sınav binası önünde saat ve küpe bırakacak emanetçi arama.',
      'Metal eşyalar evde kaldıysa kapıdan şıp diye geçersin.',
      'Güvenlik kontrolünde sıfır bekleme.',
    ],
    en: [
      'Skip the frantic locker hunt outside the exam building.',
      'Watch and jewelry left safely at home — walk straight in.',
      'Zero hiccups at the metal detector.',
    ],
  },
  'exm-phone-silent': {
    tr: [
      'Sessiz salonda telefonun son ses çalması insanı 5 yıl yaşlandırır.',
      'Sessiz mod açık, alarmlar kapalı — tam odak.',
      'Mülakatta veya sınavda tek bir bip sesi bile yok.',
    ],
    en: [
      'A ringtone blasting in a dead-quiet hall ages you five years.',
      'Silent mode on, alarms off — total focus.',
      'Zero surprise chimes during the big moment.',
    ],
  },
  'exm-slides-backup': {
    tr: [
      'Toplantı odasında Wi-Fi tam sunum anında bozulur — yedeğin cebinde.',
      'Çevrimdışı dosya ve çıktı hazırsa teknoloji sana sürpriz yapamaz.',
      'B planı olan hiç terlemez.',
    ],
    en: [
      'Conference-room Wi-Fi always flakes right as your slide opens.',
      'Offline backup and printed copies mean zero tech panic.',
      'With Plan B ready, nothing rattles you.',
    ],
  },
  'doc-fasting': {
    tr: [
      'Bir yudum kahveyle sabahki kan tahlilini yarına erteletme.',
      'Açlık süresi ve ilaç saati tamamsa tahlil tertemiz çıkar.',
      'Tahlil bitsin, kahvaltı ödülü seni bekliyor.',
    ],
    en: [
      'Do not let one autopilot coffee sip cancel blood-work day.',
      'Fasting window respected — lab results stay accurate.',
      'Breakfast reward unlocks right after the draw.',
    ],
  },
  'doc-results-id': {
    tr: [
      'Doktor “geçen seferki tahlil?” deyince dosyadan şak diye çıkar.',
      'Kimlik, sigorta ve eski sonuçlar bir arada — sıfır koşturmaca.',
      'Hazırlıklı hasta muayeneden her zaman kazançlı çıkar.',
    ],
    en: [
      'Pull out past lab results the second the doctor asks.',
      'ID, insurance, and reports together — zero desk scramble.',
      'Prepared visits mean clearer answers and calmer minds.',
    ],
  },
  'doc-meds-allergy': {
    tr: [
      'Muayene odasında “o beyaz kutulu ilaç neydi ya?” diye düşünme.',
      'Kullandığın ilaçlar ve alerjiler nottaysa tek bakışta söylersin.',
      'Doktora net bilgi, sana hızlı çözüm.',
    ],
    en: [
      'No trying to describe “that little blue pill” in the exam room.',
      'Meds and allergies listed clearly — quick, accurate care.',
      'Clear notes save time and stress.',
    ],
  },
  'doc-appointment': {
    tr: [
      'Hastane koridorunda yanlış blokta koşu antrenmanı yapma.',
      'Saat, poliklinik ve otopark belliyse güne sakin başlarsın.',
      'Sıra kaçırma stresi bugün kapalı.',
    ],
    en: [
      'Skip sprinting between hospital buildings looking for Wing B.',
      'Time, clinic floor, and parking checked — arrive relaxed.',
      'Calm arrival, zero waiting-room rush.',
    ],
  },
  'hst-bathroom': {
    tr: [
      'Misafir gelmeden 5 dakika önce yapılan dünyanın en hızlı denetimi.',
      'Temiz havlu, dolu sabun ve yedek rulo — banyo 5 yıldızlı otel gibi.',
      'Ev sahipliği puanın şimdiden 10 üzerinden 10.',
    ],
    en: [
      'The world-famous 5-minute pre-guest bathroom inspection.',
      'Fresh towel, full soap, spare roll — 5-star hotel vibes.',
      'Host rating already locked at 10/10.',
    ],
  },
  'hst-drinks-tea': {
    tr: [
      'Zil çalınca “eyvah buz koymamışım!” paniğini erkenden kapat.',
      'İçecekler buz gibi, çay demlenmeye hazır — sohbet aksın.',
      'İkram hazırsa sana sadece keyif yapmak kalır.',
    ],
    en: [
      'End the doorbell “oh no, the drinks are warm!” panic early.',
      'Drinks chilled, ice ready, kettle set — host mode activated.',
      'Refreshments sorted so you can actually enjoy your guests.',
    ],
  },
  'hst-entry-slippers': {
    tr: [
      'Kapı açılınca ayakkabı yığını yerine ferah bir koridor karşılasın.',
      'Misafir terlikleri hazır, askılık boş — sıcak hoş geldin.',
      'İlk izlenim 3 saniyede tam puan.',
    ],
    en: [
      'Greet guests with a clear hallway instead of a shoe obstacle course.',
      'Slippers lined up, coat hooks open — instant cozy welcome.',
      'First impression nailed in three seconds.',
    ],
  },
  'hst-wifi-scent': {
    tr: [
      'Modemin arkasına eğilip 16 haneli şifre okuma seansı bugün yok.',
      'Ev havalandı, sıcaklık ideal — ortam tam kıvamında.',
      'Wi-Fi hazır, koku ferah, misafirler memnun.',
    ],
    en: [
      'No crawling behind the router to read a 16-character password.',
      'Fresh air, comfy temperature — cozy ambiance dialed in.',
      'Wi-Fi ready, vibe set, guests happy.',
    ],
  },
  'rdt-hgs-tires': {
    tr: [
      'Gişede kırmızı ışık yanıp arkadaki korna senfonisini başlatma.',
      'Lastik havası, cam suyu ve HGS tamamsa uzun yol yağ gibi akar.',
      'Yola çıkmadan 2 dakika, yolda 500 km huzur.',
    ],
    en: [
      'Skip the toll-booth red light and the chorus of horns behind you.',
      'Tires aired, washer fluid full, toll pass loaded — smooth miles ahead.',
      'Two minutes now buys 300 miles of calm cruising.',
    ],
  },
  'rdt-emergency-kit': {
    tr: [
      'İnşallah hiç açılmaz ama bagajda durması bile insana güven verir.',
      'Üçgen reflektör, ilk yardım ve stepne yerli yerinde.',
      'Uzun yolun görünmez kahramanları hazır.',
    ],
    en: [
      'Hope you never open it, glad it is riding in the trunk.',
      'Triangle, first-aid kit, and spare tire accounted for.',
      'Quiet highway backup ready just in case.',
    ],
  },
  'rdt-car-tech': {
    tr: [
      'Navigasyon açıkken telefonun %7’de kapanması uzun yol kâbusu.',
      'Şarj kablosu, tutucu ve güneş gözlüğü yerinde — direksiyon rahat.',
      'Göz kamaşması yok, şarj stresi yok.',
    ],
    en: [
      'Watching your GPS phone die at 7% on an unfamiliar highway is rough.',
      'Car charger, mount, and shades in place — smooth driving.',
      'Zero sun glare, zero battery drama.',
    ],
  },
  'rdt-offline-maps': {
    tr: [
      'Dağ geçidinde internet kesilince hem yol hem şarkı susmasın.',
      'Çevrimdışı harita ve playlist indiyse tünel bile keyifli.',
      'Şebeke yok, dert de yok.',
    ],
    en: [
      'Never let a mountain dead zone kill both your map and your music.',
      'Offline routes and playlists saved — cruise anywhere.',
      'Zero signal, zero stress.',
    ],
  },
  'rdt-road-snacks': {
    tr: [
      'Trafikte acıkan ekip sessizleşir — su ve atıştırmalık barışı korur.',
      'Islak mendil ve soğuk su uzun yolun gizli lüksüdür.',
      'Kumanya hazırsa mola zamanı senin kontrolünde.',
    ],
    en: [
      'Hangry passengers are avoidable — water and snacks keep the peace.',
      'Wet wipes and cold drinks are peak road-trip luxury.',
      'Snacks packed, mood protected all trip long.',
    ],
  },

  // === 12 NEW OPTIONAL CATALOG ITEMS (Everyday Blind Spots & Special Events) ===
  'opt-candle-incense': {
    tr: [
      'Romantik mum çıkınca gerilim filmine dönüşmesin — hepsini söndür.',
      'Ocak kadar gerçek, ondan daha sessiz: mum ve tütsü kontrolü tamam.',
      'Tek nefesle tüm şüpheleri söndür.',
    ],
    en: [
      'Do not let a cozy candle turn into a thriller after you leave.',
      'Quiet as a mouse, serious as a stove — every flame out.',
      'One quick blow clears all fire worries.',
    ],
  },
  'opt-wet-laundry': {
    tr: [
      'Sabah yıkayıp akşam küflenmiş çamaşırla yüzleşmek en üzücü döngü.',
      'Makine bittiyse kapağı aç, koku değil ferahlık karşılasın.',
      'İstersen geri sayım kur — bitince sana hatırlatsın.',
    ],
    en: [
      'Rediscovering damp laundry 10 hours later is the saddest repeat wash.',
      'Rescue those clothes before they develop their own ecosystem.',
      'Set a quick countdown timer so you never forget the spin cycle.',
    ],
  },
  'opt-counter-food': {
    tr: [
      'Tezgâhta unutulan süt akşama kendi kendine yoğurt girişimi başlatır.',
      'Çözülsün diye bıraktığın et veya kahvaltılık dolaba girdi mi?',
      'Mutfakta sessiz sürprizlere yer yok.',
    ],
    en: [
      'Milk left on the counter starts its own yogurt startup by dinner.',
      'Double-check that meat, dairy, or leftovers made it to the fridge.',
      'No mystery science experiments waiting in the kitchen.',
    ],
  },
  'opt-earthquake-kit': {
    tr: [
      'Umarız hiç gerekmez ama yerini bilmek ve suyunu yenilemek büyük huzur.',
      'Fener, su, düdük ve powerbank erişilebilir yerde hazır.',
      'Gerçek tedbir sessizce içini ferah tutar.',
    ],
    en: [
      'Hope you never need it, deeply calming to know it is fresh and handy.',
      'Water, flashlight, and backup power within easy reach.',
      'Quiet preparedness brings real peace of mind.',
    ],
  },
  'opt-bills-due': {
    tr: [
      'Bir gün geciktirip bankaya gereksiz faiz bağışı yapma.',
      'Fatura, kart ve kira gününe 5 saniye bak — akşam kafan rahat uyusun.',
      'Gecikme mesajı yerine “ödendi ✓” huzuru.',
    ],
    en: [
      'Skip donating accidental late fees to your bank by one day.',
      'Five-second check on bills and rent saves real money.',
      'Nothing beats the calm of “paid on time ✓”.',
    ],
  },
  'opt-parking-remote': {
    tr: [
      'Bariyer önünde durup arabadan inip kapıya hüzünle bakma.',
      'Kumanda torpidoda veya çantadaysa eve giriş 3 saniye.',
      'Arkadan korna yemeden tek tuşla geç.',
    ],
    en: [
      'Avoid staring sadly at a closed garage barrier from the driver seat.',
      'Remote in the glovebox or bag = 3-second smooth entry.',
      'One click and straight home.',
    ],
  },
  'opt-birthday-anniversary': {
    tr: [
      '23:52’de “eyvah bugün doğum günüydü!” paniği yerine şimdiden kutla.',
      'Tek tıkla sıcacık bir kutlama mesajı at, gönülleri fethet.',
      'Unutulmayan özel günler en güzel hediyedir.',
    ],
    en: [
      'Beat the 11:52 PM “wait, was today their birthday?!” adrenaline spike.',
      'Send a warm 1-tap text now and make their whole day.',
      'Remembering the date is half the gift.',
    ],
  },
  'opt-holiday-cash-treats': {
    tr: [
      'Kapı çalınca küçük banknot ve şeker-kolonya hazırsa bayram şahane geçer.',
      'Gıcır banknotlar cebinde, ikramlıklar masada — sıfır telaş.',
      'Büyükleri aramak ve ziyaret planı da tamamsa huzur tam.',
    ],
    en: [
      'Small bills and festive treats ready before the first knock.',
      'Zero last-minute ATM sprints during holiday visits.',
      'Treats stocked, family calls set — enjoy the celebration.',
    ],
  },
  'opt-event-gift-envelope': {
    tr: [
      'Düğün veya davet kapısında zarfı evde bıraktığını fark etme.',
      'Takı, hediye ve kart çantada güvende — keyifle git.',
      'Evden çıkmadan 2 saniyede büyük bir krizi önledin.',
    ],
    en: [
      'Make sure the gift actually leaves the house with you.',
      'Envelope, jewelry, and card safely tucked in your bag.',
      'Two seconds now prevents major party-door panic.',
    ],
  },
  'opt-event-ticket-qr': {
    tr: [
      'Konser veya maç kapısında internet çekmez — ekran görüntün hazır olsun.',
      'Bilet QR’ı galeride, telefon şarjlı — direkt içeri.',
      'Kapıda şifre sıfırlama draması bugün kapalı.',
    ],
    en: [
      'Venue gates eat cell signal — save the ticket QR offline.',
      'Pass ready, phone charged — walk right in.',
      'Zero password-reset panic at the turnstile.',
    ],
  },
  'opt-exam-docs-id': {
    tr: [
      'Randevu çıktısı ve fotoğraflı kimlik dosyadaysa kapıdan dönüş yok.',
      'Noter, konsolosluk veya sınav — tam evrakla kafan rahat.',
      'Son kez dosyaya göz at, strese veda et.',
    ],
    en: [
      'Printout and photo ID in the folder — no being turned away.',
      'Exams, banks, or embassies go smoothly with every page ready.',
      'One quick folder check silences appointment jitters.',
    ],
  },
  'opt-phone-silent-meeting': {
    tr: [
      'Sessiz salonda çalan melodi tüm bakışları sana çevirmesin.',
      'Telefon sessizde, bildirimler sustu — tam konsantrasyon.',
      'Toplantı, tiyatro veya sınav öncesi en zarif alışkanlık.',
    ],
    en: [
      'Do not become the star of the room because of a loud notification.',
      'Muted and buzz-free — full concentration ahead.',
      'The most polite 2-second habit before any quiet room.',
    ],
  },

  // === DYNAMIC LIVE WEATHER & SMART CONTEXT ALERTS (13 items) ===
  'weather-rain-laundry': {
    tr: [
      'Az önce kuruyan çamaşırlar ücretsiz ikinci yıkamaya girmesin.',
      'Balkonda kalan tişört akşama ıslak bayrak gibi sallanır.',
      'Yağmur başlamadan içeri al, iki kere iş çıkmasın.',
    ],
    en: [
      'Do not sign fresh laundry up for a free outdoor second rinse.',
      'Rescue those balcony shirts before they turn into wet flags.',
      'Two seconds now saves re-washing everything tonight.',
    ],
  },
  'weather-storm-plugs': {
    tr: [
      'Şimşek varken modem ve TV prizde adrenalin aramasın.',
      'Balkondaki saksı ve sandalye uçuş izni istemeden içeri al.',
      'Fırtına şovunu güvenli ve sakin bir evden izle.',
    ],
    en: [
      'Spare your router and TV from lightning roulette.',
      'Bring loose balcony gear inside before it takes flight.',
      'Watch the thunderstorm peacefully knowing home is buttoned up.',
    ],
  },
  'weather-freeze-alert': {
    tr: [
      'Buzlu kaldırımda artistik patinaj şovu yapmak istemiyorsan tabana dikkat.',
      'Açık musluk ve kombi güvendeyse soğuk sadece pencerenin dışında kalır.',
      'Kaymayan ayakkabı + eldiven = kışın yenilmez ikilisi.',
    ],
    en: [
      'Skip unplanned figure skating on icy sidewalks today.',
      'Heater set, outdoor faucets safe — keep the freeze outside.',
      'Grippy shoes plus gloves equals winter invincibility.',
    ],
  },
  'weather-temp-swing': {
    tr: [
      'Sabah penguen, öğlen turist, akşam tekrar kutup — kat kat giyin!',
      'Bir ince hırka bütün günün sıcak-soğuk bulmacasını çözer.',
      'Hava kararsızsa soğan taktiği her zaman kazanır.',
    ],
    en: [
      'Arctic morning, tropical noon, chilly night — layers win every time.',
      'One light cardigan solves today’s whole temperature plot twist.',
      'When the forecast cannot make up its mind, dress like an onion.',
    ],
  },
  'weather-heat-car': {
    tr: [
      'Güneşteki araba 20 dakikada fırına döner — powerbank ve parfümü al.',
      'İlaç, gözlük ve krem sıcak torpidoda eriyip dramaya dönmesin.',
      'Sıcağa hassas ne varsa gölgeye ve çantana al.',
    ],
    en: [
      'A parked car turns into an oven in 20 minutes — grab batteries and meds.',
      'Keep sunglasses, perfume, and powerbanks out of scorching dashboards.',
      'Bring heat-sensitive gear with you into the shade.',
    ],
  },
  'weather-pollen-alert': {
    tr: [
      'Bugün hapşırık maratonuna katılmamak için ilacını yanına al.',
      'Alerji gözlüğü veya maske çantadaysa bahar havası düşman olmaz.',
      'Polen alarmı yüksek — önceden tedbir, gün boyu rahat nefes.',
    ],
    en: [
      'Skip today’s unplanned sneeze marathon — pack allergy meds.',
      'Eye drops or a light mask keep high-pollen air effortless.',
      'Pollen is peaking today — breathe easy with quick prep.',
    ],
  },
  'smart-battery-low': {
    tr: [
      'Dışarıda %4 şarjla haritaya bakmak en yüksek stres sporudur.',
      'Powerbank veya kabloyu kap, telefonun gün ortasında bayılmasın.',
      'Şarj bitince sadece telefon değil tüm planlar sessize geçer.',
    ],
    en: [
      'Checking maps outside at 4% battery is an extreme sport.',
      'Grab a powerbank or cable before your phone taps out mid-day.',
      'Dead battery means dead tickets, maps, and messages — pack backup.',
    ],
  },
  'smart-sunset-approaching': {
    tr: [
      'Karanlık çökünce kapıda anahtar aramak ve dönüş planı aksamasın.',
      'İstersen güvendiğin kişiye tek tıkla akşam mesajı at.',
      'Güneş batıyor, kafan rahat akşamına geç.',
    ],
    en: [
      'No fumbling for keys in the dark or scrambling for a ride home.',
      'Tap once to let someone you trust know your evening plans.',
      'Golden hour check — cruise calmly into the night.',
    ],
  },
  'smart-sunday-evening': {
    tr: [
      'Pazartesi sabahı tek gözle çorap ve anahtar aramaya son.',
      'Beş dakikalık Pazar hazırlığı Pazartesi sabahına +20 dakika uyku katar.',
      'Alarm kurulu, çanta hazır — Pazar akşamının keyfini rahat çıkar.',
    ],
    en: [
      'Skip Monday morning’s one-eyed hunt for socks and keys.',
      'Five minutes on Sunday buys 20 extra minutes of Monday calm.',
      'Alarm set, bag packed — enjoy the rest of Sunday stress-free.',
    ],
  },
  'smart-month-end-bills': {
    tr: [
      'Bankaya unutkanlık bağışı yapmamak için 10 saniyelik ay sonu bakışı.',
      'Fatura, kart ve kira tamamsa yeni aya sıfır sürprizle gir.',
      'Son gün telaşını şimdiden kapat.',
    ],
    en: [
      'Ten seconds now prevents accidental late-fee donations to your bank.',
      'Bills, card, and rent checked — start the new month clean.',
      'Close out the month with zero due-date surprises.',
    ],
  },
  'smart-late-night': {
    tr: [
      'Yatağa girince “kapıyı kilitledim mi?” diye tavanı izleme.',
      'Kapı, ocak ve sabah alarmı tamamsa huzurlu uykuya geç.',
      'Gece 01:00’de mutfağa yürümeye gerek kalmasın.',
    ],
    en: [
      'Do not stare at the ceiling wondering if the front door is locked.',
      'Door, stove, and morning alarm confirmed — sleep deeply.',
      'Zero 1 AM kitchen inspections tonight.',
    ],
  },
  'smart-stale-parking': {
    tr: [
      'Kayıtlı park yerin hâlâ aklımızda — haritada tek tıkla bakabilirsin.',
      '“Arabayı hangi sokağa bırakmıştım?” gizemini anında çöz.',
      'Park yeri güvende, yürüyüş arama turu iptal.',
    ],
    en: [
      'We kept your saved parking spot — open it on the map in one tap.',
      'Instant answer to “which side street did I park on yesterday?”',
      'Spot remembered, zero wandering around the block.',
    ],
  },
  'smart-tomorrow-rain': {
    tr: [
      'Yarın sabah gözün yarı açıkken şemsiye aramak zorunda kalma.',
      'Botu ve şemsiyeyi kapı önüne koy, sabahki kendine iyilik yap.',
      'Yarınki yağmur seni hazırlıksız yakalayamayacak.',
    ],
    en: [
      'Save half-asleep tomorrow-you from hunting for an umbrella.',
      'Set boots and gear by the doorway now for an effortless morning.',
      'Tomorrow’s rain will not catch you off guard.',
    ],
  },
};

const WEATHER_JOKE_POOLS: Record<string, BilingualJokePool> = {
  rain: {
    tr: [
      'Islak güvercin gibi eve dönme.',
      'Saç fönün yağmurda en fazla 3 dakika dayanır.',
      '“Bana bir şey olmaz” diyenler ilk sırılsıklam olanlardır.',
      'Şemsiyeyi al da eve çorap sıkarak dönme.',
    ],
    en: [
      'Do not walk back home looking like a soaked pigeon.',
      'Your hairstyle lasts roughly 3 minutes in the rain.',
      'Famous last words: “It probably will not rain.”',
      'Grab the umbrella so your socks survive today.',
    ],
  },
  'cold-evening': {
    tr: [
      'Gündüz güneşine kanıp akşam durakta titreme.',
      '“Üşümem ben” diyenler saat 19:00’da ceket dilenir.',
      'Akşam ayazı şakaya gelmez, üstüne bir şey kap.',
      'Güneşe aldanma, akşam hava sertleşiyor.',
    ],
    en: [
      'Do not trust the noon sun and shiver at the bus stop tonight.',
      'People who say “I never get cold” always freeze by 7 PM.',
      'Evening chill hits fast — throw a jacket in your bag.',
      'Sunny now, chilly later — future-you wants sleeves.',
    ],
  },
  wind: {
    tr: [
      'Pencere açık kalırsa perdeler salonda halay çeker.',
      'Rüzgâr sert, balkon kapısı uçuşa geçmesin.',
      'Bugün rüzgâr saç modelini yeniden tasarlayabilir.',
      'Pencereler tam kapanmadıysa ev rüzgâr tüneline döner.',
    ],
    en: [
      'Leave a window cracked and your curtains will throw a rave.',
      'Gusty out there — latch the balcony tight.',
      'Today’s wind is ready to redesign your hairstyle.',
      'Close the windows before your apartment becomes a wind tunnel.',
    ],
  },
  sun: {
    tr: [
      'Gözlüksüz çıkınca her fotoğrafta gözlerin kısık çıkar.',
      'Güneş tepede — su almazsan akşama baş ağrısı garanti.',
      'Bugün güneş tüm gücüyle mesai yapıyor, hazırlıklı çık.',
      'Gölge kovalamamak için gözlüğünü ve suyunu kap.',
    ],
    en: [
      'Skip sunglasses and every photo turns into a squint.',
      'Strong sun today — grab water before the headache hits.',
      'The sun is working overtime today, come prepared.',
      'Pack water and shades so you are not chasing shadows.',
    ],
  },
};

const CUSTOM_FALLBACK_POOL: BilingualJokePool = {
  tr: [
    'Bunu kendin ekledin, demek ki unutursan başın ağrıyacak.',
    'Kendi yazdığın kaygıyı atlayıp sonra kendine kızma.',
    'Gelecekteki sen buna tik attığın için sana teşekkür edecek.',
    '3 saniyelik kontrol, 3 saatlik “acaba?”yı bitirir.',
    'Buna da bir göz at, aklın evde kalmasın.',
    'Tikle gitsin, kafanda boşuna yer kaplamasın.',
  ],
  en: [
    'You added this yourself, so future-you definitely cares.',
    'Do not skip your own custom rule and get mad at yourself later.',
    'Future-you is already thanking you for tapping this.',
    'Three seconds now saves three hours of “wait, did I?” later.',
    'Give it a quick look so your brain stays peaceful.',
    'Check it off and free up some mental RAM.',
  ],
};

/**
 * Simple deterministic string hash so different items on the same screen
 * always land on distinct offsets in any shared pool.
 */
function hashItemId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) >>> 0;
  }
  return h;
}

/**
 * Returns a fresh, rotating witty subtitle for any checklist item.
 * - Built-in & optional items draw from their own dedicated joke pools.
 * - Weather suggestions keep their crisp forecast stat prefix (e.g. "Akşam 4°C · ...")
 *   followed by a rotating weather joke.
 * - Custom items fall back to a rotating witty pool (unless user typed a custom subtitle).
 */
export function getWittyItemSubtitle(
  item: Pick<
    ChecklistItem,
    | 'id'
    | 'subtitle'
    | 'subtitleEn'
    | 'isWeatherSuggestion'
    | 'weatherKind'
    | 'isSmartAlert'
  >,
  lang: Language,
  humorSeed: number,
  itemBump = 0
): string {
  const offset = Math.abs(humorSeed + itemBump + hashItemId(item.id));

  if (item.isWeatherSuggestion || item.isSmartAlert) {
    const dedicatedPool = ITEM_JOKE_POOLS[item.id];
    const wPool = item.weatherKind ? WEATHER_JOKE_POOLS[item.weatherKind] : undefined;
    const activePool = dedicatedPool ?? wPool;
    if (activePool) {
      const jokes = lang === 'en' ? activePool.en : activePool.tr;
      const joke = jokes[offset % jokes.length];
      const base = lang === 'en' && item.subtitleEn ? item.subtitleEn : item.subtitle;
      return base ? `${base} · ${joke}` : joke;
    }
  }

  const pool = ITEM_JOKE_POOLS[item.id];
  if (pool) {
    const jokes = lang === 'en' ? pool.en : pool.tr;
    return jokes[offset % jokes.length];
  }

  // User-created custom item: if they left subtitle empty, serve a rotating witty line!
  const customSub =
    lang === 'en' && item.subtitleEn ? item.subtitleEn : item.subtitle;
  if (customSub && customSub.trim().length > 0) {
    return customSub;
  }
  const fallback = lang === 'en' ? CUSTOM_FALLBACK_POOL.en : CUSTOM_FALLBACK_POOL.tr;
  return fallback[offset % fallback.length];
}

export function getItemJokePoolSize(itemId: string): number {
  const pool = ITEM_JOKE_POOLS[itemId];
  return pool ? pool.tr.length : CUSTOM_FALLBACK_POOL.tr.length;
}

/**
 * Rotating witty routine reminder messages for notifications.
 */
const ROUTINE_JOKES_TR = [
  'Çıkmadan 10 saniye bak: kapı, ocak, anahtar — sonra iki durak öteden geri dönme!',
  'Evden fırlamadan hızlı kontrol: ocağı kapattın mı, anahtar cebinde mi?',
  'Gelecekteki sen rica ediyor: şimdi tikle de yolda “acaba?” krizine girme.',
  'Asansöre binmeden son çağrı! Kapı, ocak ve cüzdan yerli yerinde mi?',
  'İtfaiye ve çilingirle tanışmamak için 5 saniyelik çıkış kontrolü zamanı.',
];

const ROUTINE_JOKES_EN = [
  '10-second check before bolting: door, stove, keys — no walking back two blocks!',
  'Quick scan before leaving: stove off, keys jingling, wallet packed?',
  'Future-you is begging: tap the checks now so your brain stays chill later.',
  'Last call before the elevator! Door, stove, and wallet ready?',
  'Five seconds now keeps locksmiths and anxiety away all day.',
];

export function pickWittyRoutineBody(lang: Language, seed: number): string {
  const pool = lang === 'en' ? ROUTINE_JOKES_EN : ROUTINE_JOKES_TR;
  return pool[Math.abs(seed) % pool.length];
}

/**
 * Rotating witty post-departure peace-of-mind quips.
 */
const PEACE_QUIPS_TR = (time: string, count: number): string[] => [
  `Saat ${time}’de ${count} kaygıya baktın. Beynin 10 dakika sonra “ya açıksa?” derse bu ekranı yüzüne göster.`,
  `${time} itibarıyla ${count} kaygı kapandı! Asansörde geri dönme hakkın bugünlük iptal.`,
  `Saat ${time}’de ${count} kaygının hepsi mühürlendi. Artık sokakta durduk yere gerilmek yasak.`,
  `${count} kaygı saat ${time}’de kayıt altına alındı. Çilingir ve itfaiye bugün sensiz kalıyor.`,
];

const PEACE_QUIPS_EN = (time: string, count: number): string[] => [
  `You logged all ${count} checks at ${time}. If your brain whispers “wait, is the stove on?” show it this screen.`,
  `All ${count} checks sealed at ${time}! Elevator U-turns are officially cancelled today.`,
  `${count} items confirmed at ${time}. Random sidewalk panic is banned for the rest of the day.`,
  `Logged ${count} checks at ${time}. Zero locksmiths, zero drama — go enjoy your day.`,
];

export function pickWittyPeaceSubtitle(
  lang: Language,
  time: string,
  count: number,
  seed: number
): string {
  const pool =
    lang === 'en' ? PEACE_QUIPS_EN(time, count) : PEACE_QUIPS_TR(time, count);
  return pool[Math.abs(seed) % pool.length];
}

/**
 * Signature object / humor-matched emoji for every built-in, weather,
 * optional catalog, and custom checklist item.
 */
const ITEM_EMOJI_MAP: Record<string, string> = {
  // Daily Departure
  'door-lock': '🔐',
  'ac-off': '❄️',
  'stove-off': '🔥',
  'keys-taken': '🔑',
  'wallet-taken': '💳',
  'phone-taken': '📱',

  // Work / School
  'work-door': '🔐',
  'work-laptop': '💻',
  'work-badge': '🪪',
  'work-headphones': '🎧',

  // Vacation
  'trip-stove-plugs': '🔌',
  'trip-water': '🚰',
  'trip-passport': '🛂',
  'trip-door': '🔐',

  // Night
  'bed-door': '🔐',
  'bed-stove': '🔥',
  'bed-lights': '🌙',

  // Optional Catalog (38 items)
  'opt-brush-teeth': '🪥',
  'opt-drink-water': '💧',
  'opt-medications': '💊',
  'opt-skincare-spf': '🧴',
  'opt-breakfast-snack': '🥐',
  'opt-feed-pets': '🐾',
  'opt-water-plants': '🪴',
  'opt-pet-safety': '🐱',
  'opt-take-trash': '🗑️',
  'opt-unplug-iron': '🔌',
  'opt-windows-balcony': '🪟',
  'opt-appliances-off': '🫧',
  'opt-powerbank-cable': '🔋',
  'opt-headphones': '🎧',
  'opt-glasses-lens': '👓',
  'opt-bottle-tote': '🛍️',
  'opt-package-return': '📦',
  'opt-lunchbox-thermos': '🍱',
  'opt-tissues-wipes': '🧻',
  'opt-watch-earbuds-charge': '⌚',
  'opt-perfume-deo': '✨',
  'opt-mirror-check': '🪞',
  'opt-contacts-drops': '👁️',
  'opt-lights-tv': '💡',
  'opt-heater-combi': '🌡️',
  'opt-fridge-door': '🧊',
  'opt-balcony-laundry': '👕',
  'opt-gas-valve': '🔥',
  'opt-home-alarm': '📹',
  'opt-car-parked-location': '🅿️',
  'opt-transit-card': '🚇',
  'opt-car-keys-docs': '🚗',
  'opt-car-lights-park': '🚘',
  'opt-car-fuel-charge': '⛽',
  'opt-morning-alarm': '⏰',
  'opt-phone-charging': '🔌',
  'opt-gym-bag': '🏋️',
  'opt-pet-walk-kit': '🐕',
  'opt-kids-baby-bag': '🍼',

  // Cross-cultural optional items
  'opt-clean-socks': '🧦',
  'opt-check-in-message': '💬',
  'opt-handkerchief-towel': '🧣',
  'opt-clothes-zipper-lint': '👔',
  'opt-mask-sanitizer': '😷',
  'opt-bag-zippers-closed': '🎒',
  'opt-lucky-charm-accessories': '🧿',
  'opt-morning-prayer-intention': '🤲',
  'opt-kettle-teapot': '🫖',
  'opt-airfryer-toaster': '🍳',
  'opt-recycling-day': '♻️',
  'opt-stosslueften-window': '🌬️',
  'opt-garage-garden-gate': '🏚️',
  'opt-garden-faucet': '🚿',
  'opt-courier-neighbor-code': '🛎️',
  'opt-spare-key-safe': '🗝️',
  'opt-cash-pocket': '💵',
  'opt-mailbox-entry-card': '📬',
  'opt-bike-lock-helmet': '🚲',
  'opt-winter-gloves-reflector': '🧤',
  'opt-mosquito-fan-hat': '👒',
  'opt-rain-boots-socks': '🥾',
  'opt-bag-swap-transfer': '👜',
  'opt-period-essentials': '🌸',
  'opt-hair-tie-comb': '🎀',
  'opt-lipbalm-handcream': '💄',
  'opt-shoe-bandaid-tights': '🩹',
  'opt-hair-styler-unplugged': '💇‍♀️',
  'opt-night-safe-return': '🛡️',

  // 4 new built-in scenarios
  'flt-passport-visa': '🛂',
  'flt-adapter-powerbank': '🔌',
  'flt-currency-cards': '💵',
  'flt-headphones': '🎧',
  'flt-home-lock': '🔐',
  'visit-socks': '🧦',
  'visit-perfume': '✨',
  'visit-gift-keys': '🎁',
  'visit-message': '💬',
  'bike-gear': '🚲',
  'bike-water': '💧',
  'bike-firstaid': '🩹',
  'bike-door': '🔐',
  'beach-towel-swim': '🏖️',
  'beach-spf-hat': '🧴',
  'beach-bug-pouch': '🦟',
  'beach-faucet-door': '🔐',

  // 5 new life & special-day built-in scenarios
  'evt-gift-envelope': '💍',
  'evt-gift-tag': '🎁',
  'evt-ticket-qr': '🎟️',
  'evt-spare-shoes': '👠',
  'evt-stain-kit': '🧷',
  'evt-outfit-ironed': '👗',
  'exm-entry-id': '📄',
  'exm-docs-photo': '🗂️',
  'exm-pens': '✏️',
  'exm-no-metal': '⌚',
  'exm-phone-silent': '🔕',
  'exm-slides-backup': '💻',
  'doc-fasting': '🩸',
  'doc-results-id': '🩺',
  'doc-meds-allergy': '📋',
  'doc-appointment': '🏥',
  'hst-bathroom': '🧻',
  'hst-drinks-tea': '☕',
  'hst-entry-slippers': '🥿',
  'hst-wifi-scent': '🕯️',
  'rdt-hgs-tires': '🛣️',
  'rdt-emergency-kit': '🧰',
  'rdt-car-tech': '🕶️',
  'rdt-offline-maps': '🗺️',
  'rdt-road-snacks': '🥤',

  // 12 new everyday blind-spot & special-occasion optional items
  'opt-candle-incense': '🕯️',
  'opt-wet-laundry': '🧺',
  'opt-counter-food': '🥩',
  'opt-earthquake-kit': '🆘',
  'opt-bills-due': '💸',
  'opt-parking-remote': '🅿️',
  'opt-birthday-anniversary': '🎂',
  'opt-holiday-cash-treats': '🍬',
  'opt-event-gift-envelope': '💍',
  'opt-event-ticket-qr': '🎟️',
  'opt-exam-docs-id': '📄',
  'opt-phone-silent-meeting': '🔕',

  // Dynamic live weather & smart context alerts
  'weather-rain-laundry': '👕',
  'weather-storm-plugs': '⛈️',
  'weather-freeze-alert': '🥶',
  'weather-temp-swing': '🧅',
  'weather-heat-car': '☀️',
  'weather-pollen-alert': '🌾',
  'smart-battery-low': '🔋',
  'smart-sunset-approaching': '🌆',
  'smart-sunday-evening': '📅',
  'smart-month-end-bills': '💸',
  'smart-late-night': '🌙',
  'smart-stale-parking': '🅿️',
  'smart-tomorrow-rain': '🥾',
};

const WEATHER_EMOJI_MAP: Record<string, string> = {
  rain: '☔',
  'cold-evening': '🧥',
  wind: '💨',
  sun: '🕶️',
  'temp-swing': '🧅',
  freeze: '🥶',
  storm: '⛈️',
  pollen: '🌾',
};

const ICON_EMOJI_FALLBACK: Record<string, string> = {
  'lock-closed-outline': '🔐',
  'snow-outline': '❄️',
  'flame-outline': '🔥',
  'key-outline': '🔑',
  'wallet-outline': '💳',
  'phone-portrait-outline': '📱',
  'flash-outline': '🔌',
  'water-outline': '💧',
  'home-outline': '🏠',
  'briefcase-outline': '💼',
  'airplane-outline': '✈️',
  'moon-outline': '🌙',
  'laptop-outline': '💻',
  'headset-outline': '🎧',
  'card-outline': '🪪',
  'medkit-outline': '💊',
  'umbrella-outline': '☔',
  'paw-outline': '🐾',
  'shield-checkmark-outline': '🛡️',
  'checkmark-circle-outline': '✅',
  'rainy-outline': '☔',
  'partly-sunny-outline': '⛅',
  'sunny-outline': '🕶️',
  'thermometer-outline': '🌡️',
  'cloudy-outline': '💨',
  'glasses-outline': '👓',
  'flower-outline': '🪴',
  'cafe-outline': '☕',
  'battery-charging-outline': '🔋',
  'bag-handle-outline': '🛍️',
  'trash-outline': '🗑️',
  'sparkles-outline': '✨',
  'heart-outline': '💛',
  'bulb-outline': '💡',
  'car-outline': '🚗',
  'bus-outline': '🚇',
  'cube-outline': '📦',
  'restaurant-outline': '🍱',
  'watch-outline': '⌚',
  'eye-outline': '👁️',
  'alarm-outline': '⏰',
  'fitness-outline': '🏋️',
  'happy-outline': '🪞',
  'videocam-outline': '📹',
  'shirt-outline': '👕',
  'location-outline': '🅿️',
  'bicycle-outline': '🚲',
  'cash-outline': '💵',
  'chatbubble-ellipses-outline': '💬',
  'mail-outline': '📬',
  'leaf-outline': '♻️',
  'timer-outline': '⏳',
  'compass-outline': '🧭',
};

const KEYWORD_EMOJIS: [RegExp, string][] = [
  [/park|otopark|konum/i, '🅿️'],
  [/kap[ıi]|kilit|door|lock/i, '🔐'],
  [/ocak|f[ıi]r[ıi]n|gaz|stove|oven|gas/i, '🔥'],
  [/klima|buzdolab|so[ğg]ut|fridge|ac\b/i, '❄️'],
  [/kombi|[ıi]s[ıi]t|kalorifer|heater|thermostat/i, '🌡️'],
  [/anahtar|key/i, '🔑'],
  [/c[üu]zdan|kart|para|wallet|card/i, '💳'],
  [/telefon|phone/i, '📱'],
  [/[şs]arj|powerbank|pil|battery|charger/i, '🔋'],
  [/[üu]t[üu]|priz|fi[şs]|iron|plug/i, '🔌'],
  [/su\b|matara|water|bottle/i, '💧'],
  [/kahve|çay|termos|coffee|tea/i, '☕'],
  [/ila[çc]|vitamin|med|pill/i, '💊'],
  [/di[şs]|brush|tooth/i, '🪥'],
  [/kedi|cat/i, '🐱'],
  [/k[öo]pek|tasma|dog|leash/i, '🐕'],
  [/mama|hayvan|pet/i, '🐾'],
  [/[çc]i[çc]ek|bitki|plant/i, '🪴'],
  [/[çc][öo]p|trash/i, '🗑️'],
  [/araba|ara[çc]|ehliyet|ruhsat|car|drive/i, '🚗'],
  [/otob[üu]s|metro|istanbulkart|ula[şs][ıi]m|transit|bus/i, '🚇'],
  [/yak[ıi]t|benzin|fuel/i, '⛽'],
  [/alarm|saat|wake/i, '⏰'],
  [/spor|havlu|gym|workout/i, '🏋️'],
  [/bebek|[çc]ocuk|bez|baby|kid/i, '🍼'],
  [/kargo|paket|iade|parcel|box/i, '📦'],
  [/yemek|kahvalt|beslenme|lunch|snack/i, '🍱'],
  [/g[öo]zl[üu]k|lens|glass|eye/i, '👓'],
  [/kulakl[ıi]k|headphone|earbud/i, '🎧'],
  [/laptop|bilgisayar|macbook/i, '💻'],
  [/pasaport|bilet|u[çc]ak|passport|flight/i, '🛂'],
  [/[şs]emsiye|ya[ğg]mur|umbrella|rain/i, '☔'],
  [/ceket|mont|h[ıi]rka|jacket|coat/i, '🧥'],
  [/pencere|balkon|window|balcony/i, '🪟'],
  [/[ıi][şs][ıi]k|lamba|tv|light/i, '💡'],
  [/parf[üu]m|deodorant|perfume/i, '✨'],
  [/[çc]anta|bag|tote/i, '🎒'],
];

/**
 * Returns an item-relevant object/humor emoji for any built-in, optional,
 * weather, or user-created checklist item.
 */
export function getItemEmoji(
  item: {
    id?: string;
    itemId?: string;
    title?: string;
    titleEn?: string;
    icon?: string;
    weatherKind?: string;
  }
): string {
  const key = item.id ?? item.itemId;
  if (key && ITEM_EMOJI_MAP[key]) {
    return ITEM_EMOJI_MAP[key];
  }
  if (item.weatherKind && WEATHER_EMOJI_MAP[item.weatherKind]) {
    return WEATHER_EMOJI_MAP[item.weatherKind];
  }
  const combined = `${item.title ?? ''} ${item.titleEn ?? ''}`.trim();
  if (combined) {
    for (const [pattern, emoji] of KEYWORD_EMOJIS) {
      if (pattern.test(combined)) return emoji;
    }
  }
  if (item.icon && ICON_EMOJI_FALLBACK[item.icon]) {
    return ICON_EMOJI_FALLBACK[item.icon];
  }
  return '✅';
}
